"End-to-end encrypted" sounds like one thing. It's a small set of tools, and each one does a single job. I think a lot of the confusion comes from expecting one tool to do another tool's job.

The easiest way to see what each one does is to follow a single message. Alice is at a concert and wants to text Bob: _meet at gate 3_. On its way, the message passes through a Wi-Fi hotspot, an internet provider and the app's own server. Any of them could read it, change it, or pretend to be Alice.

We'll start with no protection at all, and add one tool for each problem that's left.

## 1. Encryption: lock the message

Alice and Bob share a secret key. Alice uses it to turn her message into noise, and Bob uses the same key to turn it back.

![Authenticated encryption locks a message and detects changes](images/1-sealed-box.png)

Hiding the message is only half of it. With older kinds of encryption, an attacker who couldn't read a message could still flip bits in it, and Bob would receive something altered without knowing.

Modern apps use [**authenticated encryption**](https://en.wikipedia.org/wiki/Authenticated_encryption), which adds a tag that only the key holder can produce. Change a single bit and Bob's phone refuses the whole thing. The two you'll see everywhere are [**AES-GCM**](https://en.wikipedia.org/wiki/Galois/Counter_Mode) and [**ChaCha20-Poly1305**](https://en.wikipedia.org/wiki/ChaCha20-Poly1305). AES (Advanced Encryption Standard) is fastest on chips with special hardware for it, and ChaCha20 is fast on everything.

There's one rule that's easy to break. Each message needs a number, called a [**nonce**](https://en.wikipedia.org/wiki/Cryptographic_nonce), that's never used twice with the same key. Repeat it, and an attacker can learn how the two messages relate, or even forge new ones. Usually it's just a counter.

**The gap:** they both need the same key. How did they get it?

## 2. Key exchange: agree on a secret in public

Alice can't simply send the key, since anyone listening would have it too. For most of history the answer was to meet in person.

In 1976, Whitfield Diffie and Martin Hellman [published a way to agree on a secret](https://en.wikipedia.org/wiki/Diffie%E2%80%93Hellman_key_exchange) while everybody is listening. Here it is with tiny numbers:

![Diffie-Hellman with small numbers](images/2-diffie-hellman.png)
_You can check this one on a calculator._

Each side picks a secret, does some math that's easy forward and very hard backward, and sends the result. Combine your own secret with what the other side sent, and you both land on the same number. I find it surprising that this can be done in public at all. A listener has seen 8 and 19, and is stuck.

The part you keep is your **private key**, and the part you send is your **public key**. They're made together, as a **key pair**. Anyone may have the public one. The private one never leaves your device.

With numbers this small you could try every option in a second. Real apps use [**X25519**](https://en.wikipedia.org/wiki/Curve25519), which does the same dance with points on a curve instead of small numbers. A public key is only 32 bytes, and trying every option isn't something anyone will finish.

**The gap:** the result is a raw number. It's secret, but it isn't yet a good key.

## 3. Key derivation: turn one secret into many keys

It's a bad habit to use one key for several purposes. You want one for Alice to Bob, another for Bob to Alice, and more for later. And the raw output of a key exchange isn't evenly random, which encryption expects.

![HKDF turns one secret into several independent keys](images/3-one-secret-many-keys.png)

A **key derivation function** fixes both. [**HKDF**](https://en.wikipedia.org/wiki/HKDF) (HMAC-based Key Derivation Function) is the common one. [HMAC](https://en.wikipedia.org/wiki/HMAC), short for Hash-based Message Authentication Code, is a way of mixing a key into a hash (tool 5). You put in the secret and a label, and out comes a clean key. Change the label and you get a completely unrelated key. It's probably the least famous of the five, but almost every encrypted app uses it.

It can't add strength. If the secret going in was weak, the keys coming out are weak too. That's why passwords need a different kind of function, such as [**Argon2**](https://en.wikipedia.org/wiki/Argon2), which is slow on purpose so that guessing is expensive. Each password also gets a [**salt**](https://en.wikipedia.org/wiki/Salt_%28cryptography%29), a random value that's mixed in and stored next to the result. Without it, two people with the same password would have the same result, and one list of precomputed guesses would work against everyone.

**The gap:** all of this works, but Alice may still be talking to the wrong person.

## 4. Signatures: prove who is speaking

Key exchange protects against someone who listens. It does nothing against someone who steps in.

![A person in the middle runs two separate key exchanges](images/4-mallory.png)

Imagine that an attacker, Mallory, agrees on one secret with Alice and another with Bob, and then passes messages along, reading as she goes. Neither of them sees an error.

What's missing is proof of identity. Alice needs to attach something to her key that only she could have made.

![Signing with a private key and checking with a public key](images/5-signature.png)

A **digital signature** is made with a private key and checked with the matching public one. If it checks out, that key signed exactly this message, and nothing was changed since. [**Ed25519**](https://en.wikipedia.org/wiki/EdDSA) is the usual choice today. A signature is 64 bytes and quick to verify.

You may have heard that signing is "encrypting with your private key". It's a tempting shortcut, but it isn't quite right for modern signatures. They don't hide anything, and nothing gets decrypted.

**The gap:** the signature proves that a **key** wrote this. Is it Alice's key?

## 5. Hashing: a fingerprint you can compare

At some point, a human has to be involved. Alice and Bob can compare keys when they meet, but nobody wants to read out 64 random characters.

A **hash function** takes any amount of data and gives back a short, fixed-size fingerprint. The same input always gives the same output. Change anything and the output changes completely. You can't work backward from it, and nobody knows how to find two inputs that match. [**SHA-256**](https://en.wikipedia.org/wiki/SHA-2) (Secure Hash Algorithm, 256 bits) is the one you'll meet most.

So the app hashes both keys and shows the result as something people can handle: the safety number in [Signal](https://signal.org) (a private messaging app), a QR code, or a few words to read aloud. If both phones show the same thing, there's no Mallory.

Hashes turn up in all sorts of other places too. They check downloads, name files, detect duplicate messages, and sit inside both HKDF and signatures.

One caution: a hash isn't encryption. If the input is guessable, someone can hash every guess and compare. A hashed phone number isn't a hidden phone number, because there are only so many of them.

## All five together

![The five tools in the order an app uses them](images/6-all-five.png)
_On a phone, all of this takes a few milliseconds._

This is the order an app uses them, which is roughly the reverse of how we needed them. Signal, WhatsApp, WireGuard and the padlock in your browser are all arrangements of these five. They differ in when keys are made, how long they live, and how you learn whose key is whose. (I compare WireGuard and Signal in [How Two Strangers Agree on a Secret](/blog/how-two-strangers-agree-on-a-secret/).)

![What each tool gives you and what it does not](images/7-cheat-sheet.png)

## What a quantum computer would change

A large enough quantum computer would break some of these and barely touch the others.

- **Key exchange and signatures** built on curves, such as X25519 and Ed25519, would fall. So would RSA.
- **Encryption and hashing** would hold. With 256-bit keys, there's plenty of margin.

No such machine exists today. But a patient attacker can record your encrypted traffic now and open it when one arrives. This is called "[harvest now, decrypt later](https://en.wikipedia.org/wiki/Harvest_now,_decrypt_later)", and it's why key exchange needed fixing first. The replacement is [**ML-KEM**](https://en.wikipedia.org/wiki/ML-KEM) (Module-Lattice Key Encapsulation Mechanism), which NIST standardized in 2024. Apps run it **together with** X25519 and mix the two results, so an attacker has to break both.

This is already the normal case on the web. By late 2026, more than 70% of the human web traffic that Cloudflare sees used this kind of hybrid key exchange. If your browser is up to date, you've been using it without noticing.

## Please do not write your own

Use a library that experts have reviewed, such as [noble](https://paulmillr.com/noble/) for JavaScript, which has been through several independent audits. It's what I use in [Airhop](https://github.com/areebahmeddd/airhop), an experimental offline messenger and a side project of mine. Correct-looking crypto code can leak a key through how long it takes to run, and no test you write will tell you.

Sony is a good example. The PlayStation 3 only ran software signed with Sony's private key, using a kind of signature that needs a fresh random number every time. Sony [used the same number again and again](https://en.wikipedia.org/wiki/Elliptic_Curve_Digital_Signature_Algorithm). In 2010, a group of hackers showed that two such signatures and some school algebra were enough to work out the private key. The signature scheme itself was fine, but Sony used it the wrong way.

## Further reading

- Nick Sullivan, [A relatively easy to understand primer on elliptic curve cryptography](https://blog.cloudflare.com/a-relatively-easy-to-understand-primer-on-elliptic-curve-cryptography/)
- [HKDF, RFC 5869](https://www.rfc-editor.org/rfc/rfc5869), and [ML-KEM, FIPS 203](https://csrc.nist.gov/pubs/fips/203/final)
- [Cloudflare Radar: post-quantum adoption](https://radar.cloudflare.com/post-quantum)
- Latacora, [Cryptographic right answers, post-quantum edition](https://www.latacora.com/blog/post-quantum-cryptographic-right-answers/)
