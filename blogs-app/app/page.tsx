// app/page.tsx:

// Defines the `Home` Server Component for the root `/` route.
const Home = () => {
  // Log a server-side message when `/` renders during SSR/request handling.
  console.log('hello next.js from blogs app')
  // Return the home page.
  return(
   <div>
      <div>
        <h2>Blogs App</h2>
        An example app for{" "}
        <a href="https://courses.mooc.fi/org/uh-cs/courses/full-stack-open-nextjs">
          Full Stack Open Next.js
        </a>
      </div>
      <div>
        See{" "}
        <a href="https://github.com/paulmayer-fullstacker/FullStackOpen-Part-14">
          github.com/paulmayer-fullstacker/FullStackOpen-Part-14
        </a>{" "}
        for the source code
      </div>
    </div>
  )
}
export default Home