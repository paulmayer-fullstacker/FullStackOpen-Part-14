// app/actions/users.ts:

// Mark every exported function in this file as a Server Action.
// Thus, it only runs on the server, giving it safe access to the database and bcrypt.
"use server"

import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { db } from "@/db"
import { users } from "@/db/schema"
// Import eq from Drizzle ORM so we can build a WHERE users.username = ? lookup.
import { eq } from "drizzle-orm"

// TypeScript type defines per-field validation messages returned by registerUser().
export type RegisterFormErrors = {
  // Optional (?), error for username length or duplicate-username checks.
  username?: string
  // Optional (?) error for missing display name.
  name?: string
  // Error for password length.
  password?: string
  // Error when passwordConfirm does not match password.
  passwordConfirm?: string
}

// State contract shared between registerUser and useActionState in RegisterPage.
export type RegisterState = {
  // Map of field names to error strings when validation fails.
  errors?: RegisterFormErrors
  // Safe unclassified inputs to restore via defaultValue. password/passwordConfirm excluded.
  values?: {
    username: string
    name: string
  }
}

// Next.js passes the submitted HTML form fields into this function as a FormData object.
export const registerUser = async (
  // Also accept previous state from useActionState.
  prevState: RegisterState,
  formData: FormData
) => {
   // Extract selected fields from FormData. nd cast as string. Coerce FormDataEntryValue | null safely to string with ?? "".
   // trim so whitespace-only inputs can't bypass validation.
  const username = String(formData.get("username") ?? "").trim()
  const name = String(formData.get("name") ?? "").trim()
  // Do not trim passwords—spaces. They can be intentional characters in a user's password.
  // Safe string coercion with `?? ""`.
  const password = String(formData.get("password") ?? "")
  // Read the confirmation password without trimming so mismatch checks are exact.
  const passwordConfirm = String(formData.get("passwordConfirm") ?? "")

  // Collect all validation failures before deciding whether to hash or insert.
  const errors: RegisterFormErrors = {}

  // Guard Clause: if username < 4 characters long.
  if (username.length < 4) {
    // Add error message to errors.username.
    errors.username = "Username must be at least 4 characters long"
  }

  // Guard Clause: if display name empty.
  if (!name) {
    // Add error message to errors, so 'users' card does not render blank names.
    errors.name = "Name is required"
  }

  //  Guard Clause: if password < 4 characters long.
  if (password.length < 4) {
    // Add error message.
    errors.password = "Password must be at least 4 characters long"
  }

  // Guard Clause: if passwordConfirm does not match password (exactly).
  if (passwordConfirm !== password) {
    // Add error message.
    errors.passwordConfirm = "Passwords do not match"
  }

  // if username is valid,  check Postgres for an existing user with the same username.
  if (username.length >= 4) {
    // check Postgres for an existing user with the same username.
    const existingUsers = await db
      // Query id only, as we only need to know whether a matching row exists.
      .select({ id: users.id })
      .from(users)
      .where(eq(users.username, username))
      .limit(1)

    // if existingUser not an empty field, Attach the duplicate error to `username` so it renders right under that input.
    if (existingUsers.length > 0) {
      // attach the duplicate error to `username` so it renders right under that input.
      errors.username = "Username is already taken"
    }
  }

  // if error messages have been added to errors, such that errors.length > 0,
  if (Object.keys(errors).length > 0) {
    // return errors and safe values so useActionState updates the form without redirecting.
    return {
      errors,
      values: { username, name },
    }
  }
  // else if no errors returned (and all validation passes):
  // Hash the plain-text password with a cost factor of 10 before Db insertion.
  const passwordHash = await bcrypt.hash(password, 10)
  // Insert the new user row into the 'users' table in Postgres via Drizzle ORM.
  await db.insert(users).values({ username, name, passwordHash })
  // Send the user to the login page so they can sign in with their new account.
  redirect("/login")
}