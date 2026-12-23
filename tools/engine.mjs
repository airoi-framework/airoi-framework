/* AIROI rule engine — evaluates the Red-Flag Catalog (Spec 05) and the Decide
   gates (Spec 03/D5 Part 3) over an engagement file (Spec 04 §10).
   Pure functions, no dependencies. The Decision Workbench embeds this file
   verbatim (tools/build.mjs). CC-BY-SA 4.0 */

export const ACM_DOMAINS = {
  C1: ["VALUE_OWNERSHIP", "POLICY_GUARDRAILS", "STRATEGY_LINKAGE", "CHANGE_LEADERSHIP"],
  C2: ["LITERACY_SKILLS", "ADOPTION_INCENTIVES", "SAFE_USE_CULTURE"],
  C3: ["DATA_ACCESS", "DATA_STEWARDSHIP", "DATA_PROTECTION"],
  C4: ["DEV_PRACTICE", "DEPLOYMENT_RELEASE", "PROCESS_INTEGRATION"],
  C5: ["RISK_IDENTIFICATION", "VALIDATION_TESTING", "TRANSPARENCY_RECOURSE"],
  C6: ["MONITORING_INCIDENTS", "THIRD_PARTIES", "CONTINUOUS_LEARNING"],
  C7: ["AGENT_IDENTITY", "ACTION_BOUNDS", "ACTION_TRACEABILITY"]
};
export const RUNG_PREREQ = {
  A0: {}, A1: { C2: 1 }, A2: { C2: 1, C4: 1 }, A3: { C3: 2, C4: 2 },
  A4: { C3: 2, C4: 3, C5: 2 }, A5: { C3: 3, C4: 3, C6: 2 }
};
export const ACTION_PREREQ = { X0: {}, X1: {}, X2: { C5: 2, C6: 2, C7: 2 }, X3: { C5: 2, C6: 2, C7: 2 } };
export const TIER_CEILING = { pulse: 1, case: 2, launch: 2 };
export const ATTRIBUTION_CEILING = { randomized: "A", comparison_group: "B", trend_adjusted: "B", before_after: "C", self_reported: "X" };
const AXES = ["sustain", "scale", "shift"];
const COSTS = ["build", "run", "oversight", "change"];

/* ── reading ─────────────────────────────────────────────── */
const num = (v, prefix = "") => {
  if (v === undefined || v === null || v === "") return null;
  const n = Number(String(v).replace(new RegExp("^" + prefix), ""));
  return Number.isFinite(n) ? n : null;
};
const rank = (v, p) => (typeof v === "string" && v.startsWith(p) ? num(v, p) : null);
const val = (fields, code) => { const f = (fields || {})[code]; return f ? (f.values !== undefined ? f.values : f.value) : undefined; };
const list = v => (Array.isArray(v) ? v : []);
const level = (fields, code) => {
  const v = val(fields, code);
  return v === undefined || v === null || v === "" ? { kind: "skip" } : v === "na" ? { kind: "na" } : { kind: "level", n: num(v) };
};
const low = (fields, code, max) => { const l = level(fields, code); return l.kind === "level" && l.n <= max; };

export function capacity(fields) {
  const out = {};
  for (const [id, subs] of Object.entries(ACM_DOMAINS)) {
    const ls = subs.map(code => ({ code, ...level(fields, code) }));
    const rated = ls.filter(l => l.kind === "level");
    out[id] = {
      avg: rated.length ? rated.reduce((a, l) => a + l.n, 0) / rated.length : null,
      min: rated.length ? Math.min(...rated.map(l => l.n)) : null,
      max: rated.length ? Math.max(...rated.map(l => l.n)) : null,
      skipped: ls.filter(l => l.kind === "skip").map(l => l.code),
      na: ls.filter(l => l.kind === "na").map(l => l.code),
      levels: ls
    };
  }
  return out;
}

/* A prerequisite "domain ≥ n" holds only if the average reaches n, nothing in
   the domain is unassessed, and no sub-capacity sits below the floor:
   n − 1 in general, n for C7 (a missing stop mechanism is not averaged away). */
