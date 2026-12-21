// app/services/users.ts:

// Import eq for WHERE equality filtering (WHERE col = value).
import { eq } from "drizzle-orm"
// Import the configured Drizzle database client (relative path from app/services/ -> db/).
import { db } from "../../db"
// Import users and blogs table definitions from `app/db/schema.ts`.
import { users, blogs } from "../../db/schema"

// TypeScript types inferred directly from the Drizzle table schemas.
export type User = typeof users.$inferSelect
export type Blog = typeof blogs.$inferSelect

// Fetch all users from PostgreSQL.
export const getUsers = async (): Promise<User[]> => {
  return db.query.users.findMany()
}

// Fetch a single user by primary key (id), or undefined if no matching row exists.
export const getUserById = async (id: number): Promise<User | undefined> => {
  return db.query.users.findFirst({
    where: eq(users.id, id),
  })
}

// Fetch all blogs by userId (author).
export const getBlogsByUserId = async (userId: number): Promise<Blog[]> => {
  return db.query.blogs.findMany({
    where: eq(blogs.userId, userId),
  })
}
