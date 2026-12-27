// auth.ts:
// Configuration hub for authentication in our app. It defines the rules governing authentication
// and exports the tools the rest of the app needs to enforce them.

// Import the main NextAuth setup function. Called once with our config object, it returns the functions 
// the rest of the app uses to handle logging in, logging out, and checking who is currently signed in.
import NextAuth from "next-auth"
// Credentials is a username/password authentication provider (as opposed to OAuth providers like GitHub or Google).
import Credentials from "next-auth/providers/credentials"
// Drizzle ORM equality helper (`=`) used to query rows by a specific column value.
import { eq } from "drizzle-orm"
// bcrypt: for verifying submitted passwords against stored hashes (advised for serverless setups).
import bcrypt from "bcryptjs"
// Import the configured Drizzle database client.
import { db } from "./db"
// Import users table definition (inc. id, username, name, and passwordHash).
import { users } from "./db/schema"

// Instantiate NextAuth once and export its route handlers (GET/POST), plus server-side helpers (auth, signIn, signOut).
export const { handlers, auth, signIn, signOut } = NextAuth({
  // List of providers (authentication strategies enabled for the app).
  providers: [
    // Configure local username/password sign-in.
    Credentials({
      credentials: {
        // Metadata describing the expected login fields (used by NextAuth types/defaults).
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      // Run on the server during sign-in to validate credentials and build the initial user payload.
      async authorize(credentials) {
        // if either field is missing or empty: reject immediately.
        if (!credentials?.username || !credentials?.password) {
          // Returning null tells NextAuth to fail the login attempt.
          return null
        }
        // Look up a single user row matching the submitted username using Drizzle's relational query API.
        const user = await db.query.users.findFirst({
          where: eq(users.username, credentials.username as string),
        })
        // if no user or no password hash set: reject (e.g., default "" before migration/seeding).
        if (!user || !user.passwordHash) {
          return null
        }
        // Compare the plaintext password attempt against the stored bcrypt hash (timing-safe comparison).
        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.passwordHash,
        )
        // if password invalid: reject. Returning null tells NextAuth to fail the login attempt.
        if (!isValid) {
          return null
        }
        // Return the user object NextAuth encodes into the JWT session.
        return {
          id: String(user.id),
          name: user.name,
          // Workaround: 'email' holds 'username' because the schema has no email column and NextAuth's default session type expects 'email'.
          email: user.username,
        }
      },
    }),
  ],
  // Redirect unauthenticated users and sign-in flows to your custom '/login' page instead of NextAuth's default UI.
  pages: {
    signIn: "/login",
  },
  // Store sessions in a signed, HTTP-only JWT cookie in the browser, rather than a server-side session store (esp. for Vercel serverless functions).
  session: {
    strategy: "jwt",
  },
})