export function prerequisite(cap, id, n) {
  const d = cap[id], gaps = [];
  if (!d || d.avg === null) return [`${id} not rated (needs ≥ ${n})`];
  if (d.avg < n) gaps.push(`${id} average ${d.avg.toFixed(2)} (needs ≥ ${n})`);
  const floor = id === "C7" ? n : n - 1;
  d.levels.forEach(l => {
    if (l.kind === "level" && l.n < floor) gaps.push(`${l.code} at L${l.n} (floor L${floor})`);
    if (l.kind === "skip") gaps.push(`${l.code} not assessed`);
    if (l.kind === "na" && id === "C7") gaps.push(`${l.code} rated N/A`);
  });
  return gaps;
}
const holds = (cap, id, n) => prerequisite(cap, id, n).length === 0;
const gapsFor = (cap, req) => Object.entries(req || {}).flatMap(([id, n]) => prerequisite(cap, id, n));

/* ── judging one opportunity ─────────────────────────────── */
export const stageOf = o => (o.decision === "proceed" ? rank(o.commitment, "K") ?? 0 : 0);

export function netPotential(o) {
  const b = o.benefit, c = o.cost || {};
  const missing = COSTS.filter(k => !c[k] || num(c[k].low) === null || num(c[k].high) === null);
  if (!b || num(b.low) === null || num(b.high) === null) return { low: null, high: null, missing };
  const sum = side => COSTS.reduce((a, k) => a + (missing.includes(k) ? 0 : num(c[k][side])), 0);
  return { low: b.low - sum("high"), high: b.high - sum("low"), missing };
}
export function ambitionMatch(vector, cls) {
  const p = vector ? num(vector[cls]) : null;
  return p === null ? null : p >= 25 ? "strong" : p >= 10 ? "partial" : "none";
}
export function judge(o, ctx) {
  const match = ambitionMatch(ctx.vector, o.ambition_class);
  const gaps = [...gapsFor(ctx.cap, RUNG_PREREQ[o.adaptation_rung]), ...gapsFor(ctx.cap, ACTION_PREREQ[o.action_level])];
  if (o.data_requirement && o.data_requirement.met === false) gaps.push("data requirement not met");
  const owner = ctx.owners[o.owner];
  if (owner && owner.flow_state === "F1") gaps.push("owner under water (F1)");
  let grade = o.capacity_grade || (gaps.length ? "gap_closable" : "sufficient");
  if (grade === "sufficient" && gaps.length) grade = "gap_closable";
  const fit = !match ? null
    : match === "none" || grade === "insufficient" ? "none"
    : match === "strong" && grade === "sufficient" ? "high"
    : match === "partial" && grade === "gap_closable" ? "low" : "medium";
  return { match, capacity_grade: grade, gaps, fit, net: netPotential(o), stage: stageOf(o) };
}

/* Ranking (D4 §6): Fit class first, then the conservative end of net Potential. */
const FIT_ORDER = { high: 0, medium: 1, low: 2, none: 3 };
export function rankOpportunities(eng) {
  const ctx = context(eng);
  return ctx.opps.map(o => ({ id: o.id, title: o.title, decision: o.decision, ...judge(o, ctx) }))
    .sort((a, b) => (FIT_ORDER[a.fit] ?? 4) - (FIT_ORDER[b.fit] ?? 4) || (b.net.low ?? -Infinity) - (a.net.low ?? -Infinity));
}

