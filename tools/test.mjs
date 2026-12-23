#!/usr/bin/env node
/* Checks that the catalog, the engine, the specification, and the examples agree.
   node tools/test.mjs. No dependencies. CC-BY-SA 4.0 */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import * as E from "./engine.mjs";
import { validate, references } from "./validate.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = p => readFileSync(join(root, p), "utf8").replace(/\r\n/g, "\n"), json = p => JSON.parse(read(p));
const catalog = json("catalog/red-flags.json"), schema = json("schema/engagement.schema.json");
const example = n => json(`examples/halden-valves/${n}.json`);
const [draft, decide, later] = ["1-draft", "2-decide", "3-recalibrate"].map(example);
const change = (eng, fn) => { const c = structuredClone(eng); fn(c, id => c.opportunities.find(o => o.id === id)); return c; };
const fires = (eng, id, ref) => E.evaluate(eng).some(h => h.id === id && (!ref || h.ref === ref));
const files = (dir = "", out = []) => {
  for (const e of readdirSync(join(root, dir), { withFileTypes: true })) {
    if (e.name.startsWith(".") || e.name === "node_modules") continue;
    const p = join(dir, e.name); if (e.isDirectory()) files(p, out); else out.push(p);
  }
  return out;
};

test("generated files are current", () => { execFileSync(process.execPath, [join(root, "tools/build.mjs"), "--check"], { stdio: "pipe" }); });

test("the catalog is numbered without gaps and every rule is implemented", () => {
  catalog.rules.forEach((r, i) => assert.equal(r.id, `RF-${String(i + 1).padStart(2, "0")}`));
  const engine = read("tools/engine.mjs");
  catalog.rules.forEach(r => assert.ok(engine.includes(`hit("${r.id}"`), `${r.id} is in the catalog, not in the engine`));
  [...engine.matchAll(/hit\("(RF-\d+)"/g)].forEach(m => assert.ok(catalog.rules.some(r => r.id === m[1]), `${m[1]} is in the engine, not in the catalog`));
});

test("rule IDs cited anywhere exist", () => {
  files().filter(p => /\.(md|html)$/.test(p) && !p.startsWith("proposals")).forEach(p =>
    [...read(p).matchAll(/RF-(\d\d)\b/g)].forEach(m => assert.ok(+m[1] >= 1 && +m[1] <= catalog.rules.length, `${p}: RF-${m[1]}`)));
});

test("internal links resolve", () => {
  files().filter(p => p.endsWith(".md")).forEach(p =>
    [...read(p).matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)/g)].forEach(m => assert.ok(existsSync(join(root, dirname(p), m[1])), `${p}: ${m[1]}`)));
});

test("ACM: the spec, the engine, and the instrument name the same sub-capacities", () => {
  const spec = read("spec/03-disciplines/ACM-capacity-model.md"), form = read("reference-implementations/capacity-assessment.html");
  const codes = Object.values(E.ACM_DOMAINS).flat(); assert.equal(codes.length, 22);
  codes.forEach(c => { assert.ok(spec.includes(c), `${c} missing in the spec`); assert.ok(form.includes(c), `${c} missing in the instrument`); });
});

test("examples are valid engagement files", () => {
  [draft, decide, later].forEach(e => { const r = validate(schema, e); assert.deepEqual([...r.errors, ...r.warnings, ...references(e)], []); });
});

test("draft is refused, decide and recalibrate pass", () => {
  assert.equal(E.verdict(draft, catalog).ready, false);
  assert.equal(E.verdict(decide, catalog).ready, true);
  assert.equal(E.verdict(later, catalog).ready, true);
  ["RF-34", "RF-35", "RF-40", "RF-41", "RF-44", "RF-46", "RF-52", "RF-58", "RF-60", "RF-61"].forEach(id => assert.ok(fires(draft, id), id));
});

