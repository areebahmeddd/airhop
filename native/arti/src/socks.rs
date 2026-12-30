//! A SOCKS5 server whose only exit is a Tor circuit.
//!
//! RFC 1928 for the protocol and RFC 1929 for the username/password
//! subnegotiation. Only CONNECT is offered: BIND and UDP ASSOCIATE have no
//! meaning over Tor and are refused, not half-implemented.
//!
//! Every field is read with `read_exact`. TCP is a byte stream, so a greeting
//! and a request may arrive in one segment, in two, or split down the middle of
//! an address. Reading each phase with a single `read` into a fixed buffer works
//! on a loopback socket and fails under load, by hanging rather than erroring.
//!
//! **Hostnames are never resolved here.** For `ATYP=DOMAINNAME` the name is
//! handed to arti as a name, so the lookup happens at the exit, not on this
//! device. Resolving locally would send a plaintext DNS query for exactly
//! the host the user is trying to reach privately, which is the classic proxy
//! leak. Both platform HTTP stacks cooperate: Foundation and OkHttp both pass an
//! unresolved host to a SOCKS5 proxy.
//!
//! **Every connection must know the app's secret.** On Android any app with
//! internet access can reach a loopback port, so the port alone is no
//! protection. The secret is the RFC 1929 password, and a client that does not
//! offer username/password authentication is refused.

use std::io;
use std::sync::Arc;
use std::time::Duration;

use arti_client::{ErrorKind, HasKind, StreamPrefs, TorClient};
use subtle::ConstantTimeEq;
use tokio::io::{AsyncReadExt, AsyncWriteExt};
use tokio::net::{TcpListener, TcpStream};
use tokio::sync::oneshot;
use tokio::task::JoinSet;
use tor_rtcompat::PreferredRuntime;

const VERSION_5: u8 = 0x05;
const AUTH_USERPASS: u8 = 0x02;
const AUTH_UNACCEPTABLE: u8 = 0xFF;
const CMD_CONNECT: u8 = 0x01;
const ATYP_IPV4: u8 = 0x01;
const ATYP_DOMAIN: u8 = 0x03;
const ATYP_IPV6: u8 = 0x04;

const REPLY_OK: u8 = 0x00;
const REPLY_GENERAL_FAILURE: u8 = 0x01;
const REPLY_NOT_ALLOWED: u8 = 0x02;
const REPLY_HOST_UNREACHABLE: u8 = 0x04;
const REPLY_REFUSED: u8 = 0x05;
const REPLY_CMD_UNSUPPORTED: u8 = 0x07;
const REPLY_ATYP_UNSUPPORTED: u8 = 0x08;

/// How long a client has to finish the handshake and send its request.
///
/// Bounds the cost of a connection that opens and then says nothing, which
/// otherwise holds one of the `MAX_CONNECTIONS` slots. A local client finishes
/// in milliseconds, so this is still generous.
const HANDSHAKE_TIMEOUT: Duration = Duration::from_secs(10);

/// Connections served at once. Any local process can open one (on Android, any
/// app) and hold it until the handshake times out, so it is bounded. Past the
/// limit a connection waits in the listen backlog.
const MAX_CONNECTIONS: usize = 128;

/// The pause after a failed accept, so a descriptor limit cannot spin the loop.
const ACCEPT_ERROR_BACKOFF: Duration = Duration::from_millis(50);

/// Accept SOCKS connections until `shutdown` fires. Dropping the set on return
/// aborts the connections still open.
pub async fn serve(
    listener: TcpListener,
    client: Arc<TorClient<PreferredRuntime>>,
    secret: String,
    mut shutdown: oneshot::Receiver<()>,
) {
    let secret: Arc<str> = secret.into();
    let mut connections = JoinSet::new();
    loop {
        tokio::select! {
            accepted = listener.accept(), if connections.len() < MAX_CONNECTIONS => {
                let Ok((stream, _peer)) = accepted else {
                    // A transient accept error (a descriptor limit, a connection
                    // reset between the SYN and the accept) must not end the
                    // listener. Only the shutdown signal does that, or the
                    // runtime going away underneath us.
                    tokio::select! {
                        _ = tokio::time::sleep(ACCEPT_ERROR_BACKOFF) => {}
                        _ = &mut shutdown => return,
                    }
                    continue;
                };
                let client = client.clone();
                let secret = secret.clone();
                connections.spawn(async move {
                    let _ = handle(stream, client, &secret).await;
                });
            }
            Some(_) = connections.join_next(), if !connections.is_empty() => {}
            _ = &mut shutdown => return,
        }
    }
}

