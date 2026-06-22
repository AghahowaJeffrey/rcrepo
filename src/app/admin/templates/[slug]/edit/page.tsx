import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { db } from "@/db/client";
import { templates } from "@/db/schema";
import { TemplateEditor } from "../../TemplateEditor";

export default async function EditTemplatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await db.query.templates.findFirst({ where: eq(templates.slug, slug) });
  if (!row) notFound();

  return (
    <TemplateEditor
      mode="edit"
      initial={{
        name: row.name,
        slug: row.slug,
        schema: JSON.parse(row.schemaJson),
        templateText: row.templateText,
      }}
    />
  );
}
