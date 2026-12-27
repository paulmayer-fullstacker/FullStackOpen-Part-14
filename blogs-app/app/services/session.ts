// app/services/session.ts

// Server-side NextAuth helper that reads the JWT session from cookies/headers.
import { auth } from "@/auth"
// Drizzle equality helper for matching users.username.
import { eq } from "drizzle-orm"
// import { db } from "../../db"
// Alternative path alias:
import { db } from "@/db"
import { users } from "@/db/schema"

// Returns the full users row for the signed-in user, or null if unauthenticated.
export const getCurrentUser = async () => {
  const session = await auth()

  // auth.ts stores user.username inside session.user.email.
  if (!session?.user?.email) {
    return null
  }

  return db.query.users.findFirst({
    where: eq(users.username, session.user.email),
  })
}