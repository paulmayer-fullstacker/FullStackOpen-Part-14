// app/blogs/new/page.tsx:

// Mark as a Client Component, required as it uses the useActionState React hook.
"use client"
// Import Reacts useActionState hook to manage Server Action state and inline validation errors.
import { useActionState } from "react"
//import { createBlogs } from "../../actions/blogs"   // See alternative path below:
// create-next-app sets up @/* pointing to the project root in tsconfig.json.
// Import the createBlog Server Action to wire into useActionState.
import { createBlog } from "@/app/actions/blogs"

const NewBlog = () => {
  // state: holds the latest value returned by createBlog (initially { error: "" }).
  // formAction: a wrapped version of createBlog that updates state when the form is submitted.
  const [state, formAction] = useActionState(createBlog, { error: "" })
  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={formAction}>
        <div>
          <label>
            Title
            {/* Client-side HTML validation: blocks empty or <5 char submissions in the browser before hitting the server. */}
            <input type="text" name="title" required minLength={5} />
          </label>
        </div>
        <div>
          <label>
            Author
            {/* Send the value in FormData key "author" with client-side required + minLength(5) checks. */}
            <input type="text" name="author" required minLength={5} />
          </label>
        </div>
        <div>
          <label>
            URL
            <input type="text" name="url" required minLength={5} />
          </label>
        </div>
        <div>
          {/* Submit triggers formAction with all named inputs packaged into a FormData object. */}
            <button type="submit">Create</button>
        </div>
        {/* if state.error non-empty: render the server-side validation message inline (red). */}
        {state.error && <p style={{ color: "red" }}>{state.error}</p>}
      </form>
    </div>
  )
}
// Export as the default component so Next.js renders it for the /blogs/new route.
export default NewBlog

/* NewBlogItem data flow:
app/blogs/new/page.tsx  --->  app/actions/blogs.ts  --->  app/services/blogs.ts
   (form inputs)              (Server Action reads        (addBlog adds id and
                                FormData & builds            likes to create
                                 NewBlogItem object         complete blog, and
                                using createBlog())       pushes onto blogs array)
 */