"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Plus, X } from "lucide-react";
import { textInputClass, labelTextClass } from "@/components/ui/input-styles";

export function ListInput({ name, label }: { name: string; label: string }) {
  const { control, register } = useFormContext();
  const { fields, append, remove } = useFieldArray({ control, name });

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className={labelTextClass}>{label}</span>
        <button
          type="button"
          onClick={() => append({ value: "" })}
          className="inline-flex items-center gap-1 text-xs font-medium text-violet-700 hover:text-violet-900"
        >
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </div>
      <div className="space-y-2">
        {fields.map((item, index) => (
          <div key={item.id} className="flex items-center gap-2">
            <span className="text-xs text-zinc-400 w-5 text-right">{index + 1}.</span>
            <input type="text" className={textInputClass} {...register(`${name}.${index}.value`)} />
            <button
              type="button"
              onClick={() => remove(index)}
              className="text-zinc-400 hover:text-red-600 transition-colors"
              aria-label="Remove"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      {fields.length === 0 && <p className="text-sm text-zinc-400">No entries yet.</p>}
    </div>
  );
}
