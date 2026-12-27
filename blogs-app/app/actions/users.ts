// app/actions/users.ts:

// Mark every exported function in this file as a Server Action.
// Thus, it only runs on the server, giving it safe access to the database and bcrypt.
"use server"

import { redirect } from "next/navigation"
import bcrypt from "bcryptjs"
import { db } from "@/db"
import { users } from "@/db/schema"

// Next.js passes the submitted HTML form fields into this function as a FormData object.
export const registerUser = async (formData: FormData) => {
  // Read each field using the key matching the input's name attribute in the form.
  // .trim() removes accidental leading or trailing spaces from username and name.
  const username = (formData.get("username") as string)?.trim()
  const name = (formData.get("name") as string)?.trim()
  // Do not trim passwords—spaces. They can be intentional characters in a user's password.
  const password = formData.get("password") as string
  
  // Hash the plain-text password with a cost factor of 10 before Db insertion.
  const passwordHash = await bcrypt.hash(password, 10)
  // Insert the new user row into the 'users' table in Postgres via Drizzle ORM.
  await db.insert(users).values({ username, name, passwordHash })
  // Send the user to the login page so they can sign in with their new account.
  redirect("/login")
}