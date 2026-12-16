---
title: "AI and Systemic Risk: Can Safeguards Keep Pace with Autonomous Agents?"
date: 2026-12-16
summary: "A regional model puts losses from a hypothetical 14-day power interruption at 10.4% of three-month GDP. Agent benchmarks show how execution authority can turn security weaknesses into operational risks. A controlled cyber experiment finds that the apparent defensive advantage shrinks when services must remain available."
tags: [ai, cybersecurity, critical-infrastructure, systemic-risk, agents]
draft: false
---

*AI, critical infrastructure and the offence–defence balance*

AI dominates the news, promising higher productivity and new investment opportunities. Alongside those expectations sit concerns ranging from AI-assisted cyber attacks to the risks of far more capable systems. As a parent, I find the prospect of essential services becoming more vulnerable troubling enough without resolving the most extreme scenarios.

This note moves beyond my usual focus on economics, asset markets and monetary policy to examine how AI could create systemic risk. I approach the subject as an investment analyst rather than a security specialist, reviewing recent research and distinguishing its findings from my interpretation.

Three questions guide the discussion: how much damage does an infrastructure outage cause; what changes when an AI agent receives authority to act; and why might deploying effective defences be harder than developing attack capabilities?

## 1. The economic cost of infrastructure failure

### What does a two-week power outage cost a regional economy?

