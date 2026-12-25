Alice works for a company in Mumbai that is hiding something. One evening she messages a journalist for the first time, on an app with end-to-end encryption. Two days later, the story is in the paper.

Nobody in between could read what she wrote. But her company may not need to read it. Knowing that she contacted that journalist two days before the story came out is enough.

Encryption protects the content of a message. Everything around it (who, when, from where, how often, how large) is called [**metadata**](https://en.wikipedia.org/wiki/Metadata), and hiding it is a separate problem, with separate tools.

## What is left to see

![An encrypted message passes through Wi-Fi and a chat server](images/1-who-sees-what.png)

Whoever runs the Wi-Fi can usually tell which service Alice is connected to, when, and roughly how much she sends. They can't see that it was for Bob.

The chat server can know more. It has to deliver the message, so it needs to know where it goes. Unless the app is designed to avoid it, the server also learns who sent it, at what time and from which IP address.

The network needs some of this to work. An envelope with no address on it can't be delivered.

## Why it matters

In 2016, [researchers at Stanford](https://pmc.ncbi.nlm.nih.gov/articles/PMC4878528/) published a study of the phone records of 823 volunteers. They had the numbers, times and lengths of calls and texts, and none of the contents.

One person had called a heart specialist, a pharmacy, and a support line for a heart monitor.

![Three calls point to a heart condition](images/2-three-calls.png)

The researchers concluded that this person had a heart condition, and public records confirmed it. Another person's calls suggested that they owned a particular type of rifle, which was confirmed too.

Metadata is also easier to work with than content. A conversation has to be read and understood. A list of who called whom can be sorted and searched by a computer, for millions of people at once.

## Keep less of it

The simplest protection is to not store it. A server can't hand over what it doesn't have.

[Signal](https://signal.org), a private messaging app, is the best-known example. In 2016, it received [a subpoena](https://signal.org/bigbrother/eastern-virginia-grand-jury/) asking for information on two phone numbers. All it could produce was when an account was created and the last day it had connected.

Signal also tries to learn less in the first place. In 2018, it introduced [**sealed sender**](https://signal.org/blog/sealed-sender/), which moves the sender's name inside the encrypted part.

![Sealed sender moves the sender's name inside the encryption](images/3-sealed-sender.png)

The server still knows where to deliver the message, and Bob's phone learns who it's from after opening it. In the same post, Signal said that IP addresses and timing were still being worked on. The connection itself comes from somewhere, and that's a job for a different layer.

## A VPN moves the trust

A common answer to "how do I hide my IP address?" is a [VPN](https://en.wikipedia.org/wiki/Virtual_private_network) (virtual private network). Alice's traffic goes through an encrypted tunnel to a company, which passes it on.

![With a VPN, one company sees both ends](images/4-vpn.png)

This does help. The Wi-Fi sees only the VPN, and the website sees the VPN's address instead of hers.

But the VPN company now sees what the Wi-Fi used to see. If it keeps records, or is forced to, both ends are in one place. For a café's Wi-Fi, that's a good trade. For Alice, it means trusting a company's promise.

(Tailscale and NetBird are a different kind, often called a mesh VPN. They connect your own machines directly to each other, and don't try to make you anonymous. I cover them in [How Two Laptops Find Each Other](/blog/how-two-laptops-find-each-other/).)

## Tor splits it up

[**Tor**](<https://en.wikipedia.org/wiki/Tor_(network)>) makes sure there's no such company. Traffic goes through three relays, out of thousands run by volunteers around the world.

![With Tor, no single relay sees both ends](images/5-tor.png)

Alice's computer wraps her traffic in three layers of encryption, and each relay removes one. The first knows who she is, but not where she's going. The last knows where the traffic is going, but not who sent it. To connect the two, somebody would have to see both ends.

I find this a beautiful idea. You don't have to trust any single relay, because none of them has the whole picture.

### When the crowd is small

Tor hides you among everyone else who is using it. That works well only if there are enough of them around you.

In December 2013, a Harvard student emailed fake bomb threats to get out of an exam, using Tor and a throwaway email service. He was found within days. According to [the court papers](https://www.npr.org/sections/thetwo-way/2013/12/18/255198081/student-is-charged-in-harvard-bomb-scare), he had connected to Tor over the university's own Wi-Fi in the hours before the emails arrived.

[Reports at the time](https://www.forbes.com/sites/runasandvik/2013/12/18/harvard-student-receives-f-for-tor-failure-while-sending-anonymous-bomb-threat/) say the network could tell who had been using Tor that morning. That's a short list. When he was questioned, he confessed. Nobody had to break Tor.

### When both ends are watched

![Traffic leaving Alice and reaching Bob has the same pattern](images/6-timing.png)
_The contents are encrypted at both ends. The rhythm is visible._

Tor is built to be fast enough for browsing, so it passes traffic along right away. Someone who can watch both Alice's connection and Bob's can compare the two and see the same bursts, a moment apart.

This is called [**traffic analysis**](https://en.wikipedia.org/wiki/Traffic_analysis), and Tor doesn't claim to stop it. The [original design paper](https://www.usenix.org/conference/13th-usenix-security-symposium/tor-second-generation-onion-router) from 2004 says so directly.

### When Tor is blocked

The list of Tor relays is public, so a government can block all of them. The answer is a **bridge**, a relay that isn't on the public list. Some bridges also disguise the traffic: obfs4 makes it look like random data, Snowflake sends it through volunteers' browsers as if it were a video call, and WebTunnel makes it look like an ordinary website.

A bridge also helps in the Harvard situation, since it makes it harder for the local network to notice Tor at all.

## Mixnets add a delay

If timing gives people away, the timing has to change. [David Chaum](https://en.wikipedia.org/wiki/David_Chaum) described how in 1981, well before the web existed. His idea is called a [**mix network**](https://en.wikipedia.org/wiki/Mix_network), or mixnet.

![A mix holds messages and releases them in another order](images/7-mix.png)

Each server on the path holds a message for a while and releases it out of order. All messages are the same size. Modern designs like [Loopix](https://www.usenix.org/system/files/conference/usenixsecurity17/sec17-piotrowska.pdf) also send dummy messages all the time, so an observer can't tell when Alice is really writing. [Nym](https://nym.com) runs a network based on that design.

It costs time and data. Loopix takes seconds to deliver a message, and the dummies use bandwidth even when nobody is talking. A few seconds is fine for a text, and painful for a web page.

I think this is the main trade-off in the whole subject. You can have two of these: strong anonymity, low delay, and little extra traffic. Researchers call it the [anonymity trilemma](https://eprint.iacr.org/2017/954).

## So which one should you use?

It depends on who you're hiding from.

- **The owner of the Wi-Fi:** a VPN is enough, if you trust the company more than the Wi-Fi.
- **The website or the service itself:** Tor. And don't log in with your real name, since no network can hide what you tell the other side.
- **Someone who can watch large parts of the internet:** a mixnet is designed for this, if you can wait.

For most people, a messaging app that stores very little is already a big improvement, and it takes no effort.

## What Airhop hides, and what it doesn't

[Airhop](https://github.com/areebahmeddd/airhop) is a side project of mine, an experimental offline messenger where phones pass messages along over Bluetooth. It has two very different situations to deal with.

**Over Bluetooth**, no server is collecting records, and an observer has to be within radio range. But the phones in between need an address to deliver to, so each packet shows the sender's ID and the recipient's. Those IDs don't change, so someone with receivers in several places could recognize a phone when it comes back.

The size gives away less. Private messages are padded, so "ok" and a full sentence look the same from outside.

**Over the internet**, private messages go through relays on [Nostr](https://nostr.how/en/what-is-nostr), an open network of simple servers. They're [gift-wrapped](https://github.com/nostr-protocol/nips/blob/master/59.md), which is close to sealed sender: the relay sees who a message is for, but not who wrote it. The time written on it is shifted by up to 15 minutes.

The relay can still see an IP address, so Airhop has Tor built in, with bridges, for anyone who wants to turn it on. If it's on and can't connect, messages wait instead of quietly going out the normal way. I believe that matters: a privacy setting that turns itself off without telling you is worse than not having one.

## Further reading

- EFF, [Why Metadata Matters](https://ssd.eff.org/module/why-metadata-matters)
- Mayer, Mutchler and Mitchell, [Evaluating the privacy properties of telephone metadata](https://pmc.ncbi.nlm.nih.gov/articles/PMC4878528/) (2016)
- Signal, [Government Communication](https://signal.org/bigbrother/), every request it has published and what it answered
- Dingledine, Mathewson and Syverson, [Tor: The Second-Generation Onion Router](https://www.usenix.org/conference/13th-usenix-security-symposium/tor-second-generation-onion-router) (2004)
- David Chaum, _Untraceable Electronic Mail, Return Addresses, and Digital Pseudonyms_ (1981)
- [The Loopix Anonymity System](https://www.usenix.org/system/files/conference/usenixsecurity17/sec17-piotrowska.pdf) (2017)
- [Anonymity Trilemma: Strong Anonymity, Low Bandwidth Overhead, Low Latency - Choose Two](https://eprint.iacr.org/2017/954) (2017)
