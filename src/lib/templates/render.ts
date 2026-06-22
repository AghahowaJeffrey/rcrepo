import Handlebars from "handlebars";
import type { AttendanceValue } from "./types";

// Isolated instance so admin-authored templates can't reach helpers registered
// elsewhere in the app (or built-in ones we don't explicitly allow below).
const hb = Handlebars.create();

hb.registerHelper("inc", (index: number) => index + 1);

hb.registerHelper("attendanceLine", (value: AttendanceValue | undefined) => {
  if (!value) return "";
  if (value.present) {
    return `√ (${value.timeIn ?? ""} - ${value.timeOut ?? ""}).`;
  }
  return `(Absent. ${value.absentReason ?? ""}).`;
});

export function renderTemplate(templateText: string, data: Record<string, unknown>): string {
  // noEscape: output is plain text (WhatsApp messages), not HTML — escaping
  // would mangle characters like & and turn quotes into HTML entities.
  const compiled = hb.compile(templateText, { noEscape: true, strict: false });
  return compiled(data);
}
