/* Minimal JSON Schema check for schema/engagement.schema.json: type, enum,
   required, pattern, properties, items. Unknown keys are reported as warnings
   (Spec 04 §1 rule 3: ignored, never dropped). CC-BY-SA 4.0 */
const typeOf = v => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);
export function validate(schema, value, path = "", out = { errors: [], warnings: [] }) {
  const at = path || "(root)", t = typeOf(value);
  if (schema.type) {
    const ok = [].concat(schema.type).some(q => q === t || (q === "integer" && Number.isInteger(value)));
    if (!ok) { out.errors.push(`${at}: expected ${[].concat(schema.type).join(" or ")}, got ${t}`); return out; }
  }
  if (schema.enum && !schema.enum.includes(value)) out.errors.push(`${at}: "${value}" is not one of ${schema.enum.filter(q => q !== null).join(", ")}`);
  if (schema.pattern && t === "string" && !new RegExp(schema.pattern).test(value)) out.errors.push(`${at}: "${value}" does not match ${schema.pattern}`);
  if (schema.properties && t === "object") {
    (schema.required || []).filter(k => value[k] === undefined).forEach(k => out.errors.push(`${at}: missing ${k}`));
    for (const [k, v] of Object.entries(value)) {
      const p = path ? `${path}.${k}` : k;
      if (schema.properties[k]) validate(schema.properties[k], v, p, out);
      else out.warnings.push(`${p}: unknown key`);
    }
  }
  if (schema.items && t === "array") value.forEach((v, i) => validate(schema.items, v, `${path}[${v && v.id ? v.id : i}]`, out));
  return out;
}
/* References that a schema cannot express. */
export function references(eng) {
  const errors = [], owners = new Set((eng.owners || []).map(o => o.id)), procs = new Set((eng.processes || []).map(p => p.id)), opps = new Set((eng.opportunities || []).map(o => o.id));
  (eng.opportunities || []).forEach(o => {
    if (o.owner && !owners.has(o.owner)) errors.push(`${o.id}: owner ${o.owner} is not in owners`);
    if (o.process && procs.size && !procs.has(o.process)) errors.push(`${o.id}: process ${o.process} is not in processes`);
    [["benefit", o.benefit], ["target", (o.card || {}).target], ...Object.entries(o.cost || {})].forEach(([k, r]) => { if (r && r.low > r.high) errors.push(`${o.id}: ${k} low is above high`); });
  });
  (eng.returns || []).forEach(r => { if (!opps.has(r.opportunity)) errors.push(`return refers to unknown opportunity ${r.opportunity}`); });
  const v = (eng.fields || {}).AMBITION_VECTOR;
  if (v) {
    const a = [v.sustain, v.scale, v.shift];
    if (!a.every(n => Number.isInteger(n) && n > 0) || a[0] + a[1] + a[2] !== 100) errors.push("AMBITION_VECTOR: three integers above 0 that sum to 100");
  }
  return errors;
}
