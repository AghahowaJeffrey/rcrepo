import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db/client";
import { templates } from "@/db/schema";
import { requireSession } from "@/lib/auth/require-session";
import { templateInputSchema } from "@/lib/templates/validation";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const row = await db.query.templates.findFirst({ where: eq(templates.slug, slug) });
  if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ...row, schema: JSON.parse(row.schemaJson) });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { session, response } = await requireSession();
  if (!session) return response;

  const { slug } = await params;
  const body = await req.json();
  const parsed = templateInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const [row] = await db
    .update(templates)
    .set({
      name: parsed.data.name,
      slug: parsed.data.slug,
      schemaJson: JSON.stringify(parsed.data.schema),
      templateText: parsed.data.templateText,
      updatedAt: new Date(),
    })
    .where(eq(templates.slug, slug))
    .returning();

  if (!row) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(row);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { session, response } = await requireSession();
  if (!session) return response;

  const { slug } = await params;
  await db.delete(templates).where(eq(templates.slug, slug));
  return NextResponse.json({ ok: true });
}
