# Changelog

All notable changes to the AIROI Framework blueprint and specification.

## v0.13 — Executable gates, staged commitment, closed loop

The rules can now be run, not only read; Decide approves a stage instead
of a project; and the Recalibrate promise has a protocol.

**Breaking for existing files:** ACM domains are renamed **D1–D7 → C1–C7**
(same order), because they collided with disciplines D1–D5. Field codes
(`VALUE_OWNERSHIP`, …) are unchanged, so exported answers stay readable.

### Logic corrected

- **Commitment stages K0–K3** (D5 Part 3) — Park, Prove, Pilot, Operate,
  each with entry conditions, `stage_budget`, and `next_gate`. Before, the
  rules asked at Decide for evidence that only a test can produce.
  Tiers cap the stage: Pulse K1, Case K2, Launch K2 with K3 prepared.
- **Potential is net** — benefit minus build, run, oversight, and change,
  always a range. RF-55 is now "Incomplete cost" and critical (was
  advisory, change cost only).
- **Return forms are not added together** — `cash`, `capacity`,
  `avoided_loss`. Freed capacity without a named use counts as zero.
- **Prerequisites are not averages** — a missing stop mechanism could be
  averaged away by good logging. Now every sub-capacity must be assessed
  and none may sit below a floor (ACM §5).
- **Deterministic ranking** — Fit class, then the low end of net
  Potential, above a materiality threshold agreed with leadership (D4 §6).
- **RF-40** — an F2 owner may carry one quick win per horizon; the old
  rule allowed "quick wins only" and zero slots at once. Counted per owner
  and horizon. **RF-33** no longer fires at S0.
- **RF-50, RF-51, RF-52 cannot be carried** by a note.

### Added

- **Spec 09 Realize & Recalibrate** — who holds gates, Return Record, the
  highest grade each attribution method allows, verdicts and causes, how
  far one engagement may move a baseline, when a rule is demoted.
- **RF-59…RF-64** — immaterial opportunity, commitment above evidence,
  rubber-stamp oversight, unredeployed capacity, return above its
  attribution, missed gate. Catalog version 5, 64 rules, with exact
  default thresholds for every rule (Spec 05 §8).
- **PDM** — the process deep-dive model and its instrument.
- **Decision Workbench**, a command line (`tools/airoi.mjs`), a schema for
  the engagement file (Spec 04 §10), tests, a worked example, a guide.
- The rule tables and the PDM are generated from `catalog/`.

### Defects fixed in the two published instruments

- **Ambition Calibration changed the agreed vector silently.** The
  headline and the Markdown export showed adjusted numbers that nobody in
  the room had agreed to and that differed from the JSON export. The
  agreed vector is now shown everywhere; corrections are proposals in
  advisor mode.
- **An untouched 33/34/33 slider was exported as an answer.**
- **Imported hypotheses appeared as selected answers in respondent mode**
  in both instruments, which violates P5. They are now visible to the
  advisor only and stay out of respondent exports.
- RF thresholds differed between instruments and catalog (RF-01, RF-09);
  RF-04 was missing. Imported text is escaped.

### Regulation and sources (checked December 2026)

- AI Act Art. 4 wording after Regulation (EU) 2026/1744; two prohibited
  practices from 2 December 2026; NIST SI RMF 2.0 initial public draft
  tracked. The constants of stages, floors, and shrinkage are framework
  hypotheses, listed as such (Spec 00 §1.3); no delivery cycle has tested
  them yet.

## v0.12 — Run-time agent cost, stopping-rule evidence, agent governance

Six additions where AIROI was silent or weaker than public analyst
positions (Gartner press releases and articles, April–November 2026).
Structure and vocabulary unchanged; no proprietary analyst material is
included (ATTRIBUTIONS). Analyst forecasts inform rules at most as
Grade C.

