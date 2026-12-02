// app/actions/blogs.ts:

// "use server" directive at top of file marks all exported functions as Server Actions.
"use server"
// Import Next.js App Router's `redirect` helper to send user to another route after the Server Action completes.
import { redirect } from "next/navigation"
// Import revalidatePath allowing us to invalidate cached data on-demand for a specific path.
import { revalidatePath } from "next/cache"
// Import `addBlog` and NewBlogItem type from the blogs service layer two directories up (`app/services/blogs`).
// Import `NewBlogItem` allows TypeScript checks the object shape/type passed to `addBlog`.
import { addBlog, type NewBlogItem } from "../services/blogs"
// import { addBlog } from "@/app/services/blogs" // Alternative path.

// Define and export an asynchronous `createBlog` Server Action that receives submitted form fields automatically as a `FormData` object.
export const createBlog = async (formData: FormData) => {
  // Build the `NewBlogItem` object (title, author, url) expected by `addBlog`.
  const newBlog: NewBlogItem = {
    // Record the `title` input from `FormData` cast as string.
    title: String(formData.get("title") ?? ""),
    // Record the `author` input from `FormData`.
    author: String(formData.get("author") ?? ""),
    // Get the `url` input from `FormData`.
    url: String(formData.get("url") ?? ""),
  }
  // Pass `newBlog` (a NewBlogItem) into `addBlog`, which adds `id` and `likes: 0`.
  addBlog(newBlog)
  // Invalidate the cached version of the /blogs page. On the next request to that route (redirect),
  // Next.js will re-render it with fresh data instead of serving the stale build-time version.
  revalidatePath("/blogs")
  // Trigger a server redirect to `/blogs`. 
  redirect("/blogs")
  // Note: Calling `redirect()` throws a Next.js redirect error internally. So, code placed after it will not run.
}

// As a rule of thumb: whenever a Server Action modifies data that affects a page,
// pair the mutation with a revalidatePath call for every route that displays that data.
