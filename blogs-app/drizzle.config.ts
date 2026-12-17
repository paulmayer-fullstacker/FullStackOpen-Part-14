// blogs-app/drizzle.config.ts:
// Instruct Drizzle Kit where to find the schema, where to output migration files, and how to connect to the database.

// Import Drizzle Kit's helper to type-check and define the CLI configuration.
import { defineConfig } from "drizzle-kit"
// Load `dotenv` so CLI commands (i.e., drizzle-kit push, generate) can read the .env.local.
import * as dotenv from "dotenv"
dotenv.config({ path: ".env.local" })
// Export the configuration object used by Drizzle Kit commands.
export default defineConfig({
  // Path to our Drizzle table schema file(s)
  schema: "./db/schema.ts",
  // Folder where generated SQL migration files will be output.
  out: "./drizzle",
  // Specify PostgreSQL as the SQL dialect.
  dialect: "postgresql",
  // Database connection settings passed to Drizzle Kit.
  dbCredentials: {
    // Use the Neon connection string from .env.local (or Vercel production env vars).
    url: process.env.DATABASE_URL!,
  },
})

// By importing dotenv and calling dotenv.config({ path: ".env.local" }) at the top of drizzle.config.ts, 
// we make the DATABASE_URL variable available to Drizzle Kit when it connects to the database to run migrations or open Drizzle Studio.