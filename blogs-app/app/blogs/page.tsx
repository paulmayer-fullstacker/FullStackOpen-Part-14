// app/blogs/page.tsx:

// Import `getBlogs` and the `Blog` type from the blogs service module.
import { getBlogs, type Blog } from "../services/blogs"

// Defines the `Blogs` Server Component for the `/blogs` route.
const Blogs = () => {
  // const blogs = getBlogs()
  // Retrieve the hardcoded list of blogs on the server.
  const blogs: Blog[] = getBlogs()
  // Render the heading and formatted list of blog items.
  return (
    <div>
      <h2>Blogs</h2>
      <ul>
        {blogs.map(blog => (
          <li key={blog.id}>
            {/* {blog.title} {blog.author} {blog.url} {blog.likes} */}
            <strong>{blog.title}</strong> by <em>{blog.author}</em> — {" "}
            {/* Make `blog.url` clickable as a link; opens in a new tab */}
            {/* even though the target URL is a placeholder that goes nowhere. */}
            <a href={blog.url} target="_blank" rel="noreferrer">
              {blog.url}
            </a>{" "}({blog.likes} likes)
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Blogs