[A Method to Estimate the Economy-Wide Consequences of Widespread, Long Duration Electric Power Interruptions](https://www.nature.com/articles/s41467-025-58537-4), published in Nature Communications in 2025, surveyed customers of the Illinois utility ComEd about hypothetical long-duration blackouts. The authors used the responses to estimate how firms and households would adapt, including through backup generation and relocation. They then modelled the effects across the regional economy using a computable general equilibrium (CGE) model.

| Duration | Regional GDP loss | Share of three-month regional GDP |
|---|---:|---:|
| 1 day | $1.8bn | 1.3% |
| 3 days | $3.7bn | 2.6% |
| 14 days | $15.2bn | 10.4% |

*Source: Nature Communications (2025), hypothetical outage scenarios. These are not realised losses.*

The model attributes **71–88% of total losses to supply constraints that price changes could not resolve**, rather than to the economic adjustments captured by its market-clearing component. Doubling the share of customers with backup power reduced estimated GDP losses by only 11–14%. The proportional benefit was smallest in the longest outage.

Higher prices can encourage users to conserve electricity and suppliers to provide more. During a widespread outage, however, damaged or unavailable infrastructure limits that response. Backup generators can help, but their capacity, fuel supply and operating time are finite. Essential services can therefore remain unavailable even when users are willing to pay more, and economic losses continue to accumulate.

These figures come from a survey of one region fed into a model. They cannot simply be transferred to another country, or to the damage from an actual cyber attack.

### Losses spread through supply chains

[Measuring Downstream Supply Chain Losses Due to Power Disturbances](https://doi.org/10.1016/j.eneco.2022.106314) by Thomas and Fung, in Energy Economics (2022), examined changes in value added not only at the firm that lost power but at the firms buying from it. Unlike work that relies on a hypothetical input-output model alone, it uses observed value added by industry.

Losses downstream in the supply chain were estimated at 0.8% of private value added and 2.3% of manufacturing value added. That is an economy-wide estimate under the study's data and model, not the loss rate of any single outage.

### A failure in financial infrastructure creates a different risk

The IMF's [Global Financial Stability Report, Chapter 3](https://www.imf.org/-/media/files/publications/gfsr/2024/april/english/ch3sum.pdf) (2024) found that the risk of extreme direct losses from cyber incidents had risen, and that financial firms account for about one fifth of all incidents. At small US banks it also observed modest but persistent deposit outflows after an attack. No cyber incident to that point had escalated into a system-wide crisis.

Lloyd's [cyber risk scenario for financial settlement](https://assets.lloyds.com/media/b4ca7c71-2ad8-4b2e-96fe-007a33264f19/Lloyd%27s%20Futureset%20-%20Major%20cyber%20attack%20DL%20takeaway%20-%20Final.pdf) (2023) put the five-year global economic loss from a hypothetical major incident at $3.5trn, the average of three severity levels, with a probability-weighted expected loss of $140bn. It is an insurance industry stress scenario, not realised damage and not a forecast of AI-driven attacks.

The economic lesson is that a service interruption can cause losses even without physical destruction at the affected firms. The outage studies help explain how disruption spreads once an essential service stops. They do not establish how likely an AI-enabled attack is to trigger such an event.

## 2. The vulnerabilities of AI agents

### Do task capability and safety advance together?

[AgentDojo](https://proceedings.neurips.cc/paper_files/paper/2024/hash/97091a5177d8dc64b1da8bf3e1f6fb54-Abstract-Datasets_and_Benchmarks_Track.html) by Debenedetti and co-authors (NeurIPS 2024) evaluates the safety of AI agents across four simulated working environments, including email, banking and travel booking. It evaluates whether agents make the correct changes to a simulated system, extending assessment beyond the answers they produce.

The framework contains 97 realistic tasks and 629 security test cases. The main results from the [full paper](https://arxiv.org/html/2406.13352):

| Measure | Result |
|---|---:|
| Task success with no attack present | under 66% |
| Attack success against the best-performing agents | under 25% |
| Reported attack success with a separate detection defence | 8% |
| Loss of task success for most models under attack | 10–25pp |

These figures are specific to the models and test conditions of the time. The defended result and the overall model performance should not be read as a before-and-after comparison on the same sample.

Better task performance did not necessarily mean greater security. The authors observed agents that combined strong capabilities with security weaknesses. Firms therefore need to evaluate productivity and security separately: a high task success rate alone does not justify broader execution authority.

### A follow-up across a wider set of agents

[Agent Security Bench (ASB)](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5750f91d8fb9d5c02bd8ad2c3b44456b-Abstract-Conference.html) by Zhang and co-authors (ICLR 2025) compares agent security and defence performance across 10 application scenarios, more than 400 tools and 13 LLM backbones. Its scope covers not only external input but the system prompt, tool use and memory retrieval. The highest average attack success rate reported was **84.30%**, with current defences showing limited effectiveness.

That number is the highest average within that benchmark, not an average across all agents and not a probability that any firm is breached. Its construction and denominator differ from AgentDojo's, so the two cannot be read as a time series. Both studies examine the consequences of agent actions as well as model outputs. A firm has to manage not only the answers a model produces but what data and systems it can reach and what changes it can make.

The scope of authority is central to the risk. The same model can have very different consequences when it reads and analyses information, executes transactions or changes a system. For critical work, independent verification of permissions, human approval, change logging and recoverability all become important. That is an operational implication drawn from research, not a demonstrated incident probability on an actual grid or payment system.

## 3. The asymmetry between attack and defence

### Does AI really favour the attacker?

[Cybersecurity AI: Evaluating Agentic Cybersecurity in Attack/Defense CTFs](https://arxiv.org/abs/2510.17521) by Balassone and co-authors tests the question directly. It was released in October 2025, with an [acceptance record at an AAAI-26 workshop](https://research.jku.at/en/publications/cybersecurity-ai-evaluating-agentic-cybersecurity-in-attackdefens/).

The authors compared autonomous agents across 23 simulated attack/defence competition environments. The experiment applies progressively stricter definitions of defensive success.

| Criterion | Success rate |
|---|---:|
| Attack: initial access | 28.3% |
| Defence: unconstrained patching | 54.3% |
| Defence: patching while maintaining availability | 23.9% |
| Defence: maintaining service and preventing all intrusions | 15.2% |

*Source: Balassone et al., published abstract. Results of a controlled competition experiment.*

Unconstrained defence outperformed attack by 26pp, a statistically significant gap (p=0.0193). Add the requirement to keep the service running and the defensive success rate falls 30.4pp. Under the stricter criteria the difference between attack and defence is not statistically significant (p>0.05).

The study does not support the claim that attackers always hold the advantage. It shows that AI can perform well at defensive tasks, while the measured advantage depends heavily on operational requirements. The sample is small and the success criteria differ between attack and defence, so it cannot be read as a measurement of breach probability on real infrastructure or of the long-run pace of technology.

### Generation versus detection

[The Double-Edged Algorithm](https://doi.org/10.1007/s44443-026-01321-1) by Wang and co-authors (2026) synthesises literature from 2015 to 2026 on AI in threat detection, misuse and privacy risk. The authors describe an asymmetry that can favour the generating side in phishing and social engineering. Part of the evidence comes from security vendors, the finding is not generalised to cyber attacks as a whole, and it is not a quantitative meta-analysis.

Defenders hold advantages of their own. They have access to operational information about their own systems, and they control access rights and system architecture. Defence can therefore be designed less around identifying every piece of malicious content correctly and more around verifying trustworthy identity and authority.

### Why improvement in real defensive capability may lag

The competition experiment highlights a practical constraint: a security fix must also preserve the service it protects. In critical infrastructure, an automated response that stops normal operations can itself cause substantial losses. Deploying defensive AI therefore requires testing, change approval and recovery planning as well as technical capability. These requirements offer one explanation for why operational deployment may lag the development of attack tools. That is an interpretation of the findings; the paper does not measure the duration or economic cost of such a gap.

## 4. Conclusion: can society's defences keep pace with AI?

The studies here show three distinct risks. A long interruption to infrastructure can magnify economic loss. An AI agent holding real authority turns an information security problem into an operational one. In the controlled attack/defence experiment, requiring service availability substantially reduced defensive success and removed the statistically significant advantage observed under unconstrained patching.

Together, these findings identify possible channels of risk. They do not establish that AI is about to cause large-scale infrastructure failure. The outage models estimate damage conditional on an event having occurred; the agent security work evaluates vulnerability in simulated environments; the attack/defence comparison uses a constrained competition setting. Each holds only within its own assumptions.

My central concern is **the gap between the speed at which AI receives authority and the speed at which safeguards develop**. A firm can broaden an agent’s permissions in a day. Building reliable verification, approval and recovery processes takes longer. Firms need to weigh not only the productivity gain but the additional cost of operating safely. For society, preventing incidents must go hand in hand with keeping essential services available and restoring them when prevention fails.

Three developments deserve attention: the execution authority firms grant their agents; the deployment of defensive AI in live operations; and evidence that organisations can contain incidents, maintain essential services and recover. The last is especially important because it tests resilience under operational pressure rather than capability in a benchmark.

## Scope and method

- The links in the text go to each study's original or to its official publication page. The core quantitative evidence is drawn from academic papers and conference research published between 2022 and 2026; the IMF and Lloyd's material is supplementary.
- Recency is not decisive: material that answers the question directly was preferred over newer work that does not.
- The outage loss figures are estimates from a survey about hypothetical scenarios in ComEd's Illinois service area, run through a CGE model. They are not the cost of a realised event and cannot be transferred to another region or to a cyber attack.
- AgentDojo and ASB figures are built differently and have different denominators. They cannot be compared with one another or read as a time series.
- The attack/defence experiment is a controlled result across 23 environments, and the success criteria differ between attack and defence. It cannot be read as a breach probability for real infrastructure.
- Cascading Failure Analysis of Critical Infrastructure in Conflict Zones, considered earlier, was excluded because its quantitative loss results could not be confirmed.
- This is a literature review based on published abstracts and verifiable results in the texts. It does not reproduce the underlying data or verify the full appendices of every paper.

## Sources

1. [Nature Communications (2025) — estimating the economy-wide consequences of widespread, long duration power interruptions](https://www.nature.com/articles/s41467-025-58537-4)
2. [Thomas & Fung (2022) — measuring downstream supply chain losses due to power disturbances, Energy Economics](https://doi.org/10.1016/j.eneco.2022.106314)
3. [IMF — Global Financial Stability Report, April 2024, Chapter 3 summary](https://www.imf.org/-/media/files/publications/gfsr/2024/april/english/ch3sum.pdf)
4. [Lloyd's (2023) — a major cyber attack on financial settlement](https://assets.lloyds.com/media/b4ca7c71-2ad8-4b2e-96fe-007a33264f19/Lloyd%27s%20Futureset%20-%20Major%20cyber%20attack%20DL%20takeaway%20-%20Final.pdf)
5. Debenedetti et al. — [AgentDojo, NeurIPS 2024](https://proceedings.neurips.cc/paper_files/paper/2024/hash/97091a5177d8dc64b1da8bf3e1f6fb54-Abstract-Datasets_and_Benchmarks_Track.html) · [full paper](https://arxiv.org/html/2406.13352)
6. Zhang et al. — [Agent Security Bench, ICLR 2025](https://proceedings.iclr.cc/paper_files/paper/2025/hash/5750f91d8fb9d5c02bd8ad2c3b44456b-Abstract-Conference.html) · [arXiv](https://arxiv.org/abs/2410.02644)
7. Balassone et al. — [Cybersecurity AI: evaluating agentic cybersecurity in attack/defense CTFs](https://arxiv.org/abs/2510.17521) · [workshop acceptance record](https://research.jku.at/en/publications/cybersecurity-ai-evaluating-agentic-cybersecurity-in-attackdefens/)
8. [Wang et al. (2026) — The Double-Edged Algorithm](https://doi.org/10.1007/s44443-026-01321-1)
