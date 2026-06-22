import type { Field } from "@/lib/templates/types";

export function emptyValueForField(field: Field): unknown {
  switch (field.kind) {
    case "attendance":
      return { present: true, timeIn: "", timeOut: "", absentReason: "" };
    case "list":
      return [];
    case "group":
      return [];
    case "number":
      return "";
    default:
      return "";
  }
}

export function defaultValuesForSchema(fields: Field[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const field of fields) out[field.id] = emptyValueForField(field);
  return out;
}
