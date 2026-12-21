// app/users/[username]/page.tsx:

// Link navigating to each blog's detail page (client-side navigation without full reload).
import Link from "next/link"
// Trigger Next.js 404 page when the username cannot be found or is invalid.
import { notFound } from "next/navigation"
// Suspense boundary for async params + Db queries under Cache Components.
import { Suspense } from "react"
// Use the single relational query helper keyed by 'username' instead of two separate id queries.
import { getUserByUsernameWithBlogs } from "../../services/users"

// Safely decode percent-encoded route segments without crashing on malformed URLs (i.e., /users/%E0%A4%A, which would otherwise throw a URIError).
const safeDecodeUriComponent = (value: string): string => {
  try {
    // Attempt standard UTF-8 decoding (e.g. `%20` -> ` `, `%40` -> `@`).
    return decodeURIComponent(value)
  } catch {
    // Fall back to the raw segment; if it isn't a valid username, `notFound()` will handle it.
    return value
  }
}

// Inner async component awaiting 'username' and querying Postgres in one request.
const UserDetails = async ({
  params,
}: {
  // Route param is now username rather than id.
  params: Promise<{ username: string }>
}) => {
  // Unwrap the dynamic [username] segment from the URL (e.g. 'paul' in /users/paul).
  const { username } = await params
  // Use the `try/catch` helper instead of calling `decodeURIComponent` directly.
  const usersUsername = safeDecodeUriComponent(username).trim()

  // Guard clause for empty segments after trimming.
  if (!usersUsername) {
    notFound()
  }

  // Single relational query (`db.query.users.findFirst` + `with: { blogs: true }`), returns undefined if usersUsername not found.
  const user = await getUserByUsernameWithBlogs(usersUsername)
  // if no user matches usersUsername
  if (!user) {
    // Throw a Next.js control error to render not-found.tsx / 404.
    notFound()
  }

  return (
    <div>
      <h2>{user.name}</h2>
      <p>Username: {user.username}</p>
      <h3>Blogs</h3>
      {/* Read user.blogs directly from the joined result instead of a separate userBlogs fetch. */}
      {user.blogs.length === 0 ? (
        <p>No blogs yet.</p>
      ) : (
        <ul>
          {/* Render each blog as a link to its individual detail route. */}
          {user.blogs.map((blog) => (
            <li key={blog.id}>
              <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// Route entry for /users/[username].
const UserPage = ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  return (
    // Show fallback UI while `UserDetails` awaits `params` and runs Db queries.
    <Suspense fallback={<p>Loading user...</p>}>
      <UserDetails params={params} />
    </Suspense>
  )
}

export default UserPage
