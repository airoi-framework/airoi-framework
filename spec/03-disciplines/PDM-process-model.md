# AIROI Specification 03/PDM — The Process Deep-Dive Model

> **Status:** Draft · **Model version:** 0.1 · **Framework:** AIROI
> **License:** CC-BY-SA 4.0 — see [LICENSE.md](../../LICENSE.md) · Attributions: [ATTRIBUTIONS.md](../../ATTRIBUTIONS.md)
>
> Generated from [`catalog/process-model.json`](../../catalog/process-model.json) by `tools/build.mjs`. Edit the source, not this file.

---

## 0. About this document

The answer cards and field codes behind D3 lens 2. One record per scoped process, filled with the Process Expert in a 60–90 minute block of the Field Sessions. The respondent picks the sentence that sounds like their work, not a number.

Statements describe what a colleague would see, so that the honest answer costs nothing (P6). `N/A` and skip are treated as in the ACM.

**Order that works in the room:** the story first (`PAIN_STORY`), then pain and motivation, then how the work runs, technology last. Starting with maturity questions turns the session into an audit.

**Two fields the block must not end without:** `BASELINE_METRIC` and `REFERENCE_CASES`. They decide whether an opportunity can enter at K2 or has to spend a quarter getting there (D5 Part 3).

## 1. Context

| Field | Type | Question | Answer keys |
|---|---|---|---|
| `PROCESS_NAME` | text | Process | — |
| `TAXONOMY_ID` | text | Taxonomy anchor (e.g. APQC PCF ID) | — |
| `PROCESS_EXPERT` | text | Process Expert | — |
| `VOLUME` | text | Volume per month and hours spent | — |
| `CRITICALITY` | single | What happens when this process stops for a day? | `critical` · `important` · `supporting` |
| `KEY_PERSON` | single | How many people could run it tomorrow without help? | `one` · `few` · `team` |

## 2. Maturity

#### PROC_DESIGN · Process design

*does "as designed" match "as run"*

| Level | Statement |
|---|---|
| **L0** | Everyone does it their own way; the steps are in people's heads. |
| **L1** | A description exists, but daily work differs from it in known places. |
| **L2** | The description matches how the work is done, exceptions included. |
| **L3** | The description is updated with every change and new people work from it. |

#### PROC_OWNERSHIP · Ownership

*is there one accountable owner with a mandate*

| Level | Statement |
|---|---|
| **L0** | When something goes wrong between steps, nobody is responsible. |
| **L1** | People know whom to ask, but that person cannot change the process. |
| **L2** | One named owner may change the process and answers for its results. |
| **L3** | The owner reviews results on a rhythm and changes follow from it. |

#### PROC_STANDARDIZATION · Standardization

*is it done the same way everywhere*

| Level | Statement |
|---|---|
| **L0** | Two people given the same case would handle it differently. |
| **L1** | Common cases go one way; teams or sites have their own variants. |
| **L2** | One way of working; variants are listed and have a reason. |
| **L3** | Variants are actively reduced and new ones need approval. |

#### PROC_PEOPLE · People & capability

*skills, training, key-person risk*

| Level | Statement |
|---|---|
| **L0** | The process depends on what one or two people know. |
| **L1** | Newcomers learn by watching; it takes months. |
| **L2** | Training exists and at least two people can cover each step. |
| **L3** | Skills are planned ahead and people rotate through the steps. |

#### PROC_METRICS · Metrics

*what is measured, and does it drive decisions*

| Level | Statement |
|---|---|
| **L0** | Nobody could say today how long it takes or how often it fails. |
| **L1** | Some numbers exist and are collected when someone asks. |
| **L2** | Time, volume, and quality are measured regularly and shared with the team. |
| **L3** | Decisions about the process are made from its numbers. |

#### PROC_IMPROVEMENT · Continuous improvement

*systematic or crisis-driven*

| Level | Statement |
|---|---|
| **L0** | The process changes only when something breaks. |
| **L1** | Ideas are raised; some are carried out when there is time. |
| **L2** | Improvements are collected, chosen, and finished every quarter. |
| **L3** | The effect of each change is measured, and what did not help is undone. |

## 3. Technology and data

| Field | Type | Question | Answer keys |
|---|---|---|---|
| `AUTOMATION_LEVEL` | single | How is the work done today? | `0` · `1` · `2` · `3` · `4` |
| `SYSTEM_COUNT` | single | How many systems does one case touch? | `1` · `2` · `3` · `5` |
| `INTEGRATION` | single | How does information get from one system to the next? | `rekeying` · `file` · `api` · `event` |
| `SYSTEM_LIFECYCLE` | single | State of the main system | `supported` · `aging` · `end_of_life` |
| `AI_IN_USE` | multi | AI used in this process today, officially or not | `automation` · `augmentation` · `analytics` · `generation` · `agent` · `personal` · `none` |

#### DATA_QUALITY · Data quality in this process

*can the records be trusted for a decision*

| Level | Statement |
|---|---|
| **L0** | Key information is missing or lives in mail and notes. |
| **L1** | Records exist; people check them against another source before using them. |
| **L2** | Records are complete enough to decide from, and terms mean the same to everyone. |
| **L3** | Errors are caught at entry and quality is measured. |

## 4. Pain, motivation, evidence

| Field | Type | Question | Answer keys |
|---|---|---|---|
| `PAIN_AREAS` | multi | Where is the biggest room for improvement? | `slow` · `manual_work` · `errors` · `rework` · `handoffs` · `expert_dependency` · `information` · `cost` · `compliance` · `customer` · `downtime` · `tools` |
| `PAIN_RANKED` | text | Top three, ranked by the expert | — |
| `PAIN_STORY` | text | Tell us about the last time it went wrong | — |
| `MOTIVATIONS` | multi | What should be better a year from now? | `speed` · `cost` · `quality` · `free_experts` · `reliability` · `scale` · `automate` · `add_ai` · `compliance` |
| `METRICS_TRACKED` | multi | What is measured today? | `time` · `cost` · `quality` · `volume` · `compliance` · `satisfaction` · `none` |
| `BASELINE_METRIC` | text | The one number that would prove it got better, and its value today | — |
| `REFERENCE_CASES` | text | Where can we get 40–60 real cases with known outcomes? | — |

## 5. Flow signals

Asked about the team that would carry the change. The advisor classifies the flow state (F1–F4, D3) from the answers; the respondent is never asked to pick one.

| Field | Type | Question | Answer keys |
|---|---|---|---|
| `FLOW_CADENCE` | text | Last change to how this team works, and when it took effect | — |
| `FLOW_LEADTIME` | text | How long it took from decision to effect | — |
| `FLOW_FAILURE` | text | What happened after the last failure | — |
| `FLOW_UNPLANNED` | text | Share of last week that was unplanned work | — |

| State | Typical answers |
|---|---|
| **F1** | cannot name a finished change; most of last week was unplanned |
| **F2** | one change in the last half-year; recovers, but nothing is learned from failures |
| **F3** | changes finish every quarter; unplanned work under about a third |
| **F4** | changes finish monthly or faster, and the team can show what each one brought |

## 6. Scoring and red flags

No composite score. The six maturity dimensions are shown side by side, because the average of a well-designed and an unowned process describes neither. RF-21…RF-30 are evaluated on this record (Spec 05).

---

*AIROI Framework · CC-BY-SA 4.0*
