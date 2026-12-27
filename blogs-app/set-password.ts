// set-password.ts (project root)

// Load `.env.local` before importing DB modules so `DATABASE_URL` is populated.
import { config } from "dotenv"
config({ path: ".env.local" })
// Same bcrypt library used by `auth.ts` during login verification.
import bcrypt from "bcryptjs"
// Drizzle equality helper for matching `users.username`.
import { eq } from "drizzle-orm"

async function setPassword(username: string, password: string) {
  // Dynamic imports run after `dotenv` loads `.env.local`.
  // Adjust to `./app/db` and `./app/db/schema` only if your DB files live under `app/`.
  const { db } = await import("./db")
  const { users } = await import("./db/schema")

  // Cost factor 10 matches standard NextAuth/bcrypt guidance.
  const hash = await bcrypt.hash(password, 10)

  // Update the existing user's `passwordHash` column from `""` to the bcrypt hash.
  const updated = await db
    .update(users)
    .set({ passwordHash: hash })
    .where(eq(users.username, username))
    .returning({ id: users.id, username: users.username })

  // Fail clearly if the username didn't match any row in `users`.
  if (updated.length === 0) {
    console.error(`No user found with username: ${username}`)
    process.exit(1)
  }

  console.log(`Password set for user: ${updated[0].username} (id: ${updated[0].id})`)
}

const username = process.argv[2]
const password = process.argv[3]

if (!username || !password) {
  console.log("Usage: npx tsx set-password.ts <username> <password>")
  process.exit(1)
}

setPassword(username, password).then(() => process.exit(0))
