Here's what a magnet link looks like (I made this one up):

```text
magnet:?xt=urn:btih:e69c363a00b36b1567ce0d858190d3f4ae5bf7c2
```

There's no website, server or address in it, only a long number. Still, you can paste it into a BitTorrent client and, a few seconds later, you're downloading from strangers who have the file.

In 2012, The Pirate Bay [replaced most of its torrent files with links like this](https://gizmodo.com/the-pirate-bay-removes-all-of-its-torrent-links-5889119). Around the same time, somebody packed about 1.6 million of its magnet links into [a single 90 MB file](https://www.tweaktown.com/news/22597/got_90mb_spare_on_your_internet_cap_you_could_download_the_entire_pirate_bay_if_you_wanted/index.html). A site that small is quite hard to get rid of.

So who told your client where to go?

## Name the thing, not the place

A normal link names a **place**: go to this server and ask for this path. If the server moves the file, the link dies. If it swaps the file for another, you won't know.

That number in the magnet link names the **thing**. It's a hash, a fingerprint computed from the content itself. Change one byte and the fingerprint is completely different. This is called [**content addressing**](https://en.wikipedia.org/wiki/Content-addressable_storage), and [IPFS](https://ipfs.tech) (InterPlanetary File System) is built around the same idea.

This helps a lot when you're dealing with strangers. You can accept the data from anybody, because you can check it yourself. If what arrives doesn't match the fingerprint, you throw it away. You don't need to trust the source, only the math.

So content addressing answers "is this the right thing?" It doesn't answer "who has it?" For that, we need to look something up.

## Three ways to look something up

![One directory, asking everyone, and splitting the phonebook](images/1-three-ways.png)

**Keep one directory.** [Napster](https://en.wikipedia.org/wiki/Napster) did this in 1999. The files moved between users, but one central index knew who had what. It was quick, and it took one lawsuit to switch the whole thing off.

**Ask everyone.** Early [Gnutella](https://en.wikipedia.org/wiki/Gnutella) went the other way. You asked your neighbors, they asked theirs, and the question spread until someone answered. No single point could be shut down. But as more people joined, everyone spent more of their connection passing along other people's questions.

**Split the phonebook.** Tear the directory into pages and give each computer one page. Nobody holds the whole thing, and there's a rule that tells you who holds the page you need. That's a [**distributed hash table**](https://en.wikipedia.org/wiki/Distributed_hash_table), or **DHT**.

Your BitTorrent client uses the third one. So what is the rule?

## The rule: whoever is closest

Give every computer a random ID, in the same number space as the file fingerprints. Now a computer and a file can be compared directly. I like that the whole rule fits in one sentence:

> Information about a file is kept by the computers whose IDs are closest to the file's ID.

![Computers and a file placed on the same number line](images/2-same-space.png)
_Nobody assigns pages. You can work out who has yours._

"Closest" has nothing to do with geography. A computer in Mumbai and one in Oslo can be neighbors here. The most common design is [**Kademlia**](https://en.wikipedia.org/wiki/Kademlia), from 2002, and it measures distance with [XOR](https://en.wikipedia.org/wiki/Exclusive_or), short for "exclusive or": line the two IDs up in binary, and mark a 1 wherever they differ.

![XOR distance worked out for two nodes](images/3-xor.png)
_Read the result as a number. Smaller is closer._

A difference near the front counts for far more than one near the end. So "close" really means "starts with the same bits", a bit like phone numbers that share an area code. It also works the same in both directions: if I'm close to you, you're equally close to me.

## Walking there

You don't know everyone. Each computer keeps a small address book, arranged in a particular way: a few contacts in the far half of the network, a few in the nearer quarter, a few in the eighth nearer still, and so on. You know a little about distant places and a lot about your own neighborhood.

![Each node points you to one that is closer](images/4-lookup.png)
_Asking for directions, one street at a time._

To find a file, you ask the closest contacts you have. They look in their books, which are more detailed around there, and point you to someone closer. You ask them, and so on. This takes surprisingly few steps. Each one roughly halves the remaining distance, so a million computers can be crossed in about 20 steps at worst, and usually in far fewer, because each contact list lets you skip several bits at once.

For our magnet link, it goes like this:

1. Your client takes the fingerprint and asks the closest nodes (computers in the network) it knows.
2. They reply with closer nodes, and it keeps going until no one is closer.
3. Those last nodes keep a list of who is downloading that file. Your client gets the list.
4. It connects to those people directly, and leaves its own address with the nodes, so the next person can find you.

Step 4 has a small safeguard. To add an address to the list, you must return a token the node gave you a moment ago. That proves you can receive mail at that address, so nobody can sign up somebody else.

## What happens when people leave

Computers in a public network come and go all day. If the one holding your page closes its lid, the page is gone.

Kademlia deals with this through repetition. Each entry is stored on several nodes: 20 of them in IPFS. Entries expire, and whoever is offering the file must announce it again. IPFS does this every 22 hours by default.

That gets expensive if you share a lot. Someone offering 100,000 files used to need 100,000 separate walks through the network each time. In late 2025, Kubo, the main IPFS program, switched to a method called [**Provide Sweep**](https://guillaume.michel.id/posts/dht-provide-sweep/). It takes advantage of the fact that many files are stored on the same nodes. It visits each neighborhood once and drops off everything together. That cut the lookups by 97%.

Kademlia also prefers contacts it has known for longer. When its address book is full, a node keeps the contacts that have been around longest and turns new ones away. Measurements of Gnutella had shown that the longer a computer has been online, the more likely it is to stay for another hour.

## Where DHTs struggle

DHTs have real problems, and I think it's better to know them before you build on one.

- **You still need a first contact.** A new node must know at least one other. In practice that's a short list of well-known addresses shipped with the software. So there's still a small central piece, but you mostly need it the first time.
- **IDs are free.** An attacker can create thousands of nodes and place them right around one file's ID. Now they hold the page, and they can say the file doesn't exist. This is called a [**Sybil attack**](https://en.wikipedia.org/wiki/Sybil_attack), and here it's pointed at one spot.
- **Lookups are public.** The nodes you ask learn your IP address and what you're looking for.
- **Many computers can't take part fully.** Most home routers block incoming connections, so nodes behind them often can't be reached from outside. In September 2026, crawls of the IPFS network counted around 12,000 to 13,000 nodes doing the serving, for hundreds of thousands that only ask.

## When you are not looking for one thing

A DHT answers "who has this?" Sometimes the question runs the other way: "I have news, how do I tell everyone who cares?"

### Publish and subscribe

The pattern for this is [**pub/sub**](https://en.wikipedia.org/wiki/Publish%E2%80%93subscribe_pattern). You don't send to people. You publish to a topic, and whoever subscribed to it gets a copy.

![Publishing to a topic that others subscribe to](images/5-pub-sub.png)
_Alice doesn't know who is listening, and doesn't need to._

Usually a server runs the topic. Kafka, Redis and MQTT brokers all do this. [Nostr](https://nostr.how/en/what-is-nostr), an open network of simple servers called relays that anyone can run, works much the same way: you leave a filter with a relay, and it sends you whatever matches.

### Gossip

Without a server, the subscribers do it themselves by gossiping. Tell a few others. Each of them tells a few others.

![Gossip reaches everyone in a few rounds](images/6-gossip.png)
_Slow for one round, then suddenly everyone knows._

It spreads like a rumor. The number of rounds grows very slowly, even as the crowd gets huge. It also doesn't care much if some nodes fail, because there's always another path. The price is repetition: you'll hear the same news several times, so every message needs an ID, and you ignore the ones you know.

[**GossipSub**](https://arxiv.org/abs/2007.02754), from the libp2p project, is a careful version of this. Each node sends full messages to a handful of peers only, and tells a few more just the IDs of what it has seen. If someone hears of an ID they missed, they ask for it. Ethereum's validators use it to spread blocks and votes.

## Choosing

I don't think there's one best way to find things without a directory. It depends on how many nodes there are, how long they stay, and whether you want one answer or everyone's attention.

![Which approach suits which job](images/7-which-one.png)

## Why Airhop doesn't use a DHT

[Airhop](https://github.com/areebahmeddd/airhop), an experimental offline messenger and a side project of mine, has to find people too, but a DHT would be the wrong tool. It assumes that a node stays put long enough for its place in the map to be useful. In a crowd of people with Bluetooth phones, neighbors change by the minute, and keeping the map fresh would cost more than the messages. So Airhop floods: everyone passes a message on once, up to 7 hops. The limit keeps one message from using up everyone's radio time. Flooding would be wasteful across the internet. In a room, it works quite well. (I work out where it stops working in [How Far Can a Message Go?](/blog/how-far-can-a-message-go/).)

## Further reading

- Maymounkov and Mazières, [Kademlia: A Peer-to-peer Information System Based on the XOR Metric](https://pdos.csail.mit.edu/~petar/papers/maymounkov-kademlia-lncs.pdf) (2002). Short and readable
- [BEP 5](https://www.bittorrent.org/beps/bep_0005.html), the BitTorrent DHT
- [IPFS docs: Distributed Hash Tables](https://docs.ipfs.tech/concepts/dht/)
- [Provide Sweep](https://guillaume.michel.id/posts/dht-provide-sweep/), and [ProbeLab's 2026 IPFS measurements](https://discuss.ipfs.tech/t/probelab-s-notable-ipfs-performance-results-week-36-2026/20346)
- [GossipSub: Attack-Resilient Message Propagation](https://arxiv.org/abs/2007.02754)
