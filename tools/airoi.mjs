#!/usr/bin/env node
/* AIROI command line — no dependencies.
   node tools/airoi.mjs check <engagement.json>        red flags, ranking, totals; exit 1 if not Decide-ready, 2 if invalid
   node tools/airoi.mjs returns <engagement.json>      realized vs. predicted (Spec 09)
   node tools/airoi.mjs recalibrate <file.json> ...    grade hit rates, rule precision, range accuracy
   node tools/airoi.mjs baseline 65/30/5 60/30/10 ...  recalibrated sector baseline: prior, then validated vectors */
import { readFileSync } from "node:fs";
import { validate, references } from "./validate.mjs";
import { evaluate, verdict, rankOpportunities, portfolio, returnSummary, calibrate, shrinkBaseline, GRADE_TARGET } from "./engine.mjs";

const catalog = JSON.parse(readFileSync(new URL("../catalog/red-flags.json", import.meta.url), "utf8"));
const names = Object.fromEntries(catalog.rules.map(r => [r.id, r.name]));
const MARK = { critical: "🚩", advisory: "⚠ ", scope: "ℹ " };
const schema = JSON.parse(readFileSync(new URL("../schema/engagement.schema.json", import.meta.url), "utf8"));
const load = f => {
  const e = JSON.parse(readFileSync(f, "utf8"));
  if (!e._meta || e._meta.schema_version > 1) throw new Error(`${f}: missing _meta or newer schema version`);
  const { errors, warnings } = validate(schema, e);
  errors.push(...references(e));
  warnings.forEach(w => console.error(`note: ${w}`));
  if (errors.length) throw new Error(`${f} is not a valid engagement file\n  ${errors.join("\n  ")}`);
  return e;
};
const n = v => (v === null || v === undefined ? "—" : Math.round(v).toLocaleString("en-US"));
const [cmd, ...args] = process.argv.slice(2);

const commands = {
  check([file]) {
    const eng = load(file), v = verdict(eng, catalog), cur = eng._meta.currency || "";
    console.log(`${eng._meta.engagement} · tier ${eng._meta.tier} · as of ${eng._meta.as_of}\n`);
    v.hits.forEach(h => console.log(`${MARK[h.severity]} ${h.id} ${names[h.id]} [${h.ref}] ${h.msg}${h.carried ? `\n     carried: ${h.carried}` : ""}`));
    if (!v.hits.length) console.log("No red flags.");
    console.log("\nRanking (Fit class, then conservative net Potential):");
    rankOpportunities(eng).forEach((o, i) => console.log(`${i + 1}. ${o.id} ${o.title} — Fit ${o.fit}, net ${n(o.net.low)} to ${n(o.net.high)} ${cur}${o.net.missing.length && o.net.low !== null ? ` (cost incomplete: ${o.net.missing.join(", ")})` : ""}, ${o.decision}${o.stage ? ` to K${o.stage}` : ""}`));
    const { committed, ...forms } = portfolio(eng);
    console.log(`\nMoney at risk until the next gates: ${n(committed)} ${cur}`);
    Object.entries(forms).forEach(([k, t]) => console.log(`Net Potential, ${k}: ${n(t.low)} to ${n(t.high)} ${cur} (${t.count})`));
    console.log(v.ready ? "\nDecide-ready: yes" : `\nDecide-ready: no — ${v.open.length} critical flag(s) neither resolved nor carried`);
    process.exitCode = v.ready ? 0 : 1;
  },
  returns([file]) {
    const eng = load(file), s = returnSummary(eng), cur = eng._meta.currency || "";
    s.rows.forEach(r => console.log(`${r.opportunity}: benefit ${n(r.benefit)}, cost ${n(r.cost)} ${cur} · ${r.form} · Grade ${r.grade} · ${r.in_range} predicted range · verdict ${r.verdict}${r.cause ? ` (${r.cause})` : ""}${r.counted ? "" : " · benefit not counted"}`));
    console.log(`\nCash position to date, engagement cost included: ${n(s.cash_position)} ${cur}`);
    Object.entries(s.forms).filter(([k]) => k !== "cash").forEach(([k, f]) => console.log(`Counted benefit in ${k}: ${n(f.benefit)} ${cur} (not added to cash)`));
    evaluate(eng).filter(h => ["RF-63", "RF-64"].includes(h.id)).forEach(h => console.log(`🚩 ${h.id} [${h.ref}] ${h.msg}`));
  },
  recalibrate(files) {
    const c = calibrate(files.map(load));
    console.log(`Engagements: ${c.engagements}`);
    Object.entries(c.grades).sort().forEach(([g, q]) => console.log(`Grade ${g}: ${q.confirmed}/${q.n} confirmed (target ${GRADE_TARGET[g] * 100} %)${q.n < 20 ? " — too few to act on" : ""}`));
    console.log(`Benefit against predicted range: ${c.range.below} below, ${c.range.within} within, ${c.range.above} above`);
    Object.entries(c.causes).forEach(([k, q]) => console.log(`Cause ${k}: ${q}`));
    Object.entries(c.rules).sort().forEach(([id, q]) => console.log(`${id} ${names[id]}: mattered ${q.mattered}/${q.n}${q.n >= 10 && q.mattered / q.n < 0.2 ? " — demotion candidate" : ""}`));
  },
  baseline(vs) {
    const p = vs.map(v => { const [sustain, scale, shift] = v.split("/").map(Number); if (sustain + scale + shift !== 100) throw new Error(`${v} does not sum to 100`); return { sustain, scale, shift }; });
    const r = shrinkBaseline(p[0], p.slice(1));
    console.log(`${r.sustain}/${r.scale}/${r.shift}  (prior ${vs[0]} counted as 5 engagements, ${vs.length - 1} new)`);
  }
};
if (!commands[cmd] || !args.length) { console.log(readFileSync(new URL(import.meta.url), "utf8").split("\n").slice(2, 6).join("\n").replace(/\*\//, "")); process.exitCode = 2; }
else try { commands[cmd](args); } catch (e) { console.error(`Error: ${e.message}`); process.exitCode = 2; }
