// app/register/page.tsx
// This Server Component form (no "use client" directive), submits directly to the registerUser() Server Action.

import Link from "next/link"
// Import the Server Action using the @/ path alias.
import { registerUser } from "@/app/actions/users"

export default function RegisterPage() {
  return (
    <div>
      <h2>Register</h2>

      {/* On submit, the browser packages each input's name (key) and value into a FormData
          object and passes it directly to registerUser() on the server. */}
      <form action={registerUser}>
        <div>
          <label>
            Username
            {/* Send this input's value to the server under the FormData key "username". */}
            <input type="text" name="username" required />
          </label>
        </div>

        <div>
          <label>
            Name
            {/* Sends this input's value to the server under the FormData key "name". */}
            <input type="text" name="name" required />
          </label>
        </div>

        <div>
          <label>
            Password
            {/* type="password": the browser masks user i/p by replacing chars with dots or asterisks. */}
            {/* Mask typed characters and sends the value under the FormData key "password". */}
            <input type="password" name="password" required />
          </label>
        </div>

        <button type="submit">Register</button>
      </form>

      {/* Link was imported in the course material but not used. Here is a use: */}
      <p>
        Already have an account? <Link href="/login">Login</Link>
      </p>
    </div>
  )
}
