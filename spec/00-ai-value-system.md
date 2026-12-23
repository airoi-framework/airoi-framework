# AIROI Specification 00 — The AI Value System

> **Status:** Draft · **Spec version:** 0.1 · **Framework:** AIROI
> **License:** CC-BY-SA 4.0 — see [LICENSE.md](../LICENSE.md) · Attributions: [ATTRIBUTIONS.md](../ATTRIBUTIONS.md)

---

## 0. About this document

This is the root document of the AIROI specification. It defines the framework's top-level model — the **AI Value System** — and the concepts every other specification document builds on: the four value leaks, the AI Value Chain, the Return Equation, the value doctrine, the four dimensions, and the Recalibration Loop.

**Audience:** practitioners (advisors) delivering AI advisory engagements, and anyone adapting the framework. This document defines *what the system is and why it is shaped this way*. How to execute it lives in the lifecycle and discipline documents (see section 8).

**Reading order:** read this document first. Everything else in the specification is an elaboration of one of its parts.

---

## 1. The AI Value System

### 1.1 The model

```
                     ┌──────────────── AI VALUE SYSTEM ────────────────┐
                     │                                                 │
 Signals & Demand →  │   Guiding Principles          Governance        │  →  Realized Return
                     │                                                 │
                     │   AI Value Chain              Disciplines D1–D5 │
                     │                                                 │
                     │   Recalibration Loop                            │
                     │                                                 │
                     └─────────────────────────────────────────────────┘
```

The AI Value System (AVS) describes how an organization's **signals and demand** — public evidence, stated ambitions, process pain, market pressure — are converted into a **realized return** on AI investment. Everything inside the box exists to make that conversion reliable, honest, and repeatable.

The AVS makes one claim that shapes the entire framework: **most AI initiatives do not fail at the technology — they fail at the conversion.** Value leaks out between ambition and realization at four predictable points (section 2). The AVS is engineered as a sealing system for those four leaks. The claim is empirical; its evidence, and the framework's own untested assumptions, are listed in §1.3.

### 1.2 Components

| Component | Role in the system | Specified in |
|---|---|---|
| **Guiding Principles** | seven decision rules that resolve trade-offs the same way every time | Spec 01 |
| **Governance** | who decides what, quality gates, sign-off discipline | Spec 02 |
| **AI Value Chain** | seven activities that convert signals into realized return | this document, §3 |
| **Disciplines D1–D5** | the five practice areas that execute the chain | Spec 03 |
| **Recalibration Loop** | how the system learns from each engagement | this document, §7 |

### 1.3 Evidence base

AIROI's design rests on a small number of empirical claims. They are listed here with their public evidence (state: December 2026) so that practitioners can defend them — and so that they can be dropped if the evidence turns. Most sources are large surveys by consultancies and analysts in which organizations rate themselves; they show correlation, not causation.

