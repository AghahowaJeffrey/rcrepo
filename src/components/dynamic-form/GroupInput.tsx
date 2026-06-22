"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Plus, X } from "lucide-react";
import type { GroupField } from "@/lib/templates/types";
import { FieldList } from "./FieldList";
import { emptyValueForField } from "./defaults";
import { labelTextClass } from "@/components/ui/input-styles";

export function GroupInput({ field, name }: { field: GroupField; name: string }) {
  const { control } = useFormContext();
  const { fields, append, remove } = useFieldArray({ control, name });

  const blankItem = () => {
    const item: Record<string, unknown> = {};
    for (const sub of field.fields) item[sub.id] = emptyValueForField(sub);
    return item;
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className={labelTextClass}>{field.label}</span>
        <button
          type="button"
          onClick={() => append(blankItem())}
          className="inline-flex items-center gap-1 text-xs font-medium text-violet-700 hover:text-violet-900"
        >
          <Plus className="h-3.5 w-3.5" /> Add {field.label}
        </button>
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
