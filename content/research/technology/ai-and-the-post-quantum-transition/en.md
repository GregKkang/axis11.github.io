---
title: "AI Is Accelerating the Post-Quantum Transition. Is a New IT Spending Cycle Beginning?"
date: 2026-12-07
summary: "After reports that AI models found mathematical weaknesses in widely used cryptography, several firms moved their post-quantum migration targets to 2027. There is no public evidence that a deployed cipher has been broken. The spending case rests on migration deadlines and the risk that data harvested today could be decrypted later."
tags: [pqc, cryptography, cybersecurity, quantum, it-spending]
draft: false
---

*AI-assisted mathematical research is bringing cryptographic migration schedules into focus—and raising the question of who will pay for the transition.*

Cryptographic security became a market-moving theme last week. Reports suggested that AI had found a new mathematical route to undermining cryptography now in use. On 3 December, Cloudflare moved its target for completing the migration to post-quantum cryptography (PQC) from 2029 to 2027. After the close on 5 December, OpenAI and Anthropic said they would finish migrating their own systems by the first half of 2027.

Investors faced the possibility that AI-assisted mathematical advances could bring cryptographic risks forward, before sufficiently powerful quantum computers arrive. Cybersecurity and quantum-computing shares rose sharply, while crypto-linked shares fell.

This note traces the announcements, separates public findings from undisclosed claims, and examines how faster migration could translate into IT spending. All event dates are US dates.

## 1. What the market was reacting to

