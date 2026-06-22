import Link from "next/link";
import { FileText, ChevronRight, Plus } from "lucide-react";
import { db } from "@/db/client";
import { LogoutButton } from "./LogoutButton";
import { buttonClass } from "@/components/ui/button-styles";

export default async function TemplatesPage() {
  const rows = await db.query.templates.findMany({
    columns: { id: true, slug: true, name: true, updatedAt: true },
  });

  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Report templates</h1>
          <p className="mt-1 text-sm text-zinc-500">Create and edit the report types your group can fill in.</p>
        </div>
        <LogoutButton />
      </div>

      <Link href="/admin/templates/new" className={buttonClass("primary", "md", "mt-6")}>
        <Plus className="h-4 w-4" />
        New template
      </Link>

      <div className="mt-6 divide-y divide-zinc-100 rounded-2xl border border-zinc-200 bg-white">
        {rows.map((row) => (
          <Link
            key={row.id}
            href={`/admin/templates/${row.slug}/edit`}
            className="flex items-center justify-between px-5 py-4 hover:bg-zinc-50 transition-colors first:rounded-t-2xl last:rounded-b-2xl"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                <FileText className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium text-zinc-900">{row.name}</p>
                <p className="text-xs text-zinc-500">/{row.slug}</p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-zinc-300" />
          </Link>
        ))}
        {rows.length === 0 && <p className="px-5 py-8 text-sm text-zinc-400 text-center">No templates yet.</p>}
      </div>
    </div>
  );
}
