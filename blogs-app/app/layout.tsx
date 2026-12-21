// app/layout.tsx:

/*
The layout is a shared UI wrapper that is rendered around every page within its scope.
In this case, the root layout wraps the entire application and provides the <html> and <body> tags.
The children prop receives the content of the current page (i.e., the component exported from page.tsx).
Layouts persist across navigations and do not re-render. Ideal for shared elements like nav bars and footers.
*/

// Imports `Link` for client-side navigation between App Router pages.
import Link from "next/link"
// Imports `React` type namespace so `React.ReactNode` is explicitly available.
import type React from "react"
// Defines the root layout component that wraps every route in `app/`.
export default function RootLayout({
  // 
  children,
}: {
  // children typed explicitly as `React.ReactNode` so any valid
  // React element, string, number, or fragment can be rendered inside the layout.
  children: React.ReactNode
}) {
  // App Router root layouts must return <html> and <body> elements.
  return (
    // Set the document language to English.
     <html lang="en">
      <body>
        <nav>
          <Link href="/">home</Link>
          {" | "}
          <Link href="/blogs">blogs</Link>
          {" | "}
          {/* Link to the users list page at '/users'. */}
          <Link href="/users">users</Link>
          {" | "}
          <Link href="/blogs/new">create new</Link>
        </nav>
        {children}
      </body>
    </html>
  )
}