/* Highest commitment stage whose entry conditions hold, and what blocks the next. */
export function commitment(o, ctx) {
  const j = judge(o, ctx), c = o.card || {}, s = rank(o.stakes, "S"), x = rank(o.action_level, "X");
  const ev = c.eval_result || {}, need = [[], [], [], []];
  if (!o.owner) need[1].push("no named owner");
  if (!o.process || !o.pain) need[1].push("no process or pain anchor");
  if (s === null || x === null || !o.oversight_mode) need[1].push("stakes, action level, or oversight unclassified");
  if (!cardComplete(o)) need[1].push("Acceptance Card incomplete");
  if (o.ai_act_class === "prohibited") need[1].push("prohibited practice");
  if (j.fit === "none") need[1].push("no Fit");
  if ((c.baseline || {}).status !== "measured") need[2].push("baseline not measured");
  if (ev.status !== "meets_bar") need[2].push("quality bar not met on reference cases");
  if (j.gaps.length) need[2].push(...j.gaps);
  if (x >= 2 && !agentBounded(o)) need[2].push("agent not bounded (identity, reach, log owner, tested stop)");
  if ((o.pilot || {}).result !== "target_reached") need[3].push("no pilot result at or above the low end of the target");
  if (j.net.low === null || j.net.missing.length || j.net.low <= 0) need[3].push("net Potential range still includes zero or is incomplete");
  let reach = 0;
  while (reach < 3 && !need[reach + 1].length) reach++;
  const ceiling = TIER_CEILING[ctx.tier] ?? 2;
  if (reach > ceiling && !o.pilot) reach = ceiling;
  return { highest: reach, blocks: reach < 3 ? need[reach + 1] : [], need };
}
const cardComplete = o => { const c = o.card; return !!(c && c.success_metric && c.eval_method && c.quality_bar && c.kill_criteria); };
const agentBounded = o => { const a = o.agent || {}; return !!(a.identity && list(o.tool_reach).length && a.log_owner && a.stop_tested); };

/* ── evaluation ──────────────────────────────────────────── */
export function context(eng) {
  const fields = eng.fields || {}, v = fields.AMBITION_VECTOR;
  const frames = list(val(fields, "REGULATORY_FRAMES"));
  return {
    eng, fields, meta: eng._meta || {}, tier: (eng._meta || {}).tier || "case",
    asOf: (eng._meta || {}).as_of || "", vector: v && num(v.sustain) !== null ? v : null,
    cap: capacity(fields), frames, aiAct: frames.some(f => f.startsWith("eu_ai_act")),
    owners: Object.fromEntries(list(eng.owners).map(o => [o.id, o])),
    opps: list(eng.opportunities), processes: list(eng.processes),
    register: list(eng.register), returns: list(eng.returns)
  };
}

