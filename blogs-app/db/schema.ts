// app/db/schema.ts:

// Import PostgreSQL column builders from Drizzle ORM.
import { pgTable, serial, text, integer } from "drizzle-orm/pg-core"

// Define the `users` PostgreSQL table schema with unique `username`.
export const users = pgTable("users", {
  // Auto-incrementing integer (serial), primary key for each user.
  id: serial("id").primaryKey(),
  // Unique login/handle name; Postgres rejects duplicate usernames.
  username: text("username").notNull().unique(),
  // Display name shown on /users and /users/[id].
  name: text("name").notNull(),
})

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
  // Foreign key linking each blog to a row in users.id. Now .notNull as all existing blogs have been associated with user id 1.
  userId: integer("user_id")
   .notNull()
   .references(() => users.id),
})

