"use client";

import { useState } from "react";
import { FormProvider, useForm } from "react-hook-form";
import { Check, Copy } from "lucide-react";
import type { Field } from "@/lib/templates/types";
import { FieldList } from "./FieldList";
import { defaultValuesForSchema } from "./defaults";
import { transformForRender } from "@/lib/templates/transform";
import { renderTemplate } from "@/lib/templates/render";
import { Button } from "@/components/ui/Button";

export function DynamicForm({ schema, templateText }: { schema: Field[]; templateText: string }) {
  const form = useForm({ defaultValues: defaultValuesForSchema(schema) });
  const [output, setOutput] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const onSubmit = (values: Record<string, unknown>) => {
    const data = transformForRender(schema, values);
    setOutput(renderTemplate(templateText, data));
    setCopied(false);
  };

  const copy = async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6 items-start">
      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-5"
        >
          <FieldList fields={schema} />
          <Button type="submit" className="w-full">
            Generate report
          </Button>
        </form>
      </FormProvider>

      <div className="rounded-2xl border border-zinc-200 bg-white overflow-hidden md:sticky md:top-6">
        <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-100 bg-zinc-50">
          <span className="text-sm font-medium text-zinc-700">Output</span>
          {output && (
            <Button variant="secondary" size="sm" onClick={copy} type="button">
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Copy
                </>
              )}
            </Button>
          )}
        </div>
        <textarea
          readOnly
          value={output ?? ""}
          placeholder="Fill the form and click Generate report"
          className="p-5 text-sm w-full h-112 font-mono whitespace-pre-wrap resize-none focus:outline-none bg-white text-zinc-900 placeholder:text-zinc-400"
        />
      </div>
    </div>
  );
}
