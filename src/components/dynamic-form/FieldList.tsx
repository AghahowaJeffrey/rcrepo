"use client";

import { useFormContext } from "react-hook-form";
import type { Field } from "@/lib/templates/types";
import { AttendanceInput } from "./AttendanceInput";
import { ListInput } from "./ListInput";
import { GroupInput } from "./GroupInput";
import { textInputClass, labelTextClass } from "@/components/ui/input-styles";

export function FieldList({ fields, namePrefix }: { fields: Field[]; namePrefix?: string }) {
  return (
    <div className="space-y-5">
      {fields.map((field) => (
        <FieldInput key={field.id} field={field} namePrefix={namePrefix} />
      ))}
    </div>
  );
}

function FieldInput({ field, namePrefix }: { field: Field; namePrefix?: string }) {
  const { register } = useFormContext();
  const name = namePrefix ? `${namePrefix}.${field.id}` : field.id;

  switch (field.kind) {
    case "text":
      return (
        <label className="block space-y-1.5">
          <span className={labelTextClass}>{field.label}</span>
          <input type="text" className={textInputClass} {...register(name)} />
        </label>
      );
    case "number":
      return (
        <label className="block space-y-1.5">
          <span className={labelTextClass}>{field.label}</span>
          <input type="number" className={textInputClass} {...register(name)} />
        </label>
      );
    case "date":
      return (
        <label className="block space-y-1.5">
          <span className={labelTextClass}>{field.label}</span>
          <input type="date" className={textInputClass} {...register(name)} />
        </label>
      );
    case "time":
      return (
        <label className="block space-y-1.5">
          <span className={labelTextClass}>{field.label}</span>
          <input type="time" className={textInputClass} {...register(name)} />
        </label>
      );
    case "select":
      return (
        <label className="block space-y-1.5">
          <span className={labelTextClass}>{field.label}</span>
          <select className={textInputClass} {...register(name)}>
            {field.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>
      );
    case "attendance":
      return <AttendanceInput name={name} label={field.label} />;
    case "list":
      return <ListInput name={name} label={field.label} />;
    case "group":
      return <GroupInput field={field} name={name} />;
  }
}
