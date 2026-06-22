import type { Field } from "./types";

// Heuristic scanner: turns {{tokens}} in admin-authored template text into a
// starter field list. Not meant to be perfect — the admin reviews and tweaks
// the resulting JSON (e.g. fixing a field's kind from text to date) by hand.
const EACH_BLOCK = /{{#each\s+([\w.]+)}}([\s\S]*?){{\/each}}/g;
const TOKEN = /{{\s*([\w.]+)\s*}}/g;
const ATTENDANCE_TOKEN = /{{\s*attendanceLine\s+([\w.]+)\s*}}/g;

function titleCase(id: string): string {
  return id
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (c) => c.toUpperCase())
    .trim();
}

function extractFieldsFromBlock(text: string): Field[] {
  const fields: Field[] = [];
  const seen = new Set<string>();

  const attendanceIds = new Set<string>();
  let m: RegExpExecArray | null;
  const attRegex = new RegExp(ATTENDANCE_TOKEN);
  while ((m = attRegex.exec(text))) {
    attendanceIds.add(m[1]);
  }

  const tokenRegex = new RegExp(TOKEN);
  while ((m = tokenRegex.exec(text))) {
    const id = m[1];
    if (id.startsWith("@") || id === "this" || id === "else") continue;
    if (seen.has(id)) continue;
    seen.add(id);
    fields.push(
      attendanceIds.has(id)
        ? { kind: "attendance", id, label: titleCase(id) }
        : { kind: "text", id, label: titleCase(id) }
    );
  }
  return fields;
}

export function detectFieldsFromTemplate(templateText: string): Field[] {
  const fields: Field[] = [];
  const seenTop = new Set<string>();
  let remaining = templateText;

  const eachMatches: { id: string; inner: string; full: string }[] = [];
  let m: RegExpExecArray | null;
  const eachRegex = new RegExp(EACH_BLOCK);
  while ((m = eachRegex.exec(templateText))) {
    eachMatches.push({ id: m[1], inner: m[2], full: m[0] });
  }

  for (const { id, inner, full } of eachMatches) {
    remaining = remaining.replace(full, "");
    if (seenTop.has(id)) continue;
    seenTop.add(id);

    const subFields = extractFieldsFromBlock(inner);
    fields.push(
      subFields.length === 0
        ? { kind: "list", id, label: titleCase(id) }
        : { kind: "group", id, label: titleCase(id), fields: subFields }
    );
  }

  for (const field of extractFieldsFromBlock(remaining)) {
    if (seenTop.has(field.id)) continue;
    seenTop.add(field.id);
    fields.push(field);
  }

  return fields;
}
