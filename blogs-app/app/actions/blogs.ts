// app/actions/blogs.ts:

// "use server" directive at top of file marks all exported functions as Server Actions.
"use server"
// Import Next.js App Router's `redirect` helper to send user to another route after the Server Action completes.
import { redirect } from "next/navigation"
// Import revalidatePath allowing us to invalidate cached data on-demand for a specific path.
import { revalidatePath } from "next/cache"
// Import addBlog and NewBlogItem type from the blogs service layer one directory up (`app/services/blogs`).
// Import `NewBlogItem` allows TypeScript checks the object shape/type passed to addBlog.
// Also import incrementLikes from the blogs service layer to increment a blog's likes by 1.
import { addBlog, type NewBlogItem, incrementLikes } from "../services/blogs"
// import { addBlog } from "@/app/services/blogs" // Alternative path.
// Server-side NextAuth helper to verify the caller has an active JWT session.
import { auth } from "@/auth"

// Define and export an asynchronous createBlog Server Action compatible with useActionState.
export const createBlog = async (
  // It receives prevState (the previous returned state, unused here) first, then the submitted FormData.
  prevState: { error: string },
  formData: FormData
) => {
  // Guard the Server Action on the server before reading fields or inserting a blog.
  const session = await auth()
  if (!session) {
    redirect("/login")
  }
  // Extract each field from FormData and cast as string. trim so whitespace-only inputs can't bypass validation.
  const title = String(formData.get("title") ?? "").trim()
  const author = String(formData.get("author") ?? "").trim()
  const url = String(formData.get("url") ?? "").trim()
  // Server-side validation: return an error object if any field is empty or shorter than 5 chars.
  if (!title || title.length < 5) {
    return { error: "Blog title must be at least 5 characters long" }
  }
  //  Server-side validation: return an error object so useActionState can display it inline.
  if (!author || author.length < 5) {
    return { error: "Blog author must be at least 5 characters long" }
  }
  if (!url || url.length < 5) {
    return { error: "Blog URL must be at least 5 characters long" }
  }
  // Build the NewBlogItem object (title, author, url) expected by addBlog().
  const newBlog: NewBlogItem = {
    // Each var has been trimmed and validated.
    title,
    author,
    url,
  }
  // Pass newBlog (a NewBlogItem) into addBlog, which inserts it into Postgres with likes: 0.
  // await addBlog() so the INSERT into Postgres completes before revalidating and redirecting.
  await addBlog(newBlog) // Pass newBlog (a NewBlogItem) into addBlog, which adds id and likes: 0.
  // Invalidate the cached version of the /blogs page. On the next request to that route (redirect),
  // Next.js will re-render it with fresh data instead of serving the stale build-time version.
  revalidatePath("/blogs")
  // Also invalidate /users, so author blog counts stay in sync after creation.
  revalidatePath("/users")
  
  // Trigger a server redirect to `/blogs`. 
  redirect("/blogs")
  // Note: Calling redirect() throws a Next.js redirect error internally. So, code placed after it will not run.
}
// Export incrementBlogLikes Server Action triggered by the like form submission on /blogs/[id].
export const incrementBlogLikes = async (formData: FormData) => {
  // Extract the id from the hidden form input and convert it from string to number.
  const id = Number(formData.get("id"))
  // Call incrementLikes(id) to increment the target blog's like count in the service layer.
  // await incrementLikes() so the UPDATE in Postgres finishes before revalidating paths.
  await incrementLikes(id)
  // Revalidate the individual blog route so its updated like count renders in production.
  revalidatePath(`/blogs/${id}`)
  // Revalidate the main `/blogs` list route so both views stay in sync.
  revalidatePath("/blogs")
}

// As a rule of thumb: whenever a Server Action modifies data that affects a page,
// pair the mutation with a revalidatePath call for every route that displays that data.
