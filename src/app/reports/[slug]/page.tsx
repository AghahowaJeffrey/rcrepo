import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { db } from "@/db/client";
import { templates } from "@/db/schema";
import { DynamicForm } from "@/components/dynamic-form/DynamicForm";

export default async function ReportPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await db.query.templates.findFirst({ where: eq(templates.slug, slug) });
  if (!row) notFound();

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <Link href="/reports" className="inline-flex items-center gap-1 text-sm text-zinc-500 hover:text-zinc-900">
        <ArrowLeft className="h-3.5 w-3.5" /> All reports
      </Link>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900">{row.name}</h1>
      <div className="mt-8">
        <DynamicForm schema={JSON.parse(row.schemaJson)} templateText={row.templateText} />
      </div>
    </div>
  );
}
