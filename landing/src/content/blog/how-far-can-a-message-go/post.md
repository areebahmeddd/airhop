Suppose every phone in India passed messages along over Bluetooth. Could a text get from Delhi to Mumbai with no internet, no cell towers and no company in between? Could it stay private on the way?

I think it's a tricky question, and my first guess would be "maybe, with enough phones". Radio follows a few simple formulas, though, so we can work it out on paper.

## How far two phones can reach

A radio link works like a budget. The sender puts out some power, the signal gets weaker on the way, and the receiver needs a minimum amount to make sense of it.

Radio engineers count this in [**decibels**](https://en.wikipedia.org/wiki/Decibel) (dB), which turn multiplying into adding. Losing 10 dB means a tenth of the power is left. Losing 20 dB means a hundredth. Power itself is written in [**dBm**](https://en.wikipedia.org/wiki/DBm), which is decibels compared to one milliwatt.

I'll assume a typical phone. It sends at 4 dBm, about 2.5 milliwatts, and can still understand a signal as weak as −95 dBm. That gives us 4 − (−95) = **99 dB** to spend.

In empty space, the loss depends only on distance and frequency:

```text
loss in dB = 20 log(distance in km) + 20 log(frequency in MHz) + 32.44
```

Bluetooth sits at about 2,440 MHz. Set the loss to 99 dB, solve for distance, and you get about **870 meters**.

You've probably never seen Bluetooth do that, because phones don't live in empty space. They're in pockets, behind walls and next to people. We're mostly water, and water absorbs this frequency well. Studies have measured 10 to 20 dB lost to a single body. I'll set aside 30 dB for bodies, pockets and small antennas together.

![A 99 dB budget, spent on distance and on bodies](images/1-link-budget.png)

That leaves 69 dB for distance, and the same formula now gives about **28 meters**. As a rule, every 20 dB you lose cuts the distance by 10.

## What buys more distance

The formula also shows what you can change.

**More power.** To go 10 times as far, you need 100 times the power. That's hard on a battery, and the law limits it anyway.

**A lower frequency.** At 867 MHz, the loss is 9 dB smaller than at 2,440 MHz, which is worth 2.8 times the distance. The radio wave itself doesn't fade faster at a high frequency. The antenna for it is smaller, so it catches less.

![Three frequencies, with their antenna size and loss](images/2-frequency.png)

This is also why your phone can't simply use the lowest one. A simple antenna is a quarter of a wavelength long, which is 3 cm for Bluetooth and over 5 meters for shortwave. Low frequencies also have less room for data. Bluetooth uses 2.4 GHz because the antenna is tiny, the band is wide, and nearly every country lets you use it without a license.

**Less speed.** I find this one the most interesting, because it costs no extra power. A receiver has to collect enough energy to recognize each bit. Send the bits more slowly, and each one carries more energy.

Bluetooth's basic speed is 1 million bits per second. [**LoRa**](https://en.wikipedia.org/wiki/LoRa), a radio made for small, slow messages, runs at about 1,000 bits per second on a common long-range setting. That's 1,000 times slower, which is worth 30 dB, or about 32 times the distance in empty space.

So range and speed are the same budget, spent differently. Bluetooth spends it on speed, and LoRa spends it on distance.

## Then the Earth gets in the way

Put LoRa's numbers into the formula, half a watt of power and a receiver that hears down to −132 dBm, and it says about 2,450 km. On the ground, you won't get anywhere near that, because the Earth is round.

![How far two antennas can see each other at different heights](images/3-horizon.png)

At these frequencies, radio travels in nearly straight lines. Two people holding radios at 1.5 meters lose each other behind the horizon at about 10 km, even on perfectly flat ground. With both antennas at 30 meters, it's 45 km. In a city, buildings stop you much sooner. Past a certain point, a taller pole helps more than a stronger radio.

There are exceptions. In 2023, a LoRa signal from a fishing boat off Portugal was received in the Canary Islands, 1,336 km away. Layers of air over the sea can bend radio waves past the horizon. You can't plan a network around that, though.

## Passing it along

If one phone reaches 30 meters, others can pass the message on. That's a **mesh**, and each step is a **hop**. So why not hop all the way to Mumbai?

![Delhi to Mumbai in hops of 30 meters](images/4-hops.png)

Delhi to Mumbai is about 1,150 km in a straight line, which is around **38,000 hops**.

- **Time:** at 50 milliseconds a hop, it takes about 32 minutes. That's slow, but I could live with it.
- **Luck:** if each hop works 99.9% of the time, the chance that all of them work is about 2 in 100,000,000,000,000,000. At 99.99%, it's still only 2%. Phones can retry each hop, which fixes most of this, but costs more time and more radio traffic.

Short distances work much better. Over 7 hops at 99% each, the message arrives 93% of the time, and it has covered about 200 meters.

### Are there enough phones?

Those hops need a phone every 30 meters, without a gap. [**Percolation theory**](https://en.wikipedia.org/wiki/Percolation_theory) studies when scattered things join up. If you scatter phones at random, small islands suddenly merge into one large network once each phone has about **4.5 neighbors** on average.

![Too few phones make islands, enough phones make a network](images/5-density.png)

With a 30 meter range, that means about 1,600 phones per square kilometer, all switched on and running the same app. A festival has that easily. A dense city of 10,000 people per square kilometer needs 16% of them to take part. All of India would need about 5.2 billion phones, or more than 3 for every person, and most of them would have to stand in fields and forests where nobody lives.

### Is there enough air?

Even if we had that many phones, the ones near each other would still have to share the same air. The simplest mesh works by [**flooding**](https://en.wikipedia.org/wiki/Flooding_%28computer_networking%29): everyone repeats every message once. It needs no map and copes well with people moving around, but it means that every message passes through every neighborhood.

Suppose one neighborhood can carry 100,000 useful bits per second, and each message is 256 bytes. That's about 49 messages a second, or 4.2 million a day. If people send 10 a day, the network is full at around **420,000 people**. That's the limit for the whole network, however large the area, and it's generous, because it counts each message only once per neighborhood.

Crowds can hit this kind of limit much sooner. In a [2025 study](https://eprint.iacr.org/2024/1872), researchers simulated phone meshes at protests. In one test, with 100 phones all within range of each other, flooding clogged the network and only about 30% of messages arrived. Their own method, called Amigo, sent far fewer copies and did much better, but they say that crowds of thousands are still an open problem.

You could send each message along one path instead. That helps, but someone has to know the path while everybody moves. Even then there's a ceiling. In 2000, [Gupta and Kumar](https://graphics.stanford.edu/courses/cs321-05-fall/Readings/capacity.pdf) showed that as a wireless network like this grows, each person's share of it shrinks, roughly with the square root of the number of people. Most of what your radio does is carry other people's messages.

I believe this is the main reason a worldwide Bluetooth mesh can't work. Better software can improve the constants, but it doesn't remove the limit.

## What does go further

![Five ways to move a message without the internet](images/6-compare.png)

**LoRa** covers kilometers per hop, so you need far fewer hops. You pay in speed: a 128-byte message takes 1.2 seconds to send, and many countries limit how long you may transmit each hour. It's for text, not photos.

**People** can carry messages too. A phone that carries a message on a bus at 60 km/h moves it 1,440 km in a day, with no radio at all until it arrives. This is called [**store, carry and forward**](https://en.wikipedia.org/wiki/Delay-tolerant_networking). It's slow, and you can't be sure that anyone is going the right way, but I think it's quite underrated.

In 2009, a South African company tired of its slow internet [raced it against a pigeon called Winston](https://mailman.anu.edu.au/pipermail/link/2009-September/017206.html). He flew about 80 km with a 4 GB memory card. Counting the time to copy the files, he was done in just over 2 hours. The internet line had sent about 4% by then.

**Shortwave**, from 3 to 30 MHz, [bounces off a layer](https://en.wikipedia.org/wiki/Skywave) high in the atmosphere and can cross oceans on about 20 watts. It needs a long antenna and usually a license. It's also slow. [FT8](https://en.wikipedia.org/wiki/FT8), a popular mode for weak signals, sends 77 bits every 15 seconds, so our 256-byte message would take over 6 minutes. And in the US, for example, [amateur radio rules](https://www.law.cornell.edu/cfr/text/47/97.113) forbid messages encoded to hide their meaning, so private chat isn't allowed there.

**Satellites** solve the horizon by being very high up. An iPhone 14 or newer can already text through one in a few countries. It's the best worldwide reach a phone has without a cell tower, but it isn't independent. A company runs it, and can switch it off.

## Can it still be private?

Yes, and distance has nothing to do with it. With [**end-to-end encryption**](https://en.wikipedia.org/wiki/End-to-end_encryption), only the two ends hold the keys. It makes no difference whether 1 stranger carries the message or 1,000 do. None of them can read it, and if one changes it, the other end will notice.

Two things are harder:

- **Hiding that you're talking.** A radio signal can be picked up and located by anyone close enough. Encryption hides what you said, but not that something was sent.
- **Knowing whose key it is.** At some point you have to compare keys in person, or trust someone who introduces you.

## Where Airhop and Airlink fit

[Airhop](https://github.com/areebahmeddd/airhop) is a side project of mine, an experimental offline messenger built on [bitchat](https://github.com/permissionlesstech/bitchat)'s Bluetooth protocol. Phones pass messages along for each other. It floods, and a message stops after 7 hops at most. (I follow one message all the way in [Anatomy of Airhop](/blog/anatomy-of-airhop/).)

Why 7? Going twice as far covers 4 times the area, so about 4 times as many phones have to repeat every message. At 30 meters a hop, 7 hops reach about 200 meters in every direction, which is enough for a crowd or a large building. There's nothing special about the number itself. I think it's a fair balance between reach and airtime.

To go further, it changes the method rather than adding hops. Nearby phones can carry a sealed message for up to 24 hours in case they meet the person it's for. If there's internet, messages can go through public relays on [Nostr](https://nostr.how/en/what-is-nostr), an open network of simple servers. They're end-to-end encrypted and [gift-wrapped](https://github.com/nostr-protocol/nips/blob/master/59.md), so a relay can't read them or see who sent them.

[**Airlink**](https://github.com/areebahmeddd/airlink) covers the distance in between. It's a small box that joins the Bluetooth mesh as if it were another phone, and talks to other boxes over LoRa.

![Two crowds joined by Airlink boxes over LoRa](images/7-airlink.png)

A LoRa link counts as one hop, whether it's 30 meters or 10 kilometers. Two hops go to the phones at each end, so 5 are left for LoRa. If each covers 10 km, that's 50 km, for text only. Under the limit Airlink keeps to in India, one box has room for about 65 short messages an hour. That's not much for chatting, but it's quite a lot for a village cut off by a storm.

## So, can we be truly offline?

Across a crowd or a campus, yes, with the phones we already have. Across a town or a valley, yes, with a few LoRa boxes in high places. Across the world on Bluetooth alone, no. There aren't enough phones in the right places, and there isn't enough air for everyone's messages.

When Hurricane Maria hit Puerto Rico in 2017, [about 95% of its cell sites went down](https://docs.fcc.gov/public/attachments/doc-353805a1.pdf). On a day like that, I guess most of the people you urgently need to reach are close by. Bluetooth can cover the crowd, LoRa the kilometers, and people the gaps. For anything farther, you still need a satellite or the internet.

## Further reading

- [Free-space path loss](https://en.wikipedia.org/wiki/Free-space_path_loss) and the [radio horizon](https://en.wikipedia.org/wiki/Line-of-sight_propagation), the two formulas used here
- Bluetooth SIG, [Understanding Bluetooth range](https://www.bluetooth.com/learn-about-bluetooth/key-attributes/range/)
- [Bluetooth signal strength between phones, measured](https://arxiv.org/abs/2006.06822) (2020), including the effect of pockets and bodies
- The Things Network, [the 1,336 km LoRa record](https://www.thethingsnetwork.org/article/new-lora-world-record-1336-km-830-mi)
- Dall and Christensen, [Random Geometric Graphs](https://arxiv.org/abs/cond-mat/0203026) (2002), for the 4.5 neighbors
- Gupta and Kumar, [The Capacity of Wireless Networks](https://graphics.stanford.edu/courses/cs321-05-fall/Readings/capacity.pdf) (2000)
- Inyangson and others, [Amigo: Secure Group Mesh Messaging in Realistic Protest Settings](https://eprint.iacr.org/2024/1872) (2025)
- [FT8](https://en.wikipedia.org/wiki/FT8), the [US amateur radio rule on hidden messages](https://www.law.cornell.edu/cfr/text/47/97.113), and Apple on [texting by satellite](https://support.apple.com/en-us/120930)
- [Airlink's whitepaper](https://areeb.dev/airlink-whitepaper.pdf), for the airtime numbers
