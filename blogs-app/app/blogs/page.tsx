// app/blogs/page.tsx:

// Import Link so clicking the link navigates to a new URL (/blogs or /blogs/[id]).
import Link from "next/link"
// Import `getBlogs` and the `Blog` type from the blogs service module.
import { getBlogs, type Blog } from "../services/blogs"

// Defines the `Blogs` Server Component for the `/blogs` route.
const Blogs = () => {
  // Retrieve the hardcoded list of blogs on the server.
  const blogs: Blog[] = getBlogs()
  // Render the heading and formatted list of blog items.
  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs.map(blog => (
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