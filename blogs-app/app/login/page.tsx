// app/login/page.tsx:

// Mark the file as a Client Component because it handles form submission
// and manages local state for error messages.
"use client"
// Client-side NextAuth helper to trigger authentication against a configured provider.
import { signIn } from "next-auth/react"
// App Router client navigation hook for redirecting and refreshing Server Component data.
import { useRouter } from "next/navigation"
// React hook for tracking form/authentication error feedback.
import { useState } from "react"

// Render the custom sign-in page referenced by pages: { signIn: "/login" }, in auth.ts.
export default function LoginPage() {
  // Router instance used to navigate away after a successful login.
  const router = useRouter()
  // Store a user-facing error message when credentials are rejected.
  const [error, setError] = useState("")
  // Runs when the user submits the login form.
  // Note: prefer `React.FormEvent<HTMLFormElement>` if TypeScript flags `React.SubmitEvent`.
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    // Prevent the browser from doing a full-page POST reload.
    e.preventDefault()
    // Read input values by their 'name' attributes (username and password).
    const formData = new FormData(e.currentTarget)
    // Call NextAuth's Credentials provider (authorize() in auth.ts).
    // redirect: false lets this component inspect result.error instead of leaving the page immediately.
    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    })
    // authorize returning null (bad user, missing passwordHash, or failed bcrypt.compare) appears here.
    if (result?.error) {
      setError("Invalid username or password")
    } else {
      // Navigate to the home page and refresh cached RSC/session reads.
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div>
      <h2>Login</h2>
      {/* Conditionally render the error banner only when 'error' is not empty. */}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {/* Native form submission triggers handleSubmit, also supports Enter-key login. */}
      <form onSubmit={handleSubmit}>
        <div>
          {/* Wrapping the input in <label> associates the caption with the field for accessibility. */}
          <label>
            Username
            <input type="text" name="username" required />
          </label>
        </div>
        <div>
          <label>
            Password
            <input type="password" name="password" required />
          </label>
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}