# Running an AIROI engagement

The short version. The specification says why; this page says what to do next. It assumes the Case tier.

**You need:** a browser for the four instruments, one JSON file per client, and optionally Node 18+ for the command line. Client data stays on your computer.

| When | Do | Use | Do not leave without |
|---|---|---|---|
| **Groundwork** · 1–2 weeks | 3–5 falsifiable hypotheses from public sources, a guess at the Ambition Vector, the Hypothesis Pack | [D1](spec/03-disciplines/D1-evidence-and-hypotheses.md) | a grade on every claim; the client's consent to the co-analyst |
| **Alignment Session** · half a day | leadership distributes 100 points, then confirms or kills your hypotheses; one process discussed together | [Ambition Calibration](reference-implementations/ambition-calibration.html), [Capacity Assessment](reference-implementations/capacity-assessment.html) | an agreed vector, a materiality threshold, 2–4 processes with a named expert each |
| **Field Sessions** · 1 day | 60–90 minutes per process with its expert: the last time it went wrong, then how the work runs | [Process Deep-Dive](reference-implementations/process-deep-dive.html) | one baseline metric and 40–60 past cases per leading candidate |
| **Synthesis** · 1–2 weeks | one record per opportunity; run the cheapest version on the past cases; clear the flags | [Decision Workbench](reference-implementations/decision-workbench.html) | every critical flag resolved or carried in one sentence |
| **Decision Session** · half a day | the Sponsor has read the decision page; you discuss, change, sign | Workbench, *Decision page* | owner, stage, budget, gate date, and kill criterion for each approval |
| **Each gate** · 30 minutes | compare the metric with its baseline; end with a verdict | Workbench, *Returns & register*; [Spec 09](spec/09-realize-and-recalibrate.md) | scale, continue, fix, or stop |

## How the files fit together

The Ambition, Capacity, and Process instruments each export JSON. Import all three into the Workbench and they merge into one engagement file, which you keep for the life of the client. The command line reads the same file:

```
node tools/airoi.mjs check   client.json     # flags, ranking, money at risk
node tools/airoi.mjs returns client.json     # realized against predicted
```

## Five decisions the framework makes easier

1. **Which stage?** Commit only to the highest stage the evidence supports. No test yet means K1 Prove, a small bounded test. It does not mean no.
2. **Which one first?** Fit class, then the low end of net Potential. Never the high end.
3. **Is it worth an owner's time?** If even the high end is below the materiality threshold, drop it.
4. **Does it need AI?** Run the lower rung on the same cases. If it passes, take it.
5. **When do we stop?** Whenever the kill criterion says so. It was written when nobody was defending anything.

## If you have one afternoon

Run the Pulse version: the vector with leadership, one process with its expert, one opportunity in the Workbench, committed to K1 at most. Then load the [worked example](examples/halden-valves/README.md) and compare.

## Things that go wrong

- **Showing the advisor view in the room.** Hypotheses anchor people. The instruments open in respondent mode; keep them there while projecting.
- **Asking for maturity before the story.** The session turns into an audit and the answers improve by a level.
- **Writing one number for a benefit.** Use a range, and subtract build, run, oversight, and change.
- **Counting freed hours as money.** Name what the hours will do, or count zero.

---

*AIROI Framework · CC-BY-SA 4.0*
