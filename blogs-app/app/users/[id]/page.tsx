// app/users/[id]/page.tsx:

// Link navigating to each blog's detail page (client-side navigation without full reload).
import Link from "next/link"
// Trigger Next.js 404 page when the user ID cannot be found or is invalid.
import { notFound } from "next/navigation"
// Suspense boundary for async params + Db queries under Cache Components.
import { Suspense } from "react"
// Service helpers for loading a user and their blogs from PostgreSQL via Drizzle.
import { getBlogsByUserId, getUserById } from "../../services/users"

// Inner async component awaiting route params and querying Postgres.
const UserDetails = async ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  // Unwrap the dynamic [id] segment from the URL (e.g. '1' in /users/1).
  const { id } = await params
  // Convert the string id into a number for SQL/Drizzle comparison.
  const userId = Number(id)

  // Guard Clause: Against non-numeric or invalid segments (i.e., '/users/abc').
  if (!Number.isInteger(userId) || userId <= 0) {
    // Calling notFound() throws a Next.js control error that renders not-found.tsx / 404.
    notFound()
  }
  // Fetch the user row; returns `undefined` if no matching record exists.
  const user = await getUserById(userId)
  if (!user) {
    // Render a 404 if the id format is valid but no user exists in the database.
    notFound()
  }

  // Fetch associated blogs separately (per Drizzle's non-automatic relational query style), using the `user_id` foreign key on `blogs`.
  const userBlogs = await getBlogsByUserId(userId)

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Username: {user.username}</p>
      <h3>Blogs</h3>
      {userBlogs.length === 0 ? (
        <p>No blogs yet.</p>
      ) : (
        <ul>
          {/* Render each blog as a link to its individual detail route. */}
          {userBlogs.map((blog) => (
            <li key={blog.id}>
              <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Route entry for '/users/[id]'.
const UserPage = ({
  params,
}: {
  params: Promise<{ id: string }>
}) => {
  return (
    // Show fallback UI while `UserDetails` awaits `params` and runs Db queries.
    <Suspense fallback={<p>Loading user...</p>}>
      <UserDetails params={params} />
    </Suspense>
  )
}

export default UserPage
