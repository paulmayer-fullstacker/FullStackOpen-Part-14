// app/blogs/new/page.tsx:

// Mark as a Client Component, required as it uses the useActionState React hook.
"use client"
// Import React's useActionState hook to manage Server Action state and inline validation errors.
import { useActionState } from "react"
//import { createBlogs } from "../../actions/blogs"   // See alternative path below:
// create-next-app sets up @/* pointing to the project root in tsconfig.json.
// Import the createBlog Server Action to wire into useActionState, 
// and CreateBlogState so the initial state matches the Server Action's return shape.
import { createBlog, type CreateBlogState } from "@/app/actions/blogs"

// Initial state before the first form submission.
const initialState: CreateBlogState = {
  errors: {},
  values: { title: "", author: "", url: "" },
}

const NewBlog = () => {
  // state holds { errors, values } after a failed submit. formAction wraps createBlog.
  const [state, formAction] = useActionState(createBlog, initialState)
  return (
    <div>
      <h2>Create a new blog</h2>
      {/* Pass formAction so React stores returned { errors, values } in state without reloading. */}
      <form action={formAction}>
        <div>
          {/* Pair htmlFor with id for the title field. */}
          <label htmlFor="title">Title</label>
           {/* id links to the label, name keys FormData, and defaultValue refills the title after a failed submit. */}
          <input
            id="title"
            type="text"
            name="title"
            required
            minLength={5}
            defaultValue={state.values?.title}
          />
          {/* Render the title-specific validation message directly beneath the title field. */}
          {state.errors?.title && (
            <p style={{ color: "red" }}>{state.errors.title}</p>
          )}
        </div>
        <div>
          {/* Pair htmlFor with id for the author field. */}
          <label htmlFor="author">Author</label>
          {/* defaultValue restores the submitted author if validation fails. */}
          <input
            id="author"
            type="text"
            name="author"
            required
            minLength={5}
            defaultValue={state.values?.author}
          />
          {/* Render the author-specific validation message directly beneath the author field. */}
          {state.errors?.author && (
            <p style={{ color: "red" }}>{state.errors.author}</p>
          )}
        </div>
        <div>
          {/* Pair htmlFor with id for the URL field. */}
          <label htmlFor="url">URL</label>
           {/* id links to the label, name keys FormData, and defaultValue refills the url after a failed submit. */}
          <input
            id="url"
            type="text"
            name="url"
            required
            minLength={5}
            defaultValue={state.values?.url}
          />
          {/* Render the URL-specific validation message directly beneath the URL field. */}
          {state.errors?.url && (
            <p style={{ color: "red" }}>{state.errors.url}</p>
          )}
        </div>
        <div>
          {/* Clicking submit invokes formAction with all named inputs packaged into FormData. */}
          <button type="submit">Create</button>
        </div>
      </form>
    </div>
  )
}
// Export as the default component so Next.js renders it for the /blogs/new route.
export default NewBlog

/* NewBlogItem data flow:
app/blogs/new/page.tsx  --->  app/actions/blogs.ts  --->  app/services/blogs.ts
   (form inputs via           (Server Action validates      (addBlog inserts the
    useActionState /           FormData, returns { errors,   new blog into Postgres
    formAction, retains        values } on failure or        with likes: 0)
    defaultValue)              builds NewBlogItem)
 */
