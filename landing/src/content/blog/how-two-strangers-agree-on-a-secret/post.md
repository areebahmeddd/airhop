Two people who have never met can agree on a secret key, even while someone listens to every word. That's called [**key exchange**](https://en.wikipedia.org/wiki/Key_exchange), and it has been around since 1976. (The math is in [The Five Tools Behind Every Encrypted App](/blog/the-five-tools-behind-every-encrypted-app/).) The catch is that it doesn't say **who** you're sharing the secret with.

Your browser solves this with authorities. A certificate company vouches for the website, and your browser trusts the company. That works for websites. It doesn't work for a laptop at home, or a friend's phone, because nobody issues certificates for those.

So how do [WireGuard](https://www.wireguard.com) (a VPN protocol) and [Signal](https://signal.org) (a private messaging app) do it? They start from different situations.

## When you already know the key

WireGuard is the tunnel underneath Tailscale and NetBird. It has an easier start: before the first packet is sent, both machines already have each other's public key, because someone or something set them up that way.

That makes the handshake short. The first message is already encrypted to the other side's key and proves who is calling. The second completes it. One round trip, and data flows.

It also lets WireGuard stay hidden, which I find a neat side effect. If a packet doesn't show that the sender knows this machine's public key, WireGuard doesn't reply at all, not even with an error. To a stranger scanning the internet, it looks like nothing is there.

A new handshake runs about every 2 minutes while there's traffic. Old keys are deleted, so stealing the machine tomorrow doesn't open what was sent today. That property is called [**forward secrecy**](https://en.wikipedia.org/wiki/Forward_secrecy), and we'll want it everywhere.

## A kit for handshakes

WireGuard built its handshake with [**Noise**](https://noiseprotocol.org), a framework by Trevor Perrin, who also co-designed the Signal protocol.

Noise is a kit. You choose a pattern based on what each side knows at the start, and the kit tells you what to send and what you get for it.

![Three Noise patterns and who uses them](images/1-noise-patterns.png)
_The letters describe how each side's lasting key gets across: K is already known, X is sent during the handshake, I is sent immediately._

In a Bluetooth mesh, phones pass messages along for each other and meet strangers all day, so neither side can know the other's key in advance. That calls for **XX**:

![The three messages of Noise XX](images/2-xx.png)
_Everyone has two kinds of keys here: a lasting one that says who you are, and a fresh one used once and thrown away._

Fresh keys go first, in the open, because they reveal nothing about anyone. Once those are combined, the lasting keys can travel encrypted. Somebody listening can tell that a handshake happened, but not who was in it.

XX proves that the person on the other end holds a certain key, and keeps holding it. It still can't tell you that the key belongs to **Bob**. For that, you compare fingerprints once, by scanning a code or reading a few words aloud.

## When the other person is asleep

Signal has a harder starting point. You write to someone whose phone is off. There's nobody to shake hands with.

The solution is for Bob to do his half **in advance**.

![Bob leaves public keys on a server so Alice can start alone](images/3-prekeys.png)
_Bob does his half before he knows who will write to him._

When Bob installs Signal, his phone uploads a pile of public keys called **prekeys**. Alice's phone fetches a set, does all the math alone, and sends a first message that already includes everything Bob needs to work out the same secret. He reads it when he wakes up, and the one-time key is deleted.

This handshake was called [X3DH](https://signal.org/docs/specifications/x3dh/) (Extended Triple Diffie-Hellman), and since 2023 it has been [**PQXDH**](https://signal.org/docs/specifications/pqxdh). The PQ stands for post-quantum, and we'll get to it.

The server could hand Alice the wrong keys, of course. That's what Signal's safety numbers are for: the two of you compare them to check that you have the right keys.

## Why one secret is not enough

A chat can run for years. If one key protected all of it, a single leak would open everything, past and future.

So Signal never keeps a key for long. It uses two mechanisms called **ratchets**, after the tool that only turns one way.

### The chain: protect the past

![Each chain key makes a message key and the next chain key](images/4-chain.png)

Every message gets its own key. The chain key makes a message key and the next chain key, and then the old one is deleted. Someone who steals the phone gets today's key, and can't run the machine backward to yesterday.

But they can run it **forward**. From a stolen chain key, every later message in that chain follows. Something has to break the chain.

### The second ratchet: heal the future

When Alice and Bob reply to each other, they also swap new public keys, tucked into their messages. Each swap is a small new key exchange, and its result is mixed in.

![After a key is stolen, a fresh exchange makes the chat safe again](images/5-healing.png)

The thief has the old secrets but not the new ones, which were made after the theft. As long as they're no longer inside the phone, they're locked out after a round trip or so. This is **post-compromise security**. I find it interesting that nobody has to notice the break-in for the repair to happen.

Together, the two are the [**Double Ratchet**](https://en.wikipedia.org/wiki/Double_Ratchet_Algorithm). Signal, WhatsApp and many others are built on it.

## Then came the quantum problem

Every key exchange so far relies on curves, and a large quantum computer would break those. Recording chats today, to open them once such a computer exists, is called "[harvest now, decrypt later](https://en.wikipedia.org/wiki/Harvest_now,_decrypt_later)".

The replacement, [**ML-KEM**](https://en.wikipedia.org/wiki/ML-KEM), works well but has large keys. A key is over 1,000 bytes, where X25519, the usual choice today, needs 32.

Signal handled it in two steps.

**The start, in 2023.** PQXDH adds a post-quantum key to the first handshake, mixed with the old kind. Nobody has to bet everything on the newer math.

**The rest of the chat, in 2025.** The healing ratchet still used curves only. Putting 1,000 extra bytes on every "ok" would be wasteful, and an attacker who can drop messages could simply target the big ones.

I think Signal's way around this is quite clever. It cuts the big key into small pieces, and puts one on each message. It uses an [erasure code](https://en.wikipedia.org/wiki/Erasure_code), a relative of what lets a scratched CD keep playing. Any large enough set of pieces rebuilds the key, no matter which ones were lost. They call this part [**SPQR**](https://signal.org/blog/spqr), for Sparse Post-Quantum Ratchet. Together with the Double Ratchet, it makes the **Triple Ratchet**.

![The Double Ratchet and SPQR are mixed into one key](images/6-triple.png)

Others are following. On December 21, 2026, [Meta said](https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/) it had begun rolling out hybrid post-quantum protection in WhatsApp's end-to-end encryption, starting with one-to-one messages.

WireGuard is a different case. It has no post-quantum exchange of its own, but it has a slot for an extra shared key. A project called [**Rosenpass**](https://rosenpass.eu) fills that slot with a post-quantum secret every couple of minutes. NetBird offers it as an experimental option.

One limit remains in all of these. They protect the **secrecy** of your messages against a future quantum computer. The proof of **who** you're talking to still uses classical keys.

## How I used this in Airhop

[Airhop](https://github.com/areebahmeddd/airhop) is a side project of mine, an experimental offline messenger where phones pass messages along over Bluetooth. It has both situations. Sometimes two phones are in the same room, and sometimes one is away.

- **Both present:** Noise XX, since they're strangers. Then a Double Ratchet runs inside the session. A ratchet needs a shared secret to start from, and the handshake has just made one, so we derive the seed from it with HKDF, a function that turns one secret into several keys. It costs no extra messages.
- **One away:** a single sealed Noise X message, to a one-time prekey that the other phone handed out earlier. There's no server to keep the prekeys, so phones pass them around the mesh.

It isn't post-quantum yet. The plan is to do what PQXDH did and protect the start, but not the ratchet, because extra bytes on each message are expensive over Bluetooth.

## Further reading

- [The Noise Protocol Framework](https://noiseprotocol.org/noise.html)
- [WireGuard: Next Generation Kernel Network Tunnel](https://www.wireguard.com/papers/wireguard.pdf)
- Signal's specifications: [Double Ratchet](https://signal.org/docs/specifications/doubleratchet) and [PQXDH](https://signal.org/docs/specifications/pqxdh)
- [Signal Protocol and Post-Quantum Ratchets](https://signal.org/blog/spqr). A great read, even if you skip the details
- [Accelerating Meta's Migration to Post-Quantum Cryptography](https://engineering.fb.com/2026/12/21/security/accelerating-metas-migration-to-post-quantum-cryptography/)
- [Rosenpass](https://rosenpass.eu)
