// app/db/index.ts:

// Import Drizzle's Neon HTTP driver for serverless Postgres connections over HTTP.
import { drizzle } from "drizzle-orm/neon-http"
// Import all exported table definitions (like `blogs`) from `./schema` in the same folder.
import * as schema from "./schema"

// Create and export the `db` client using `DATABASE_URL` (from `.env.local` locally, or Vercel env vars in production).
// ! tells TypeScript we are asserting process.env.DATABASE_URL is defined at runtime.
// Attach the Drizzle schema so relational/typed queries know about our tables.
export const db = drizzle(process.env.DATABASE_URL!, { schema })