- **Run-time cost of agents** — for `agent` archetypes and X2+
  opportunities cost per outcome is sized as a run-time distribution
  (expected and tail token volume), not list price × calls; new
  Acceptance Card field `cost_ceiling` (per outcome and per period,
  tested automatic stop); new rule **RF-58 List-price agent sizing**.
  (D4 §5, D5 Part 2–3, Spec 06 §2.10, Spec 05)
- **Evidence for kill criteria** — new Spec 00 §1.3 row: stopping rules
  for pilots and low-value production AI correlate with top performance
  (survey, correlation); bounded-autonomy row refreshed (cancellation
  forecast reaffirmed October 2026; fewer than 10 % of agentic
  deployments with robust return).
- **Headcount reduction is not return** — an `efficiency` case resting
  on workforce reduction still needs its measured outcome metric;
  RF-49 extended. (D4 §5, Spec 05)
- **Agents below X2 and unsanctioned agents** — D7 is N/A only when no
  agent is in scope; X0/X1 agents are assessed on AGENT_IDENTITY and
  ACTION_TRACEABILITY and need an owner, scoped data access and usage
  logging (RF-45 extended); the AI Register lists every agent found in
  scope with a `sanction` status; ACTION_BOUNDS L3 requires isolated
  execution for agents that run code or tools. (ACM §1 and D7, Spec 06
  §2.11, D5 Part 5, capacity-assessment instrument)
- **Data meaning** — `data_requirement` for A3+ and X2+ opportunities
  includes agreed business definitions, current operational state and
  provenance, each with an owner; DATA_STEWARDSHIP L2/L3 revised.
  (D4, ACM D3, capacity-assessment instrument)
- **Role redesign** — the realization handoff for X2+ opportunities
  names which roles change, who supervises the agent, and what the
  freed capacity does; `cost_of_change` covers redesign of roles.
  (D5 Part 5, Spec 06 §2.10)
- **Housekeeping** — Spec 00 §1.3 state moved to December 2026 with
  dated Gartner sources; stale "Documents 01–08 are planned" in Spec 00
  §8 corrected; Red-Flag Catalog version 4 (58 rules); README and
  glossary updated.

## v0.11 — Tiers renamed: Pulse / Case / Launch; research-based revision

### Research-based revision (2026-11)

Corrections from four external reviews (ROI evidence, capacity & change,
delivery & technology, regulation & standards). Version number unchanged.

- **Return Equation corrected** — Fit is judged per opportunity:
  `Fit(o) = Match(o, Ambition) × Capacity(o)`. The Ambition Vector is a
  100-point distribution, not a magnitude, and is never multiplied; it
  enters Fit through the ambition match (strong / partial / none) and
  shapes the portfolio (RF-48). Capacity is checked against what the
  opportunity needs, not the organization-wide average. (Spec 00 §4,
  D2, D4 §4, Spec 08)
- **Action axis for AI that acts** — new mandatory attribute
  `action_level` X0 Inform · X1 Draft · X2 Act with approval · X3 Act
  within bounds, orthogonal to the Adaptation Ladder; stakes for X2+
  classified on the worst plausible action; action–oversight coherence;
  climb on evidence for autonomy; archetype `agent`. (D4 §3, D5 Part 2)
- **ACM v0.2** — new domain **D7 Agency & Control** (AGENT_IDENTITY,
  ACTION_BOUNDS, ACTION_TRACEABILITY; N/A only when nothing in scope
  acts) and new sub-capacity **CHANGE_LEADERSHIP** in D1 (now 7 domains,
  22 sub-capacities). Level statements revised: AI literacy (EU AI Act
  Art. 4), shadow AI and value-not-usage in ADOPTION_INCENTIVES,
  output-quality norms in SAFE_USE_CULTURE, end-to-end redesign in
  PROCESS_INTEGRATION L3, system learning in CONTINUOUS_LEARNING L3.
  NIST crosswalk corrected (decommissioning GOVERN 1.7, human oversight
  GOVERN 3.2 / MAP 3.5, third parties GOVERN 6 / MANAGE 3) and extended
  to NIST AI 600-1.
