# Worked example: Halden Valves

A fictional maker of industrial valves. Every name and number is invented for teaching. The three files are the same engagement at three moments; open any of them in the [Decision Workbench](../../reference-implementations/decision-workbench.html) or run

```
node tools/airoi.mjs check examples/halden-valves/1-draft.json
```

Leadership agreed on Sustain 60 / Scale 32 / Shift 8. Four processes were examined: quoting, supplier invoices, complaints, maintenance.

## 1 · Draft: what a normal AI assessment would have delivered

[`1-draft.json`](1-draft.json) recommends five AI projects, all of them approved. The catalog refuses it with 23 open critical flags. The ones that matter:

| Opportunity | What looked fine | What the rules found |
|---|---|---|
| Quote drafting, full rollout | 339,000 to 859,000 EUR a year | the saving is what users reported (RF-49), nobody estimated oversight or change (RF-55), 36 hours of review a month were needed and 20 were available (RF-61), nothing had been tested (RF-60) |
| Invoice agent acting alone | "autonomous by design" | never ran with approval first (RF-44), reads supplier mail that can steer it (RF-46), no tested stop (RF-45) |
| AI triage of complaints | a popular use case | the form lets customers leave out half of the data; AI would sort incomplete records faster (RF-24, RF-30) |
| Failure prediction | the largest pain in the plant | the team that would run it spends most of its week on repairs (RF-41) |
| Technical-advice chatbot | "everyone has one" | no Fit with the vector (RF-60) |

## 2 · Decide: what was approved

[`2-decide.json`](2-decide.json), money committed only as far as the next gates:

| Opportunity | Decision | Budget | Why this far and no further |
|---|---|---|---|
| Quote drafting, engineer approves | K2 Pilot | 75,000 | baseline measured at 6.1 working days; a simpler rung was run on the same cases and failed |
| Invoice agent, clerk approves each action | K1 Prove | 18,000 | the agent's limits are not in place (`ACTION_BOUNDS` at L1), so it may be tested but not go live |
| One complaint form, **no AI** | K2 Pilot | 14,000 | the pain was the form |
| Failure prediction | parked | 0 | no labelled failures, and the team needs relief first |
| Chatbot | rejected | 0 | no expert named the pain |

The Sponsor's page says: at most 107,000 EUR can be lost until the next gates. Cash return over 12 months 25,000 to 222,000 EUR; freed capacity worth -38,000 to 98,500 EUR, listed separately because it only counts when someone uses it. Compare the first line with the draft's 859,000.

## 3 · Recalibrate: what happened

[`3-recalibrate.json`](3-recalibrate.json), six months later:

| Opportunity | Result | Verdict |
|---|---|---|
| Quote drafting | 3.4 days against a target of 2 to 3; 46,000 EUR benefit, 71,000 EUR cost to date | **fix**, cause `capacity`: drafts were ready in a day and waited for the single engineer who releases them |
| Invoice agent | below the bar on the reference cases; half of the mismatches needed a phone call | **stop** after 16,500 EUR |
| Complaint form | 91 % complete on first contact, from 61 % | **scale** |

```
node tools/airoi.mjs returns examples/halden-valves/3-recalibrate.json
```

The cash position is **-91,300 EUR**, advisory fee included. That is the honest number half a year in, and the example keeps it on purpose. A framework that shows only winners has stopped measuring.

## What to take from it

- The only item whose benefit exceeds its cost so far contained no AI.
- The agent was the cheapest lesson: 16,500 EUR to learn that the case was wrong, before it touched a live invoice.
- The quoting pilot missed its target because of one person's calendar, not because of the model.
