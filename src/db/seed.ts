import { config } from "dotenv";
config({ path: ".env.local", quiet: true });

import { seedTemplates } from "./seed-data";

async function main() {
  const { db } = await import("./client");
  const { users, templates } = await import("./schema");
  const bcrypt = await import("bcryptjs");
  const { eq } = await import("drizzle-orm");

  const adminUsername = process.env.SEED_ADMIN_USERNAME;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!adminUsername || !adminPassword) {
    throw new Error("SEED_ADMIN_USERNAME and SEED_ADMIN_PASSWORD must be set in .env.local");
  }

  const existingUser = await db.query.users.findFirst({ where: eq(users.username, adminUsername) });
  if (!existingUser) {
    await db.insert(users).values({
      username: adminUsername,
      passwordHash: await bcrypt.hash(adminPassword, 12),
      createdAt: new Date(),
    });
    console.log(`Created admin user "${adminUsername}"`);
  } else {
    console.log(`Admin user "${adminUsername}" already exists, skipping`);
  }

  for (const t of seedTemplates) {
    const existing = await db.query.templates.findFirst({ where: eq(templates.slug, t.slug) });
    if (existing) {
      console.log(`Template "${t.slug}" already exists, skipping`);
      continue;
    }
    const now = new Date();
    await db.insert(templates).values({
      slug: t.slug,
      name: t.name,
      schemaJson: JSON.stringify(t.schema),
      templateText: t.templateText,
      createdAt: now,
      updatedAt: now,
    });
    console.log(`Created template "${t.slug}"`);
  }
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
