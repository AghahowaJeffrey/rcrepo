export type FieldKind = "text" | "number" | "date" | "time" | "select" | "attendance" | "list" | "group";

export type BaseField = {
  id: string;
  label: string;
};

export type TextField = BaseField & { kind: "text" };
export type NumberField = BaseField & { kind: "number" };
export type DateField = BaseField & { kind: "date" };
export type TimeField = BaseField & { kind: "time" };
export type SelectField = BaseField & { kind: "select"; options: string[] };
// Renders as either "√ (timeIn - timeOut)." or "(Absent. <reason>)."
export type AttendanceField = BaseField & { kind: "attendance" };
// A variable-length list of plain-text lines, e.g. names
export type ListField = BaseField & { kind: "list" };
// A repeatable block of sub-fields, e.g. "Group 1/2/3"
export type GroupField = BaseField & { kind: "group"; fields: Field[] };

export type Field =
  | TextField
  | NumberField
  | DateField
  | TimeField
  | SelectField
  | AttendanceField
  | ListField
  | GroupField;

export type Template = {
  id: number;
  slug: string;
  name: string;
  schema: Field[];
  templateText: string;
};

export type AttendanceValue = {
  present: boolean;
  timeIn?: string;
  timeOut?: string;
  absentReason?: string;
};

// Shape of submitted form data, keyed by field id. Group fields produce arrays of records.
export type FormValue = string | number | AttendanceValue | string[] | FormData[];
export type FormData = Record<string, FormValue>;
