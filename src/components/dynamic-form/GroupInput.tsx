"use client";

import { useState } from "react";
import { useFieldArray, useFormContext } from "react-hook-form";
import { Plus, X } from "lucide-react";
import type { GroupField, SelectField } from "@/lib/templates/types";
import { FieldList } from "./FieldList";
import { emptyValueForField } from "./defaults";
import { labelTextClass, textInputClass } from "@/components/ui/input-styles";

export function GroupInput({ field, name }: { field: GroupField; name: string }) {
  const { control } = useFormContext();
  const { fields, append, remove } = useFieldArray({ control, name });

  // If the group's first field is a dropdown (e.g. a role like "TEN LEADER" /
  // "VIP"), ask for that choice up front instead of burying it inside the
  // newly added card — the choice is still editable there afterward.
  const firstField = field.fields[0];
  const promptField: SelectField | null = firstField?.kind === "select" ? firstField : null;
  const [pendingChoice, setPendingChoice] = useState(promptField?.options[0] ?? "");

  const blankItem = (overrides: Record<string, unknown> = {}) => {
    const item: Record<string, unknown> = {};
    for (const sub of field.fields) item[sub.id] = emptyValueForField(sub);
    return { ...item, ...overrides };
  };

  const addItem = () => {
    append(blankItem(promptField ? { [promptField.id]: pendingChoice } : {}));
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className={labelTextClass}>{field.label}</span>
        {promptField ? (
          <div className="flex items-center gap-2">
            <select
              value={pendingChoice}
              onChange={(e) => setPendingChoice(e.target.value)}
              className={`${textInputClass} w-auto py-1 text-xs`}
            >
              {promptField.options.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={addItem}
              className="inline-flex items-center gap-1 text-xs font-medium text-violet-700 hover:text-violet-900"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1 text-xs font-medium text-violet-700 hover:text-violet-900"
          >
            <Plus className="h-3.5 w-3.5" /> Add {field.label}
          </button>
        )}
      </div>

      <div className="space-y-3">
        {fields.map((item, index) => (
          <div key={item.id} className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                {field.label} {index + 1}
              </span>
              <button
                type="button"
                onClick={() => remove(index)}
                className="text-zinc-400 hover:text-red-600 transition-colors"
                aria-label="Remove"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <FieldList fields={field.fields} namePrefix={`${name}.${index}`} />
          </div>
        ))}
      </div>
      {fields.length === 0 && <p className="text-sm text-zinc-400">No entries yet.</p>}
    </div>
  );
}
