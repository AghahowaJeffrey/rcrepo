import type { Field, FieldKind } from "./types";

export function defaultFieldForKind(kind: FieldKind, id: string, label: string): Field {
  switch (kind) {
    case "select":
      return { kind, id, label, options: ["Option 1"] };
    case "group":
      return { kind, id, label, fields: [] };
    default:
      return { kind, id, label };
  }
}

export function tokenHintForField(field: Field): string {
  switch (field.kind) {
    case "attendance":
      return `{{attendanceLine ${field.id}}}`;
    case "list":
      return `{{#each ${field.id}}}{{inc @index}}. {{this}}{{/each}}`;
    case "group":
      return `{{#each ${field.id}}} ... {{/each}}`;
    default:
      return `{{${field.id}}}`;
  }
}

// Catches the one schema mistake that fails silently at render time: two
// sibling fields sharing an id means one clobbers the other in the data
// object handed to Handlebars, with no error — just a missing value.
export function findDuplicateFieldId(fields: Field[]): string | null {
  const seen = new Set<string>();
  for (const field of fields) {
    if (!field.id.trim()) return "Every field needs an ID";
    if (seen.has(field.id)) return `Duplicate field ID "${field.id}"`;
    seen.add(field.id);
    if (field.kind === "group") {
      const nested = findDuplicateFieldId(field.fields);
      if (nested) return nested;
    }
  }
  return null;
}