export function evaluate(eng) {
  const x = context(eng), hits = [], { fields: f, cap, vector: v } = x;
  const hit = (id, ref, msg, severity) => hits.push({ id, ref: ref || "engagement", msg, ...(severity ? { severity } : {}) });
  const avg = id => cap[id].avg;

  /* 1 · ambition */
  if (v) {
    const shift = v.shift, change = v.scale + v.shift;
    if (shift > 30 && num(val(f, "UNCERTAINTY_TOLERANCE")) !== null && num(val(f, "UNCERTAINTY_TOLERANCE")) <= 2) hit("RF-01", "", `Shift ${shift}, uncertainty tolerance ${val(f, "UNCERTAINTY_TOLERANCE")}/5`);
    if (shift > 30 && val(f, "LEADERSHIP_ALIGNMENT") === "contested") hit("RF-02", "", `Shift ${shift} under contested leadership`);
    if (shift > 30 && val(f, "CHANGE_MOMENTUM") === "stable") hit("RF-03", "", `Shift ${shift} in a self-declared stable situation`);
    const acm = avg("C1") !== null || avg("C3") !== null;
    if (change > 60 && (acm ? (avg("C1") !== null && avg("C1") < 1) || (avg("C3") !== null && avg("C3") < 1) : num(val(f, "DATA_MATURITY")) !== null && num(val(f, "DATA_MATURITY")) <= 2)) hit("RF-04", "", `Scale + Shift ${change} on weak foundations`);
    if (shift > 30 && val(f, "RESULT_HORIZON") === "1-3m") hit("RF-05", "", `Shift ${shift}, results expected within a quarter`);
    if (shift > 30 && val(f, "LAST_INITIATIVE_LESSON") === "learning") hit("RF-06", "", "last major initiative under-delivered");
    if (change > 60 && val(f, "INVESTMENT_RANGE") === "minimal") hit("RF-07", "", `Scale + Shift ${change}, minimal investment`);
    if (change > 60 && val(f, "INVESTMENT_POSTURE") === "protect") hit("RF-08", "", `Scale + Shift ${change}, protect-the-base posture`);
    if (list(val(f, "OPPORTUNITIES_AT_STAKE")).includes("reinvention") && shift < 15) hit("RF-09", "", `reinvention at stake, Shift ${shift}`);
  }

  /* 2 · capability */
  const rated = Object.entries(cap).filter(([, d]) => d.avg !== null), avgs = rated.map(([, d]) => d.avg);
  const all = Object.values(cap).flatMap(d => d.levels);
  if (rated.length) {
    const mean = avgs.reduce((a, b) => a + b, 0) / avgs.length;
    if (avg("C4") !== null && avg("C1") !== null && avg("C4") >= 2 && avg("C4") - avg("C1") >= 1) hit("RF-10", "", `C4 ${avg("C4").toFixed(2)} vs C1 ${avg("C1").toFixed(2)}`);
    if (avg("C4") !== null && avg("C4") >= 2 && low(f, "VALIDATION_TESTING", 1)) hit("RF-11", "", `C4 ${avg("C4").toFixed(2)}, VALIDATION_TESTING at or below L1`);
    if (low(f, "DATA_PROTECTION", 1) && x.frames.includes("privacy")) hit("RF-12", "", "DATA_PROTECTION at or below L1");
    if ((low(f, "TRANSPARENCY_RECOURSE", 1) || low(f, "RISK_IDENTIFICATION", 1)) && (x.frames.includes("eu_ai_act_high_risk") || x.frames.includes("ai_regulation_other"))) hit("RF-13", "", "C5 weak under high-risk AI obligations");
    if (avg("C6") !== null && avg("C6") < 1.5 && val(f, "AI_FOOTPRINT") === "organization_wide") hit("RF-14", "", `C6 ${avg("C6").toFixed(2)} with organization-wide AI`);
    if (avgs.length >= 4 && avgs.reduce((a, b) => a + (b - mean) ** 2, 0) / avgs.length > 0.6) hit("RF-15", "", "domain averages far apart");
    if (avgs.length >= 4 && mean < 0.8) hit("RF-16", "", `overall ${mean.toFixed(2)}`);
    if (mean >= 2 && val(f, "AI_FOOTPRINT") === "none") hit("RF-17", "", `overall ${mean.toFixed(2)}, no sanctioned AI in use`);
    rated.forEach(([id, d]) => { if (d.min === 0 && d.max === 3) hit("RF-18", id, "L3 next to L0"); });
    const skips = all.filter(l => l.kind === "skip").length, nas = all.filter(l => l.kind === "na").length;
    if (skips / all.length > 0.3) hit("RF-19", "", `${skips} of ${all.length} skipped`);
    if (nas / all.length > 0.25) hit("RF-20", "", `${nas} of ${all.length} N/A`);
    if (low(f, "LITERACY_SKILLS", 1) && x.aiAct) hit("RF-53", "", "LITERACY_SKILLS at or below L1");
  }

  /* 3 · processes */
  x.processes.forEach(p => {
    const g = p.fields || {}, pains = list(val(g, "PAIN_AREAS")), mot = list(val(g, "MOTIVATIONS")), ref = p.id;
    if (pains.length >= 7) hit("RF-21", ref, `${pains.length} pain areas selected`);
    if (pains.length && !mot.length) hit("RF-22", ref, "pains without motivations");
    if (mot.length && !pains.length) hit("RF-23", ref, "motivations without pains");
    if (mot.includes("add_ai") && low(g, "DATA_QUALITY", 1)) hit("RF-24", ref, "AI wanted, data quality at or below L1");
    if (mot.includes("automate") && low(g, "PROC_STANDARDIZATION", 1)) hit("RF-25", ref, "automation wanted, standardization at or below L1");
    if (pains.includes("compliance") && !list(val(g, "METRICS_TRACKED")).includes("compliance")) hit("RF-26", ref, "compliance hurts but is not measured");
    if (val(g, "CRITICALITY") === "critical" && val(g, "KEY_PERSON") === "one") hit("RF-27", ref, "one person can run a critical process");
    if (val(g, "CRITICALITY") === "critical" && val(g, "SYSTEM_LIFECYCLE") === "end_of_life") hit("RF-28", ref, "critical process on an end-of-life system");
    if (num(val(g, "AUTOMATION_LEVEL")) >= 3 && low(g, "PROC_METRICS", 1)) hit("RF-29", ref, "automated, not measured");
    if (num(val(g, "SYSTEM_COUNT")) >= 3 && val(g, "INTEGRATION") === "rekeying") hit("RF-30", ref, "three or more systems joined by re-keying");
  });

  /* 4 · opportunities */
  const go = x.opps.filter(o => o.decision === "proceed");
  x.opps.forEach(o => { if (o.ai_act_class === "prohibited" && o.decision !== "reject") hit("RF-50", o.id, "prohibited practice still on the table"); });
  go.forEach(o => {
    const k = stageOf(o), s = rank(o.stakes, "S"), a = rank(o.action_level, "X"), m = rank(o.oversight_mode, "O"), r = rank(o.adaptation_rung, "A");
    const c = o.card || {}, b = o.benefit || {}, base = c.baseline || {}, ev = c.eval_result || {}, owner = x.owners[o.owner], net = netPotential(o);
    const atGate = k >= 2 ? undefined : "scope";
    const missing = [["stakes", s], ["action_level", a], ["oversight_mode", m]].filter(([, q]) => q === null).map(([q]) => q);
    if (missing.length) hit("RF-32", o.id, `missing ${missing.join(", ")}`);
    else {
      const c6 = holds(cap, "C6", 2), exc = !!o.sponsor_exception;
      if (!exc && ((s === 1 && m === 4) || (s === 2 && (m === 4 || (m === 3 && !c6))) || (s === 3 && m >= 3))) hit("RF-31", o.id, `${o.stakes} under ${o.oversight_mode}`);
      if ((a === 2 && m !== 2) || (a === 3 && m < 3) || (a === 3 && s === 3)) hit("RF-31", o.id, `${o.action_level} does not cohere with ${o.oversight_mode} at ${o.stakes}`);
      if (s >= 1 && m >= 3 && k >= 2 && !c6) hit("RF-33", o.id, `${o.oversight_mode} without C6 at 2`);
    }
    if (k >= 1 && !cardComplete(o)) hit("RF-34", o.id, "Acceptance Card missing or incomplete");
    if (k >= 2 && base.status !== "measured") hit("RF-35", o.id, `baseline ${base.status || "missing"}`);
    if (c.metric_type === "activity") hit("RF-36", o.id, `"${c.success_metric}" measures usage`);
    const rg = gapsFor(cap, RUNG_PREREQ[o.adaptation_rung]);
    if (k >= 1 && rg.length) hit("RF-37", o.id, `${o.adaptation_rung}: ${rg.join("; ")}`, atGate);
    if (r >= 3 && k >= 2 && o.lower_rung_eval !== "fails_bar") hit("RF-38", o.id, `${o.adaptation_rung} chosen, lower rung: ${o.lower_rung_eval || "not_run"}`);
    if (k >= 1 && owner && owner.flow_state === "F1" && !o.flow_recovery) hit("RF-41", o.id, `${owner.name} is at F1`);
    if (k >= 2 && s >= 2 && owner && ["F1", "F2"].includes(owner.flow_state)) hit("RF-42", o.id, `${o.stakes} carried at ${owner.flow_state}`);
    if (a >= 2) {
      const ag = gapsFor(cap, ACTION_PREREQ[o.action_level]);
      if (k >= 1 && ag.length) hit("RF-43", o.id, `${o.action_level}: ${ag.join("; ")}`, atGate);
      if (k >= 2 && !agentBounded(o)) hit("RF-45", o.id, "identity, tool reach, log owner, or tested stop missing");
    } else if (k >= 2 && o.archetype === "agent" && !(o.owner && (o.agent || {}).data_access_scoped && (o.agent || {}).usage_logged)) hit("RF-45", o.id, "read-only agent without scoped access or usage logging");
    if (a === 3 && k >= 2 && !(ev.status === "meets_bar" && ev.at_action_level === "X2" && ev.source === "operation")) hit("RF-44", o.id, "no evidence from operation at X2");
    if (a === 3 && o.untrusted_input && !o.input_isolated) hit("RF-46", o.id, "untrusted input reaches an agent that acts without approval");
    if (o.action_reversibility === "irreversible" && list(o.action_reaches).length && s !== null && s < 2) hit("RF-47", o.id, `irreversible action on ${o.action_reaches.join(", ")} at ${o.stakes}`);
    else if (a >= 2 && o.stakes_basis !== "worst_plausible_action") hit("RF-47", o.id, "stakes not classified on the worst plausible action");
    const strong = ["A", "B"].includes(b.grade);
    if (strong && b.basis === "self_reported") hit("RF-49", o.id, `self-reported benefit at Grade ${b.grade}`);
    else if (strong && o.value_class === "efficiency" && base.status !== "measured") hit("RF-49", o.id, `Grade ${b.grade} without a measured baseline`);
    else if (o.headcount_based && !(c.metric_type === "outcome" && base.status === "measured")) hit("RF-49", o.id, "case rests on headcount reduction");
    if (String(o.ai_act_class || "").startsWith("high_risk")) {
      const h = o.high_risk_plan || {};
      if (m >= 3 || !list(h.oversight_persons).length || !h.art26_planned || !h.fria) hit("RF-51", o.id, "high-risk system without O1/O2, named oversight persons, or Art. 26/27 plan");
    }
    if (x.aiAct && (!o.ai_act_class || !o.ai_act_role)) hit("RF-52", o.id, "AI Act class or role missing");
    if (k >= 1 && net.missing.length) hit("RF-55", o.id, `no estimate for ${net.missing.join(", ")}`);
    if (k >= 1 && (o.archetype === "agent" || a >= 2)) {
      const t = o.run_cost || {}, cc = c.cost_ceiling || {};
      const lacks = [];
      if (!t.expected_tokens_per_outcome || !t.tail_tokens_per_outcome) lacks.push("token range per outcome");
      if (!cc.per_outcome || !cc.per_period) lacks.push("cost ceiling");
      if (k >= 2 && !cc.stop_tested) lacks.push("tested automatic stop");
      if (lacks.length) hit("RF-58", o.id, `missing ${lacks.join(", ")}`);
    }
    if (net.high !== null && num(x.meta.materiality) !== null && net.high < x.meta.materiality) hit("RF-59", o.id, `net high end ${Math.round(net.high)} below materiality ${x.meta.materiality}`);
    if (k >= 1) {
      const why = [];   /* baseline, prerequisites, card, and agent bounds have their own rules */
      if (!o.owner) why.push("no named owner");
      if (!o.process || !o.pain) why.push("no process or pain anchor");
      if (judge(o, x).fit === "none") why.push("no Fit");
      if (k >= 2 && ev.status !== "meets_bar") why.push("quality bar not met on reference cases");
      if (k >= 2 && (o.data_requirement || {}).met === false) why.push("data requirement not met");
      if (k >= 3) why.push(...commitment(o, x).need[3]);
      if (k > (TIER_CEILING[x.tier] ?? 2) && !o.pilot) why.push(`above the ${x.tier} tier ceiling`);
      if (num(o.stage_budget) === null) why.push("no stage budget");
      if (!o.next_gate) why.push("no next-gate date");
      if (why.length) hit("RF-60", o.id, `${o.commitment}: ${why.join("; ")}`);
    }
    if (k >= 2 && (m === 1 || m === 2)) {
      const l = o.oversight_load, h = l ? l.items_per_month * l.minutes_per_item / 60 : null;
      if (!l) hit("RF-61", o.id, "review load never estimated");
      else if (h > l.hours_available_per_month) hit("RF-61", o.id, `${h.toFixed(0)} h of review needed, ${l.hours_available_per_month} h available`);
    }
    if (k >= 1 && o.return_form === "capacity" && !o.redeployment) hit("RF-62", o.id, "freed capacity without a named use");
  });

  /* 5 · portfolio and roadmap */
  if (go.length >= 3) {
    const vc = new Set(go.map(o => o.value_class));
    if (vc.size === 1) hit("RF-39", "", `all ${go.length} are ${[...vc][0]}`);
    if (v) AXES.forEach(ax => {
      const share = go.filter(o => o.ambition_class === ax).length / go.length;
      if (share > 0.5 && v[ax] < 25) hit("RF-48", "", `${Math.round(share * 100)} % of the shortlist is ${ax}, vector gives it ${v[ax]}`);
      if (share === 0 && v[ax] >= 50) hit("RF-48", "", `nothing on the shortlist is ${ax}, vector gives it ${v[ax]}`);
    });
  }
  const slots = {};
  go.filter(o => stageOf(o) >= 1 && x.owners[o.owner]).forEach(o => { (slots[`${o.owner}|${o.horizon}`] ||= []).push(o); });
  Object.entries(slots).forEach(([key, os]) => {
    const [oid, hz] = key.split("|"), w = x.owners[oid];
    if (os.length > 1) hit("RF-40", oid, `${w.name} carries ${os.length} opportunities in ${hz} (${os.map(o => o.id).join(", ")})`);
    else if (w.flow_state === "F2" && !(rank(os[0].stakes, "S") <= 1 && rank(os[0].action_level, "X") <= 1 && rank(os[0].adaptation_rung, "A") <= 2)) hit("RF-40", oid, `${w.name} is at F2 and ${os[0].id} is not a quick win`);
  });

  /* 6 · evidence, register, returns */
  list(eng.hypotheses).forEach(h => { if (["A", "B"].includes(h.grade) && h.source_by === "co_analyst" && !h.human_verified) hit("RF-57", h.id, `Grade ${h.grade}, source not opened by a human`); });
  x.register.forEach(e => {
    const lacks = ["model", "vendor", "model_version", "vendor_retirement_date"].filter(q => !e[q]);
    if (lacks.length) hit("RF-56", e.id, `missing ${lacks.join(", ")}`);
    const ret = /^\d{4}/.test(e.vendor_retirement_date || "") ? e.vendor_retirement_date : null;
    if (ret && e.review_date && e.review_date > ret) hit("RF-56", e.id, "review date after vendor retirement");
    if ((e.last_eval_version && e.model_version !== e.last_eval_version) || (ret && x.asOf && ret < x.asOf)) hit("RF-54", e.id, `running ${e.model_version}, evaluated ${e.last_eval_version || "never"}`);
  });
  const G = ["A", "B", "C", "X"];
  x.returns.forEach(r => {
    const cl = ATTRIBUTION_CEILING[r.attribution_method] || "X";
    if (G.indexOf(r.grade) < G.indexOf(cl)) hit("RF-63", r.opportunity, `Grade ${r.grade} by ${r.attribution_method || "no method"} (ceiling ${cl})`);
    if (r.kill_criterion_met && !["stop", "fix"].includes(r.verdict)) hit("RF-64", r.opportunity, `kill criterion met, verdict ${r.verdict || "missing"}`);
  });
  go.filter(o => stageOf(o) >= 1 && o.next_gate && x.asOf && o.next_gate < x.asOf).forEach(o => {
    if (!x.returns.some(r => r.opportunity === o.id && r.reviewed_on >= o.next_gate)) hit("RF-64", o.id, `gate ${o.next_gate} passed without a Return Record`);
  });
  x.register.filter(e => e.review_date && x.asOf && e.review_date < x.asOf).forEach(e => hit("RF-64", e.id, `review date ${e.review_date} passed`));

  return hits.sort((p, q) => p.id.localeCompare(q.id) || p.ref.localeCompare(q.ref));
}

