"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Trash2 } from "lucide-react";
import { detectFieldsFromTemplate } from "@/lib/templates/detect";
import { slugify } from "@/lib/templates/slug";
import { findDuplicateFieldId } from "@/lib/templates/schema-utils";
import type { Field } from "@/lib/templates/types";
import { SchemaEditor } from "./SchemaEditor";
import { Button } from "@/components/ui/Button";
import { textInputClass, labelTextClass } from "@/components/ui/input-styles";

type Initial = {
  name: string;
  slug: string;
  schema: Field[];
  templateText: string;
};

export function TemplateEditor({ mode, initial }: { mode: "create" | "edit"; initial?: Initial }) {
  const router = useRouter();
  const [name, setName] = useState(initial?.name ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(mode === "edit");
  const [templateText, setTemplateText] = useState(initial?.templateText ?? "");
  const [schema, setSchema] = useState<Field[]>(initial?.schema ?? []);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const detectFields = () => {
    setSchema(detectFieldsFromTemplate(templateText));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const duplicateError = findDuplicateFieldId(schema);
    if (duplicateError) {
      setError(duplicateError);
      return;
    }

    setSaving(true);
    const url = mode === "create" ? "/api/templates" : `/api/templates/${initial!.slug}`;
    const method = mode === "create" ? "POST" : "PUT";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, slug, schema, templateText }),
    });
    setSaving(false);

    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      setError(typeof body.error === "string" ? body.error : "Failed to save template");
      return;
    }
    router.push("/admin/templates");
  };

  const onDelete = async () => {
    if (!initial || !confirm(`Delete "${initial.name}"? This cannot be undone.`)) return;
    await fetch(`/api/templates/${initial.slug}`, { method: "DELETE" });
    router.push("/admin/templates");
  };

  return (
    <form onSubmit={onSubmit} className="max-w-3xl mx-auto px-6 py-12 space-y-6">
      <Link href="/admin/templates" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900">
        <ArrowLeft className="h-3.5 w-3.5" /> All templates
      </Link>

      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">
          {mode === "create" ? "New template" : `Edit ${initial?.name}`}
        </h1>
        {mode === "edit" && (
          <Button type="button" variant="danger" size="sm" onClick={onDelete}>
            <Trash2 className="h-3.5 w-3.5" />
            Delete
          </Button>
        )}
      </div>

      {error && <p className="rounded-lg bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 grid grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className={labelTextClass}>Name</span>
          <input
            type="text"
            className={textInputClass}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (!slugTouched) setSlug(slugify(e.target.value));
            }}
          />
        </label>
        <label className="block space-y-1.5">
          <span className={labelTextClass}>Slug</span>
          <input
            type="text"
            className={`${textInputClass} font-mono`}
            value={slug}
            onChange={(e) => {
              setSlugTouched(true);
              setSlug(e.target.value);
            }}
          />
        </label>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-3">
        <div className="flex items-center justify-between">
          <span className={labelTextClass}>Template text</span>
          <button type="button" onClick={detectFields} className="text-sm font-medium text-violet-700 hover:text-violet-900">
            Detect fields from template
          </button>
        </div>
        <textarea
          className={`${textInputClass} h-56 font-mono`}
          value={templateText}
          onChange={(e) => setTemplateText(e.target.value)}
          placeholder={"Paste the report text here, e.g.\n*{{leaderName}}*\n{{#each groups}}...{{/each}}"}
        />
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-6 space-y-4">
        <span className={labelTextClass}>Fields</span>
        <SchemaEditor fields={schema} onChange={setSchema} />
        {schema.length === 0 && (
          <p className="text-sm text-zinc-400">
            No fields yet — paste your template text above and click &quot;Detect fields from template&quot;, or add one manually.
          </p>
        )}
      </div>

      <details className="text-xs text-zinc-500">
        <summary className="cursor-pointer">View raw JSON</summary>
        <pre className="border border-zinc-200 rounded-lg p-3 mt-2 overflow-x-auto bg-zinc-50 text-zinc-700">{JSON.stringify(schema, null, 2)}</pre>
      </details>

      <Button type="submit" disabled={saving}>
        {saving ? "Saving..." : "Save template"}
      </Button>
    </form>
  );
}
