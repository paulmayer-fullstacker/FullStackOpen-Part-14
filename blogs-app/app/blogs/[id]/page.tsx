// app/blogs/[id]/page.tsx:
// [id]: Dynamic segment that allows us to create routes generated from data (i.e., blog id).

// Import Suspense so params is awaited inside a Suspense boundary.
import { Suspense } from "react"
// Import notFound to trigger a 404 (or custom page if defined), when a blog ID isn't found.
import { notFound } from "next/navigation"
// Import getBlogById and Blog type from the blogs service layer.
import { getBlogById, type Blog } from "../../services/blogs"
// Import incrementBlogLikes Server Action to implement the [Like] button form.
import { incrementBlogLikes } from "../../actions/blogs"

// Define the outer `BlogPage` Server Component for the `/blogs/[id]` route.
// Note that `BlogPage` itself is NOT `async` and does NOT `await params` here —
// it simply receives the `params` Promise from Next.js and passes it down.
const BlogPage = ({ params }: { params: Promise<{ id: string }> }) => {
   // Return a static shell synchronously so Next.js can prerender and stream the page.
    return (
        // `<Suspense>` creates a rendering boundary: if any child inside it suspends
    // (such as an `async` component awaiting runtime `params`), React pauses only
    // that subtree and immediately shows the `fallback` UI (`<p>Loading blog...</p>`)
    // until the child resolves.
    <Suspense fallback={<p>Loading blog details...</p>}>
        {/* Pass the unresolved `params` Promise into `BlogById` so `await params`
          happens inside the `<Suspense>` boundary rather than above it. */}
      <BlogById params={params} />
    </Suspense>
  )
}

// Async child component that awaits params and renders the individual blog, identified by id.
const BlogById = async ({ params }: { params: Promise<{ id: string }> }) => {
  // // Temporary test pause (3sec)/ Allow us to see <Suspense fallback={<p>Loading blog details...</p>}>.
  // await new Promise((resolve) => setTimeout(resolve, 3000))
  // Await the params Promise. Then destructure the dynamic [id] segment (always a string from the URL).
  const { id } = await params
  // getBlogById() now queries Neon via Drizzle and returns Promise<Blog | undefined>. Thus, await.
  const blog: Blog | undefined = await getBlogById(Number(id))  // Cast id string as number. Then get blog with that numeric id.
 
  if (!blog) {
    // notFound() throws a special error that Next.js catches and then renders 
    // the nearest not-found.tsx file, or a default 404 page if none exists.
    notFound()
  }

  // Render the single blog's details.
  return (
    <div>
      <h2>{blog.title}</h2>
      <p>Author: {blog.author}</p>
      <p>URL: {blog.url}</p>
      <p>Likes: {blog.likes}</p>
      {/* Submit form linked directly to the incrementBlogLikes Server Action. */}
      <form action={ incrementBlogLikes }>
        {/* Hidden input passes the current blog's id to formData, on submit. */}
        <input type="hidden" name="id" value={blog.id} />
        {/* Submit button triggers incrementBlogLikes, when clicked. */}
        <button type="submit">Like</button>
      </form>
    </div>
  )
}

// Export BlogPage as default for the /blogs/[id] route.
export default BlogPage

/*
Declarative rendering boundaries with Suspense:

In React, <Suspense> is a built-in UI boundary component (specifically an asynchronous rendering / fallback boundary).
It allows us to wrap a component subtree that performs asynchronous work (such as awaiting a Promise, fetching data, or reading dynamic route inputs) 
and declare a fallback UI while that work is pending. Instead of blocking the entire page from rendering until every piece of data is ready, 
React can immediately render everything outside <Suspense> (a static shell plus the fallback) and stream in the resolved content once BlogById finishes.


Why we need it in blogs-app (and why npm run build failed without it):

In Next.js-16 with Cache Components (cacheComponents: true) and Partial Prefetching (partialPrefetching: true) enabled in next.config.ts, 
Next.js tries (during npm run build) to prerender a static shell for every route so pages can load and prefetch instantly. 
params (like searchParams, cookies(), and headers()) are runtime data. So, Next.js cannot know ahead of time (at build time) every possible [id] a user might visit.

When BlogPage awaited params directly at the top level with no <Suspense> above it, Next.js had no static shell it could prerender for /blogs/[id] 
and stopped the build with the blocking-prerender-dynamic error. By keeping BlogPage synchronous, passing the params Promise through without awaiting it, 
and placing await params inside BlogById wrapped in <Suspense>, Next.js can prerender the outer shell + fallback at build time and resolve BlogById dynamically when a request arrives.


Authoritative guidance:

React Documentation (<Suspense>): Defines <Suspense fallback={...}> as React's standard mechanism for displaying a fallback 
while children finish loading and enabling streaming server rendering.

Next.js App Router Documentation (Cache Components & blocking-prerender-dynamic): Next.js-16's Cache Components guide (and the exact build error URL 
printed in our terminal, https://nextjs.org/docs/messages/blocking-prerender-dynamic) specifically advises wrapping components that access runtime
data like params or searchParams inside <Suspense> so routes remain non-blocking and compatible with partial prerendering/prefetching.
*/