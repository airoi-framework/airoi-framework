#!/usr/bin/env node
/* Regenerates everything that has a machine-readable source:
     catalog/red-flags.json      → rule tables in spec/05-red-flag-catalog.md
     catalog/process-model.json  → spec/03-disciplines/PDM-process-model.md
                                   and reference-implementations/process-deep-dive.html
     catalog + tools/engine.mjs + example → reference-implementations/decision-workbench.html
   node tools/build.mjs          write
   node tools/build.mjs --check  exit 1 if any output is out of date. CC-BY-SA 4.0 */
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const root = new URL("../", import.meta.url), at = p => new URL(p, root);
const read = p => readFileSync(at(p), "utf8").replace(/\r\n/g, "\n"), json = p => JSON.parse(read(p));
const outputs = {};

/* Spec 05 */
const catalog = json("catalog/red-flags.json"), MARK = { critical: "🚩", advisory: "⚠", scope: "ℹ" };
const block = (name, text) => `<!-- generated:${name} -->\n${text}\n<!-- /generated -->`;
const between = (a, b) => catalog.rules.filter(r => r.id >= a && r.id <= b);
outputs["spec/05-red-flag-catalog.md"] = read("spec/05-red-flag-catalog.md")
  .replace(/<!-- generated:(RF-\d+)\.\.(RF-\d+) -->(?:[\s\S]*?<!-- \/generated -->)?/g, (_, a, b) => block(`${a}..${b}`,
    "| id | name | trigger | sev | action |\n|---|---|---|---|---|\n" + between(a, b).map(r => `| ${r.id} | **${r.name}** | ${r.trigger} | ${MARK[r.severity]} | ${r.action} |`).join("\n")))
  .replace(/<!-- generated:tests -->(?:[\s\S]*?<!-- \/generated -->)?/, () => block("tests",
    "| id | fires when |\n|---|---|\n" + catalog.rules.map(r => `| ${r.id} | ${r.test} |`).join("\n")));

/* Spec 03/PDM */
const pdm = json("catalog/process-model.json");
const LEVEL = ["L0", "L1", "L2", "L3"];
const statements = q => `#### ${q.code} · ${q.en}\n\n*${q.asks}*\n\n| Level | Statement |\n|---|---|\n` + q.levels.map((l, i) => `| **${LEVEL[i]}** | ${l.en} |`).join("\n");
const asked = qs => "| Field | Type | Question | Answer keys |\n|---|---|---|---|\n" + qs.filter(q => q.type).map(q => `| \`${q.code}\` | ${q.type} | ${q.en} | ${q.options ? q.options.map(o => `\`${o[0]}\``).join(" · ") : "—"} |`).join("\n");
outputs["spec/03-disciplines/PDM-process-model.md"] = `# AIROI Specification 03/PDM — The Process Deep-Dive Model

> **Status:** Draft · **Model version:** ${pdm.version} · **Framework:** AIROI
> **License:** CC-BY-SA 4.0 — see [LICENSE.md](../../LICENSE.md) · Attributions: [ATTRIBUTIONS.md](../../ATTRIBUTIONS.md)
>
> Generated from [\`catalog/process-model.json\`](../../catalog/process-model.json) by \`tools/build.mjs\`. Edit the source, not this file.

---

## 0. About this document

The answer cards and field codes behind D3 lens 2. One record per scoped process, filled with the Process Expert in a 60–90 minute block of the Field Sessions. The respondent picks the sentence that sounds like their work, not a number.

Statements describe what a colleague would see, so that the honest answer costs nothing (P6). \`N/A\` and skip are treated as in the ACM.

**Order that works in the room:** the story first (\`PAIN_STORY\`), then pain and motivation, then how the work runs, technology last. Starting with maturity questions turns the session into an audit.

**Two fields the block must not end without:** \`BASELINE_METRIC\` and \`REFERENCE_CASES\`. They decide whether an opportunity can enter at K2 or has to spend a quarter getting there (D5 Part 3).

## 1. Context

${asked(pdm.context)}

## 2. Maturity

${pdm.maturity.map(statements).join("\n\n")}

## 3. Technology and data

${asked(pdm.technology)}

${pdm.technology.filter(q => q.levels).map(statements).join("\n\n")}

## 4. Pain, motivation, evidence

${asked(pdm.pain)}

## 5. Flow signals

Asked about the team that would carry the change. The advisor classifies the flow state (F1–F4, D3) from the answers; the respondent is never asked to pick one.

${asked(pdm.flow)}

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
`;

/* Instruments: marker lines in the templates are replaced by the sources. */
const safe = o => JSON.stringify(o).replace(/</g, "\\u003c");
const engine = read("tools/engine.mjs").replace(/^export /gm, "");
const example = json("examples/halden-valves/2-decide.json");
for (const name of ["process-deep-dive", "decision-workbench"]) {
  if (!existsSync(at(`tools/templates/${name}.html`))) continue;
  outputs[`reference-implementations/${name}.html`] = read(`tools/templates/${name}.html`)
    .replace("/*@ENGINE@*/", () => engine).replace("/*@CATALOG@*/", () => safe(catalog.rules))
    .replace("/*@PDM@*/", () => safe(pdm)).replace("/*@EXAMPLE@*/", () => safe(example));
}

const check = process.argv.includes("--check"), stale = [];
for (const [p, text] of Object.entries(outputs)) {
  if (existsSync(at(p)) && read(p) === text) continue;
  if (check) stale.push(p); else { writeFileSync(at(p), text); console.log(`wrote ${p}`); }
}
if (stale.length) { console.error(`out of date, run node tools/build.mjs:\n  ${stale.join("\n  ")}`); process.exitCode = 1; }
else if (check) console.log("generated files are current");
