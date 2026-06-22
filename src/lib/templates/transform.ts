import type { Field } from "./types";

// RHF's useFieldArray requires array items to be objects, so list fields are
// edited as { value: string }[] in form state and flattened back to string[]
// here before handing the data to the Handlebars renderer.
export function transformForRender(fields: Field[], values: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const field of fields) {
    const raw = values[field.id];
    if (field.kind === "list") {
      out[field.id] = Array.isArray(raw)
        ? (raw as Array<{ value?: string }>).map((item) => item?.value ?? "").filter((v) => v !== "")
        : [];
    } else if (field.kind === "group") {
      out[field.id] = Array.isArray(raw)
        ? (raw as Record<string, unknown>[]).map((item) => transformForRender(field.fields, item))
        : [];
    } else {
      out[field.id] = raw;
    }
  }
  return out;
}
