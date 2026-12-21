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

// Composite type for a user record paired with their related blogs array.
export type UserWithBlogs = User & {
  blogs: Blog[]
}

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

// Fetch a single user and all their blogs in one Drizzle relational query keyed by username (e.g. 'paul' for /users/paul).
export const getUserByUsernameWithBlogs = async (
  username: string
): Promise<UserWithBlogs | undefined> => {
  return db.query.users.findFirst({
    // Match the unique 'username' column instead of numeric id.
    where: eq(users.username, username),
    // Use usersRelations.blogs from db/schema.ts to load blogs in one query.
    with: {
      blogs: true,
    },
  })
}

// Fetch all blogs by userId (author).
export const getBlogsByUserId = async (userId: number): Promise<Blog[]> => {
  return db.query.blogs.findMany({
    where: eq(blogs.userId, userId),
  })
}
