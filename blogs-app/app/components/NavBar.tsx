// app/components/NavBar.tsx:

// Mark the file as a Client Component so it can use React hooks (useSession)
// and browser-side event handlers (onClick with signOut).
"use client"
// Next.js client-side navigation component for transitioning between App Router pages.
import Link from "next/link"
// Client-side NextAuth hook to read the active session and helper to clear the session cookie.
import { useSession, signOut } from "next-auth/react"
// Shared navigation bar that adapts its links and controls to the current auth state.
export default function NavBar() {
  // Read the session from the nearest SessionProvider context (updated automatically on login/logout).
  const { data: session } = useSession()

  return (
    <nav>
      {/* Static top-level routes available to both guests and authenticated users. */}
      <Link href="/">home</Link>
      {" | "}
      <Link href="/blogs">blogs</Link>
      {" | "}
      <Link href="/users">users</Link>
      {" | "}
      {/* Conditionally render authenticated actions vs. the login link. */}
      {session ? (
        // Fragment groups multiple sibling elements without adding an extra DOM wrapper.
        <>
          <Link href="/blogs/new">create new</Link>
          {" | "}
          {/* Optional chaining avoids runtime errors if user or name is missing. */}
          <em>{session.user?.name} logged in</em>{" "}
          {/* type="button" prevents accidental form submission. callbackUrl sets post-logout redirect. */}
           <button type="button" onClick={() => signOut({ callbackUrl: "/blogs" })}>
            logout
          </button>
        </>
      ) : (
        // Wrap multiple links in a React Fragment (<>...</>) because a ternary branch must return a single parent element.
        <>
          {/* Redirect unauthenticated visitors to the custom /login page, configured in auth.ts.*/}
          <Link href="/login">login</Link>
          {" | "}
          {/* Direct unauthenticated visitors to the /register page to create a new account. */}
          <Link href="/register">register</Link>
        </>
      )}
    </nav>
  )
}