// app/services/blogs.ts:

// Define a `Blog` type TypeScript interface matching all required fields
// (`id`, `title`, `author`, `url`, and `likes`).
export interface Blog {
  // Unique numeric identifier for each blog item.
  id: number
  // Title of the blog post.
  title: string
  // Author of the blog post.
  author: string
  // Web URL (`https://...`) pointing to the blog post.
  url: string
  // Number of likes on the blog post.
  likes: number
}

// Structure of the data needed to create a new blog before `id` and `likes` are set.
export type NewBlogItem = Omit<Blog, "id" | "likes">

const blogs = [
  { id: 1, title: "Blog No 1", author: "User One", url: "https://blog1.com", likes: 1 },
  { id: 2, title: "Blog No 2", author: "User Two", url: "https://blog2.com", likes: 2 },
  { id: 3, title: "Blog No 3", author: "User Three", url: "https://blog3.com", likes: 3 },
]

// Tracks the next numeric ID when new blogs are added in later exercises.
let nextId = blogs.length + 1

// Export `getBlogs` so pages and Server Actions can read the blogs list.
export const getBlogs = () => {
  // Return the in-memory `blogs` array.
  return blogs
}

// addBlog accepts a single `NewBlogItem` object (title, author, url). Initialises `id` and `likes`.
export const addBlog = (blogData: NewBlogItem): Blog => {
  // Construct a complete `Blog` object with a new `id` and `0` initial likes.
  const newBlog: Blog = {
    id: nextId++,
    ...blogData,
    likes: 0,
  }
  // Append the new `Blog` to the in-memory `blogs` array.
  blogs.push(newBlog)
  // Return the newly created blog.
  return newBlog
}