This is a small intro to peer-to-peer networks, meshes and distributed systems. You start with "how do two phones talk without a server?" and end up reading [a proof from 1985](https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf) about why computers can't always agree.

So let's say you're sitting across a table from a friend, and you send them a photo. It leaves your phone, goes to your router or a cell tower, travels to a data center that may be in another country, and comes all the way back to a phone one meter from yours. It takes about a second, so nobody really thinks about it.

![A photo travels to a data center and back to reach a phone one meter away](images/1-across-the-table.png)

## The four jobs of a server

Strip any messaging app down and its server does four things.

![A server introduces, carries, vouches and decides](images/2-four-jobs.png)

- **It introduces.** You know Bob's name. The server knows where Bob's phone is right now.
- **It carries.** Bob is asleep with his phone off. The server holds your message until he returns.
- **It vouches.** Bob logged in with his password, so when the server says "this is Bob", you believe it.
- **It decides.** Two people edit the same thing at once. The server saw one of them first, and that settles it.

Take the server out and all four jobs still have to be done. They move to the devices at the edges, which are slower, often asleep, and run by people you may not know.

Peer-to-peer networking, mesh networking and distributed systems are three names for parts of the same question: how do many computers get something done when none of them is in charge?

## Three shapes

![Client-server, peer-to-peer and relay mesh shapes](images/3-three-shapes.png)

**Client-server** means everyone talks to the middle. It's simple and fast, and it stops when the middle stops.

**Peer-to-peer** describes roles. Every computer can both ask and answer, and two of them can talk directly. A video call that goes straight between two laptops is peer-to-peer, even if a server helped them find each other first.

**Mesh** describes connections. In a full mesh, every device has its own link to every other one. Tailscale uses the word this way. In a relay mesh, you can only hear your neighbors, and they pass things along for you. Bluetooth meshes are this kind, and so are those built on [LoRa](https://en.wikipedia.org/wiki/LoRa), a long-range, low-power radio.

**A distributed system** is any group of computers that has to act like one. For example, a bank's database runs on many servers, and they all have to agree on your balance.

## Why this is hard

It's easy to assume that the network is reliable, fast and secure. In the 1990s, Peter Deutsch and others at Sun Microsystems listed assumptions like these as the "[fallacies of distributed computing](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing)". Without a server, they lead to five problems.

### 1. You cannot tell a lost message from a lost answer

Alice asks Bob to meet at 5. She hears nothing.

![Two failures that look identical to the sender](images/4-lost-or-lost.png)

Maybe Bob never got it. Maybe he did, and his "yes" got lost. Alice can't know, and no number of extra confirmations fixes it, because the last confirmation can always be the one that's lost. This is an old result known as the [**Two Generals' Problem**](https://en.wikipedia.org/wiki/Two_Generals%27_Problem).

The practical way out is to stop looking for certainty. Send it again, and make sending it again harmless. Give each message an ID, and have Bob ignore an ID he has seen. The message may arrive five times, but Bob sees it once. Most systems like this do it.

### 2. You cannot tell slow from dead

A computer that has crashed and a computer that's just taking its time look identical from outside. Both are silent.

All you can do is pick a timeout and guess. Too short, and you declare healthy machines dead. Too long, and everyone waits for a machine that's never coming back. There's no perfect number, so you pick one that's wrong less often.

### 3. There is no "now"

Your phone and mine disagree about the time, perhaps by a few milliseconds, perhaps by minutes. So "which message came first?" may have no answer if you ask the clocks.

In 1978, Leslie Lamport suggested looking at **cause** instead. If A caused B, then A came first. For example, if I replied to your message, yours came first, and no clock is needed. If we both wrote without seeing each other's message, there's no real order, and the system has to pick one by some rule.

### 4. Sometimes the network splits

A cable is cut, or half a crowd walks out of the hall. Now there are two groups, both alive, and neither can hear the other.

![When a network splits, either stop or keep going and merge later](images/5-split.png)

You can refuse new changes until the split heals, which keeps everyone consistent. Or you can let both sides carry on and sort out the differences later, which keeps everyone working. While the split lasts, you can't fully have both. This is the [**CAP theorem**](https://en.wikipedia.org/wiki/CAP_theorem), named after consistency, availability and partition tolerance. A partition is the split.

Which one is right depends on what a mistake would cost. Suppose you have $100 in your account, and two cash machines can't reach the bank or each other. If both keep working, you could take $100 from each, and the bank has lost money. If both stop, nobody can get cash until the connection is back.

You might expect a bank to always stop. In practice, many cash machines keep working, but only up to a limit. Eric Brewer, who came up with CAP, [uses $200 as an example](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/). The bank accepts a small loss so that its customers aren't stuck, and settles the difference later.

In a chat app, a mistake costs much less. The worst case is usually that two people see the same messages in a different order for a while, so it makes sense to keep going.

Either way, the choice has to be made in advance. Once the network has split, the two sides can't talk to each other to agree on what to do.

### 5. Some of them are lying

A server you run is on your side. A peer might be anyone.

It can claim to be Bob. It can also claim to be a thousand different people, since a new identity is just a new random number. That's called a [**Sybil attack**](https://en.wikipedia.org/wiki/Sybil_attack), and it breaks any system that works by counting heads.

This is where cryptography comes in. It can't make a stranger honest, but it can limit what a dishonest one can do.

## So is it worth it?

Without a server, each of the four jobs has to be done some other way.

![Each job, with a server and without one](images/6-who-does-it-now.png)

That's a lot of extra work, and I think a server is still the right choice for most products. But it has three weaknesses that better code can't fully fix.

**It can fail for everyone at once.** In October 2021, [one command during routine maintenance](https://engineering.fb.com/2021/10/05/networking-traffic/outage-details/) disconnected Facebook's data centers from each other. Facebook, WhatsApp and Instagram were gone for about 6 hours, and many of the engineers' own repair tools were down too, because they depended on the same network.

**It knows a lot.** Even when it can't read a word, a server can usually see who talks to whom and when. It can be hacked, sold, or ordered to hand that over.

**You have to be able to reach it.** Access Now, a digital rights group, counted at least [313 internet shutdowns in 52 countries in 2025](https://www.accessnow.org/internet-shutdowns-2025/), and 65 of them were in India. During a shutdown, or after a flood, the server can be working perfectly and still be no use to you.

So if your users are nearly always online and are fine with trusting one company, use a server. It's simpler, faster and easier to fix. Going without one makes sense when the app has to work during an outage, or when no single company should be able to read it, block it or switch it off.

That's the case I'm exploring with [Airhop](https://github.com/areebahmeddd/airhop), a side project of mine. It's an experimental offline messenger where phones pass messages along over Bluetooth. Phones introduce themselves to each other, strangers' phones carry the messages, keys prove who is who, and every phone follows the same simple rules to decide. (I follow one message through it in [Anatomy of Airhop](/blog/anatomy-of-airhop/).)

## Further reading

- [Fallacies of distributed computing](https://en.wikipedia.org/wiki/Fallacies_of_distributed_computing)
- [Two Generals' Problem](https://en.wikipedia.org/wiki/Two_Generals%27_Problem)
- Leslie Lamport, [Time, Clocks, and the Ordering of Events in a Distributed System](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) (1978)
- Eric Brewer, [CAP Twelve Years Later](https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/) (2012)
- Martin Kleppmann, [Please stop calling databases CP or AP](https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html), on what CAP does and does not say
