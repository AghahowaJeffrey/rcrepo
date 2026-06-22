"use client";

import { Plus, X } from "lucide-react";
import { textInputClass } from "@/components/ui/input-styles";

export function OptionsEditor({ options, onChange }: { options: string[]; onChange: (options: string[]) => void }) {
  const update = (i: number, value: string) => {
    const copy = [...options];
    copy[i] = value;
    onChange(copy);
  };
  const remove = (i: number) => onChange(options.filter((_, idx) => idx !== i));
  const add = () => onChange([...options, ""]);

  return (
    <div className="space-y-2 ml-6">
      <span className="text-xs text-zinc-500">Options</span>
      {options.map((opt, i) => (
        <div key={i} className="flex items-center gap-2">
          <input className={textInputClass} value={opt} onChange={(e) => update(i, e.target.value)} />
          <button type="button" onClick={() => remove(i)} className="text-zinc-400 hover:text-red-600" aria-label="Remove option">
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
      <button type="button" onClick={add} className="inline-flex items-center gap-1 text-xs font-medium text-violet-700 hover:text-violet-900">
        <Plus className="h-3.5 w-3.5" /> Add option
      </button>
    </div>
  );
}
