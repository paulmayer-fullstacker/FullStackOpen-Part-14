// app/blogs/page.tsx:

// Import Suspense so params is awaited inside a Suspense boundary. Next.js can now prerender 
// the outer static shell, while deferring request-time searchParams access to a boundary.
import { Suspense } from "react"
// Import Link so clicking the link navigates to a new URL (/blogs or /blogs/[id]).
import Link from "next/link"
// Import getBlogs and the Blog type from the blogs service module.
import { getBlogs, type Blog } from "../services/blogs"

// Helper function: compareDesc():
// compareDes is a higher-order function (a function that returns another function).
// `<T,>` declares a generic type parameter `T` representing whatever object type is being sorted
// (for example, Blog). The trailing comma in JSX/TSX files like `.tsx` helps the TypeScript
// parser distinguish `<T,>` from a JSX tag like `<T>`.
const compareDesc = <T,>(selector: (item: T) => number) =>
  // The outer call takes a selector function that extracts a numeric value from an item of type `T`
  // (such as (blog) => blog.likes), and returns a comparator function expected by .sort() / .toSorted().
  (a: T, b: T) =>
    // Array sorting expects a negative number if `a` should come before `b`, a positive number if `b`
    // should come before `a`, or `0` if they are equal.
    // Calling selector(b) - selector(a) (rather than selector(a) - selector(b)) reverses the order
    // so higher numbers come first (descending).
    selector(b) - selector(a)

// Extract the asyn data-reading, filtering, sorting, and form/list rendering into a child
// Server Component (FilteredBlogsList). Moving await searchParams inside a child wrapped in
// <Suspense> prevents Next.js from failing the next build with a blocking-prerender error.
const FilteredBlogsList = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  // Await searchParams (required in Next.js App Router) to extract filter on the server.
  // Because this happens inside a <Suspense> boundary, it runs dynamically per request without blocking prerendering.
  const { filter } = await searchParams

  // // Temporary test pause (2sec)/ Allow us to see <Suspense fallback={<p>Loading blogs list...</p>}> during search/navigation.
  //await new Promise((resolve) => setTimeout(resolve, 2000))

  // getBlogs() is now an async Drizzle query returning Promise<Blog[]>. Thus, await.
  // Because this is inside <Suspense>, dynamic database reads are handled cleanly per request.
  const blogs: Blog[] = await getBlogs()
  // Normalise filter: trim leading/trailing spaces and lowercase for case-insensitive matching.
  // Defaults to `""` when filter is undefined (e.g. visiting /blogs directly).
  const normalisedSearchRequest = filter?.trim().toLowerCase() ?? ""

  // If there is a normalisedSearchRequest (a non-empty search term is present):
  const filteredBlogs = normalisedSearchRequest
    // filter blogs by title on the server
    ? blogs.filter((blog) => blog.title.toLowerCase().includes(normalisedSearchRequest))
    // Else: keep all blogs so /blogs or /blogs?filter= shows the full list.
    : blogs

  // Call compareDesc with (blog) => blog.likes to produce a descending-by-likes comparator
  // tailored to Blog items, then pass that comparator into .toSorted() to return a new
  // sorted array without mutating filteredBlogs or blogs.
  const blogsLikeDesc = filteredBlogs.toSorted(compareDesc((blog) => blog.likes))
  // When multiple blogs have tied like counts, .toSorted() maintains their original relative order (stable sort), as returned by getBlogs().

  // Return a React Fragment (<>...</>) containing the search form and filtered list,
  // since the outer <div> and <h2>Blogs</h2> are now rendered by the parent Blogs shell.
  return (
    <>
      {/* GET form targeting /blogs with name="filter".
          Submitting the form navigates to /blogs?filter=<value>, triggering a server re-render (no client JS required). */}
      <form action="/blogs" method="GET">
        <input
          type="text"
          name="filter"
          // Pre-populate with the current filter query param so the user sees what they searched for.
          defaultValue={filter ?? ""}
          placeholder="Filter by title..."
          aria-label="Filter blogs by title"
        />
        <button type="submit">Search</button>
      </form>

      <ul>
        {blogsLikeDesc.map(blog => (
          <li key={blog.id}>
            {/* Wrap the blog title in <Link> pointing to /blogs/[id]. */}
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> by{" "}
            <em>{blog.author}</em> — {blog.url} {" "} ({blog.likes} likes)
          </li>
        ))}
      </ul>
    </>
  )
}

// Blogs is now a synchronous outer Server Component shell for the /blogs route.
// It receives the unawaited searchParams Promise from Next.js and passes it straight through
// to FilteredBlogsList without awaiting it here, so the static heading can prerender at build time.
const Blogs = ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
  return (
    <div>
      {/* Static heading rendered immediately during prerendering (outside <Suspense>). */}
      <h2>Blogs</h2>

      {/* <Suspense> boundary catches the dynamic request-time read (await searchParams) inside
          FilteredBlogsList, showing fallback only if rendering streams, and satisfying next build. */}
      <Suspense fallback={<p>Loading blogs list...</p>}>
        <FilteredBlogsList searchParams={searchParams} />
      </Suspense>
    </div>
  )
}

export default Blogs