test("a weak sub-capacity is not averaged away", () => {
  const f = v => ({ AGENT_IDENTITY: { value: 3 }, ACTION_BOUNDS: { value: v }, ACTION_TRACEABILITY: { value: 3 } });
  assert.equal(E.prerequisite(E.capacity(f(0)), "C7", 2).length, 1);          /* average 2.0, stop mechanism absent */
  assert.equal(E.prerequisite(E.capacity(f(2)), "C7", 2).length, 0);
  const c3 = v => ({ DATA_ACCESS: { value: 3 }, DATA_STEWARDSHIP: { value: 3 }, ...(v === undefined ? {} : { DATA_PROTECTION: { value: v } }) });
  assert.equal(E.prerequisite(E.capacity(c3(1)), "C3", 2).length, 0);
  assert.equal(E.prerequisite(E.capacity(c3(0)), "C3", 2).length, 1);
  assert.equal(E.prerequisite(E.capacity(c3()), "C3", 2).length, 1);          /* unassessed is a gap */
});

test("K1 needs no evidence that only a test can produce; K2 does", () => {
  const o = { ...decide.opportunities[0], commitment: "K1", lower_rung_eval: "not_run", card: { ...decide.opportunities[0].card, baseline: { status: "planned" }, eval_result: { status: "not_run" } } };
  const at = k => ({ ...decide, opportunities: [{ ...o, commitment: k }] });
  ["RF-35", "RF-38", "RF-60"].forEach(id => { assert.ok(!fires(at("K1"), id), `${id} at K1`); assert.ok(fires(at("K2"), id), `${id} at K2`); });
});

test("an F2 owner may carry one quick win per horizon and nothing else", () => {
  assert.ok(!fires(decide, "RF-40"));
  assert.ok(fires(change(decide, (_, o) => { o("OPP-3").action_level = "X2"; }), "RF-40", "W3"));
  assert.ok(fires(change(decide, (_, o) => { Object.assign(o("OPP-2"), { owner: "W3", horizon: o("OPP-3").horizon }); }), "RF-40", "W3"));
});

test("legal limits cannot be carried by a note", () => {
  const e = change(decide, (c, o) => { o("OPP-1").ai_act_class = "prohibited"; c.flag_log.push({ id: "RF-50", ref: "OPP-1", note: "accepted by the Sponsor" }); });
  assert.deepEqual(E.verdict(e, catalog).open.map(h => h.id).filter(id => id === "RF-50"), ["RF-50"]);
});

test("net Potential subtracts all four costs and return forms stay apart", () => {
  const r = (low, high) => ({ low, high });
  const o = { benefit: r(100, 200), cost: { build: r(10, 20), run: r(5, 10), oversight: r(5, 10), change: r(10, 20) } };
  assert.deepEqual(E.netPotential(o), { low: 40, high: 170, missing: [] });
  const p = E.portfolio(decide);
  assert.deepEqual([p.cash.count, p.capacity.count, p.committed], [1, 2, 107000]);
  const idle = E.portfolio(change(decide, (_, q) => { delete q("OPP-3").redeployment; delete q("OPP-2").redeployment; }));
  assert.ok(idle.capacity.high <= 0, "capacity without a named use counts as cost only");
});

test("returns: attribution caps the grade, a missed gate and a met kill criterion fire", () => {
  assert.ok(fires(change(later, c => { c.returns[0].attribution_method = "self_reported"; }), "RF-63"));
  assert.ok(fires(change(later, c => { c.returns[0].kill_criterion_met = true; c.returns[0].verdict = "continue"; }), "RF-64"));
  assert.ok(fires(change(decide, c => { c._meta.as_of = "2027-12-01"; }), "RF-64", "OPP-1"));
  assert.equal(E.returnSummary(later).cash_position, 46000 - 16500 - 11800 - 71000 - 38000);
});

test("one unusual client does not move a baseline far", () => {
  const b = E.shrinkBaseline({ sustain: 65, scale: 30, shift: 5 }, [{ sustain: 40, scale: 30, shift: 30 }]);
  assert.equal(b.sustain + b.scale + b.shift, 100); assert.ok(Math.abs(b.sustain - 65) <= 5);
});
