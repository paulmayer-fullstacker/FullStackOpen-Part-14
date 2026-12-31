// app/register/page.tsx
// This Server Component form (no "use client" directive), submits directly to the registerUser() Server Action.

// 'use client', so this component can use useActionState for client-side state updates.
"use client"

// Import React's useActionState hook to connect the form to registerUser.
import { useActionState } from "react"
import Link from "next/link"
// Import registerUser and RegisterState type, to type initialState. Use the @/ path alias.
import { registerUser, type RegisterState } from "@/app/actions/users"

// Initial state before the first submission. Passwords intentionally excluded from values.
const initialState: RegisterState = {
  errors: {},
  values: { username: "", name: "" },
}

export default function RegisterPage() {
  // state holds { errors, values } after failed submits. formAction wraps registerUser.
  const [state, formAction] = useActionState(registerUser, initialState)

  return (
    <div>
      <h2>Register</h2>

      {/* On submit, the browser packages each input's name (key) and value into a FormData
          object and passes it directly to registerUser() on the server. */}
      {/* Submit through formAction so React keeps { errors, values } without a full reload. */}
      <form action={formAction}>
        <div>
          {/* Pair htmlFor with id for the username field, on validation error. */}
          <label htmlFor="username">Username</label>
           {/* defaultValue restores the submitted username if validation fails. */}
          <input
            id="username"
            type="text"
            name="username"
            required
            minLength={4}
            defaultValue={state.values?.username}
          />
          {/* Render the username-specific validation message directly beneath the username field. */}
          {state.errors?.username && (
            <p style={{ color: "red" }}>{state.errors.username}</p>
          )}
        </div>

        <div>
          {/* Pair htmlFor with id for the name field,  on validation error. */}
          <label htmlFor="name">Name</label>
           {/* defaultValue restores the submitted name if validation fails. */}
          <input
            id="name"
            type="text"
            name="name"
            required
            defaultValue={state.values?.name}
          />
          {/* Render the name-specific validation message directly beneath the name field. */}
          {state.errors?.name && (
            <p style={{ color: "red" }}>{state.errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="password">Password</label>
          {/* Omit defaultValue, as passwords are not re-rendered. */}
          <input
            id="password"
            type="password"
            name="password"
            required
            minLength={4}
          />
          {/* Render the password-length validation message directly beneath the password field. */}
          {state.errors?.password && (
            <p style={{ color: "red" }}>{state.errors.password}</p>
          )}
        </div>

        {/* Render passwordConfirm input field. Omit defaultValue, as passwordConfirms are not re-rendered. */}
        <div>
          <label htmlFor="passwordConfirm">Confirm Password</label>
          <input
            id="passwordConfirm"
            type="password"
            name="passwordConfirm"
            required
            minLength={4}
          />
          {/* Render the passwordConfirm error message directly beneath the passwordConfirm field. */}
          {state.errors?.passwordConfirm && (
            <p style={{ color: "red" }}>{state.errors.passwordConfirm}</p>
          )}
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
