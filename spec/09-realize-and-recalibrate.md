# AIROI Specification 09 — Realize & Recalibrate

> **Status:** Draft · **Spec version:** 0.1 · **Framework:** AIROI
> **License:** CC-BY-SA 4.0 — see [LICENSE.md](../LICENSE.md) · Attributions: [ATTRIBUTIONS.md](../ATTRIBUTIONS.md)

---

## 0. About this document

The value chain closes at realized return (Spec 00 §3.3). This document says how: who holds the gates after the Decision Session, how a return is measured and credited, how a review ends, and how results change the framework's own assumptions. Without it, leak #4 is sealed only on paper.

**Contribution to the Return Equation:** replaces estimated Potential and Fit with observed values.

---

## 1. Who does what

| Actor | After Decide |
|---|---|
| **Sponsor** | holds every gate; signs the verdict; owns the AI Register |
| **Realization owner** | runs the stage inside its budget; reports the metric defined on the Acceptance Card |
| **Measurement owner** | measures; named on the card and not the realization owner |
| **Lead Advisor** | attends gates as agreed at sign-off; owns calibration (§5) |

If the advisor is not retained, the client can run §2–§4 alone. They need the Acceptance Cards, the AI Register, and this document.

---

## 2. Gates after Decide

Each opportunity moves through the commitment stages of D5 Part 3. A gate is a meeting of at most 30 minutes per opportunity on the date recorded as `next_gate`.

| Gate | Question | Evidence on the table | Possible outcomes |
|---|---|---|---|
| **K1 → K2** | Does it work on our own cases? | reference-case result against the quality bar, lower rung included; measured baseline; closed prerequisite gaps | pilot · one more iteration · stop |
| **K2 → K3** | Does it pay in live work? | Return Record against the target; measured run, oversight, and change cost; reviewers' catch rate on planted errors; for agents, ceiling hits and stops | operate · fix · stop |
| **K3 review** | Is it still worth keeping? | Return Record; register audit: model version, retirement date, `tool_reach` drift | continue · fix · stop |

Rules:

1. **The date holds.** A gate that passes without a record is a red flag (RF-64). "Still running" is not a verdict.
2. **The kill criterion was agreed in advance.** When it is met, the options are `stop`, or `fix` with one named change, one budget, and one date. A second `fix` for the same cause is a `stop`.
3. **Stage budgets do not roll over.** Money left at a gate returns to the Sponsor. Money needed beyond the budget is a new decision.
4. **Stopping at K1 is a good result.** The test was bought to answer a question, and it did. A portfolio in which every test passes was not testing anything uncertain.

---

## 3. The Return Record

One record per opportunity and review.

| Field | Content |
|---|---|
| `opportunity`, `reviewed_on`, `months_in_effect` | what was reviewed, when, and how long it had been live |
| `metric_value` | the Acceptance Card metric, measured the same way as the baseline |
| `attribution_method` | how the change is credited (below) |
| `realized_benefit` | cumulative benefit in the opportunity's return form, after attribution |
| `actual_cost` | cumulative cost, all four components |
| `grade` | Evidence Grade of the benefit figure, capped by the method |
| `kill_criterion_met` | yes / no |
| `verdict`, `cause`, `lesson` | §4 |

### Attribution

A metric that improved has not proved a return; prices, seasons, and other projects move metrics too. The method limits the grade (RF-63):

| Method | What it means | Highest grade |
|---|---|---|
| `randomized` | cases or teams assigned by chance to work with or without the change | A |
| `comparison_group` | similar teams, sites, or product lines without the change over the same period | B |
| `trend_adjusted` | before and after, corrected for the trend that was already there (six or more earlier data points) | B |
| `before_after` | one value before, one after | C |
| `self_reported` | users say it helped | X — not a return |

The cheapest strong design is usually a **staggered start**: half of the teams or product lines begin now, the rest one review interval later. Everyone gets the change, and the wait provides the comparison group. This has to be decided at Decide.

### Counting

- `cash` counts when income or spending changed. `capacity` counts only for the part whose named redeployment took place. `avoided_loss` counts as the change in expected loss, with its assumption stated.
- Forms are reported side by side and never added together.
- The summary for the Sponsor includes the cost of the engagement itself. An advisory framework that leaves its own fee out of the return has not measured the return.
- Costs of stopped opportunities stay in the total.

---

## 4. Verdict and cause

Every review ends with one verdict: **`scale`** (widen scope or move up a stage), **`continue`** (as is, until the next date), **`fix`** (one named change, budget, date), **`stop`** (retire; the register entry is closed).

When the benefit is outside the predicted range — above it as well as below — the record names **one main cause**. It points to the assumption that was wrong:

| Cause | The case was wrong about… | Corrects |
|---|---|---|
| `potential` | the size of the pain or of the effect | opportunity pool evidence, sizing ranges |
| `match` | whether the organization wanted this change | Ambition Vector practice, match thresholds |
| `capacity` | what the organization could absorb: skills, data, reviewer time, flow | ACM ratings, flow states |
| `execution` | nothing in the case; it was delivered late or badly | the handoff |
| `external` | something outside the organization changed | nothing, unless it repeats |
| `measurement` | the baseline or the metric | the card |

---

## 5. Recalibration arithmetic

Learning from few cases invites overreaction. The rules below are deliberately slow; their constants are framework hypotheses (Spec 00 §1.3).

**Sector baselines.** The current baseline counts as five engagements. New baseline = (5 × prior + sum of validated vectors) ÷ (5 + number of vectors), rounded to integers that sum to 100. One unusual client moves a baseline by a point or two; ten consistent ones move it most of the way.

**Evidence Grades.** Each dossier hypothesis ends as confirmed, corrected, or killed. Over time, about 90 % of Grade A, 70 % of Grade B, and 50 % of Grade C hypotheses should be confirmed. Below target, the advisor grades too generously. Clearly above it, too cautiously, and sessions are spent confirming what was known. Do not act on fewer than 20 hypotheses per grade.

**Sizing ranges.** Count how often the realized benefit falls below, within, and above the predicted range. If more than a third falls below across ten or more records, widen the low end of the ranges for that archetype.

**Red-flag rules.** At the retrospective, each logged flag is marked as having mattered or not. A rule that fired at least ten times and mattered in fewer than 20 % of cases is a candidate for demotion. A failure that occurred in two engagements with no rule firing is a candidate for a new rule. Thresholds in Spec 05 §8 move by the same evidence.

**Parked items.** Once a year, check two or three parked opportunities: did someone do it anyway, and did it pay? This is the only test of what the ambition filter costs (Spec 00 §4.3).

```
node tools/airoi.mjs returns      <engagement.json>
node tools/airoi.mjs recalibrate  <engagement.json> <engagement.json> …
node tools/airoi.mjs baseline     65/30/5  60/30/10  70/25/5
```

Calibration data leaves an engagement only as counts and vectors, never with client names or content.

---

## 6. Anti-patterns

- **Success by silence** — nobody reports a problem, so the return is assumed.
- **Harvest season** — reviewing in the month that always looks good.
- **Metric migration** — replacing the card's metric after seeing the result. A new metric starts a new baseline.
- **Survivor accounting** — reporting the return of what is still running and leaving out what was stopped.
- **Eternal pilot** — K2 extended a third time because neither yes nor no is comfortable.

---

*AIROI Framework · CC-BY-SA 4.0*