- **Evidence base** — new Spec 00 §1.3 citing public evidence for the
  framework's empirical claims; leak #4 no longer called "the largest";
  untested assumptions (sector baselines, ambition-before-potential cost
  asymmetry, co-analyst time saving, tier confidence, heuristic
  thresholds) marked as Grade C hypotheses to test before v1.0.
- **Sizing** — productivity evidence rule (self-reported savings ≤ Grade
  C, ranges incl. negative outcomes), cost of change in estimates and
  Acceptance Cards, cost per outcome re-estimated at each review.
- **Regulation** — per-opportunity `ai_act_class` and `ai_act_role`,
  separate from stakes; Decide gates for prohibited and high-risk use;
  dated EU AI Act obligations (as amended by Reg. (EU) 2026/1744) as
  roadmap constraints; `REGULATORY_FRAMES` key `ai_regulation` split
  into `eu_ai_act_high_risk` / `eu_ai_act_general` / `ai_regulation_other`;
  ATTRIBUTIONS extended (AI 600-1, ISO/IEC 42005/42006, EN 18286, OWASP,
  MITRE ATLAS, agentic references).
- **AI Register & Acceptance Card** — model, vendor, version, vendor
  retirement date, agent identity; re-eval on every model change;
  `reeval_trigger` and `cost_of_change` card fields.
- **Co-analyst operating rules** — confidentiality, human source
  verification before Grade A/B, provenance, disclosure, live-use
  consent. (Spec 02 §1, P7)
- **Red-Flag Catalog v3** — 15 new rules RF-43…RF-57 (agents,
  portfolio shape, productivity evidence, AI Act, model lifecycle, cost
  of change, AI-sourced evidence); RF-13 narrowed to high-risk
  obligations; RF-17 reworded for shadow AI. Catalog now 57 rules.
- **Reference implementations** — capacity instrument updated to ACM
  v0.2 (D7, CHANGE_LEADERSHIP, revised statements, RF-43, RF-53, new
  regulatory keys); ambition instrument regulatory keys updated.
- **Blueprint/README** — fixed "mythology" typo, removed the obsolete
  implementation decision tree, corrected domain and rule counts;
  open item 4 (security) resolved, items 7 and 8 narrowed.

### Tiers renamed

- Adoption tiers renamed to speak the value language — each tier is
  named for what the client buys: **Pulse** (a directional pulse check
  of return potential), **Case** (the full, defensible return case with
  a roadmap), **Launch** (the case plus realization readiness: business
  cases, architecture, backlog, 90-day plan). Blueprint open item 2
  resolved.

## v0.10 — AIROI confirmed as the definitive name

- "Working name" caveats removed across the blueprint, all specification
  documents, the proposal, and the repository description. Blueprint
  open item 1 resolved.

## v0.9 — EP-01 Value Engineering Extension Pack implemented

All four extensions from proposals/EP-01 are now part of the
specification:

- **E1 Stakes & Oversight** — Stakes Ladder (S0–S3) and Oversight Modes
  (O1–O4) as mandatory shortlist attributes with a proportionality rule
  enforced as a Decide gate; new **AI Register** handover artifact
  carrying the sunset discipline (review date + retirement criterion
  per entry). (D4 §3, D5, Spec 04 §9, Spec 06 §2.11)
- **E2 Acceptance Cards** — "no measurement, no approval": per approved
  opportunity a card with outcome metric, measured baseline, ranged
  target, eval method, quality bar, kill criteria, and review interval;
  Recalibrate now reads the cards and audits the register. Resolves the
  blueprint's return-measurement open item. (D5, Spec 02, Spec 06 §2.10)
- **E3 Adaptation Ladder** — implementation postures A0–A5 with ACM
  prerequisites and lock-in profiles replace the four-option decision
  tree; climb-on-evidence rule; unit-economics sizing (cost per
  outcome, quality-cost-latency triangle, cascade pattern) and
  value-class portfolio mix. (D4 §5, D5, Spec 04 §9)
