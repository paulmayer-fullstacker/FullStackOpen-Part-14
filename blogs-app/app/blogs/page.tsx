// app/blogs/page.tsx:

// Import Link so clicking the link navigates to a new URL (/blogs or /blogs/[id]).
import Link from "next/link"
// Import `getBlogs` and the `Blog` type from the blogs service module.
import { getBlogs, type Blog } from "../services/blogs"

// Helper function: compareDesc(): 
// `compareDesc` is a higher-order function (a function that returns another function).
// `<T,>` declares a generic type parameter `T` representing whatever object type is being sorted
// (for example, `Blog`). The trailing comma in JSX/TSX files like `.tsx` helps the TypeScript
// parser distinguish `<T,>` from a JSX tag like `<T>`.
const compareDesc = <T,>(selector: (item: T) => number) =>
  // The outer call takes a `selector` function that extracts a numeric value from an item of type `T`
  // (such as `(blog) => blog.likes`), and returns a comparator function expected by `.sort()` / `.toSorted()`.
  (a: T, b: T) =>
    // Array sorting expects a negative number if `a` should come before `b`, a positive number if `b`
    // should come before `a`, or `0` if they are equal.
    // Calling `selector(b) - selector(a)` (rather than `selector(a) - selector(b)`) reverses the order
    // so higher numbers come first (descending).
    selector(b) - selector(a)

// Defines the `Blogs` Server Component for the `/blogs` route.
const Blogs = () => {
  // Retrieve the in-memory list of blogs on the server as blogs array.
  const blogs: Blog[] = getBlogs()

  // // Sort blogs array by likes descending and place into blogsLikeDesc array
  // const blogsLikeDesc = blogs.toSorted((a, b) => b.likes - a.likes).

  //// Superseded by compareDesc((blog) => blog.likes) below to reuse descending numeric comparison on any on numeric object attributes.
  
  // Call compareDes with (blog) => blog.likes to produce a descending-by-likes comparator
  // tailored to Blog items, then pass that comparator into .toSorted() to return a new
  // sorted array without mutating the original blogs array.
  const blogsLikeDesc = blogs.toSorted(compareDesc((blog) => blog.likes))
  // When multiple blogs have ties like counts, .toSorted() maintains the original relative order (stable sort), as returned by getBlogs().  
  
  // Render the heading and formatted list of blog items.
  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogsLikeDesc.map(blog => (
          <li key={blog.id}>
            {/* Wrap the blog title in `<Link>` pointing to `/blogs/[id]`. */}
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> by{" "}
            <em>{blog.author}</em> — {blog.url} {" "} ({blog.likes} likes)
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Blogs