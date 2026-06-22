import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/client";
import { templates } from "@/db/schema";
import { requireSession } from "@/lib/auth/require-session";
import { templateInputSchema } from "@/lib/templates/validation";

export async function GET() {
  const rows = await db.query.templates.findMany({
    columns: { id: true, slug: true, name: true, updatedAt: true },
  });
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const { session, response } = await requireSession();
  if (!session) return response;

  const body = await req.json();
  const parsed = templateInputSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const now = new Date();
  try {
    const [row] = await db
      .insert(templates)
      .values({
        slug: parsed.data.slug,
        name: parsed.data.name,
        schemaJson: JSON.stringify(parsed.data.schema),
        templateText: parsed.data.templateText,
        createdBy: session.userId,
        createdAt: now,
        updatedAt: now,
      })
      .returning();
    return NextResponse.json(row, { status: 201 });
  } catch (err) {
    if (err instanceof Error && err.message.includes("UNIQUE")) {
      return NextResponse.json({ error: "A template with this slug already exists" }, { status: 409 });
    }
    throw err;
  }
}
