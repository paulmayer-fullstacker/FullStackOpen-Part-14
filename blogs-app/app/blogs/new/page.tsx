// app/blogs/new/page.tsx:

//import { createBlogs } from "../../actions/blogs"   // See alternative path below:
// create-next-app sets up @/* pointing to the project root in tsconfig.json.
import { createBlog } from "@/app/actions/blogs"

const NewBlog = () => {
  return (
    <div>
      <h2>Create a new blog</h2>
      <form action={createBlog}>
        <div>
          <label>
            Title
            <input type="text" name="title" required />
          </label>
        </div>
        <div>
          <label>
            Author
            <input type="text" name="author" required />
          </label>
        </div>
        <div>
          <label>
            URL
            <input type="text" name="url" required />
          </label>
        </div>
        <div>
            <button type="submit">Create</button>
        </div>
      </form>
    </div>
  )
}

export default NewBlog

/* NewBlogItem data flow:
app/blogs/new/page.tsx  --->  app/actions/blogs.ts  --->  app/services/blogs.ts
   (form inputs)              (Server Action reads        (addBlog adds id and
                                FormData & builds            likes to create
                                 NewBlogItem object         complete blog, and
                                using createBlog())       pushes onto blogs array)
 */