- **E4 Flow & Absorption** — Delivery Flow States (F1–F4) from
  observable flow signals as D3's third lens; flow traces added to D1
  research; Absorption Rules (WIP limit, underwater rule, stakes–flow
  rule) validate the roadmap as a Decide gate; culture-texture probe.
  (D1, D3, D5, Spec 04 §9)
- **Red-Flag Catalog v2**: 12 new Decide-stage rules RF-31…RF-42
  (catalog now 42 rules). Lifecycle exit criteria and quality gates
  extended; adoption invariant now includes Acceptance Cards; glossary
  +16 terms.

## v0.8 — The AIROI Capacity Model (resolves blueprint open item 3)

- **AIROI Capacity Model (ACM)** — an original organizational AI capacity
  model replacing the previously adapted third-party maturity assessment.
  6 domains (Direction & Accountability · People & Adoption · Data
  Readiness · Delivery & Integration · Trust & Control · Operations &
  Learning) × 3 sub-capacities = 18 measurements, each with three
  original level statements (L1 Emerging / L2 Established / L3 Embedded)
  plus the uniform L0 / N/A semantics. Grounded in the public-domain
  NIST AI RMF via a function and trustworthiness-characteristics
  crosswalk. Spec: `spec/03-disciplines/ACM-capacity-model.md`.
- **Capacity Assessment instrument**
  (`reference-implementations/capacity-assessment.html`) — statement-pick
  capacity cards, honest per-domain scoring with L0/N-A/skip annotations,
  red flags RF-10…RF-20 with catalog IDs, Spec 04 envelope
  import/export, advisor/respondent modes, bilingual EN/SK. The spec
  document and the instrument are generated from a single model
  definition, so statements cannot drift apart.
- **Licensing consequence:** the framework now contains no adapted
  third-party content. Its CC-BY-SA license is a choice, no longer an
  obligation inherited from adaptation. ATTRIBUTIONS restructured
  (adapted-works section removed; NIST promoted to grounding framework);
  D3 lens 1 rewritten; README and Blueprint updated.

## v0.7 — First reference implementation

- **Ambition Calibration instrument** (`reference-implementations/
  ambition-calibration.html`) — a self-contained bilingual (EN default,
  SK toggle) single-page instrument for the Alignment Session,
  implementing Spec 03/D2 and conforming to Spec 04 and Spec 05:
  - linked-slider Ambition Vector (Sustain / Scale / Shift, sum-100
    embodied in the UI)
  - advisor / respondent dual rendering (Spec 04 §6): evidence-grade
    chips, editable rationale callouts, and per-section margin notes
    exist only in advisor mode
  - Hypothesis Pack envelope import and full envelope export (Spec 04
    §1–§2), plus Markdown export and clipboard copy
  - vector computation with posture/momentum signal adjustments and
    Realism Rules; red flags cite catalog IDs RF-01…RF-09 (Spec 05)
  - built fresh (new layout: sticky section rail + scrolling page; new
    palette) rather than ported, per the sources policy
- Verified: JS syntax check clean; structure counts (10 sections,
  9 margin notes) as designed

## v0.6 — Full specification draft

Complete draft of the remaining specification (all in English):

- **Spec 01 — Guiding Principles**: seven ordered decision rules (Focus on
  return · Evidence over opinion · Hypotheses not summaries · Realism
  before ambition · Un-bias by design · Psychological safety · Advisor in
  the loop), each with rationale, practice guidance, and anti-patterns;
  conflict-resolution rule (lower number wins)
- **Spec 02 — Lifecycle**: four actors in three lanes, stage map with
  chain mapping and return contributions, full stage definitions with
  exit criteria, feedback discipline, 11 quality gates, refusal and stop
  conditions
- **Spec 03 — Disciplines D1–D5** (one document each): purpose, core
  question, method, outputs, rules, anti-patterns, Return Equation
  contribution. D2 carries sector baselines for the Ambition Vector and
  Realism Rules; D3 carries both capability lenses (organizational
  maturity adapted from OWASP AIMA, and the process deep-dive incl. AI
  archetypes); D4 defines the opportunity-pool entry format; D5 the
  implementation decision tree with "No AI" as a first-class option
