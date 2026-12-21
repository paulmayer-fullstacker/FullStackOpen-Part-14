// app/users/page.tsx:

// Link component for client-side navigation to individual user pages.
import Link from "next/link"
// Suspense boundary for async DB data under Cache Components.
import { Suspense } from "react"
// Service helper to query all users from PostgreSQL.
import { getUsers } from "../services/users"

// Inner async component that performs the dynamic query.
const UsersList = async () => {
  const users = await getUsers()

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {/* Links each user's name to /users/[username]. */}
          <Link href={`/users/${user.username}`}>{user.name}</Link>
        </li>
      ))}
    </ul>
  )
}

// Route entry for '/users'.
const UsersPage = () => {
  return (
    <div>
      <h2>Users</h2>
      <Suspense fallback={<p>Loading users...</p>}>
        <UsersList />
      </Suspense>
    </div>
  )
}

export default UsersPage