| Claim the framework relies on | Evidence | Status |
|---|---|---|
| Value fails at conversion, not technology (§1.1) | Roughly a third of organizations report any EBIT impact from AI and only ~6 % qualify as high performers (McKinsey 2026); ~60 % report hardly any value (BCG 2025) | supported |
| Organizational complements decide more than the model (§4 multiplication logic) | Fundamental workflow redesign: ~¾ of high performers vs ~¼ of others; strategy clarity adds far more measured impact than better tools (McKinsey 2026, BCG 2026); "AI is an amplifier" of existing strengths and dysfunctions (DORA 2025) | supported as heuristic — never verified numerically |
| Realization is rarely measured (leak #4) | ~12 % of organizations consistently measure AI value against cost; those reporting proven ROI do so four times as often (KPMG 2026); ~35 % of finance leaders can confidently gauge AI ROI (Protiviti 2026) | supported |
| Measurement contracts correlate with realized value (Acceptance Cards) | as above; high performers define measurement about twice as often (McKinsey 2026) | supported (correlation) |
| Productivity gains are real but uneven, sometimes negative (D4 sizing) | from about −19 % (experienced developers, randomized trial; METR 2025) to +15–50 % in narrow tasks; firm-level effects typically single-digit; no measurable wage or hours effect in Danish administrative data (Stanford AI Index 2026; NBER w33777) | supported — hence ranges incl. null and negative |
| Bounded autonomy is where agents work (D4 §3, D5 action axis) | >40 % of agentic AI projects expected to be cancelled by end of 2027 for cost, unclear value, or weak risk control (Gartner 2025, reaffirmed unchanged October 2026); fewer than 10 % of agentic AI deployments deliver robust return in a review of nearly 1,000 case studies (Gartner 2026); working deployments are overwhelmingly human-approved | supported (forecast + survey) |
| Stopping rules correlate with realized value (Acceptance Card kill criteria) | 31 % of CIOs have rules for when a pilot does not go to production and 17 % for ending low-value production AI; both groups are 2.3–2.6× more likely to be top performers (Gartner 2026; survey of 2,002 CIOs, correlation) | supported (survey, correlation) |
| Agentic cost per outcome is set at run time, not by price lists (D4 §5, RF-58) | inference cost per agentic workflow forecast to rise more than fivefold through 2028; reasoning models consume 5–30× the tokens of basic chatbots; AI costs described as "probabilistic and determined at run time" (Gartner 2026) | forecast — Grade C; used for the sizing rule, not as a number |
| Headcount reduction is not evidence of return (D4 §5, RF-49) | ~80 % of organizations piloting or deploying autonomous capabilities report workforce reductions, at nearly equal rates whether their AI returns are higher or modest to negative (Gartner 2026; survey of 350 executives at organizations with ≥ $1 bn revenue, correlation) | supported (survey, correlation) |
| Agents need governance below action authority, and inventories must include unsanctioned agents (ACM C7 scoping, AI Register) | baseline controls even for read-only agents — scoped data access, authentication, usage logging (Gartner, May 2026); a central agent inventory covering sanctioned and shadow AI (Gartner, April 2026); 54 % of organizations have no defined approach to limiting agent access or rely on human access rights (Gartner 2026; survey of 297 security leaders) | supported (analyst guidance + survey) |
| Agents need data meaning, not only data provenance (D4 `data_requirement`, ACM DATA_STEWARDSHIP) | missing semantics makes agents inaccurate and wastes spending (Gartner, May 2026); an enterprise context layer combining semantics, operational state, and provenance (Gartner, November 2026) | supported as heuristic (analyst position) |
| Human review is not a control by itself (D4 §3 oversight load, RF-61) | in 106 experiments, human–AI combinations performed worse on average than the better of the two alone (g = −0.23), with the loss concentrated in decision tasks (Vaccaro, Almaatouq & Malone 2024) | supported (meta-analysis); the workload limit itself is an AIROI rule |
| Technology cases run over, sometimes badly, so commitment is staged (D5 Part 3) | cost overruns of 5,392 IT projects follow a power law with a fat tail of extreme cases (Flyvbjerg et al. 2022) | supported for IT projects in general; staging is the AIROI response |
| Role redesign for work with agents correlates with value (D5 Part 5) | 4 % of CIOs have a plan to redesign roles for people working with agents; they are 2.4× more likely to be top performers (Gartner 2026; survey of 2,002 CIOs, correlation) | supported (survey, correlation) |

The widely repeated claim that "95 % of generative-AI pilots fail" is **not** used: its method and success definition are too narrow to carry weight.

**Untested framework hypotheses.** The following are AIROI design assumptions without external evidence. They carry Grade C and are tested explicitly in the first delivery cycles through Recalibrate; their validation is a v1.0 condition (BLUEPRINT §7):

1. Sector baselines of the Ambition Vector (D2 §1) — illustrative priors, not measured distributions.
2. Ambition is cheaper to calibrate than Potential is to estimate (§4.3).
3. The advisor ∥ co-analyst pattern yields a deeper case without longer elapsed time (Spec 02) — self-perceived speed-up is a known bias, so it must be measured, not felt.
4. Tiers deliver distinct, increasing return-confidence (Spec 07).
5. Ambition-match thresholds, the WIP limit, and the numeric thresholds of the Red-Flag Catalog (D4 §4, Spec 05 §8) — heuristics consistent with practice, not derived rules.
6. Tier ceilings on commitment (Spec 07 §1) and the calibration constants of Spec 09 §5 (prior weight of five engagements, target hit rates per grade).

Sources: McKinsey, *The State of AI* (2025, 2026); BCG, *Are You Generating Value from AI? The Widening Gap* (2025) and *AI at Work* (2026); KPMG AI Quarterly Pulse (Q3 2026); Protiviti finance-leader survey (2026); Stanford HAI, *AI Index 2026*, ch. 4; METR, *Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity* (2025); NBER Working Paper 33777; Vaccaro, Almaatouq & Malone, *When combinations of humans and AI are useful*, Nature Human Behaviour 8 (2024), 2293–2303; Flyvbjerg et al., *The Empirical Reality of IT Project Cost Overruns* (2022, arXiv:2210.01573); Google Cloud, *DORA State of AI-assisted Software Development* (2025); Gartner public press releases and articles (no paid research): agentic AI project cancellations (June 2025; reaffirmed on the *Gartner Hype Cycle* page, 1 Oct 2026); *Six steps to manage AI agent sprawl* (28 Apr 2026); *Autonomous business and AI layoffs may create budget room but do not deliver returns* (5 May 2026); *Lack of semantics causes inaccurate AI agents and wasted spending* (11 May 2026); *Applying uniform governance across AI agents will lead to enterprise AI agent failure* (26 May 2026); *Top five actions for CISOs to take by end of 2026* (30 Sep 2026); *Survey finds only 13 % of CIOs say their enterprise has realized significant or transformational value from AI* (19 Oct 2026); *Agentic AI's next hurdle is cost* (26 Oct 2026); *AI context platforms and the agentic AI value gap* (23 Nov 2026).

Analyst forecasts phrased as "up to" or "more than" are not evidence for Potential; where they inform a rule, the rule carries at most Grade C.

---

## 2. The four value leaks

Between an organization's AI ambition and a realized return, value escapes at four predictable points. Each leak has a name, a mechanism, and a seal.

### Leak #1 — Potential–fit mismatch

**Mechanism:** recommendations ignore how much change the organization wants and can absorb. A transformation program lands in an organization seeking stability; productivity tips land in an organization that needs to change its operating model. High-potential opportunities without fit become shelfware.

**Seal:** ambition is calibrated *before* any solution is designed (D2 — Ambition Calibration), and Realism Rules strike recommendations the organization cannot absorb.

### Leak #2 — Value without an owner

**Mechanism:** advice detached from operational reality. "Improve data governance" is not realizable value. Value is realized only in a specific process, with a specific owner, addressing a specific pain.

**Seal:** every opportunity must trace to a named pain, in a named process step, with a named owner (D4 — Opportunity Discovery, grounded in a standard process taxonomy).

### Leak #3 — Overestimated fit

**Mechanism:** unverified self-assessment. Respondents answer to look good; capacity gets overestimated; the return case is built on sand.

**Seal:** cross-check verification (D5 — the Red-Flag Catalog) plus two design principles: un-bias (respondents see clean forms) and psychological safety (questions phrased so the truth costs nothing).

### Leak #4 — The chain ends at the report

**Mechanism:** the engagement closes when the document is handed over. Realization is never measured; learning never returns. No study compares the size of the four leaks, but this one is the most consistently unmeasured — only a small minority of organizations measure AI value against cost (§1.3) — and it is the one the assessment industry has normalized.

**Seal:** the AI Value Chain does not close at *Decide*. It closes at *Realize* (owned by the client, prepared by the framework) and *Recalibrate* (measured by the practitioner). An engagement that ends with a score is, by AIROI's definition, unfinished.

---

## 3. The AI Value Chain

### 3.1 Overview

The AI Value Chain is a loop of seven activities. The first five run inside an advisory engagement; the last two extend beyond it — deliberately.

```
Sense → Align → Assess → Shape → Decide → Realize → Recalibrate ↺
```

The activities are universal verbs. Any engagement format (see adoption tiers, Spec 07) is an *operational instance* of the chain — stages and sessions map onto activities, never the other way around.

### 3.2 Activity definitions

#### Sense

- **Core question:** *What does the evidence say about this organization before anyone tells us anything?*
- **What happens:** signals are collected from public sources — financial trajectories, strategic behavior, technology footprint, talent movements, stated pain. Hypotheses are formed and graded (Evidence Grades A/B/C/X).
- **Output:** Evidence Dossier + Hypothesis Pack.
- **Value contribution:** cheap de-risking — evidence gathered before contact lowers the cost of every later error in Potential and Fit estimates.
- **Led by:** Lead Advisor with the AI Co-analyst running parallel research streams. Discipline: D1.

#### Align

- **Core question:** *How much change does this organization want — and how much can it absorb?*
- **What happens:** leadership calibrates the Ambition Vector (Sustain / Scale / Shift) against the advisor's evidence-graded hypothesis. Disagreement is signal, not friction.
- **Output:** validated Ambition Vector, process heat map, named Process Experts.
- **Value contribution:** fixes **Fit** — the most expensive variable to get wrong.
- **Led by:** Lead Advisor with the Sponsor and leadership. Discipline: D2.

#### Assess

- **Core question:** *What is this organization actually capable of — organizationally and in the processes that matter?*
- **What happens:** organizational AI maturity is measured; selected processes get a deep-dive (maturity dimensions, technology reality, pain points, motivations).
- **Output:** Assessment Records with scores, gaps, and red flags.
- **Value contribution:** measures **Capacity** (the second component of Fit) and locates where Potential hides.
- **Led by:** Lead Advisor with Process Experts. Discipline: D3.

#### Shape

- **Core question:** *Where exactly can AI create value here — and who owns that value?*
- **What happens:** observed pain is matched against an opportunity pool; every candidate is anchored to a process step and an owner; sizing is drafted (advisor ∥ co-analyst).
- **Output:** opportunity shortlist with owners, sizing, and implementation options.
- **Value contribution:** shapes **Potential** — value with a name and an address.
- **Led by:** Lead Advisor with the AI Co-analyst. Discipline: D4.

#### Decide

- **Core question:** *What will this organization actually do — and who commits to it?*
- **What happens:** the return case (Decision Report) is pre-read, discussed, challenged, and adjusted; leadership decides which opportunities proceed, which don't, and why; internal-vs-external execution split is agreed; the report is signed off.
- **Output:** approved Decision Report with a 0–3 / 3–6 / 6–12 month roadmap and named ownership.
- **Value contribution:** converts the return case into decisions with ownership. A decision to *wait* is a valid outcome; an undecided report is not.
- **Led by:** Sponsor decides; Lead Advisor enables. Discipline: D5.

#### Realize

- **Core question:** *Is the value actually being created?*
- **What happens:** the client executes the roadmap and moves each opportunity through its remaining commitment gates (Spec 09 §2). The framework does not deliver this activity — it prepares it: owners named at Decide, quick wins sequenced first, each opportunity committed only as far as its evidence reaches (stages K1–K3), implementation rung resolved (A0–A5).
- **Output:** realized changes in the client's processes and economics.
- **Value contribution:** this *is* the return. Everything before it was cost.
- **Led by:** Sponsor. The practitioner's role is preparation (before) and measurement (after).

#### Recalibrate

- **Core question:** *Did the return materialize — and what does that teach the system?*
- **What happens:** at agreed intervals after the engagement, realized return is compared against the return case, attributed, and given a verdict: scale, continue, fix, or stop (Spec 09). Deviations feed back: sector baselines shift, Red-Flag Catalog gains rules, the opportunity pool gains evidence.
- **Output:** Return Records + updated calibration assets.
- **Value contribution:** converts every engagement into calibration for the next one. A practitioner with N engagements runs a measurably sharper system than at their first.
- **Led by:** Lead Advisor with the Sponsor.

### 3.3 Chain properties

1. **The chain is a loop, not a line.** Recalibrate feeds Sense: what was learned about this sector, this size of organization, this class of opportunity, improves the next engagement's starting hypotheses.
2. **The chain closes at realized return, not at the report.** Decide is the last activity the practitioner controls; it is not the last activity of the chain. This property is the framework's structural answer to leak #4.
3. **Activities are not phases.** They can overlap and iterate (Assess and Shape interleave in practice). The chain defines *what must have happened*, not a calendar.
4. **Every activity has a refusal condition.** If Align cannot produce an honest Ambition Vector, the chain should stop — proceeding with a false Fit manufactures a false return case. Stopping early is a legitimate, cheap outcome.

---

## 4. The Return Equation

### 4.1 Definition

```
Return(o) = Potential(o) × Fit(o)      where Fit(o) = Match(o, Ambition) × Capacity(o)
```

Return is judged **per opportunity `o`**; the portfolio's return is the sum of its opportunities' returns **within each return form** — cash, freed capacity, avoided loss (D4 §5). Forms are reported side by side and never added together: an hour freed is not a euro received.

- **Potential** — the **net** value an opportunity creates *if realized* over the engagement's horizon: benefit (efficiency gained, revenue enabled, risk reduced, capacity freed) **minus the full cost of getting it** — build, run, human oversight, and the change of work. A range, not a point; the range may include zero or loss. Always anchored to a specific process and owner (leak #2). A benefit quoted without its cost is not Potential.
- **Ambition** — how much change the organization *wants*, expressed as the Ambition Vector (Sustain / Scale / Shift, 100 points). The vector is a **distribution, not a magnitude**: it says where the organization wants change, not how much "ambition" it has. A Sustain-dominant organization is not low on ambition — it can have excellent fit for efficiency work.
- **Match** — how well the opportunity's ambition class matches the vector: `strong` / `partial` / `none` (D4 §4). Match acts as a filter and a discount, never as arithmetic on the vector.
- **Capacity** — how much of *this* change the organization *can absorb*: the ACM prerequisites for the opportunity's rung and action level, data readiness for its data requirement, the flow state of the owning team, and change leadership behind it (ACM CHANGE_LEADERSHIP — coalition, track record, manager readiness). The organization-wide ACM score is an input, not the answer.
- **Fit** — match times capacity for that opportunity. An opportunity the organization wants but cannot absorb has low fit; so does one it can absorb but does not want.

At portfolio level the vector plays a second role: the **shape** of the shortlist across Sustain / Scale / Shift should roughly mirror it (RF-48).

### 4.2 The equation is a reasoning discipline, not arithmetic

The Return Equation structures judgment; it does not replace it. The framework deliberately refuses false precision: Potential is estimated in ranges with evidence grades, Fit is calibrated qualitatively against baselines and realism rules. What the equation enforces is the *multiplication logic*:

- **High Potential × low Fit ≈ zero.** Shelfware. No amount of opportunity value survives an organization that won't or can't absorb it.
- **High Fit × low Potential ≈ zero.** Busywork. Eager, capable organizations can still spend a year automating things that don't matter.
- **Nothing in the equation rewards a high maturity score.** Maturity is one input into Capacity — never the goal.
- **Nothing in the equation rewards a Shift-heavy vector.** More Shift is not more Fit; a vector only says which opportunities fit.

### 4.3 Consequences for sequencing

Because Return multiplies Potential by Fit, an error in ambition invalidates every downstream estimate at once — and ambition is calibrated with leadership in hours, while Potential takes field weeks. **The chain therefore calibrates ambition before investing in Potential**: Align precedes Assess and Shape. This is the framework's core sequencing rule and the reason D2 exists as a separate discipline.

The cost asymmetry is a working hypothesis (§1.3, Grade C). The opposite risk is real: Potential searched only where ambition points can miss higher-value areas (for example back-office work in an organization whose stated ambition is commercial). D4 therefore records parked candidates with reasons, and Recalibrate checks whether parked items would have paid.

### 4.4 Anti-patterns

| Anti-pattern | What it looks like | Which leak it feeds |
|---|---|---|
| **Score worship** | maturity score presented as the finding | #4 |
| **Ambition inflation** | taking leadership's transformation language at face value (language is the weakest evidence tier) | #1, #3 |
| **Orphan value** | opportunity lists with no process anchor or owner | #2 |
| **Precision theater** | Return computed to two decimal places from graded estimates | #3 |
| **Fit-blind roadmaps** | sequencing by opportunity value alone, ignoring absorption capacity | #1 |
| **Gross return** | benefits presented without oversight and change cost, or cash and freed hours added into one figure | #3, #4 |
| **All-or-nothing approval** | funding full rollout at the Decision Session because the case looked good on paper | #3, #4 |
| **Vector arithmetic** | multiplying or scoring the Ambition Vector as if more Shift meant more Fit | #1, #3 |
| **Average-capacity Fit** | judging an opportunity's Fit from the organization-wide maturity average instead of what that opportunity needs | #3 |

---

## 5. Value doctrine

### 5.1 Return ≠ Score

A maturity score is an **output** — an intermediate measurement. Return is the **outcome**. The framework measures scores exclusively as inputs to a return decision, never as deliverables. Any artifact whose final line is a score has stopped one activity short of its purpose.

### 5.2 Return is co-realized

Return is not "delivered" by the practitioner. It is co-realized: the practitioner supplies evidence, calibration, and an honest return case; the Sponsor supplies decisions, capacity, and execution. An engagement without client decisions produces a research artifact, not a return. This is why *Decide* requires named ownership and why *Realize* belongs to the Sponsor.

### 5.3 Honesty is load-bearing

Every mechanism in the system — evidence grades, un-bias, psychological safety, red flags, realism rules — exists to keep one thing intact: **the honesty of the inputs to the Return Equation.** A flattering Fit estimate is not a kindness to the client; it is a defect that surfaces later as a failed roadmap.

---

## 6. The four dimensions

Every discipline examines the organization through four dimensions. No finding is complete until it has been checked against all four; the Red-Flag Catalog (Spec 05) encodes cross-dimension consistency rules.

| Dimension | What it covers | Typical failure when ignored |
|---|---|---|
| **People & Judgment** | sponsorship, skills, change capacity, psychological safety | perfect tooling, no adoption |
| **Evidence & Data** | signals, evidence grades, data readiness | AI on a foundation that can't feed it |
| **Processes & Value Streams** | process anchoring (taxonomy-based), pain, value streams | value with no address (leak #2) |
| **Technology & Partners** | tooling landscape, vendors, build/buy/own decisions | strategy that ignores what's already installed |

The dimensions are lenses, not silos: a single opportunity is examined through all four before it enters the return case.

---

## 7. The Recalibration Loop

The system learns. After each engagement, three calibration assets are updated from measured outcomes:

| Asset | What updates it | What it improves |
|---|---|---|
| **Sector baselines** | validated Ambition Vectors per sector and size | sharper starting hypotheses in *Sense* / *Align* |
| **Red-Flag Catalog** | inconsistencies that turned out to matter (or not) | earlier detection of leaks #1 and #3 |
| **Opportunity pool** | opportunities that realized (or failed) with evidence | better matching and sizing in *Shape* |

The loop is what makes the framework a *system* rather than a checklist: the same practitioner, running the same chain, produces measurably better-calibrated return cases over time. Calibration assets are defined by the framework as **formats**; their accumulated content is the practitioner's own asset and competitive advantage.

---

## 8. Document map

| Spec | Title | Elaborates |
|---|---|---|
| **00** | The AI Value System | *(this document)* |
| 01 | Guiding Principles | the seven decision rules |
| 02 | Lifecycle | stages, actors, governance, quality gates; mapping stages → chain activities |
| 03 | Disciplines D1–D5 | execution detail per discipline, incl. Return Equation contribution |
| 03/ACM | The AIROI Capacity Model | 7-domain organizational AI capacity model used by D3 (NIST AI RMF-grounded; C7 for AI that acts) |
| 04 | Data Standard | JSON envelope, field schema, Evidence Grades, rationale contract, margin notes |
| 05 | Red-Flag Catalog | declarative cross-check rules (trigger, severity, session action) |
| 06 | Artifacts | templates, minimum sets per tier, report gradient |
| 07 | Adoption | tiers as return-confidence levels, client commitments, quality gates |
| 08 | Glossary | canonical definitions |
| **09** | Realize & Recalibrate | commitment gates after Decide, Return Record, attribution, verdicts, calibration arithmetic |
| 03/PDM | Process Deep-Dive Model | statement-pick model for D3 lens 2 |

Documents 01–09 elaborate this one; this document is the root they attach to.

---

*AIROI Framework · CC-BY-SA 4.0*