/* Decide-ready: every critical hit is resolved or explicitly carried (D5 rule 1). */
export function verdict(eng, catalog) {
  const sev = Object.fromEntries(catalog.rules.map(r => [r.id, r.severity]));
  const fixed = catalog.rules.filter(r => r.carry === false).map(r => r.id);   /* legal limits: a note does not clear them */
  const log = list(eng.flag_log);
  const hits = evaluate(eng).map(h => ({ ...h, severity: h.severity || sev[h.id], carried: fixed.includes(h.id) ? null : (log.find(l => l.id === h.id && l.ref === h.ref) || {}).note || null }));
  const open = hits.filter(h => h.severity === "critical" && !h.carried);
  return { hits, open, ready: open.length === 0 };
}

/* Portfolio totals per return form. Forms are never added together. */
export function portfolio(eng) {
  const t = { committed: 0 };
  list(eng.opportunities).filter(o => stageOf(o) >= 1).forEach(o => {
    const n = netPotential(o), form = o.return_form || "unspecified";
    t.committed += num(o.stage_budget) || 0;
    if (n.low === null) return;
    const idle = form === "capacity" && !o.redeployment;
    const b = t[form] ||= { low: 0, high: 0, count: 0 };
    b.count++; b.low += idle ? n.low - num(o.benefit.low) : n.low; b.high += idle ? n.high - num(o.benefit.high) : n.high;
  });
  return t;
}