/// One SOCKS conversation, from greeting to teardown.
async fn handle(
    mut stream: TcpStream,
    client: Arc<TorClient<PreferredRuntime>>,
    secret: &str,
) -> io::Result<()> {
    // Nagle off. Every reply here is a handful of bytes that the peer is
    // blocking on, so a coalescing delay is pure latency on connection setup.
    let _ = stream.set_nodelay(true);

    let handshake = negotiate(&mut stream, secret);
    let request = match tokio::time::timeout(HANDSHAKE_TIMEOUT, handshake).await {
        Ok(Ok(request)) => request,
        // A refusal has already been written by `negotiate` where one was owed.
        Ok(Err(e)) => return Err(e),
        Err(_) => return Ok(()),
    };

    let mut prefs = StreamPrefs::new();
    prefs.set_isolation(crate::isolation_for(&isolation_key(
        &request.host,
        request.port,
    )));

    let tor_stream = match client
        .connect_with_prefs((request.host.as_str(), request.port), &prefs)
        .await
    {
        Ok(s) => s,
        Err(e) => {
            reply(&mut stream, reply_code_for(e.kind())).await?;
            return Ok(());
        }
    };

    // BND.ADDR and BND.PORT are meaningless for a CONNECT through Tor, since
    // this device never learns which address the exit used. All-zero is what
    // Tor itself answers and what every client accepts.
    reply(&mut stream, REPLY_OK).await?;

    let mut tor_stream = tor_stream;
    // Copies both directions and, on EOF in either, shuts down the matching
    // write half rather than tearing the whole thing down. A relay that stops
    // sending has not stopped listening.
    let _ = tokio::io::copy_bidirectional(&mut stream, &mut tor_stream).await;
    Ok(())
}

/// The circuit grouping for a stream: where it goes, never who asked. SOCKS
/// credentials are Tor's usual isolation label, but the app sends the same ones
/// on every socket, so keying on them would put every relay and mint on one
/// circuit.
fn isolation_key(host: &str, port: u16) -> String {
    format!("h\u{0}{host}\u{0}{port}")
}

/// What the client asked for, once the handshake is done.
struct Request {
    host: String,
    port: u16,
}

async fn negotiate(stream: &mut TcpStream, secret: &str) -> io::Result<Request> {
    // Greeting: VER, NMETHODS, METHODS...
    let mut head = [0u8; 2];
    stream.read_exact(&mut head).await?;
    if head[0] != VERSION_5 {
        return Err(io::Error::new(io::ErrorKind::InvalidData, "not SOCKS5"));
    }
    let mut methods = vec![0u8; head[1] as usize];
    stream.read_exact(&mut methods).await?;

    // Chosen even when the client also offers no authentication, as Android's
    // does on every socket.
    if !methods.contains(&AUTH_USERPASS) {
        stream.write_all(&[VERSION_5, AUTH_UNACCEPTABLE]).await?;
        return Err(io::Error::new(
            io::ErrorKind::InvalidData,
            "no acceptable SOCKS auth method",
        ));
    }
    stream.write_all(&[VERSION_5, AUTH_USERPASS]).await?;
    authenticate(stream, secret).await?;

    // Request: VER, CMD, RSV, ATYP
    let mut head = [0u8; 4];
    stream.read_exact(&mut head).await?;
    if head[0] != VERSION_5 {
        return Err(io::Error::new(io::ErrorKind::InvalidData, "not SOCKS5"));
    }
    if head[1] != CMD_CONNECT {
        reply(stream, REPLY_CMD_UNSUPPORTED).await?;
        return Err(io::Error::new(
            io::ErrorKind::InvalidData,
            "only CONNECT is supported",
        ));
    }

    let host = match head[3] {
        ATYP_IPV4 => {
            let mut octets = [0u8; 4];
            stream.read_exact(&mut octets).await?;
            std::net::Ipv4Addr::from(octets).to_string()
        }
        ATYP_IPV6 => {
            let mut octets = [0u8; 16];
            stream.read_exact(&mut octets).await?;
            std::net::Ipv6Addr::from(octets).to_string()
        }
        ATYP_DOMAIN => {
            let name = read_field(stream).await?;
            // Hostnames are ASCII on the wire, so bytes that are not even
            // UTF-8 are a malformed request rather than something to guess at.
            String::from_utf8(name)
                .map_err(|_| io::Error::new(io::ErrorKind::InvalidData, "hostname is not UTF-8"))?
        }
        _ => {
            reply(stream, REPLY_ATYP_UNSUPPORTED).await?;
            return Err(io::Error::new(
                io::ErrorKind::InvalidData,
                "unsupported address type",
            ));
        }
    };

    let mut port = [0u8; 2];
    stream.read_exact(&mut port).await?;

    Ok(Request {
        host,
        port: u16::from_be_bytes(port),
    })
}

