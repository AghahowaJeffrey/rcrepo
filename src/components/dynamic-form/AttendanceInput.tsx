"use client";

import { useFormContext } from "react-hook-form";
import { labelTextClass, textInputClass } from "@/components/ui/input-styles";

export function AttendanceInput({ name, label }: { name: string; label: string }) {
  const { register, watch, setValue } = useFormContext();
  const present = watch(`${name}.present`);

  return (
    <fieldset className="rounded-xl border border-zinc-200 p-4 space-y-3">
      <legend className={`${labelTextClass} px-1`}>{label}</legend>

      <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-1">
        <button
          type="button"
          onClick={() => setValue(`${name}.present`, true)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            present ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
          }`}
        >
          Present
        </button>
        <button
          type="button"
          onClick={() => setValue(`${name}.present`, false)}
          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            !present ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-500 hover:text-zinc-700"
          }`}
        >
          Absent
        </button>
      </div>
      <input type="hidden" {...register(`${name}.present`)} />

      {present ? (
        <div className="flex gap-2">
          <input type="time" placeholder="Time in" className={textInputClass} {...register(`${name}.timeIn`)} />
          <input type="time" placeholder="Time out" className={textInputClass} {...register(`${name}.timeOut`)} />
        </div>
      ) : (
        <input type="text" placeholder="Reason" className={textInputClass} {...register(`${name}.absentReason`)} />
      )}
    </fieldset>
  );
}
