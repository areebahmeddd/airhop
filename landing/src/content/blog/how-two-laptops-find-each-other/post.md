You're in a café. Your other laptop is at home, behind the router your internet provider gave you. You've never opened a port on that router, and you don't know its password.

You type `ssh home-laptop`, and it connects.

With [Tailscale](https://tailscale.com) or [NetBird](https://netbird.io) installed, this just works, even though neither laptop has an address the other can reach, and both sit behind routers that block incoming connections. So how does it work?

## Your laptop does not know its own address

Ask your laptop for its address and it says something like `192.168.1.12`. Millions of other devices would say the same. That address only means something inside your home.

When a packet leaves, the router swaps in its own public address, picks a port number, and remembers the swap so it can send the reply back to the right device. This is [**NAT**](https://en.wikipedia.org/wiki/Network_address_translation), short for Network Address Translation.

![The router rewrites the return address and keeps a note](images/1-the-nat-table.png)
_Everything that follows depends on that sticky note._

It exists because there are only about 4 billion IPv4 addresses and far more devices than that. It has a side effect: **calling out is easy, and calling in doesn't work** unless someone sets it up by hand. When a packet arrives that matches no note, the router has no idea who it's for, so it drops it.

IPv6 has enough addresses for everyone, so it can remove the translation. It doesn't remove the problem. Most home routers still run a firewall that refuses packets nobody asked for.

## The plan

So each laptop can call out, but neither can be called. The way around it is to make both of them call out at the same moment, so that each router thinks the other side is replying.

For that, each laptop has to know its own public address, and the other one's. A few public servers help with this, and one of them can also carry the traffic if the direct path fails. The whole process is called **NAT traversal**.

## A quick word on UDP

Everything that follows uses UDP, so it helps to know why.

![TCP, UDP and QUIC compared](images/2-three-transports.png)
_QUIC is what you get when you rebuild TCP on top of UDP with everything we learned since._

TCP (Transmission Control Protocol) sets up a conversation first, and both sides must agree on its state. UDP (User Datagram Protocol) just throws a packet at an address. That makes it easier to get through a router. Anything you miss, such as order or retries, can be rebuilt on top, and that's what [**QUIC**](https://en.wikipedia.org/wiki/QUIC) does. SSH still runs over TCP in our example. It simply travels inside UDP packets without knowing it.

## Step 1: find your public address

The first job is to learn what you look like from outside. You can't see your own public address, but anyone you write to can.

![STUN tells you your public address](images/3-stun-mirror.png)

A [**STUN**](https://en.wikipedia.org/wiki/STUN) server (Session Traversal Utilities for NAT) does just that, a bit like a mirror. You send it a small packet, and it replies with the address and port it saw. It handles no more of your traffic, so it's cheap to run, and several companies offer one for free.

Both laptops do this. Now each knows its own public address, and they need to tell each other. That takes something both can already reach, and we'll come to who plays that part.

## Step 2: both sides send at once

Imagine the café laptop simply sends a packet to the home router's public address. It gets dropped, because nobody at home had written to the café, so there's no note.

But look at what happened on the way out. The café's own router now **does** have a note: "we just wrote to that address, so let the answer in."

![Both sides send, and each router lets the other in](images/4-hole-punching.png)
_The first packet is dropped, but it lets the reply through._

So the home laptop sends one too. To the café's router, that packet looks like a reply, and it goes through. From then on, both routers believe their own user started the conversation.

This is [**hole punching**](https://en.wikipedia.org/wiki/UDP_hole_punching). Each router is doing its job, and both sides happen to call at the same time.

The notes expire quickly, often after about 30 seconds of silence for UDP. So both sides keep sending a tiny packet now and then to keep them alive.

## Step 3: when the router is difficult

All of this assumed that the port the mirror saw is the same port the other laptop should use. On many routers it is. On some, it isn't.

![Easy routers use one port for everybody, hard ones use a new port per destination](images/5-hard-nat.png)
_The official names are endpoint-independent and endpoint-dependent mapping. I'll just say easy and hard._

A hard router picks a new port for each destination. What STUN saw was true, but only for STUN.

If one side is easy and the other is hard, there's a way around it. The hard side opens 256 ports at once. The easy side starts guessing ports at random. There are 65,536 possible ports, so that sounds hopeless. It works because of the [birthday paradox](https://en.wikipedia.org/wiki/Birthday_problem): you don't need a specific match, only any match. According to Tailscale's own numbers, 1,024 guesses succeed 98% of the time. At a polite 100 guesses a second, half of all attempts get through in under 2 seconds.

If **both** sides are hard, the odds collapse. The same effort gives about a 0.01% chance. That's when you need a relay.

## Step 4: a relay

If no direct path works, both laptops connect out to a server that passes packets between them. The standard version of this is [**TURN**](https://en.wikipedia.org/wiki/Traversal_Using_Relays_around_NAT) (Traversal Using Relays around NAT). A relay carries every byte for as long as you're connected, which costs real money, so you rarely find a free public one.

Tailscale and NetBird each built their own. Tailscale's is called [**DERP**](https://tailscale.com/kb/1232/derp-servers) (Designated Encrypted Relay for Packets), and NetBird's is simply called Relay. You might expect them to try the direct path first and use the relay only if that fails, but both use the relay right away.

![Traffic starts on the relay and moves to a direct path](images/6-relay-then-direct.png)
_You don't have to wait for the hole punching to finish._

The connection **starts** on the relay, so your SSH session works immediately. The hole punching happens in the background. When a direct path is found, usually within seconds, traffic moves over without dropping the session.

The relay also answers our earlier question. With Tailscale, it's something both laptops can already reach, so they use it to swap addresses. NetBird has a small separate service for this, called Signal. (It has nothing to do with the messenger.)

Since February 2026, Tailscale has also made [**peer relays**](https://tailscale.com/blog/peer-relays-ga) generally available. One of your own machines with a good connection can act as the relay, and it's tried before DERP.

### How often does the direct path work?

You'll see figures like "relays are needed 10 to 15% of the time" repeated a lot, usually without a source. Two figures that do have one:

- Tailscale's engineers estimated in 2020 that the techniques above give a direct connection **over 90%** of the time.
- [A 2025 study of libp2p](https://arxiv.org/abs/2510.27500), which measured over 85,000 real networks in 167 countries, found hole punching worked about **70%** of the time.

They measure different software and different users, so I don't think they contradict each other. Either way, it works more often than not, and you still need the relay.

## Who introduces them?

One thing is still missing. How did the café laptop know that `home-laptop` exists, and how can it be sure that it's talking to the right machine?

![The control server exchanges public keys, and the data goes directly](images/7-control-and-data.png)
_Like a phone book: it gives you the number, but it isn't on the call._

The tunnel itself is [**WireGuard**](https://www.wireguard.com), a small VPN protocol where every machine is known by its public key. WireGuard deliberately doesn't say how you get those keys. With 10 machines that is 90 entries to configure by hand, and to redo whenever something changes. (How the handshake works is in [How Two Strangers Agree on a Secret](/blog/how-two-strangers-agree-on-a-secret/).)

When machines connect straight to each other like this, instead of all going through one central VPN server, it's called a **mesh VPN**. Tailscale and NetBird fill in the missing part with a **control server**:

1. You log in with an account you already have, such as Google or Microsoft.
2. Your laptop makes a key pair. The private half never leaves it.
3. The control server collects the public keys and tells each device about the ones it's allowed to reach.

Your traffic doesn't pass through it. Even a relay sees only WireGuard packets it can't open.

There's one thing left to trust: that the control server hands out the right keys. A dishonest one could slip in a machine of its own. Tailscale's answer is [**Tailnet Lock**](https://tailscale.com/kb/1226/tailnet-lock), where devices you already trust must sign each new one. With NetBird, you can run the control server yourself, or give all your devices [an extra shared key](https://wiki.archlinux.org/title/Netbird) that the server never sees.

## This is what "zero trust" means

You've probably seen the term on a lot of slides. I think our two laptops explain it better.

![The castle model and the zero trust model](images/8-castle-or-checks.png)

An old office VPN is a castle. Getting through the gate is hard, but once inside you can reach everything, and so can whoever stole your laptop.

**Zero trust architecture**, or ZTA, starts from the opposite assumption: where you are on the network proves nothing. Every connection is checked, against who you are, which device you're on and what you're allowed to do. NIST, the US standards institute, wrote this up as [SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final). **ZTNA**, zero trust network access, is the name for products that apply it to remote access.

Our two laptops do this naturally. There's no "inside". Each pair of machines has its own encrypted tunnel, each knows whose key it's talking to, and the rules are enforced by the devices themselves.

Zero trust doesn't mean trusting nothing. You still trust your login provider, and mostly the control server. It means knowing exactly what you trust, and keeping that list short.

## A little about NetBird

NetBird is my favorite of the two. It's open source, and you can host all of it yourself, including the control server.

![Tailscale and NetBird compared](images/9-tailscale-netbird.png)

Tailscale is less work, because they run the control server for you. Most of its client is open source, but that server isn't. Either way, your two laptops connect in much the same way: they learn their addresses, both send at once, and use a relay when that doesn't work.

## How this compares with Airhop

[Airhop](https://github.com/areebahmeddd/airhop) is a side project of mine, an experimental offline messenger built on [bitchat](https://github.com/permissionlesstech/bitchat)'s Bluetooth protocol. When two phones are close to each other, there's no router between them, so there's no NAT to get through.

When they're far apart and have internet, Airhop doesn't try hole punching at all. Both phones call out to public relays on [Nostr](https://nostr.how/en/what-is-nostr), an open network of simple servers, and leave messages for each other there. Each message is end-to-end encrypted and then [**gift-wrapped**](https://github.com/nostr-protocol/nips/blob/master/59.md), which means it's sealed inside a second encrypted envelope signed with a throwaway key. So even though anyone can run a relay, the relay can't read the message or see who sent it. It only sees who it's for.

One idea is the same as in WireGuard: a phone is known by its public key, not by its address. But there's no control server to hand out the keys. Phones announce their own, and two people can scan each other's QR code to be sure.

## Further reading

- David Anderson, [How NAT traversal works](https://tailscale.com/blog/how-nat-traversal-works). The best article on this subject, and the source of the port-guessing numbers
- Avery Pennarun, [How Tailscale works](https://tailscale.com/blog/how-tailscale-works)
- [How NetBird works](https://docs.netbird.io/about-netbird/how-netbird-works)
- [Tailscale Peer Relays](https://tailscale.com/blog/peer-relays-ga) and [Tailnet Lock](https://tailscale.com/kb/1226/tailnet-lock)
- [The 2025 hole punching study](https://arxiv.org/abs/2510.27500)
- The standards: [STUN](https://www.rfc-editor.org/rfc/rfc8489), [TURN](https://www.rfc-editor.org/rfc/rfc8656), [ICE](https://www.rfc-editor.org/rfc/rfc8445), [QUIC](https://www.rfc-editor.org/rfc/rfc9000)