/// RFC 1929 username/password subnegotiation. The password is the secret, and
/// the username carries nothing and is dropped.
async fn authenticate(stream: &mut TcpStream, secret: &str) -> io::Result<()> {
    let mut version = [0u8; 1];
    stream.read_exact(&mut version).await?;
    let accepted = version[0] == 0x01 && {
        read_field(stream).await?;
        let password = read_field(stream).await?;
        password.ct_eq(secret.as_bytes()).into()
    };
    // Answered either way, so a refused client sees a failure rather than a
    // silent close it has to time out on.
    stream.write_all(&[0x01, u8::from(!accepted)]).await?;
    if !accepted {
        return Err(io::Error::new(
            io::ErrorKind::PermissionDenied,
            "SOCKS authentication failed",
        ));
    }
    Ok(())
}

/// A length byte and that many bytes.
async fn read_field(stream: &mut TcpStream) -> io::Result<Vec<u8>> {
    let mut len = [0u8; 1];
    stream.read_exact(&mut len).await?;
    let mut field = vec![0u8; len[0] as usize];
    stream.read_exact(&mut field).await?;
    Ok(field)
}

/// Write a reply with an all-zero bound address.
async fn reply(stream: &mut TcpStream, code: u8) -> io::Result<()> {
    stream
        .write_all(&[VERSION_5, code, 0x00, ATYP_IPV4, 0, 0, 0, 0, 0, 0])
        .await
}

/// Translate an arti failure into the nearest SOCKS reply code.
///
/// Worth the match instead of answering `REPLY_GENERAL_FAILURE` to everything:
/// the platform HTTP stacks surface these as distinguishable errors, so a
/// refused connection and an unreachable relay reach the app as different
/// things instead of one indistinguishable failure.
fn reply_code_for(kind: ErrorKind) -> u8 {
    match kind {
        ErrorKind::RemoteHostNotFound | ErrorKind::RemoteHostResolutionFailed => {
            REPLY_HOST_UNREACHABLE
        }
        ErrorKind::RemoteConnectionRefused => REPLY_REFUSED,
        ErrorKind::ExitPolicyRejected | ErrorKind::ForbiddenStreamTarget => REPLY_NOT_ALLOWED,
        ErrorKind::LocalNetworkError | ErrorKind::RemoteNetworkFailed => REPLY_HOST_UNREACHABLE,
        _ => REPLY_GENERAL_FAILURE,
    }
}

#[cfg(test)]
mod test {
    use std::io::{Read, Write};
    use std::net::TcpStream;
    use std::time::Duration;

    const SECRET: &str = "test-secret";

    /// Runs even when a test panics, so one failure cannot leave a client
    /// running for the next.
    struct Cleanup(std::path::PathBuf);
    impl Drop for Cleanup {
        fn drop(&mut self) {
            crate::stop();
            let _ = std::fs::remove_dir_all(&self.0);
        }
    }

