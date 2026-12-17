// app/db/schema.ts:

// Import PostgreSQL column builders from Drizzle ORM.
import { pgTable, serial, text, integer } from "drizzle-orm/pg-core"

// Define the `blogs` PostgreSQL table schema and export it for queries and migrations.
export const blogs = pgTable("blogs", {
    // Auto-incrementing integer (serial), primary key in Postgres (replaces manual `nextId` tracking).
  id: serial("id").primaryKey(),
  // Required blog post title, author and URL.
  title: text("title").notNull(),
  author: text("author").notNull(),
  url: text("url").notNull(),
  // Integer like count, required and defaulting to 0 when a blog is created.
  likes: integer("likes").notNull().default(0),
})