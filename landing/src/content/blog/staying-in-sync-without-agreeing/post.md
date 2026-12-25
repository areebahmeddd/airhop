Two pieces of software that many of us use every day have opposite opinions about agreement.

**Kubernetes** keeps the state of a cluster in a small database called [**etcd**](https://etcd.io). Before any change counts, a majority of etcd's servers must confirm it. If they can't, nothing changes.

**Git** lets you commit on a plane with no internet, without asking anyone. Conflicts come later, when you merge.

When the network splits, etcd stays consistent and Git stays available. The [**CAP theorem**](https://en.wikipedia.org/wiki/CAP_theorem) says you can't fully have both during a split, so each one picked a side. I think both are right for what they do.

The choice matters even for very short splits. In October 2018, a connection between two parts of GitHub's network [dropped for 43 seconds](https://github.blog/news-insights/company-news/oct21-post-incident-analysis/). The system switched over on its own, and by the time engineers stepped in, the databases on the two US coasts each had changes that the other didn't. GitHub decided that correct data mattered more than a quick recovery, and the site was degraded for 24 hours and 11 minutes.

## Why agreeing is hard

A few computers want to agree on one value. Messages can be slow, and one computer might crash.

In 1985, Fischer, Lynch and Paterson proved that there's a limit. If messages can take any amount of time, and even one computer may stop, then **no fixed procedure can guarantee that the group always reaches a decision**. The result is known as [**FLP**](https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf), after their initials.

The reason is simple: from outside, you can't tell a crashed computer from a slow one. So there can always be an unlucky run in which the group keeps waiting.

FLP doesn't say agreement is impossible. It says you can't have a guarantee for every case. Real systems accept a small compromise: they'll **never** decide two different things, and they'll **almost always** decide quickly.

## Raft: elect someone, and count

[**Raft**](https://raft.github.io) was published in 2014 with an unusual goal that I really like: to be easy to understand. It has the same strength as [**Paxos**](https://en.wikipedia.org/wiki/Paxos_%28computer_science%29), the older and famously confusing algorithm. etcd uses it, and so do many others.

The idea is that agreeing is easy if someone is in charge, so choose someone.

![A leader writes to its followers and waits for a majority](images/1-raft-write.png)
_The slow server catches up later. Nobody waits for it._

1. The servers elect a **leader**. All changes go through it.
2. The leader writes each change into a numbered log and sends it to the others.
3. Once a **majority** has written it down, it's final. The leader confirms it to you.
4. The leader keeps sending small heartbeats. In etcd, that's every 100 milliseconds by default.
5. If the heartbeats stop for about a second, somebody else stands for election.

What if everyone stands at once and the votes are split? Each server waits a slightly different, random time before trying. One of them usually wakes up first and wins. I find it interesting that such a small bit of randomness is how Raft lives with FLP in practice.

### Why a majority?

![Any two majorities have at least one server in common](images/2-overlap.png)

Any two majorities overlap. So when a new leader is elected, at least one of its voters has seen every change that was ever confirmed, and Raft's voting rules only allow a leader whose log is up to date. Confirmed changes survive.

It also explains why you run 3 or 5 servers, and not 4 or 6. Five servers can lose 2 and keep going. Six need 4 for a majority, so they can also lose only 2. The extra machine buys nothing and adds one more thing to break.

And it explains the price. If a network split leaves you on the smaller side, you stop. You aren't allowed to change anything until you're back with the others.

(Other names you may come across: **Viewstamped Replication** and **Zab**, which ZooKeeper uses, are close relatives. All of them assume servers may crash but don't lie. If some may be malicious, you need the [**Byzantine**](https://en.wikipedia.org/wiki/Byzantine_fault) kind, which takes more servers and more messages.)

## Git: work now, merge later

Now the opposite. Every copy of a Git repository is complete, and it can move forward alone.

![Two people commit separately and merge](images/3-git.png)

It works because each commit names its parent by hash. When two histories meet, Git can see where they split and what each side did since. If the changes are in different places, it combines them. If both changed the same line, it stops and asks you.

So Git moves the disagreement to a later time, and hands it to a person. For code, I think that's right, because only a person knows what was meant.

But you can't ask people to resolve a conflict each time they like a photo.

## CRDTs: merges that cannot conflict

What if the data was shaped so that merging always works, with nobody deciding?

Take a counter for likes. If two phones each store "5", add one and store "6", then merging gives 6, and one like is lost. Now have each phone count **only its own**.

![A counter where each phone counts its own additions](images/4-crdt-counter.png)

To merge, keep the bigger number for each phone. Here Alice added 3 and Bob added 2. Merge in any order, merge twice, merge through a third phone, and everyone ends at 5.

Data built this way is called a [**CRDT**](https://crdt.tech), a conflict-free replicated data type. The rule is that merging must not care about order, grouping or repeats. In exchange, any two copies that have seen the same changes are identical, and nobody ever had to vote. There are CRDTs for sets, lists and whole documents, and libraries like [**Yjs**](https://yjs.dev) and [**Automerge**](https://automerge.org) use them for editing text together.

They have limits:

- **"No conflict" doesn't mean "what you wanted".** Two people rewrite the same sentence, and the merge keeps both, tangled. At least everyone sees the same mess.
- **"Last write wins" loses the other write**, and trusts clocks to say which was last.
- **Deleting is awkward.** If you simply remove something, a copy that hasn't heard will bring it back. You have to keep a marker that says "this was deleted", and these markers pile up.

Deleting in a system with many copies is always a **request**. [**Willow**](https://willowprotocol.org), a newer sync protocol, helps with the pile: writing something new at a path removes everything under it. But even there, no protocol can make someone else's device forget. If you hand a copy to a stranger, they have a copy.

## Finding out what is missing

Merging is settled. There's still a practical question: two devices meet, each with 10,000 messages, and nearly all of them are the same. How do they find the few that differ, without sending the whole list?

This is **set reconciliation**. When devices do it again and again with whichever neighbors they have, it's often called **gossip sync**, or anti-entropy.

![One phone sends a summary and the other fills the gaps](images/5-gossip-sync.png)

There are two popular ways to make that summary small.

**Send a compact filter.** A [Bloom filter](https://en.wikipedia.org/wiki/Bloom_filter), or its smaller cousin the Golomb-coded set, squeezes a list of IDs into roughly one byte per item. It's allowed to be wrong occasionally, and may say "I have that" when it doesn't. That's fine if you try again later.

**Compare fingerprints of ranges.** "My messages from January hash to X." If yours match, skip January. If not, cut it in half and compare again. You home in on the differences quickly. This is [**range-based set reconciliation**](https://arxiv.org/abs/2212.13567), and Willow and some relays on [Nostr](https://nostr.how/en/what-is-nostr), an open messaging network, use it.

Don't confuse this with plain gossip, where each device passes a new message on to a few others. That spreads news **as it happens**. Gossip sync repairs **what was missed**. A good system uses both: the first for speed, the second for holes.

## Which one do you need?

Ask one question: **what happens if two people act at the same time, without knowing about each other?**

![When to agree first and when to merge later](images/6-which.png)

If both actions can stand, merge later. You get something that works offline and never blocks. If one of them must be refused, as with the last seat on a flight, no clever data structure will save you. Someone has to go first, and that means a vote, or a single place that decides.

I think most real products need both, for different data.

## How this plays out in Airhop

[Airhop](https://github.com/areebahmeddd/airhop) is a side project of mine, an experimental offline messenger where phones pass messages along over Bluetooth. A mesh of phones can't hold a vote. People wander off, and there's never a "majority" to count, because nobody knows how many people there are. So almost everything in Airhop is the merging kind.

- **Messages** are a growing set. Every 15 seconds, a phone sends each neighbor a filter of at most 400 bytes, and gets back what it's missing. Someone who walks in late catches up.
- **Notice board posts** expire after a week at most, which keeps old markers from piling up. Only the author can remove one early, with a signed note that spreads the same way.
- **Groups** choose between two competing changes with a fixed rule: the group key that sorts first wins, so every phone picks the same one.

There's one exception, and it's **money**. Airhop can pass digital cash between phones with no internet, using a system called [Cashu](https://cashu.space). (I explain it in [How to Pay Someone With No Internet](/blog/how-to-pay-someone-with-no-internet/).) Nothing in the mesh can stop someone from sending the same coin to two people. That's the last seat on the plane again: one of them must be told no. Only the mint that issued the coin can do that, once someone is back online. Until then, the app limits how much you can accept.

## Further reading

- Fischer, Lynch and Paterson, [Impossibility of Distributed Consensus with One Faulty Process](https://groups.csail.mit.edu/tds/papers/Lynch/jacm85.pdf) (1985)
- Ongaro and Ousterhout, [In Search of an Understandable Consensus Algorithm](https://raft.github.io/raft.pdf), and the [Raft visualization](https://raft.github.io)
- [etcd FAQ](https://etcd.io/docs/v3.6/faq/), on cluster size and failures
- [crdt.tech](https://crdt.tech), a good starting point for CRDTs
- Aljoscha Meyer, [Range-Based Set Reconciliation](https://arxiv.org/abs/2212.13567)
- [The Willow data model](https://willowprotocol.org/specs/data-model/index.html). Worth reading for the writing alone
