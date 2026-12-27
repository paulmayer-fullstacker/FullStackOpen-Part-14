// db/schema.ts:

// Import PostgreSQL column builders from Drizzle ORM.
import { pgTable, serial, text, integer } from "drizzle-orm/pg-core"
// Import relations so Drizzle's relational query API (`with: { ... }`) knows how tables connect.
import { relations } from "drizzle-orm"

// Define the `users` PostgreSQL table schema with unique `username`.
export const users = pgTable("users", {
  // Auto-incrementing integer (serial), primary key for each user.
  id: serial("id").primaryKey(),
  // Unique login/handle name; Postgres rejects duplicate usernames.
  username: text("username").notNull().unique(),
  // Display name shown on /users and /users/[username].
  name: text("name").notNull(),
  // Store user's hashed password. Default "" lets us add the column to an existing table without violating notNull.
  passwordHash: text("password_hash").notNull().default(""),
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

// Define one-to-many usersRelations: a single user can author many blogs.
// The key name (blogs) is the property name we will pass to 'with: { blogs: true }'.
export const usersRelations = relations(users, ({ many }) => ({
  blogs: many(blogs),
}))

// Define many-to-one blogsRelations: each blog belongs to one user.
// 'fields' = local FK column on 'blogs'. 'references' = target PK column on 'users'.
export const blogsRelations = relations(blogs, ({ one }) => ({
  authorUser: one(users, {
    fields: [blogs.userId],
    references: [users.id],
  }),
}))