- **Spec 04 — Data Standard**: JSON envelope, five field types incl. the
  Ambition Vector invariants, Evidence Grades, the rationale contract,
  margin notes with canonical facilitation markers, mechanical un-bias
  enforcement (advisor/respondent render modes), validation rules,
  schema versioning
- **Spec 05 — Red-Flag Catalog**: rule format + initial catalog of 30
  rules (RF-01…RF-30) across ambition consistency, capability
  consistency, and pain–motivation alignment; catalog governance via the
  Recalibration Loop
- **Spec 06 — Artifacts**: register, full definitions with quality
  criteria, Decision Report gradient structure, minimum artifact sets
  per tier
- **Spec 07 — Adoption**: tiers as return-confidence levels, client
  commitments, per-tier quality-gate deltas, conformance rules for
  adaptations
- **Spec 08 — Glossary**: canonical definitions of all framework terms

## v0.5 — First specification document

- **Spec 00 — The AI Value System** (`spec/00-ai-value-system.md`, English,
  draft): the root specification. Defines the AVS model, the four value
  leaks with their seals, the AI Value Chain with full activity
  definitions (core question, outputs, value contribution, leadership,
  refusal conditions), the Return Equation as a reasoning discipline
  (with anti-patterns), the value doctrine (Return ≠ Score,
  co-realization, honesty as load-bearing), the four dimensions, the
  Recalibration Loop, and the document map for specs 01–08

## v0.4 — Value-first rewrite

- Purpose reframed around **value leaks**: four points where value escapes
  between AI ambition and realized return (potential–fit mismatch, value
  without an owner, overestimated fit, chain ending at the report) — the
  framework is the sealing system for these leaks
- New guiding principle #1: **Focus on return** (7 principles total);
  remaining principles annotated with their Return Equation role
- Lifecycle stages, disciplines, roles, and artifacts each gained an
  explicit value column (contribution to return / Return Equation)
- "Scoring systems" renamed to **Measurement systems** — measurements are
  Return Equation inputs, never deliverables
- Adoption tiers reframed as **return-confidence** levels
- "What the framework is NOT" now opens with "not a maturity scorecard"
- New open item: how to measure realized return in Recalibrate
  (follow-up interval, metrics, ownership) — key for the leak #4 claim

## v0.3 — AI Value System (mythology layer)

- Added the **AI Value System (AVS)** as the framework's top-level model: signals & demand in, realized return out
- Added the **AI Value Chain** — 7 activities (Sense → Align → Assess → Shape → Decide → Realize → Recalibrate) forming a loop; engagement stages are their operational instance
- Added the **Return Equation** (Return = Potential × Fit, Fit = ambition × capacity) and the **Return ≠ Score** distinction
- Added **four dimensions** (People & Judgment · Evidence & Data · Processes & Value Streams · Technology & Partners)
- Added the **Recalibration Loop** (retrospectives update baselines, catalogs, and the opportunity pool)
- Authoring roadmap: new `spec/00-ai-value-system.md` as the first document
- Red line added: structural inspiration from other frameworks never borrows their text, terminology, or brand

## v0.2 — Vocabulary and structural divergence

- Ambition Vector with **Sustain / Scale / Shift** axes
- **Evidence Grades A/B/C/X** replace bracket confidence markers
- Staged lifecycle naming (Groundwork → Alignment → Field → Decision → Retrospective)
- Roles: Sponsor / Lead Advisor / AI Co-analyst / Process Expert
- Seven practices regrouped into **five disciplines (D1–D5)**
- Artifacts renamed (Evidence Dossier, Hypothesis Pack, Decision Report, Executive Pre-Read); tiers Pulse / Core / Deep
- Component inventory moved out of the repository; sources policy added

## v0.1 — Founding

- Blueprint, README, LICENSE (CC-BY-SA 4.0), ATTRIBUTIONS
- Working name AIROI (AI + ROI); prior working name AMBIT recorded in alternatives