    /// Run `f` against a connected SOCKS client. Every case here is refused
    /// during the handshake, before arti is asked for a stream, so none of them
    /// needs a circuit.
    fn with_client(f: impl FnOnce(&mut TcpStream)) {
        let _serial = crate::test_lock();
        let dir = std::env::temp_dir().join(format!("airhop-socks-test-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&dir);

        assert_eq!(
            crate::start(
                dir.to_str().expect("temp dir is not UTF-8"),
                SECRET,
                "",
                crate::TransportPorts::default(),
            ),
            crate::AIRHOP_TOR_OK,
            "listener did not come up: {}",
            crate::status().summary
        );
        let _cleanup = Cleanup(dir);

        let mut stream =
            TcpStream::connect(("127.0.0.1", crate::status().port)).expect("port is accepting");
        stream
            .set_read_timeout(Some(Duration::from_secs(10)))
            .expect("read timeout");
        f(&mut stream);
    }

    fn choose_method(stream: &mut TcpStream, greeting: &[u8]) -> [u8; 2] {
        stream.write_all(greeting).expect("greeting");
        let mut chosen = [0u8; 2];
        stream.read_exact(&mut chosen).expect("method reply");
        chosen
    }

    fn authenticate(stream: &mut TcpStream, password: &str) -> [u8; 2] {
        assert_eq!(choose_method(stream, &[0x05, 0x01, 0x02]), [0x05, 0x02]);
        let mut credentials = vec![0x01, 0x04];
        credentials.extend(b"user");
        credentials.push(password.len() as u8);
        credentials.extend(password.as_bytes());
        stream.write_all(&credentials).expect("credentials");
        let mut status = [0u8; 2];
        stream.read_exact(&mut status).expect("auth status");
        status
    }

    fn read_reply(stream: &mut TcpStream) -> [u8; 10] {
        let mut reply = [0u8; 10];
        stream.read_exact(&mut reply).expect("reply");
        assert_eq!(reply[0], 0x05);
        reply
    }

    /// Android offers both methods on every socket.
    #[test]
    fn authentication_is_chosen_when_no_auth_is_also_offered() {
        with_client(|stream| {
            assert_eq!(
                choose_method(stream, &[0x05, 0x02, 0x00, 0x02]),
                [0x05, 0x02]
            );
        });
    }

    #[test]
    fn a_client_without_the_secret_is_refused() {
        for password in ["", "test-secre", "test-secret2", "TEST-SECRET"] {
            with_client(|stream| {
                assert_eq!(authenticate(stream, password), [0x01, 0x01]);
                let mut any = [0u8; 1];
                assert_eq!(stream.read(&mut any).expect("closed"), 0);
            });
        }
    }

    /// Two sockets naming the same caller but different relays must not share
    /// a circuit, and the key has no input a caller controls besides the
    /// destination.
    #[test]
    fn isolation_follows_the_destination_only() {
        let _serial = crate::test_lock();
        let relay = super::isolation_key("relay.example", 443);
        assert_eq!(relay, super::isolation_key("relay.example", 443));
        assert_ne!(relay, super::isolation_key("other.example", 443));
        assert_ne!(relay, super::isolation_key("relay.example", 80));
        assert_ne!(
            crate::isolation_for(&relay),
            crate::isolation_for(&super::isolation_key("other.example", 443))
        );
    }

    #[test]
    fn a_greeting_with_no_usable_method_is_refused() {
        with_client(|stream| {
            // No authentication and GSSAPI, but not username/password.
            assert_eq!(
                choose_method(stream, &[0x05, 0x02, 0x00, 0x01]),
                [0x05, 0xFF]
            );
        });
    }

    /// BIND and UDP ASSOCIATE have no meaning over Tor.
    #[test]
    fn only_connect_is_offered() {
        with_client(|stream| {
            assert_eq!(authenticate(stream, SECRET), [0x01, 0x00]);
            stream
                .write_all(&[0x05, 0x02, 0x00, 0x01])
                .expect("bind request");
            assert_eq!(read_reply(stream)[1], super::REPLY_CMD_UNSUPPORTED);
        });
    }

    #[test]
    fn an_unknown_address_type_is_refused() {
        with_client(|stream| {
            assert_eq!(authenticate(stream, SECRET), [0x01, 0x00]);
            stream
                .write_all(&[0x05, 0x01, 0x00, 0x09])
                .expect("request");
            assert_eq!(read_reply(stream)[1], super::REPLY_ATYP_UNSUPPORTED);
        });
    }

    /// Answering would tell whatever opened the port what is listening on it.
    #[test]
    fn a_greeting_that_is_not_socks5_gets_no_reply() {
        with_client(|stream| {
            stream.write_all(&[0x04, 0x01, 0x00]).expect("greeting");
            let mut any = [0u8; 1];
            // Closing with the greeting still unread makes the kernel answer RST
            // rather than a clean end of file. Either way nothing was said back.
            match stream.read(&mut any) {
                Ok(0) => {}
                Err(e) if e.kind() == std::io::ErrorKind::ConnectionReset => {}
                other => panic!("expected no reply, got {other:?}"),
            }
        });
    }
}
