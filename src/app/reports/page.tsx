import Link from "next/link";
import { FileText, ArrowRight } from "lucide-react";
import { db } from "@/db/client";

export default async function ReportsPage() {
  const rows = await db.query.templates.findMany({
    columns: { id: true, slug: true, name: true },
  });

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Generate a report</h1>
      <p className="mt-2 text-zinc-600">Pick a report type to fill in.</p>

      <div className="mt-8 grid sm:grid-cols-2 gap-4">
        {rows.map((row) => (
          <Link
            key={row.id}
            href={`/reports/${row.slug}`}
            className="group flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-5 hover:border-violet-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                <FileText className="h-4 w-4" />
              </span>
              <span className="font-medium text-zinc-900">{row.name}</span>
            </div>
            <ArrowRight className="h-4 w-4 text-zinc-300 group-hover:text-violet-600 transition-colors" />
          </Link>
        ))}
        {rows.length === 0 && (
          <p className="text-sm text-zinc-400 col-span-2">No report types yet — add one in the admin area.</p>
        )}
      </div>
    </div>
  );
}
