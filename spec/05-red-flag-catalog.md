# AIROI Specification 05 — Red-Flag Catalog

> **Status:** Draft · **Spec version:** 0.3 · **Catalog version:** 5 (64 rules) · **Framework:** AIROI
> **License:** CC-BY-SA 4.0 — see [LICENSE.md](../LICENSE.md) · Attributions: [ATTRIBUTIONS.md](../ATTRIBUTIONS.md)

---

## 0. About this document

The declarative catalog of cross-check rules that guards the honesty of Return Equation inputs (leak #3). Rules fire on instrument data; instruments implement the catalog, never define it — that includes thresholds.

The rule tables are generated from [`catalog/red-flags.json`](../catalog/red-flags.json), the machine-readable source. Nobody is expected to walk 64 rules by hand: `node tools/airoi.mjs check <file>` and the Decision Workbench evaluate them on the engagement file (Spec 04 §10). The advisor's work starts where a rule fires.

**Rule format:**

| Field | Content |
|---|---|
| `id` | stable identifier `RF-nn` |
| `name` | short memorable name |
| `trigger` | declarative condition over instrument fields |
| `severity` | 🚩 critical (must be resolved or explicitly carried) / ⚠ advisory (validate) / ℹ scope (methodological) |
| `action` | what the advisor does in session or synthesis |
| `test` | the default operational test — the exact condition and threshold (§8) |

Severity semantics: a 🚩 rule that ships unresolved and unflagged makes the report defective (D5 rule 1). The catalog grows through the Recalibration Loop — rules that never predicted anything real get demoted; recurring failure patterns get promoted into rules.

---

## 1. Ambition consistency (Alignment-stage rules)

<!-- generated:RF-01..RF-09 -->
| id | name | trigger | sev | action |
|---|---|---|---|---|
| RF-01 | **Ambition × uncertainty mismatch** | Shift > 30 while tolerance for uncertainty is low | 🚩 | validate readiness to operate under uncertainty; apply Realism Rule (move Shift → Scale) if unresolved |
| RF-02 | **Ambition × leadership split** | high Shift while leadership direction is actively contested | 🚩 | clarify agenda ownership; polarization itself is a finding — do not average it away |
| RF-03 | **Ambition × momentum mismatch** | high Shift in a self-declared stable, no-pressure situation | 🚩 | interrogate the rationale; ambition without pressure rarely gets funded |
| RF-04 | **Ambition × capacity mismatch** | Scale + Shift high while foundational capability (data readiness, governance) is low | 🚩 | foundation-first sequencing; re-cut the roadmap |
| RF-05 | **Horizon mismatch** | high Shift with expectation of measurable results within a quarter | 🚩 | reset expectations or reduce Shift; structural change has structural timelines |
| RF-06 | **Track-record mismatch** | high Shift while the last major change initiative visibly under-delivered | ⚠ | strengthen delivery capability before structural ambition |
| RF-07 | **Investment × ambition mismatch** | combined change ambition high while investment willingness is minimal | 🚩 | one of the two is wrong — resolve before Decide |
| RF-08 | **Posture × ambition mismatch** | protect-the-base budget posture with high Scale/Shift ambition | 🚩 | reconcile posture and ambition with the Sponsor |
| RF-09 | **Existential signal without Shift** | leadership flags existential/strategic threat while Shift is low | ⚠ | probe: threat unowned, or threat overstated? |
<!-- /generated -->

## 2. Capability consistency (Assess-stage rules)

<!-- generated:RF-10..RF-20 -->
| id | name | trigger | sev | action |
|---|---|---|---|---|
| RF-10 | **Governance gap** | implementation/deployment maturity substantially ahead of governance maturity | 🚩 | shipping without policy — governance catch-up enters the roadmap's first horizon |
| RF-11 | **Deploy without verification** | implementation maturity substantially ahead of verification/testing maturity | 🚩 | untested production AI — verification enters the first horizon |
| RF-12 | **Privacy gap under privacy regime** | privacy maturity low while privacy regulation applies | 🚩 | compliance risk — legal exposure precedes any new AI initiative |
| RF-13 | **Responsibility gap under high-risk AI regulation** | Trust & Control (ACM C5) low while high-risk AI obligations apply (`REGULATORY_FRAMES` includes `eu_ai_act_high_risk` or equivalent AI-specific regulation) | 🚩 | same treatment as RF-12. Obligations that reach almost every EU organization (Art. 4 literacy, Art. 50 transparency) do not trigger RF-13 — see RF-53 |
| RF-14 | **Operations gap at scale** | operations maturity low while AI is already deployed organization-wide | 🚩 | incident exposure — operational controls before expansion |
| RF-15 | **Lopsided maturity** | high variance across maturity domains | ⚠ | roadmap must coordinate progression, not only fix the weakest domain |
| RF-16 | **Foundational maturity** | overall maturity very low across most domains | ⚠ | a strategic program is needed, not point fixes — reflect in tier/scope conversation |
| RF-17 | **Inconsistent self-image** | high self-assessed maturity while no *sanctioned* AI is in production use | ⚠ | validate answers; instrument may have measured aspiration. Do not read "no sanctioned AI" as "no AI": personal (shadow) AI use is near-universal — probe it as a separate signal (ADOPTION_INCENTIVES L1) |
| RF-18 | **Cherry-picked maturity** | top-level maturity coexisting with "not in place" within one domain | ⚠ | interrelated sub-practices rarely span L3 and L0 — validate both ends |
| RF-19 | **Incomplete assessment** | large share of sub-practices left unassessed | ⚠ | complete or explicitly scope-limit before the results carry weight |
| RF-20 | **Scope misfit** | large share of sub-practices marked not-applicable | ℹ | verify the instrument fits the organization; consider a scoped subset |
<!-- /generated -->

## 3. Pain–motivation alignment (Field-stage rules)

<!-- generated:RF-21..RF-30 -->
| id | name | trigger | sev | action |
|---|---|---|---|---|
| RF-21 | **Distress signal** | very many pain points selected at once | ⚠ | prioritize top 3 before proceeding — "solve everything" paralyzes shaping |
| RF-22 | **Pain without vision** | pains recorded, no motivations | 🚩 | articulate the to-be picture before opportunities — pain alone doesn't fund change |
| RF-23 | **Vision without pain** | motivations recorded, no concrete pains | ⚠ | generic motivation won't survive prioritization — anchor in stories |
| RF-24 | **AI motivation × data reality** | "add AI" motivation while assessed data quality is poor | 🚩 | data foundation precedes AI — sequence accordingly |
| RF-25 | **Automation × standardization** | "automate" motivation while process standardization is low | 🚩 | automating chaos yields faster chaos — standardize first |
| RF-26 | **Compliance blind spot** | compliance named as pain while no compliance metric is tracked | ⚠ | measurement gap — cheap fix, high signal |
| RF-27 | **Single-point dependency** | business-critical process executable by one person | 🚩 | key-person risk enters the risk register regardless of AI plans |
| RF-28 | **End-of-life foundation** | critical process runs on an unsupported/end-of-life system | 🚩 | continuity risk precedes enhancement investment |
| RF-29 | **Automated but unmeasured** | high automation with no performance metrics | ⚠ | invisible degradation — instrument the process |
| RF-30 | **Fragmented integration** | many systems in one process integrated by manual re-keying | 🚩 | highest-leverage improvement area; often beats any AI candidate |
<!-- /generated -->

## 4. Decision & realization rules (Decide-stage rules — EP-01)

<!-- generated:RF-31..RF-42 -->
| id | name | trigger | sev | action |
|---|---|---|---|---|
| RF-31 | **Stakes–oversight mismatch** | oversight mode below the proportionality rule for the stakes, or an action level and oversight mode that do not cohere (D4 §3) | 🚩 | tighten oversight or record a formal Sponsor exception in the report |
| RF-32 | **Unclassified stakes** | shortlisted opportunity without `stakes`, `action_level`, or `oversight_mode` | 🚩 | classify before the opportunity may enter the approval list |
| RF-33 | **Autonomy without monitoring** | S1+ opportunity at O3/O4 while operations capacity (ACM C6) does not hold at 2 | 🚩 | either build monitoring capacity first or tighten the mode; S0 opportunities are exempt — their failures are, by definition, instantly correctable nuisances |
| RF-34 | **Approval without acceptance card** | opportunity committed to K1 or beyond without an Acceptance Card | 🚩 | no measurement, no approval — write the card or park the opportunity |
| RF-35 | **Deployment without baseline** | opportunity committed to K2 or beyond whose baseline is not measured | 🚩 | hold at K1 until the baseline is measured; an unproven baseline makes the return unprovable |
| RF-36 | **Activity metric as success** | Acceptance Card success metric measures usage, not outcome | ⚠ | rewrite the metric as an outcome (time, cost, quality, revenue, risk) |
| RF-37 | **Rung above capacity** | Adaptation Ladder rung above the organization's ACM prerequisites | 🚩 | at K2+ drop to the highest supported rung or close the capability gap first; at K1 the gap is recorded as a condition of the next gate |
| RF-38 | **Rung above evidence** | rung A3 or higher committed to K2+ without eval evidence that a lower rung fails the bar | ⚠ | use K1 to run the lower rung on the same reference case set; climb on evidence, not appeal |
| RF-39 | **Single-class portfolio** | all shortlisted opportunities share one value class | ℹ | surface the mix to the Sponsor — a one-sided portfolio is a strategic signal, not necessarily an error |
| RF-40 | **Roadmap overcommitment** | an owner carries more than one opportunity in the same horizon, or an F2 owner carries anything other than a quick win (S0/S1, X0/X1, rung ≤ A2) | 🚩 | sequence, don't shrink — respect the WIP limit |
| RF-41 | **Underwater assignment** | new opportunity assigned to a team in flow state F1 | 🚩 | first roadmap item for that team is flow recovery itself |
| RF-42 | **Stakes–flow mismatch** | S2+ opportunity at K2+ carried by a team below F3 | 🚩 | reassign, delay, or reduce stakes exposure |
<!-- /generated -->

## 5. Agency, regulation & lifecycle rules (Decide-stage rules — v0.11, v0.12)

<!-- generated:RF-43..RF-58 -->
| id | name | trigger | sev | action |
|---|---|---|---|---|
| RF-43 | **Agent above control capacity** | opportunity at action level X2+ while the ACM C5, C6, or C7 prerequisite does not hold (level, floor, or assessment; Spec 03/ACM §5) — including C7 rated N/A | 🚩 | drop to X1 (AI drafts, human executes) or put the missing control capacity into the first horizon; at K1 the gap is recorded as a condition of the next gate |
| RF-44 | **Autonomy above evidence** | X3 committed to K2+ without eval evidence from operation at X2 meeting the Acceptance Card quality bar | 🚩 | start at X2; widen autonomy when controls and evidence earn it |
| RF-45 | **Unbounded agent** | X2+ opportunity or register entry without own agent identity, least-privilege `tool_reach`, named log owner, or tested stop mechanism — or an X0/X1 agent without an owner, scoped data access, or usage logging | 🚩 | define all four (X2+) or all three (X0/X1) before approval or rollout; an agent nobody can identify, scope, or stop is not approvable |
| RF-46 | **Untrusted input steers actions** | X2+ agent processes external or untrusted content (mail, web, uploaded documents, other agents) and can take consequential actions without per-action approval | 🚩 | isolate untrusted input from action authority, or require approval for consequential actions (goal hijack / prompt injection — see OWASP Agentic Top 10) |
| RF-47 | **Under-classified action** | `irreversible` action reaching customers, money, or persons classified below S2 — or X2+ stakes classified on intended output rather than worst plausible action | 🚩 | reclassify stakes on the worst plausible action; re-run the proportionality gate |
| RF-48 | **Portfolio–vector mismatch** | shortlist mix across Sustain / Scale / Shift classes departs strongly from the validated Ambition Vector (e.g. majority Shift-class in a Sustain-dominant organization) | ⚠ | surface to the Sponsor: either the vector or the portfolio is wrong |
| RF-49 | **Self-reported savings as Potential** | productivity Potential sized on self-reported time savings, or graded above C without a measured process baseline — or an `efficiency` case resting on headcount reduction without the measured outcome metric of its Acceptance Card | ⚠ | downgrade to Grade C; plan baseline measurement; name where freed time is redeployed; headcount reduction is a budget effect, not evidence of Potential |
| RF-50 | **Prohibited practice** | `ai_act_class` = `prohibited` | 🚩 | reject; no Sponsor exception exists |
| RF-51 | **High-risk under loose oversight** | `ai_act_class` = `high_risk_*` with oversight O3/O4, without named competent oversight persons, or without deployer obligations (Art. 26) and, where required, a fundamental-rights impact assessment (Art. 27) on the roadmap | 🚩 | tighten to O1/O2, name the oversight persons, plan Art. 26/27 work; refer to legal review |
| RF-52 | **Unclassified under AI Act** | EU AI Act applies and a shortlisted opportunity lacks `ai_act_class` or `ai_act_role` | 🚩 | classify before approval; stakes do not substitute for regulatory class |
| RF-53 | **AI literacy gap** | `REGULATORY_FRAMES` includes an EU AI Act key while LITERACY_SKILLS ≤ L1 | ⚠ | AI literacy measures (Art. 4, in force since 2 Feb 2025) enter the first horizon |
| RF-54 | **Model change without re-eval** | model or model version of a register entry changed (or vendor retirement date passed) without re-running the reference case set | 🚩 | re-run the eval before the change reaches production; record the result in the register |
| RF-55 | **Incomplete cost** | net Potential computed without one of its four cost components: build, run, oversight, change | 🚩 | complete the estimate; a missing component is not a zero. Cost of change usually dominates and decides realization |
| RF-56 | **Register entry without model lifecycle** | AI Register entry without model, vendor, version, or vendor retirement date | ⚠ | complete the entry; set the review date no later than the vendor retirement date |
| RF-57 | **Unverified AI-sourced evidence** | Grade A/B claim whose source was found or drafted by the co-analyst and not opened and checked by a human | 🚩 | verify the source or downgrade to C; fabricated citations are a known failure mode |
| RF-58 | **List-price agent sizing** | `agent` archetype or X2+ opportunity sized on list price × expected calls — no expected and tail token volume per outcome, or no `cost_ceiling` with a tested automatic stop on its Acceptance Card | 🚩 | size cost per outcome as a run-time distribution (expected and tail); set the ceiling per outcome and per period and test the stop before approval |
<!-- /generated -->

## 6. Commitment & return rules (Decide and Recalibrate — v0.13)

<!-- generated:RF-59..RF-64 -->
| id | name | trigger | sev | action |
|---|---|---|---|---|
| RF-59 | **Busywork** | the high end of an opportunity's net Potential is below the materiality threshold agreed with the Sponsor | ⚠ | drop it, or merge it into an opportunity that matters; it consumes an owner slot either way |
| RF-60 | **Commitment above evidence** | an opportunity is committed to a stage whose entry conditions are not met (D5 Part 3), or has no stage budget or next-gate date | 🚩 | commit to the highest stage whose conditions hold; the missing evidence is the content of that stage |
| RF-61 | **Rubber-stamp oversight** | O1/O2 oversight whose review load (items × minutes per item) exceeds the reviewers' available time, or was never estimated for K2+ | 🚩 | reduce volume, raise reviewer capacity, or narrow what needs review; approval nobody has time to give is O4 without tripwires |
| RF-62 | **Unredeployed capacity** | benefit takes the form of freed capacity and no redeployment is named | ⚠ | name what the freed time will do and who decides it — until then the benefit counts as zero |
| RF-63 | **Return above its attribution** | a Return Record carries a grade above the ceiling of its attribution method (Spec 09 §3) | 🚩 | lower the grade or strengthen the comparison; a before–after difference is not yet a return |
| RF-64 | **Avoided verdict** | a review date has passed without a Return Record, or a kill criterion is met and the verdict is not `stop` or `fix` | 🚩 | hold the review and record the verdict; kill criteria that do not bind are decoration |
<!-- /generated -->

## 7. Catalog governance

- Rules are added/demoted through the Recalibration Loop with evidence (Spec 09 §5).
- Instruments cite rule IDs when they fire; the Decision Report references IDs for carried flags.
- **Every fired 🚩 gets a line in the `flag_log`**: resolved (what explains it) or carried (what risk remains, who accepted it). At the retrospective the same line records whether the flag mattered. Without that record the catalog cannot learn.
- **RF-50, RF-51, and RF-52 cannot be carried.** They mark legal limits; a note does not clear them, only a change to the opportunity does.
- Practitioners may maintain private extensions (`RFX-nn`); promotion to the shared catalog requires cross-engagement evidence.

## 8. Default operational tests

What "high", "low", and "substantially ahead" mean. The thresholds are heuristics (Grade C, Spec 00 §1.3): practitioners may recalibrate them, stating the changed value in the report. C1–C7 are ACM domain averages; "holds at *k*" is defined in Spec 03/ACM §5; field codes and engagement-file keys are defined by the instruments and Spec 04 §10.

<!-- generated:tests -->
| id | fires when |
|---|---|
| RF-01 | Shift > 30 and `UNCERTAINTY_TOLERANCE` ≤ 2 |
| RF-02 | Shift > 30 and `LEADERSHIP_ALIGNMENT` = `contested` |
| RF-03 | Shift > 30 and `CHANGE_MOMENTUM` = `stable` |
| RF-04 | Scale + Shift > 60 and (C1 < 1.0 or C3 < 1.0; without ACM data, `DATA_MATURITY` ≤ 2) |
| RF-05 | Shift > 30 and `RESULT_HORIZON` = `1-3m` |
| RF-06 | Shift > 30 and `LAST_INITIATIVE_LESSON` = `learning` |
| RF-07 | Scale + Shift > 60 and `INVESTMENT_RANGE` = `minimal` |
| RF-08 | Scale + Shift > 60 and `INVESTMENT_POSTURE` = `protect` |
| RF-09 | `OPPORTUNITIES_AT_STAKE` includes `reinvention` and Shift < 15 |
| RF-10 | C4 ≥ 2.0 and C4 − C1 ≥ 1.0 |
| RF-11 | C4 ≥ 2.0 and `VALIDATION_TESTING` ≤ L1 |
| RF-12 | `DATA_PROTECTION` ≤ L1 and `REGULATORY_FRAMES` includes `privacy` |
| RF-13 | `TRANSPARENCY_RECOURSE` or `RISK_IDENTIFICATION` ≤ L1 and `REGULATORY_FRAMES` includes `eu_ai_act_high_risk` or `ai_regulation_other` |
| RF-14 | C6 < 1.5 and `AI_FOOTPRINT` = `organization_wide` |
| RF-15 | variance of domain averages > 0.6, at least 4 domains rated |
| RF-16 | overall average < 0.8, at least 4 domains rated |
| RF-17 | overall average ≥ 2.0 and `AI_FOOTPRINT` = `none` |
| RF-18 | L3 and L0 within one domain |
| RF-19 | more than 30 % of sub-capacities skipped |
| RF-20 | more than 25 % of sub-capacities N/A |
| RF-21 | `PAIN_AREAS` has 7 or more entries |
| RF-22 | `PAIN_AREAS` not empty and `MOTIVATIONS` empty |
| RF-23 | `MOTIVATIONS` not empty and `PAIN_AREAS` empty |
| RF-24 | `MOTIVATIONS` includes `add_ai` and `DATA_QUALITY` ≤ L1 |
| RF-25 | `MOTIVATIONS` includes `automate` and `PROC_STANDARDIZATION` ≤ L1 |
| RF-26 | `PAIN_AREAS` includes `compliance` and `METRICS_TRACKED` lacks `compliance` |
| RF-27 | `CRITICALITY` = `critical` and `KEY_PERSON` = `one` |
| RF-28 | `CRITICALITY` = `critical` and `SYSTEM_LIFECYCLE` = `end_of_life` |
| RF-29 | `AUTOMATION_LEVEL` ≥ 3 and `PROC_METRICS` ≤ L1 |
| RF-30 | `SYSTEM_COUNT` ≥ 3 and `INTEGRATION` = `rekeying` |
| RF-31 | S1 at O4; S2 at O4, or at O3 unless C6 holds at 2; S3 at O3/O4; X2 at any mode but O2; X3 at O1/O2; S3 at X3. A recorded Sponsor exception clears the stakes part, never the coherence part |
| RF-32 | any of the three attributes missing on an opportunity with `decision` = `proceed` |
| RF-33 | stakes ≥ S1, mode O3/O4, K2+, and C6 does not hold at 2 |
| RF-34 | K1+ and no `card`, or a card without metric, eval method, quality bar, or kill criteria |
| RF-35 | K2+ and `card.baseline.status` ≠ `measured` |
| RF-36 | `card.metric_type` = `activity` |
| RF-37 | a rung prerequisite does not hold; critical at K2+, a next-gate condition at K1 |
| RF-38 | rung ≥ A3, K2+, and `lower_rung_eval` ≠ `fails_bar` |
| RF-39 | 3 or more proceeding opportunities, all of one `value_class` |
| RF-40 | counted per owner and horizon over K1+ opportunities |
| RF-41 | owner `flow_state` = `F1` on a K1+ opportunity other than flow recovery |
| RF-42 | stakes ≥ S2, K2+, owner `flow_state` F1/F2 |
| RF-43 | X2+ and C5, C6 or C7 does not hold at 2; critical at K2+, a next-gate condition at K1 |
| RF-44 | X3, K2+, and no eval result `meets_bar` obtained in operation at X2 |
| RF-45 | K2+: X2+ without all of `agent.identity`, `tool_reach`, `agent.log_owner`, `agent.stop_tested`; X0/X1 of archetype `agent` without owner, `agent.data_access_scoped`, `agent.usage_logged` |
| RF-46 | X3 with `untrusted_input` and not `input_isolated` |
| RF-47 | `irreversible` and `action_reaches` not empty and stakes below S2; or X2+ with `stakes_basis` ≠ `worst_plausible_action` |
| RF-48 | 3 or more proceeding opportunities, and more than half in a class holding under 25 points — or none in a class holding 50 or more |
| RF-49 | `benefit.grade` A/B with `benefit.basis` = `self_reported`, or `value_class` = `efficiency` graded A/B without a measured baseline; or `headcount_based` without a measured outcome metric |
| RF-50 | as stated, unless `decision` = `reject` |
| RF-51 | high-risk class with O3/O4, or without `high_risk_plan` naming oversight persons, Art. 26 work, and the Art. 27 status |
| RF-52 | `REGULATORY_FRAMES` includes an EU AI Act key and `ai_act_class` or `ai_act_role` is missing on a proceeding opportunity |
| RF-53 | `LITERACY_SKILLS` ≤ L1 and `REGULATORY_FRAMES` includes an EU AI Act key |
| RF-54 | register `model_version` ≠ `last_eval_version`, or `vendor_retirement_date` before the file date |
| RF-55 | any of `cost.build`, `cost.run`, `cost.oversight`, `cost.change` missing on a K1+ opportunity |
| RF-56 | register entry missing model, vendor, version, or retirement date; or `review_date` after `vendor_retirement_date` |
| RF-57 | hypothesis graded A/B with `source_by` = `co_analyst` and not `human_verified` |
| RF-58 | `agent` archetype or X2+ at K1+ without expected and tail tokens per outcome or without a `cost_ceiling`; from K2 also without `stop_tested` |
| RF-59 | net high end < `_meta.materiality` |
| RF-60 | for the proposed stage: no owner, no process or pain anchor, Fit `none`, quality bar not met (K2+), data requirement not met (K2+), pilot or net Potential condition not met (K3), above the tier ceiling (Spec 07 §1), no `stage_budget`, or no `next_gate`. Card, baseline, prerequisites, and agent bounds are reported by RF-34, RF-35, RF-37, RF-43, RF-45 |
| RF-61 | O1/O2 at K2+: `items_per_month` × `minutes_per_item` ÷ 60 > `hours_available_per_month`, or no `oversight_load` |
| RF-62 | `return_form` = `capacity` and `redeployment` empty, K1+ |
| RF-63 | grade better than the method ceiling: `randomized` A · `comparison_group` B · `trend_adjusted` B · `before_after` C · `self_reported` X |
| RF-64 | as stated, evaluated on the file date; K2+ opportunities and register entries |
<!-- /generated -->

---

*AIROI Framework · CC-BY-SA 4.0*
