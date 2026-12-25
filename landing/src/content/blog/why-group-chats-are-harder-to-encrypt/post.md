Between two people, encrypted chat is mostly solved. [Signal](https://signal.org) (a private messaging app) gives every message its own key and keeps mixing in fresh ones, so the chat becomes safe again even after a key is stolen. That's often called healing. (I explain how it works in [How Two Strangers Agree on a Secret](/blog/how-two-strangers-agree-on-a-secret/).)

A group of 50 looks like the same problem, only bigger. The difference is that a group has a **membership**, and it changes. People join, leave, lose their phones and get removed after an argument. Each time, the answer to "who can read this?" has to change with it, on 50 phones that aren't all online.

There are four common ways to handle this, and each fixes a problem in the one before.

## 1. Send it 49 times

The simplest way needs nothing new. Alice already has a private chat with each member, so her phone encrypts the message 49 times and sends 49 envelopes.

![Alice encrypts the same message once per member](images/1-pairwise.png)

This is how Signal's groups worked when it was still called [TextSecure](https://en.wikipedia.org/wiki/TextSecure). Every copy gets the full protection of a private chat, and removing Dave is easy: stop sending him copies.

For a short text to 10 people, it's fine. For a 5 MB video to 500 people, it isn't. (Apps do send media once and share only its key this way, which helps a lot.) Even so, the sender's phone does work for every member, for every single "ok".

## 2. One key for everyone

The opposite extreme: the group has one key, and everybody holds it. Encrypt once, and all of them can read it.

It's cheap and easy to reason about. The weakness is just as clear. One leaked key opens the whole group's messages until somebody changes it, and the key doesn't heal by itself.

## 3. Sender keys: the practical middle

WhatsApp uses something in between. Each member has their own key **for sending**, and hands it to the others once, through the private chats.

![Sender keys are distributed once and then used for every message](images/2-sender-keys.png)

From then on, Alice encrypts each message once and the server makes the copies. Her key moves forward after every message and the old one is deleted, so old messages stay safe if it leaks.

What it gives up is healing. No fresh secrets are mixed in, so someone who steals a sender key can follow that person's messages until the key is replaced. And it gets expensive at one moment.

### Someone leaves

![Removing one person means everyone needs a new sender key](images/3-someone-leaves.png)

Dave has a copy of every member's key. To lock him out, each of the 49 who remain has to make a new one and send it privately to the other 48. In practice each phone does this the next time its owner writes something, so the work is spread out. But it grows with the **square** of the group. At 50 people it's a couple of thousand envelopes. At 1,000 it's about a million.

## 4. MLS: a tree instead of a list

In 2023, the IETF (Internet Engineering Task Force) published [**Messaging Layer Security**](https://en.wikipedia.org/wiki/Messaging_Layer_Security), or **MLS**, a standard designed for this exact problem. Its main idea is to stop treating the group as a flat list.

![A binary tree with members at the leaves and the group key at the top](images/4-tree.png)
_Each person knows the keys on the path from their own leaf up to the top, and no others._

Members sit at the leaves of a tree. Every branching point has a key known only to the people below it, and the one at the top gives the whole group its secret.

When Carol wants a fresh key, she replaces the ones on her path to the top, which is 3 keys in a group of 8. Each new key is encrypted for the other half of its branch, so everyone who should be able to learn it can. In a group of 1,000, the path is about 10 steps long instead of 1,000.

Removing someone works the same way: replace everything they knew. And every such update also heals the group, just like it does between two people.

The savings shrink when a tree gets untidy. Removing people leaves blank spots that cost extra until someone fills them in. Still, it's a large improvement, and it's spreading:

- [**RCS**](https://en.wikipedia.org/wiki/Rich_Communication_Services) (Rich Communication Services), the successor to SMS, adopted MLS. Encrypted texts between iPhone and Android became available in May 2026, marked as beta.
- [**Discord**](https://discord.com/blog/meet-dave-e2ee-for-audio-video) uses it for voice and video calls.
- [**White Noise**](https://www.whitenoise.chat), built on a protocol called [**Marmot**](https://github.com/marmot-protocol/marmot), runs MLS groups over [Nostr](https://nostr.how/en/what-is-nostr), an open network of independent servers called relays, with no company in the middle.

![Four approaches compared](images/5-compare.png)

## The part encryption cannot fix

In MLS, each change to the group moves it to a new **epoch**, numbered one after the other. Everyone needs to be in the same epoch to read each other.

What if two people make a change at the same moment?

![Two members create different versions of epoch 8](images/6-two-commits.png)
_Both are valid, and both are signed by a real member. Only one can be next._

Alice adds Finn. At the same moment, Bob removes Dave. Both produce an epoch 8, and they're different. If half the group accepts one and half accepts the other, the group has split in two, and the halves can't read each other.

I like that the MLS designers are open about this. The [architecture document](https://www.rfc-editor.org/rfc/rfc9750) says that members must agree on the order of changes, and describes two ways to get there. Either the server puts them in order, which is easy if you have one. Or members apply a shared rule afterward to choose a winner, which is slower and needs care.

With a central server, the first option is almost free. Marmot doesn't have one, since messages go through several independent relays that may show them in different orders. So a large part of its specification is about the second: how every client reaches the same branch from the same messages, whatever order they arrived in.

By now, I think this is more of an **agreement** problem than a cryptography one. (There's more on agreement in [Staying in Sync Without Agreeing](/blog/staying-in-sync-without-agreeing/).)

### And who is allowed to change the list?

There's another side to the same question. In 2017, [researchers studied group chats](https://eprint.iacr.org/2017/713) in Signal, WhatsApp and Threema. They found that in WhatsApp, someone in control of the server could add a member to a group. The encryption wasn't broken. It just included one extra person. The phones do show that somebody joined, but you have to notice.

It can also happen by accident. In March 2025, senior US officials were planning a military strike in a Signal group, and [a journalist had been added by mistake](https://www.cnn.com/interactive/2025/03/politics/yemen-war-plans-signal-chat-annotated-dg/). He could read everything, and the encryption worked perfectly the whole time.

So when you look at an encrypted group, ask who controls the list of members, and whether you would see it change. I believe that matters at least as much as the cipher. (What an outsider can still see is a separate question, covered in [Who Knows You Talked?](/blog/who-knows-you-talked/).)

## So which one should you pick?

It depends on the size of the group, and on whether you have a server to put changes in order.

- **A small group:** encrypt for each person separately. It's the simplest to get right, and it heals.
- **A large group with a server:** MLS. Sender keys are simpler, if you can live without healing.
- **No server, and a network that can split:** one shared key, changed whenever someone leaves.

## Why Airhop uses a simple shared key

[Airhop](https://github.com/areebahmeddd/airhop) is a side project of mine, an experimental offline messenger where phones pass messages along over Bluetooth. Its private groups hold up to 64 people, with one key for the group. After reading about MLS, I guess that looks like a step backward.

The reason is the mesh. A crowd of phones can split in two when people walk to opposite ends of a field, and each half carries on alone, maybe for hours. MLS needs one agreed order of changes, and a split crowd can't provide one.

Here's what we do instead:

- An admin signs the member list and the key, and each phone checks that signature.
- Each message is also signed by its author, so one member can't pretend to be another, even though all of them hold the same key.
- Removing someone means a new key, sent only to the people who stay.
- If two admins make a change at once, every phone picks the same winner by a fixed rule: the key that sorts first. It's arbitrary, but everyone lands on the same answer without asking.

This has a cost: a leaked group key exposes the group until the key is changed. For a group whose members are usually online, MLS is the better choice.

## Further reading

- Signal, [Private Group Messaging](https://signal.org/blog/private-groups/) (2014), on the pairwise approach
- [More is Less: On the End-to-End Security of Group Chats in Signal, WhatsApp, and Threema](https://eprint.iacr.org/2017/713) (2017)
- [Formal Analysis of Multi-Device Group Messaging in WhatsApp](https://eprint.iacr.org/2025/794) (2025)
- MLS: [the protocol, RFC 9420](https://www.rfc-editor.org/rfc/rfc9420) and [the architecture, RFC 9750](https://www.rfc-editor.org/rfc/rfc9750). Section 5.2 of the second covers ordering
- [The Marmot protocol](https://github.com/marmot-protocol/marmot)
- EFF, [End-to-End Encrypted RCS Comes to Apple and Android Chats](https://www.eff.org/deeplinks/2026/05/victory-end-end-encrypted-rcs-comes-apple-and-android-chats), and Discord, [Meet DAVE](https://discord.com/blog/meet-dave-e2ee-for-audio-video)
