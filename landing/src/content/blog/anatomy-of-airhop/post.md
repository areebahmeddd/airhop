A music festival, 40,000 people, one overloaded cell tower. Alice wants to tell Bob: _meet at gate 3_.

She types it and presses send. Bob is too far away for Bluetooth to reach directly. Between them, somewhere in the crowd, is a phone in the pocket of someone called Carol, whom neither of them has met.

![Alice, Carol and Bob, connected only by Bluetooth](images/1-the-scene.png)
_Carol has no idea she is about to help._

[**Airhop**](https://github.com/areebahmeddd/airhop) is a side project of mine, an experimental messenger for moments like this. Phones form a mesh over Bluetooth and pass each other's messages along, with no accounts and no servers. It's built on [bitchat](https://github.com/permissionlesstech/bitchat)'s Bluetooth protocol, so the two apps can talk to each other.

## Before Alice typed anything

Every phone running Airhop does two things at once: it advertises that it's here, and it looks for others doing the same. When two find each other, they connect.

Then each one **announces** itself, every 15 to 30 seconds. An announcement carries a name, two public keys and a signature. Neighbors pass it on, so Alice's phone has already heard of Bob, two hops away.

Bob's ID in the mesh isn't something he chose, and nobody gave it to him. It's the first 8 bytes of the [SHA-256](https://en.wikipedia.org/wiki/SHA-2) hash of his public key. So nobody can claim his ID without holding his key. No server had to vouch for anything.

There's one thing it doesn't prove: that this key belongs to the Bob she knows. For that, they scan each other's QR code once, in person.

## A handshake through a stranger

Alice's phone wants a private session with Bob's. They've never talked before, so they use [**Noise XX**](https://noiseprotocol.org), a handshake for two sides that don't have each other's keys yet (explained in [How Two Strangers Agree on a Secret](/blog/how-two-strangers-agree-on-a-secret/)). Its three messages travel through Carol's phone, which passes them on and learns nothing useful.

At the end, both phones share a secret. Airhop gets two things out of it.

![One handshake gives both session keys and a ratchet seed](images/2-seed.png)

Noise normally derives two keys, one for each direction. We ask the same function for a third, and use it to start a [**Double Ratchet**](https://en.wikipedia.org/wiki/Double_Ratchet_Algorithm), the same method the messaging app [Signal](https://signal.org) uses. Now every message gets its own key, and if one leaks, it opens only that message.

There's an easy mistake to make here. The handshake also produces a public hash, which looks like a handy shared value to start from. But everything that goes into it crossed the air. Anyone nearby could compute it and read the whole chat. The two are easy to mix up, and a chat built on the wrong one would seem to work perfectly.

## Wrapping four words

![The message inside the ratchet, the session and the packet](images/3-layers.png)

From the inside out:

1. **The ratchet** locks the text with a key that will be used once and then deleted.
2. **The session** locks that again. It also rejects anything forged before the ratchet does any work.
3. **The packet** carries what a stranger needs to pass it on: who it's for, who it's from, the time, and how many hops are left. It's padded to 256 bytes, so "ok" and "meet at gate 3" look the same size.

The packet isn't signed, and that's deliberate. The session already proves to Bob that Alice wrote it. A signature would prove it to **everybody**, forever, including people she never meant to show it to.

## Inside Carol's phone

Carol's phone receives the packet and has a few things to check.

![Carol's phone decides whether to drop, open or relay](images/4-carol-decides.png)
_All of this happens with her screen off._

- **Seen it before?** In a crowd, the same packet arrives from several directions. Her phone remembers the last 1,000 IDs and drops repeats.
- **For me?** No.
- **Hops left?** Yes. It arrived with 7, and leaves with 6. The limit is there because every extra hop makes more phones repeat the message. Airhop and bitchat both use 7, so they can pass on each other's messages under the same rule. (Why 7 is enough is in [How Far Can a Message Go?](/blog/how-far-can-a-message-go/).)

Then it **waits**, for a small random time. If 20 phones all passed it on in the same instant, they would drown each other out. With a few neighbors the wait is 10 to 40 milliseconds. In a dense crowd it is 100 to 220.

What does Carol learn, if she's curious and has modified her app? That one ID sent something to another ID, at a certain time, in a padded packet. She can't read it, and if she changes it, Bob's phone refuses it. She could throw it away. If other phones are around, they're carrying it too.

This is why our whitepaper is called [_Strangers Are Zero-Trust Peers_](https://areeb.dev/airhop-whitepaper.pdf). We don't ask Carol to be honest. We make sure it hardly matters whether she is.

## Bob's phone, and the way back

Bob's phone opens the session layer, then the ratchet, deletes the key and shows the message.

It also sends a **receipt** back the same way. Until that arrives, Alice's phone keeps the message in its outbox and tries again. Bob may receive it 3 times, but it has an ID, so he sees it once.

When the receipt arrives, she sees _delivered_.

## But what if Bob has left?

Suppose Bob has already gone home, and no phone in the crowd can hear him.

![The order in which Airhop tries paths](images/5-bob-is-gone.png)
_Cheapest and most private first._

**The mesh comes first**, even when there's internet. If Bob is 10 meters away, I see no reason to tell a server on another continent that you two are talking.

**If Alice has a connection**, and her phone knows Bob's Nostr key, the message goes out through public relays on [Nostr](https://nostr.how/en/what-is-nostr), an open network of simple servers run by many different people. The message is wrapped so that a relay can see who it's for, but not who sent it or what it says. [Tor](https://www.torproject.org) can hide her address from the relay as well, if she turns it on. (More on this in [Who Knows You Talked?](/blog/who-knows-you-talked/).)

**If there's no internet**, her phone seals the message, to one of Bob's one-time keys if it holds one, and gives copies to up to 4 phones nearby. They become **couriers**. They carry it for up to 24 hours, and may pass some of their copies on to others they meet. If any of them comes across Bob, and his phone proves it holds his key, they hand it over.

## Catching up

Now suppose Bob arrives late instead, and wants to know what was said in the public room.

There's no history on a server to download. Instead, his phone tells its neighbors what it already has, in a short summary, and they send what is missing. Every phone does this every 15 seconds. This is called **gossip sync** (more in [Staying in Sync Without Agreeing](/blog/staying-in-sync-without-agreeing/)). I find the result interesting: a room full of phones seems to have a shared memory, and no single one is in charge of it.

## What it does not do

- **IDs don't rotate.** Someone who sets up receivers around a city could follow a phone by its ID. Fixing this needs a change that bitchat and Airhop make together.
- **Someone can jam the radio.** No cryptography helps with that.
- **It needs people.** Bluetooth reaches tens of meters. A mesh with nobody in the middle is two phones that can't hear each other.

## How it all fits together

![What Airhop does for each question](images/6-the-map.png)

In a normal messaging app, a server does four jobs: it introduces people, carries their messages, vouches for who they are, and decides what came first. At the festival, there isn't one. Announcements **introduce**. Strangers **carry**. Keys **vouch**. And simple rules, which every phone can follow alone, **decide**.

None of these ideas is mine. Diffie-Hellman is from 1976, gossip from the 1980s, spray and wait from 2005, and the Double Ratchet from 2013. I like that a normal phone can now run all of them at once.

If you made it this far, thanks for reading. If you try Airhop, or spot a mistake in any of this, let me know.

## Further reading

- [Airhop on GitHub](https://github.com/areebahmeddd/airhop), and the whitepaper, [Strangers Are Zero-Trust Peers](https://areeb.dev/airhop-whitepaper.pdf)
- [bitchat](https://github.com/permissionlesstech/bitchat), whose packet format Airhop shares
- [Airlink](https://github.com/areebahmeddd/airlink), small relay boxes that join distant crowds over LoRa radio
- [NIP-17](https://github.com/nostr-protocol/nips/blob/master/17.md) and [NIP-59](https://github.com/nostr-protocol/nips/blob/master/59.md), how private messages are wrapped on Nostr
- Spyropoulos, Psounis and Raghavendra, _Spray and Wait_ (2005), the idea behind the couriers
