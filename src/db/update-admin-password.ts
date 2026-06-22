import { config } from "dotenv";
config({ path: ".env.local", quiet: true });

async function main() {
  const { db } = await import("./client");
  const { users } = await import("./schema");
  const bcrypt = await import("bcryptjs");
  const { eq } = await import("drizzle-orm");

  const username = process.env.SEED_ADMIN_USERNAME;
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!username || !password) {
    throw new Error("SEED_ADMIN_USERNAME and SEED_ADMIN_PASSWORD must be set in .env.local");
  }

  const existing = await db.query.users.findFirst({ where: eq(users.username, username) });
  if (!existing) {
    throw new Error(`No user "${username}" found — run npm run db:seed instead to create one`);
  }

  await db
    .update(users)
    .set({ passwordHash: await bcrypt.hash(password, 12) })
    .where(eq(users.username, username));

  console.log(`Updated password for "${username}"`);
}

main()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