/* ── Recalibrate (Spec 09) ───────────────────────────────── */
export function returnSummary(eng) {
  const opp = Object.fromEntries(list(eng.opportunities).map(o => [o.id, o]));
  const latest = {};
  list(eng.returns).forEach(r => { if (!latest[r.opportunity] || latest[r.opportunity].reviewed_on < r.reviewed_on) latest[r.opportunity] = r; });
  const months = num((eng._meta || {}).horizon_months) || 12;
  const rows = Object.values(latest).map(r => {
    const o = opp[r.opportunity] || {}, net = netPotential(o), frac = Math.min(1, (num(r.months_in_effect) || 0) / months);
    const realized = (num(r.realized_benefit) || 0) - (num(r.actual_cost) || 0);
    const b = o.benefit || {};
    const expected = b.low === undefined ? null : { low: b.low * frac, high: b.high * frac };
    const counted = r.grade !== "X" && !(o.return_form === "capacity" && !(r.redeployed || o.redeployment));
    return { opportunity: r.opportunity, form: o.return_form, benefit: num(r.realized_benefit) || 0, cost: num(r.actual_cost) || 0, realized, counted, grade: r.grade, verdict: r.verdict, cause: r.cause || null, expected, predicted_net: net,
      in_range: expected && frac > 0 ? (r.realized_benefit < expected.low ? "below" : r.realized_benefit > expected.high ? "above" : "within") : "n/a" };
  });
  const forms = {};
  rows.forEach(r => { const g = forms[r.form] ||= { benefit: 0, cost: 0 }; g.benefit += r.counted ? r.benefit : 0; g.cost += r.cost; });
  const fee = num((eng._meta || {}).engagement_cost) || 0;
  const cost = rows.reduce((a, r) => a + r.cost, 0);
  const cash = (forms.cash || { benefit: 0 }).benefit;
  return { rows, forms, engagement_cost: fee, total_cost: cost + fee, cash_position: cash - cost - fee };
}

