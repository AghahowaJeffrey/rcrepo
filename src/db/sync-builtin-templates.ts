import { config } from "dotenv";
config({ path: ".env.local", quiet: true });

import { seedTemplates } from "./seed-data";

// Overwrites the schema/templateText of the built-in templates (matched by
// slug) with whatever is currently in seed-data.ts. Use this after improving
// one of the built-in templates so already-seeded databases pick up the fix
// — `db:seed` alone only inserts templates that don't exist yet.
async function main() {
  const { db } = await import("./client");
  const { templates } = await import("./schema");
  const { eq } = await import("drizzle-orm");

  for (const t of seedTemplates) {
    const existing = await db.query.templates.findFirst({ where: eq(templates.slug, t.slug) });
    if (!existing) {
      console.log(`Template "${t.slug}" doesn't exist yet, skipping (run db:seed first)`);
      continue;
    }
    await db
      .update(templates)
      .set({ schemaJson: JSON.stringify(t.schema), templateText: t.templateText, updatedAt: new Date() })
      .where(eq(templates.slug, t.slug));
    console.log(`Synced template "${t.slug}"`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
