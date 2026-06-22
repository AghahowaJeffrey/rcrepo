"use client";

import { ChevronUp, ChevronDown, Plus, X } from "lucide-react";
import type { Field, FieldKind } from "@/lib/templates/types";
import { defaultFieldForKind, tokenHintForField } from "@/lib/templates/schema-utils";
import { OptionsEditor } from "./OptionsEditor";
import { textInputClass } from "@/components/ui/input-styles";

const KIND_OPTIONS: { value: FieldKind; label: string }[] = [
  { value: "text", label: "Text" },
  { value: "number", label: "Number" },
  { value: "date", label: "Date" },
  { value: "time", label: "Time" },
  { value: "select", label: "Dropdown" },
  { value: "attendance", label: "Attendance (present/absent)" },
  { value: "list", label: "List of names" },
  { value: "group", label: "Repeatable group" },
];

export function SchemaEditor({ fields, onChange }: { fields: Field[]; onChange: (fields: Field[]) => void }) {
  const update = (index: number, next: Field) => {
    const copy = [...fields];
    copy[index] = next;
    onChange(copy);
  };
  const remove = (index: number) => onChange(fields.filter((_, i) => i !== index));
  const move = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= fields.length) return;
    const copy = [...fields];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  };
  const add = () => onChange([...fields, defaultFieldForKind("text", `field${fields.length + 1}`, "New field")]);

  return (
    <div className="space-y-3">
      {fields.map((field, index) => (
        <div key={index} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 space-y-3">
          <div className="flex gap-3 items-start">
            <div className="flex flex-col gap-0.5 pt-6">
              <button
                type="button"
                onClick={() => move(index, -1)}
                disabled={index === 0}
                className="text-zinc-400 hover:text-zinc-700 disabled:opacity-30"
                aria-label="Move up"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                disabled={index === fields.length - 1}
                className="text-zinc-400 hover:text-zinc-700 disabled:opacity-30"
                aria-label="Move down"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 grid grid-cols-3 gap-3">
              <label className="text-xs space-y-1">
                <span className="block text-zinc-500">Field ID</span>
                <input
                  className={`${textInputClass} font-mono`}
                  value={field.id}
                  onChange={(e) => update(index, { ...field, id: e.target.value })}
                />
              </label>
              <label className="text-xs space-y-1">
                <span className="block text-zinc-500">Label</span>
                <input
                  className={textInputClass}
                  value={field.label}
                  onChange={(e) => update(index, { ...field, label: e.target.value })}
                />
              </label>
              <label className="text-xs space-y-1">
                <span className="block text-zinc-500">Type</span>
                <select
                  className={textInputClass}
                  value={field.kind}
                  onChange={(e) => update(index, defaultFieldForKind(e.target.value as FieldKind, field.id, field.label))}
                >
                  {KIND_OPTIONS.map((k) => (
                    <option key={k.value} value={k.value}>
                      {k.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button type="button" onClick={() => remove(index)} className="text-zinc-400 hover:text-red-600 pt-6" aria-label="Remove field">
              <X className="h-4 w-4" />
            </button>
          </div>

          {field.kind === "select" && (
            <OptionsEditor options={field.options} onChange={(options) => update(index, { ...field, options })} />
          )}

          {field.kind === "group" && (
            <div className="ml-6 pl-4 border-l-2 border-violet-200 space-y-2">
              <span className="text-xs text-zinc-500">Fields inside each &quot;{field.label}&quot;:</span>
              <SchemaEditor fields={field.fields} onChange={(sub) => update(index, { ...field, fields: sub })} />
            </div>
          )}

          <p className="text-xs text-zinc-400 font-mono">Use in template: {tokenHintForField(field)}</p>
        </div>
      ))}
      <button type="button" onClick={add} className="inline-flex items-center gap-1 text-sm font-medium text-violet-700 hover:text-violet-900">
        <Plus className="h-4 w-4" /> Add field
      </button>
    </div>
  );
}
