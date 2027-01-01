Bob is selling tea at a festival. Alice has no cash, and there's no signal.

If she had a banknote, this would take two seconds. She hands it over, she no longer has it, and Bob doesn't need to call a bank to know that.

She does have money in the bank, and a phone in her hand. Is that enough to pay him?

## Why the bank has to be online

The money in Alice's account isn't something she holds. It's a number on a list that the bank keeps.

When she taps her card, Bob's card reader asks his payment company, which asks a card network like Visa, which asks Alice's bank. The bank checks that the card is valid, that she has enough money and that nothing looks like fraud. The answer comes back the same way, usually within a few seconds.

Banks do it this way because their list is the only reliable record of what she has left. Her phone may show a balance, but she could have spent that money an hour ago, or be showing Bob a fake screen.

It also means that every step needs a connection. In July 2022, [an outage at Rogers](https://en.wikipedia.org/wiki/2022_Rogers_Communications_outage), one of Canada's largest internet providers, cut off the national debit network. Shops across Canada couldn't take debit cards, even if their own internet came from another company.

The law gives banks more reasons to check first. They have to know who their customers are, keep records and watch for money laundering. In many countries, they also have to refund a payment that the customer never approved.

Some card readers do have an offline mode, but it only moves the risk. [Square's](https://developer.squareup.com/docs/mobile-payments-sdk/ios/offline-payments), for example, can store a payment and send it once the connection is back. If the bank then says no, the shop has already handed over the goods and loses the money. For small amounts, many shops accept that, because turning every customer away would cost them more.

So bank money needs the bank, and reaching the bank takes a signal. The other option is to put the money itself on Alice's phone, the way a banknote sits in her pocket.

## Files are easy to copy

On a phone, that money would have to be data. Sending data is the easy part. The trouble is that Alice still has it afterward.

![A banknote leaves your hand, a file does not](images/1-note-and-file.png)

If a coin is a file, she can pay Bob with it, then walk over and pay Carol with the same one. This is called [**double spending**](https://en.wikipedia.org/wiki/Double-spending). Signatures don't help, because both copies are perfectly signed.

With most data, like messages or edits to a document, you can let both copies exist and merge them later. (That's the subject of [Staying in Sync Without Agreeing](/blog/staying-in-sync-without-agreeing/).) Money doesn't work like that. If two people hold the same coin, one of them has to be told no, so somebody must know which came first.

That's what the bank's list is for. The price is that the bank sees every payment you make. The three systems below try to do it with less.

## Bitcoin: everyone keeps the list

Bitcoin, described by Satoshi Nakamoto in 2008, takes the bank's list and gives everyone a copy. The list is called a **ledger**. If Alice tries to spend a coin twice, everyone can see that it's already gone.

That moves the problem. Thousands of computers now have to agree on the order of payments, and none of them is in charge. They can't take a vote, because one person could show up as a thousand computers. That's called a [**Sybil attack**](https://en.wikipedia.org/wiki/Sybil_attack).

![Blocks of payments, each one naming the block before it](images/2-chain.png)

Bitcoin counts **work** instead of heads. Computers called miners bundle new payments into a **block**, and race to solve a puzzle that takes a huge number of guesses. The winner adds the block and earns new bitcoin. Each block contains the hash of the one before it, which is why it's called a [**blockchain**](https://en.wikipedia.org/wiki/Blockchain). To rewrite an old payment, you would have to redo the work of every block since, faster than everybody else.

It works with no trusted party at all, and you pay for that. A block arrives about every 10 minutes, and people often wait for several before they accept a large payment. Every payment is public forever. And you need to be online to know what the list says.

Early on, someone did use it for food. In 2010, a programmer named Laszlo Hanyecz [paid 10,000 bitcoin for two pizzas](https://en.bitcoin.it/wiki/Laszlo_Hanyecz), worth about $41 back then. But it took a few days to find someone willing to order them for him.

## Lightning: a layer on top of Bitcoin

Bitcoin is slow because everyone has to record every payment. But if two people pay each other often, the whole world doesn't need to hear about each one.

[**Lightning**](https://en.wikipedia.org/wiki/Lightning_Network) is a second layer built on top of Bitcoin. The payments happen on the upper layer, between the people involved, and the blockchain underneath is only used to start and to settle.

![Two people lock funds, update the split many times, and settle once](images/3-channel.png)

To start, Alice and Bob lock some bitcoin into a shared account called a **channel**. That goes on the blockchain. After that, they just keep signing new versions of who owns how much. Only the last version needs to go on the blockchain, when they close the channel. If one of them tries to settle with an old version, the other can claim the whole balance as a penalty.

You don't need a channel with everyone. If Alice has one with Carol, and Carol has one with Bob, a payment can pass through. It's locked in a way that either every step happens or none does, so Carol can't keep it.

Lightning payments usually take seconds and cost very little. But the route is worked out live, and Bob normally has to be online to receive. So it's much faster, but it still needs internet.

## Ecash: a coin you can hold

The third idea is actually the oldest, which I find interesting. In 1982, 26 years before Bitcoin, David Chaum described digital cash that a bank could issue **without being able to follow it**. His company, [DigiCash](https://en.wikipedia.org/wiki/DigiCash), went bankrupt in 1998, but the idea outlived it.

Start with the simple version. A server called a **mint** signs a random number and says it's worth 8. Anyone can check the signature. When someone brings the number back, the mint pays out and adds it to its list of spent coins. The second person to bring it gets nothing.

That already stops double spending. But the mint saw the number when it signed it, so it recognizes the coin when it returns. It can tell that the coin it gave Alice came back from Bob.

### Signing without looking

Chaum's fix was the [**blind signature**](https://en.wikipedia.org/wiki/Blind_signature), and he explained it with an envelope.

![Alice hides the number, the mint signs, and Alice removes the cover](images/4-blind-signature.png)
_The mint signs through the envelope, as if it were lined with carbon paper._

Alice puts her number in an envelope lined with carbon paper. The mint signs the outside, and the signature goes through to the paper. She takes it out at home. Now she has a number with a real signature on it, and the mint has never seen that number.

In practice the envelope is math. Alice scrambles her number with a second random one, the mint signs the result, and she removes the scrambling. The signature survives.

If the mint can't see what it's signing, how does it know the coin is worth 8 and not 800? It uses a different key for each amount. The key says what the coin is worth.

## Cashu: how it works today

[**Cashu**](https://cashu.space) is an open protocol for this kind of ecash. Its coins are usually counted in bitcoin: you pay bitcoin in, the mint holds it, and you get coins for the same amount. Anyone can run a mint, and you choose which ones to use.

![A coin is minted, sent, swapped and melted](images/5-life-of-a-coin.png)

It has four operations:

1. **Mint.** You pay the mint, usually over Lightning, and get signed coins of the same value.
2. **Send.** You give the coins to somebody. A **token** is just a string of text, so it fits in a message or a QR code. The mint isn't involved.
3. **Swap.** The receiver hands the coins to the mint and gets fresh ones. The old ones are now spent, so any copy the sender kept is worthless.
4. **Melt.** You give coins back, and the mint pays a Lightning invoice for you.

Swapping is the important step. Before it, Alice and Bob both hold the same coin. After it, only Bob does.

### So does it work offline?

Partly. If Bob's phone saved the mint's public keys earlier, it can check the signature with no internet. So he knows that the coin is **real**. He can't know that it's **unspent**, because only the mint has that list.

If Alice also gave the coin to Carol, whoever reaches the mint first gets the money. Until then, Bob is trusting Alice. For tea, I guess that's fine. For a car, wait for a signal.

A whole country has run on this kind of trust. In 1970, a strike closed most of Ireland's banks for about 6 months. People [kept paying each other with checks](<https://en.wikipedia.org/wiki/Irish_bank_strikes_(1966%E2%80%931976)>) that nobody could cash until the banks reopened. Pubs and shops accepted many of them, because the owners knew their customers and had a fair idea of who was good for the money.

No clever math removes this for a plain file that can be copied. Some projects try tamper-resistant hardware, such as a card that refuses to sign twice. Then you're trusting the card.

### What you trust the mint with

A mint can't see who you paid. It can do two other things:

- **Disappear.** It holds the bitcoin behind your coins. If it shuts down or runs off, they're worth nothing.
- **Print too much.** It could sign more coins than the bitcoin it holds, and you wouldn't see it from outside.

So treat it like the cash in your pocket: a small amount, at a mint you have a reason to trust. [**Fedimint**](https://fedimint.org) reduces the risk by splitting one mint among several operators, so that no single one of them can take the money.

The privacy has limits as well. If a mint has only a few users, there aren't many people to hide among, and it can still see your IP address unless you use something like [Tor](https://www.torproject.org).

## The three together

![Bitcoin, Lightning and ecash compared](images/6-compare.png)

I see them as layers more than rivals. Bitcoin settles slowly and trusts nobody. Lightning moves it quickly. Ecash makes it private and lets you hand it over in person, in exchange for trusting a mint.

## How Airhop uses it

[Airhop](https://github.com/areebahmeddd/airhop) is a side project of mine, an offline messenger where phones pass messages along over Bluetooth. A payment is just a message with a Cashu token inside. Whatever can carry the message can carry the money, including a few hops of Bluetooth.

When it arrives with no internet, the phone checks each coin's signature against the mint's saved keys. If they all pass, the coins show up as **unconfirmed**, up to 10,000 sat for each mint. (A sat is the smallest unit of bitcoin, one hundred-millionth of it.) That cap is the most you can lose to a double spend at that mint while you're offline. Once the phone can reach the mint, it swaps them on its own.

Airhop comes with no mint of its own. You pick one, because that choice is about trust, and I don't think an app should make it for you.

So Alice can buy her tea with no signal, as long as Bob is fine with a small risk until he's back online.

## Further reading

- Satoshi Nakamoto, [Bitcoin: A Peer-to-Peer Electronic Cash System](https://bitcoin.org/bitcoin.pdf) (2008)
- Poon and Dryja, [The Bitcoin Lightning Network](https://lightning.network/lightning-network-paper.pdf) (2016)
- David Chaum, [Blind Signatures for Untraceable Payments](https://chaum.com/wp-content/uploads/2022/01/Chaum-blind-signatures.pdf) (1982). Five pages, and the source of the envelope
- [Cashu's specifications](https://github.com/cashubtc/nuts), called NUTs, and the [Cashu docs](https://docs.cashu.space)
- [Fedimint](https://fedimint.org), a mint shared by several operators
- [Cashu Card](https://cashucard.org/), an experimental tap-to-pay card that works offline