/* Shrinkage: the prior counts as `k` engagements, so one client cannot move a baseline far. */
export function shrinkBaseline(prior, vectors, k = 5) {
  const n = vectors.length, raw = AXES.map(a => (k * prior[a] + vectors.reduce((s, v) => s + v[a], 0)) / (k + n));
  const out = raw.map(Math.floor);
  raw.map((r, i) => [r - out[i], i]).sort((p, q) => q[0] - p[0]).slice(0, 100 - out.reduce((a, b) => a + b, 0)).forEach(([, i]) => out[i]++);
  return Object.fromEntries(AXES.map((a, i) => [a, out[i]]));
}
export const GRADE_TARGET = { A: 0.9, B: 0.7, C: 0.5 };
export function calibrate(engs) {
  const g = {}, rf = {}, range = { below: 0, within: 0, above: 0 }, causes = {};
  engs.forEach(e => {
    list(e.hypotheses).forEach(h => { if (["confirmed", "corrected", "killed"].includes(h.outcome) && GRADE_TARGET[h.grade]) { const q = g[h.grade] ||= { n: 0, confirmed: 0 }; q.n++; if (h.outcome === "confirmed") q.confirmed++; } });
    list(e.flag_log).forEach(l => { if (typeof l.mattered === "boolean") { const q = rf[l.id] ||= { n: 0, mattered: 0 }; q.n++; if (l.mattered) q.mattered++; } });
    returnSummary(e).rows.forEach(r => { if (range[r.in_range] !== undefined) range[r.in_range]++; if (r.cause) causes[r.cause] = (causes[r.cause] || 0) + 1; });
  });
  return { engagements: engs.length, grades: g, rules: rf, range, causes };
}
