# AIROI Specification 03/D5 — Decision Enablement

> **Status:** Draft · **Spec version:** 0.1 · **Framework:** AIROI
> **License:** CC-BY-SA 4.0 — see [LICENSE.md](../../LICENSE.md) · Attributions: [ATTRIBUTIONS.md](../../ATTRIBUTIONS.md)

---

## Purpose

Protect the return case from inconsistency, assemble it, and convert it into decisions with ownership — then set up measurement of what gets realized.

**Chain activities:** Decide (+ preparing Realize and Recalibrate) · **Return Equation contribution:** protects **R** from dishonest inputs (leak #3) and from the report-shelf death (leak #4).

## Core question

*Will this organization actually decide — and will we know whether the return materialized?*

---

## Part 1 — Red-flag verification

Before synthesis, all instrument data passes the **Red-Flag Catalog** (Spec 05): declarative cross-check rules that detect inconsistent or unrealistic self-assessment across instruments and dimensions.

- Every triggered flag is resolved (explained by context), validated (raised in session), or carried into the report as an explicit open risk.
- Flags are never silently dropped: an unresolved flag in a shipped report is a defect.

## Part 2 — Synthesis (advisor ∥ co-analyst)

The parallel drafting pattern (Spec 02 §3-Synthesis). The advisor owns judgment; the co-analyst owns mechanics; the advisor owns the merge.

**Report gradient.** The Decision Report is structured so each layer serves a different reader depth:

```
Executive Pre-Read (TL;DR)  →  Findings  →  Supporting analysis  →  Appendix
```

A reader who stops after any layer still leaves with a correct picture — just less detail.

**The Adaptation Ladder.** Per shortlisted opportunity, the co-analyst drafts an implementation rung, reviewed by the advisor. The ladder orders implementation postures by the depth of the organization's relationship to the AI capability — each rung has capability prerequisites (ACM domains, Spec 03/ACM) and a lock-in profile:

| Rung | Name | Meaning | Prerequisites (ACM) | Lock-in |
|---|---|---|---|---|
| **A0** | No AI | process redesign or standard software solves it | — | — |
| **A1** | Use | a ready-made AI capability, as is | C2 ≥ 1 | low |
| **A2** | Instruct | adapting behavior through instructions and configuration | C2 ≥ 1, C4 ≥ 1 | low |
| **A3** | Ground | connecting the capability to own data and knowledge | C3 ≥ 2, C4 ≥ 2 | moderate |
| **A4** | Specialize | adjusting the capability's behavior on own data | C3 ≥ 2, C4 ≥ 3, C5 ≥ 2 | high |
| **A5** | Own | owning the AI capability end to end | C3 ≥ 3, C4 ≥ 3, C6 ≥ 2 | highest |

A0 is load-bearing: a framework that can say *"you don't need AI here"* is credible when it says the opposite.

**Climb on evidence.** Recommendations start at the lowest rung whose evaluation (per the opportunity's Acceptance Card) meets the quality bar. A higher rung is recommended **only** when a lower rung demonstrably fails the bar — never for technological appeal (RF-38). A rung above the organization's ACM prerequisites is a red flag, not an aspiration (RF-37).

**The action axis.** The ladder measures how deeply the organization owns the capability; it says nothing about what the AI may *do*. Each shortlisted opportunity therefore also carries an **action level** (X0–X3, D4 §3), orthogonal to the rung, with its own prerequisites:

| Action level | Name | Prerequisites (ACM), in addition to the rung's |
|---|---|---|
| **X0** | Inform | — |
| **X1** | Draft | — |
| **X2** | Act with approval | C5 ≥ 2, C6 ≥ 2, C7 ≥ 2 |
| **X3** | Act within bounds | C5 ≥ 2, C6 ≥ 2, C7 ≥ 2 **and** eval evidence from operation at X2 (Acceptance Card quality bar met) |

An acting agent above its control capacity is a red flag at any rung (RF-43); X3 without X2 evidence is autonomy above evidence (RF-44). For X2+ opportunities the Decision Report names the agent's identity, `tool_reach`, log owner, and tested stop mechanism (RF-45), and how untrusted input is kept from steering consequential actions (RF-46). Security assessment of acting AI references the OWASP Top 10 for LLM Applications and for Agentic Applications (2026) and MITRE ATLAS as external catalogs (ATTRIBUTIONS); AIROI does not re-specify them.

**Cost discipline:** estimates in ranges tied to the rung and action level — never point estimates; expressed as cost per outcome (D4 §5). Estimates cover build, operate, **and the cost of change** (redesign, enablement, owner time, transition; RF-55). Model prices and versions move by tens of percent a year, and for agents falling unit prices do not imply falling cost per outcome (D4 §5); cost per outcome is therefore re-estimated at every Acceptance Card review interval, not frozen at Decide. `agent` archetypes and X2+ opportunities carry a `cost_ceiling` with a tested automatic stop (Spec 06 §2.10, RF-58).

**Prerequisites hold or they do not.** "C*n* ≥ *k*" is not a domain average alone: every sub-capacity must be assessed and none may sit below the floor (Spec 03/ACM §5).

## Part 3 — Decide gates

### Commitment stages

Decide does not approve an opportunity; it approves the **next stage** of one. Evidence such as "a lower rung fails the bar" or "the agent met the bar at X2" cannot exist before anything has run, so the framework never asks leadership to pretend it does.

| Stage | Name | What is approved | Entry conditions |
|---|---|---|---|
| **K0** | Park | nothing; the reason is recorded | — |
| **K1** | Prove | a bounded test on reference cases, no effect on live work | owner, process and pain anchor, classification complete, Fit not `none`, Acceptance Card with kill criteria |
| **K2** | Pilot | live use in a limited scope, measured | K1 conditions **and** baseline measured · quality bar met on the reference case set · rung and action-level prerequisites hold · data requirement met · X2+ agents bounded (RF-45) with a tested cost stop |
| **K3** | Operate | full scope | K2 conditions **and** pilot result at or above the low end of the target · net Potential range entirely above zero, re-estimated with measured cost · register entry complete |

Rules: every commitment carries a **`stage_budget`** — the most that can be lost before the next decision — and a **`next_gate`** date. The Sponsor reads the sum of stage budgets as the money at risk; the net Potential is what that money might buy. An opportunity enters at the highest stage whose conditions already hold: one whose reference cases were run during Synthesis can go straight to K2, and an AI system already in operation can be assessed for K3. Gaps that would block K2 do not block K1; they become conditions of the next gate. The tier caps what an engagement may commit (Spec 07 §1). Gates after the Decision Session are held by the Sponsor (Spec 09 §2).

### Three gates

Before the Decision Session, every opportunity entering the approval list must pass three gates:

1. **Proportionality gate** — `stakes`, `action_level`, and `oversight_mode` are set, cohere, and satisfy the proportionality rule (D4 §3); for X2+ opportunities stakes reflect the worst plausible action (RF-47) and the action-level prerequisites hold (RF-43/RF-44). An S3 opportunity proposed for loose oversight requires a formal Sponsor exception recorded in the report (RF-31/RF-32). Where the EU AI Act applies: `prohibited` → reject (RF-50); `high_risk_*` → oversight O1/O2 with oversight assigned to named, competent persons, the deployer obligations (Art. 26) and, where required, a fundamental-rights impact assessment (Art. 27) planned into the roadmap, and no Sponsor exception can loosen this (RF-51); unclassified → no approval (RF-52).
2. **Acceptance gate** — an **Acceptance Card** exists (Spec 06 §2.10): success metric (an outcome, not an activity), **baseline** (measured before K2), ranged target, eval method, quality bar, **kill criteria**, and review interval — plus a `cost_ceiling` for `agent` archetypes and X2+ opportunities (RF-58). *No measurement, no approval* (RF-34) — a return that was never defined can never be proven. The baseline is measured before anything touches live work — before K2 (RF-35); kill criteria are agreed while heads are cool, at Decide, not after a year of sunk cost.
3. **Absorption gate** — the roadmap respects the Absorption Rules (D3 flow lens): one opportunity per owner and horizon for owners in flow state F3/F4, and one quick win (S0/S1, X0/X1, rung ≤ A2) for owners at F2 (RF-40); no new opportunity lands on an F1 team — its first roadmap item is flow recovery itself (RF-41); from K2 on, S2+ opportunities are carried only by teams at F3 or better (RF-42).

## Part 4 — The Decision Session

- **Pre-read distributed ahead** — the session is for discussion, not first reading.
- Contested recommendations are pre-positioned with the Sponsor before the session.
- The session walks: findings → opportunity portfolio (with stakes, action levels, oversight, value-class mix, portfolio shape against the Ambition Vector) → roadmap (0–3 / 3–6 / 6–12 months) → **decisions**: proceed (to which stage, with what budget, until which gate) / park / reject per opportunity, with reasons; internal-vs-external execution split.
- **Regulatory dates are fixed roadmap constraints**, not footnotes. Where the EU AI Act applies, the roadmap shows the dated obligations relevant to the portfolio — as amended by Regulation (EU) 2026/1744: AI literacy (Art. 4) in force since 2 Feb 2025, since 27 Jul 2026 worded as a duty to take measures that support it, not to guarantee a level; transparency (Art. 50) from 2 Aug 2026, with machine-readable marking (Art. 50(2)) due by 2 Dec 2026 for generative systems already on the market before 2 Aug 2026; two further prohibited practices (Art. 5(1)(ba) and (bb): non-consensual intimate imagery and child sexual abuse material) from 2 Dec 2026; Annex III high-risk obligations from 2 Dec 2027; Annex I from 2 Aug 2028. Dates checked in December 2026 and verified at each engagement; they have moved before.
- **Sign-off** closes the controllable phase. A decision to wait is valid; an undecided report is not.

## Part 5 — Preparing Realize and Recalibrate

The engagement's last controllable acts:

1. **Realization handoff** — every approved opportunity leaves the room with a named owner, a horizon, and a first step small enough to start within weeks (quick-win sequencing). For X2+ opportunities the handoff names which roles change, who supervises the agent, and what the freed capacity does.
2. **AI Register handover** (Spec 06 §2.11) — the inventory of approved AI — and of every other agent found in scope, sanctioned or not — the client keeps going forward: opportunity → stakes → action level → oversight mode → owner → model and vendor lifecycle → agent identity (X2+) → review date → retirement criterion. The register carries the **sunset discipline**: every entry has a review date and a retirement condition, so Realize stops being a black box — the register is what Recalibrate audits. It also carries the **model-change rule**: any change of model or model version re-runs the Acceptance Card's reference case set before the change reaches production (RF-54) — vendor retirement windows are often shorter than the Recalibrate interval.
3. **Measurement agreement** — Recalibrate reads the Acceptance Cards and follows Spec 09: the follow-up interval(s) and metrics are already defined per opportunity, baseline included. Without cards, the leak #4 seal is rhetoric.
4. **Retrospective** — engagement lessons update the three calibration assets (Spec 00 §7).

## Outputs

- Verified, red-flag-clean (or explicitly flagged) return case
- **Decision Report** (gradient structure) + **Executive Pre-Read**
- Signed-off decisions with owners, commitment stages, stage budgets, gate dates, horizons, stakes, action levels, oversight modes, and Acceptance Cards
- **AI Register** handed to the Sponsor
- Recalibrate schedule reading from the Acceptance Cards

## Rules

1. No unresolved red flag ships silently.
2. The advisor owns every claim in the report — co-analyst output is draft material until reviewed (P7).
3. Every recommendation traces to instrument data or a graded hypothesis; the chain of evidence is auditable.
4. "No AI" (rung A0) is a first-class recommendation.
5. No approval without an Acceptance Card; no live use without a measured baseline; no full rollout without a pilot result.
6. No sign-off without the AI Register handed over and a Recalibrate agreement in place.

## Anti-patterns

- **Score worship** — the report's climax is a maturity number instead of decisions.
- **Consistency skip** — shipping without the red-flag pass because time ran short (this is precisely when it matters).
- **Rung romance** — climbing the Adaptation Ladder for technological appeal instead of eval evidence.
- **Autonomy romance** — granting an agent X3 because the demo looked confident, before X2 operation has produced evidence.
- **All-or-nothing approval** — a yes to the whole roadmap, given once, on estimates; there is then no moment at which anyone is asked to stop.
- **Vendor default** — implementation recommendations that always land on the same answer regardless of stakes, data sensitivity, and volume.
- **Activity theater** — Acceptance Cards whose success metric measures usage instead of outcome (RF-36).
- **Handoff and vanish** — closing the engagement without cards, register, and measurement agreement; the chain dies at Decide.

---

*AIROI Framework · CC-BY-SA 4.0*