| Date | Confirmed | What it does and does not tell the market |
|---|---|---|
| 30 November | Anthropic published four lattice-related papers with Lean 4 formalisations. The repository states that an internal research model found the results. [Research repository](https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/README.md) | A public instance of AI contributing to cryptographic research. |
| 1 December | The UK's NCSC assessed that the theoretical quantum attack in the published work would require enormous resources and poses no practical threat to deployed ML-KEM and ML-DSA. It kept its existing migration guidance. [NCSC statement](https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research.pdf) | A large gap separates a new theoretical result from an attack in a deployed environment. |
| 2 December | The White House ONCD, the NSA and CISA said US AI companies had reported findings affecting some cryptography now in use. The government assessment was that there is no immediate, broad threat. The NSA advised national security systems to accelerate their migration immediately. [US government statement](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [NSA advisory](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) | A government recommendation with a defined scope. Private-sector spending is a separate question. |
| 2 December | Nine companies — Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI and Oracle — signed a joint statement supporting the PQC transition. [Joint statement](https://openai.com/index/joint-statement-post-quantum-cryptography/) | A broad statement of support. It contains no company-level spending or completion dates. |
| 3 December | Cloudflare brought its completion target forward from 2029 to 2027, citing its own risk analysis and the NSA announcement. [Cloudflare update](https://blog.cloudflare.com/pq-is-still-safe/) · [Project Quantum Leap](https://blog.cloudflare.com/project-quantum-leap/) | A public case of a migration schedule actually changing. |
| 5 December | OpenAI and Anthropic each said that, while testing unreleased models, they had found mathematical weaknesses in some of the cryptography that protects the internet. Both restricted access and withheld their methods and the exact timeline of the discoveries. Both said the findings do not affect the NIST PQC standards and are separate from the research published on 30 November. Their own systems are to be migrated by the first half of 2027, with critical systems earlier. [Joint statement](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [WSJ report](https://www.wsj.com/tech/ai/anthropic-and-openai-lock-down-cryptographic-research-after-fresh-findings-9b53f95a) | The statement came after Friday's close. Any account of that week's share prices has to keep the sequence straight. |

Cloudflare's chief executive, Matthew Prince, said he had been briefed in advance and that the matter was serious but that he could not yet disclose details. The US government likewise confirmed that AI companies had made findings affecting the security of some cryptography in use, while holding that no immediate, broad threat had materialised. [Fortune interview with Prince](https://fortune.com/2026/12/03/cloudflare-ceo-matthew-prince-ai-encryption-threat/) · [Joint statement](https://openai.com/index/joint-statement-recent-advances-cryptography/)

## 2. What the companies disclosed—and what remains unknown

The 5 December joint statement made five central claims:

- Each company independently found vulnerabilities in existing cryptography while testing unreleased AI models.
- The vulnerabilities are not implementation bugs. They lie in the mathematical principles the schemes rest on.
- The findings do not affect NIST's current post-quantum standards.
- The methods and detailed results are not being published.
- Migration of their own systems, previously planned for years out, will be completed by the first half of 2027.

The statement did not identify the affected schemes, the security properties at risk, whether the methods work on ordinary computers, or their computational cost. Those details cannot be assessed independently from the public disclosure. The distinction between the companies’ claims and a publicly demonstrated attack matters throughout this note.

## 3. Which parts of today’s cryptography are exposed

When someone banks online, two separate things happen between the browser and the bank's server. First, the browser establishes that the site is the bank's and not an impostor. Second, passwords, account numbers and transaction details are encrypted so that nobody else can read them. For that, the browser and the server create a secret key known only to them. With that key in place, intercepted data is unreadable.

What quantum computing threatens first is not the encryption of the data itself but the two other jobs: proving who the other party is, and establishing the shared secret key. The public-key cryptography widely used for both could be broken by a sufficiently powerful quantum computer.

| Scheme | Underlying mathematics | Role in practice |
|---|---|---|
| RSA | Problems related to factoring large integers | Signatures; key transport in some legacy systems |
| ECC | The elliptic-curve discrete logarithm problem | ECDH-type key agreement, ECDSA-type signatures |
| ML-KEM | Module lattice problems | Key encapsulation, by which two systems establish a shared secret. Signatures are handled by separate algorithms |
| ML-DSA | Module lattice problems | Digital signatures for certificates, software distribution and similar uses |
| SLH-DSA | Security properties of hash functions | Stateless signatures resting on different mathematics from lattices. Signatures can be large, so the cost is assessed case by case |

No publicly known classical method can solve the underlying problems in properly configured RSA and ECC at deployed security levels within a practical time. A sufficiently powerful quantum computer could do so. Last week’s disclosures raised the possibility that AI-assisted research could uncover shortcuts before such a machine exists.

## 4. What post-quantum cryptography is

**Post-quantum cryptography (PQC)** is cryptography designed to resist even a future high-performance quantum computer, and it runs on ordinary computers. It is best understood as a scheme built to withstand the attacks known today from both classical and quantum machines.

![How RSA, ECC and PQC compare in their roles](charts/pqc-map-en.png)

*Figure 1. The jobs cryptography performs stay the same. The mathematics underneath them changes.*

The intuition behind lattice-based cryptography is useful here. The leading form of post-quantum cryptography is lattice-based. A lattice is an arrangement of points following a regular rule, like a grid. If the points sit exactly on the rule, the rule is easy to recover. Even if some are nudged slightly out of place, a simple picture still gives it away. But once hundreds of variables are entangled with one another and small errors are added deliberately, recovering the rule or the hidden values becomes very hard.

![Lattice points and a point displaced by noise](charts/lattice-en.png)

*Figure 2. In low dimensions the rule is visible. As the dimension rises and noise is added, recovering the hidden value becomes hard.*

ML-KEM exploits that property. Constructing the ciphertext is comparatively easy; recovering the hidden secret from the public information is not. No efficient method for solving the problem is known, even with a quantum computer. That said, a new mathematical result about lattices would not by itself collapse ML-KEM's security. Whether such a result scales to the dimensions and security levels of the deployed scheme has to be established separately.

## 5. AI findings and quantum computers create risk by different routes

Cryptography in use today faces two distinct threats. One is the progress of quantum computing. The other is the discovery, with AI, of new mathematical shortcuts. Either route could make data collected today readable in the future.

RSA and ECC rest on problems that classical computers find very hard. A method for solving those problems quickly on a quantum computer is already known: Shor's algorithm. Quantum computers are not yet powerful enough to break deployed systems. For this attack, the central uncertainty is when a machine capable of running it at the required scale will arrive. Not everything is equally exposed. Symmetric schemes such as AES, which encrypt the data itself, are affected less and can be addressed by lengthening keys.

The risk AI brings runs along a different path. Problems that people judged intractable may yield new approaches when an AI analyses them. Post-quantum cryptography also stands on problems believed to be hard. An efficient attack on the specific problems used by a post-quantum scheme could undermine that scheme too.

A new result does not mean the cryptography in use fails tomorrow. The method may be theoretical, or it may require a powerful quantum computer rather than an ordinary one. The research Anthropic published on 30 November concerned a theoretical use of a quantum computer. The findings disclosed on 5 December were not described in enough detail to judge whether a classical computer alone could break real cryptography with them.

**Adopting post-quantum cryptography therefore does not settle the problem permanently.** Future mathematical results may force another replacement. Firms need not only to adopt new cryptography but to design systems so that it can be swapped out quickly when something better arrives. That property is called crypto agility.

## 6. Why migration must begin before a practical attack arrives

Because encrypted data collected today can be stored and decrypted later. That is known as HNDL, for harvest now, decrypt later.

![A future attack using harvested data](charts/hndl-en.png)

*Figure 3. Ciphertext intercepted today can be stored even if it cannot be read. Decryption comes later.*

Suppose a hospital must keep patient records confidential for at least ten years. If someone intercepts and stores encrypted records today and decrypts them in five years, data that still needs protection is exposed. If the hospital then needs three years to migrate its systems, everything transmitted during those three years carries the same exposure. A later security upgrade cannot restore the confidentiality of copies already intercepted. The longer the required confidentiality and the slower the migration, the longer the window of exposure.

The second risk is forged signatures. If existing digital signatures can be forged, malicious software can be distributed as a routine update, and important electronic documents become harder to authenticate.

Together these are why firms cannot wait for a powerful quantum computer to appear. The work is to migrate now while building the capacity to replace cryptography quickly when the next threat emerges. That is why security-related IT spending can begin long before quantum computing is commercialised, and why it may become a continuing investment cycle rather than a one-off replacement.

## 7. How the migration turns into IT spending

The US has already set out a schedule. In its final guidance of October 2026 (IR 8547), NIST said it would deprecate quantum-vulnerable public-key cryptography after 2030 and disallow its use under NIST standards and guidelines after 2035. Federal high value assets and high impact systems face earlier deadlines: key establishment by 31 December 2030 and digital signatures by 31 December 2031. Those dates come from Executive Order 14412 and OMB Memorandum M-26-15, and they are a different kind of commitment from the 2027 targets some private firms have set themselves. [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final)

Migration extends well beyond installing new security software. It requires auditing a large estate of systems and equipment and applying new cryptography across it.

**First, inventory the cryptography in use.** Servers, network equipment, internet-facing systems, electronic documents and software update mechanisms all need to be examined, as do services bought from third parties.

**Second, decide what gets replaced first.** Everything cannot change at once. Priority goes to data that must stay confidential longest and to the systems most exposed.

| Industry | Where investment is needed |
|---|---|
| Government and defence | State secrets, government networks |
| Financial services | Online banking, payment systems, customer data |
| Healthcare | Patient records requiring long-term protection |
| Telecommunications | Networks and network equipment |
| Manufacturing | Long-lived production and industrial equipment |
| IT and cloud | Data centres, servers, software security |

**Third, test that the new cryptography works in existing systems.** Whether data transfer slows, whether older equipment remains compatible, and whether the change can be rolled back all have to be tested.

**Fourth, replace the systems and the equipment.** Some systems need only a software update. Older equipment may not support the new cryptography at all and has to be replaced. Old and new schemes may need to run side by side during the transition. That work raises demand for security software, network equipment, security staff, and IT consulting and managed services.

## 8. The market reaction

The reaction split sharply. Security-related companies drew the attention, while crypto-linked companies weakened on concern about what quantum decryption would mean for them.

![LAES, NET, the Nasdaq Composite and COIN, rebased to the 27 November close](charts/market-en.png)

*Figure 4. Security shares and crypto-linked shares moved in opposite directions during the announcement week, while the index barely changed. These price moves alone do not establish causation.*

| Security or index | 27 November close | 4 December close | Weekly price change |
|---|---:|---:|---:|
| SEALSQ (LAES) | $1.37 | $3.37 | +146.0% |
| Cloudflare (NET) | $296.79 | $384.01 | +29.4% |
| Nasdaq Composite | 24,129.50 | 24,186.78 | +0.2% |
| Coinbase (COIN) | $107.04 | $91.32 | −14.7% |

The supplier table maps existing products to possible revenue channels. It distinguishes migration exposure from disclosed revenue; it does not provide a valuation of the shares.

| Segment | Products and businesses confirmed | What can be established about revenue |
|---|---|---|
| Network and cloud — Cloudflare (NET) | Has deployed PQC key establishment between visitors and Cloudflare, and is extending the migration to certificates and tokens. [Products and schedule](https://blog.cloudflare.com/project-quantum-leap/) | Says PQC is provided at no additional cost. PQC revenue is not identified separately within about **$783m** of total third-quarter 2026 revenue. Any economic effect would show up in winning and retaining paid contracts. [SEC 10-Q](https://www.sec.gov/Archives/edgar/data/1477333/000147733326000061/cloud-20260930.htm) |
| Firewalls and VPN — Palo Alto Networks (PANW), Fortinet (FTNT) | PAN-OS 12.1 documents PQC key establishment for IPsec. FortiOS documents post-quantum readiness features. [PAN-OS cipher support](https://docs.paloaltonetworks.com/compatibility-matrix/reference/supported-cipher-suites/cipher-suites-supported-in-pan-os-12-1/cipher-suites-supported-in-pan-os-12-1-ipsec) · [FortiOS documentation](https://docs.fortinet.com/document/fortigate/latest/administration-guide/482471/post-quantum-readiness) | Early equipment replacement and upgrades are a plausible route. Product documentation alone does not establish separate PQC revenue or the size of paid contracts. |
| HSMs and migration services — Thales, IBM | Thales Luna HSM 7 supports ML-KEM and ML-DSA from firmware 7.9.0. IBM Quantum Safe Explorer analyses code to inventory cryptographic use. [Thales SDK](https://thalesdocs.com/gphsm/luna/7/docs/network/Content/PDF_Network/SDK%20Reference.pdf) · [IBM documentation](https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=quantum-safe-explorer-overview) | If existing HSMs can be upgraded in software, the scale of hardware replacement falls. IBM has an inventory-and-integration services route. Neither company reports PQC revenue separately. |
| Security semiconductors — SEALSQ (LAES) | Has announced the QS7001 security chip and the QVault TPM programme, with preliminary nine-month results and a certification schedule. [Results and product announcement](https://www.sealsq.com/investors/news-releases/sealsq-corp-announces-9m-2026-preliminary-revenue-of-16.3-million-up-65-year-on-year) | Preliminary nine-month revenue of **$16.3m**. The PQC pipeline of more than $100m described at the half year is an opportunity extending to 2029. Neither disclosure allows recognised PQC product revenue to be calculated. [Half-year results](https://www.sealsq.com/investors/news-releases/sealsq-reports-h1-2026-financial-and-operational-results-revenue-increases-131-to-11.2-million-fy2026-guidance-reaffirmed) |
| Quantum computing and networking — IonQ (IONQ) | Holds networking and security businesses alongside quantum computing. [SEC 10-Q](https://www.sec.gov/Archives/edgar/data/1824920/000119312526449829/ionq-20260930.htm) | There is exposure to the security business. No technical link runs from a customer deploying ML-KEM to an order for a quantum computer, and PQC migration demand cannot be separated from total revenue. |

## 9. The investment case depends on execution and paid demand

Last week’s announcements accelerated an established transition. US standards already set out deprecation of existing public-key cryptography after 2030 and disallowance after 2035, and federal high value assets and high impact systems already faced deadlines at the end of 2030 and 2031. To that, a handful of private firms added their own 2027 targets, and the NSA told national security systems to accelerate immediately.

The limits of the public evidence remain substantial. There is no public evidence that any deployed cryptography has actually been broken. The NCSC assessed the published attack as no practical threat to deployed ML-KEM and ML-DSA, and the US government said there is no immediate, broad threat. The findings announced on 5 December identified neither their target nor their method. It is hard to rest an investment judgement on information that cannot be verified from outside.

Even so, whether this transition becomes IT spending is largely independent of whether those findings hold up. Migration deadlines and HNDL risk give firms reasons to spend before a practical quantum attack exists. Ciphertext intercepted today could become readable later, and the longer data must stay confidential, the longer a slow migration leaves it exposed. The work itself does not end with installing software: inventory, prioritisation, compatibility testing and equipment replacement follow in turn, and crypto agility — the capacity to swap cryptography out again when new mathematics arrives — becomes a standing requirement rather than a single project. That is the case for treating last week as a question about an investment cycle rather than a week of news.

Three developments would strengthen the investment case. First, deployment in production rather than announcements. Second, budget beyond what was already planned, visible as PQC appearing as its own line in federal and corporate security budgets. Third, paid contracts and recognised revenue at the suppliers. If all three appear together, there is a basis for calling this a defensive IT investment cycle. The first places to look are the suppliers' next quarterly results and the 2027 federal budget.

The signals pointing the other way deserve equal weight. Cloudflare says it provides PQC at no additional cost. If major suppliers bundle PQC as a standard feature, widespread migration may generate little separately identifiable incremental revenue. The same holds if deadlines slip, or if the undisclosed findings settle into a narrow theoretical result. The size of the transition and the size of the investment opportunity are not the same thing.

Last week’s price moves show investor interest, but a 146% rise in a small-cap stock does not establish a revenue opportunity. **The practical anchors are migration schedules, funded projects and paid contracts.** The 2030 and 2031 federal deadlines provide a baseline; the private firms’ 2027 targets show how quickly parts of the market now intend to move.

## Data and method

- Share prices and the index are daily closes, rebased to the 27 November close. Changes are price returns and exclude dividends. The four securities in the table are a sample chosen to show the reaction on both the security and the crypto side; they do not represent their sectors.
- Dates in the timeline are US dates. The 5 December statement came after the US market closed, so it has to be kept separate from information available earlier when explaining that week's prices.
- The findings announced on 5 December were disclosed without their target or method. Whether a classical computer alone could break real cryptography with them cannot be judged from public material. This note treats as established only what the companies' statements and the government assessments say.
- The 2030 and 2035 dates are from NIST IR 8547. The deadlines of 31 December 2030 for key establishment and 31 December 2031 for digital signatures apply to federal high value assets and high impact systems, and come from Executive Order 14412 and OMB Memorandum M-26-15. They are a different kind of commitment from the 2027 targets some private firms set themselves.
- The products and features in the supplier table were taken from each company's product documentation and filings. The disclosures reviewed here do not provide enough information to isolate recognised PQC revenue, so the revenue attributable to migration cannot be calculated from this material.
- The lattice illustration is an analogy for why noise makes the problem hard. It does not depict ML-KEM's actual operations.

## Sources

1. [OpenAI and Anthropic — joint statement on recent advances in cryptography](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [joint statement on post-quantum cryptography](https://openai.com/index/joint-statement-post-quantum-cryptography/)
2. [US government statement (ONCD, NSA, CISA)](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [NSA advisory](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
3. [UK NCSC — statement on recent post-quantum cryptography research](https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research.pdf)
4. [NIST IR 8547 — Transition to Post-Quantum Cryptography Standards](https://csrc.nist.gov/pubs/ir/8547/final)
5. Cloudflare — [Project Quantum Leap](https://blog.cloudflare.com/project-quantum-leap/) · [PQ is still safe](https://blog.cloudflare.com/pq-is-still-safe/) · [Fortune interview with Matthew Prince](https://fortune.com/2026/12/03/cloudflare-ceo-matthew-prince-ai-encryption-threat/)
6. [Anthropic lattice research repository](https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/README.md) · [WSJ report](https://www.wsj.com/tech/ai/anthropic-and-openai-lock-down-cryptographic-research-after-fresh-findings-9b53f95a)
7. Supplier material — [Cloudflare 10-Q](https://www.sec.gov/Archives/edgar/data/1477333/000147733326000061/cloud-20260930.htm) · [PAN-OS 12.1](https://docs.paloaltonetworks.com/compatibility-matrix/reference/supported-cipher-suites/cipher-suites-supported-in-pan-os-12-1/cipher-suites-supported-in-pan-os-12-1-ipsec) · [FortiOS](https://docs.fortinet.com/document/fortigate/latest/administration-guide/482471/post-quantum-readiness) · [Thales Luna SDK](https://thalesdocs.com/gphsm/luna/7/docs/network/Content/PDF_Network/SDK%20Reference.pdf) · [IBM Quantum Safe Explorer](https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=quantum-safe-explorer-overview) · [SEALSQ preliminary nine-month results](https://www.sealsq.com/investors/news-releases/sealsq-corp-announces-9m-2026-preliminary-revenue-of-16.3-million-up-65-year-on-year) · [IonQ 10-Q](https://www.sec.gov/Archives/edgar/data/1824920/000119312526449829/ionq-20260930.htm)
