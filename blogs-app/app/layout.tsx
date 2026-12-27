// app/layout.tsx:

/*
The layout is a shared UI wrapper that is rendered around every page within its scope.
In this case, the root layout wraps the entire application and provides the <html> and <body> tags.
The children prop receives the content of the current page (i.e., the component exported from page.tsx).
Layouts persist across navigations and do not re-render. Ideal for shared elements like nav bars and footers.
*/

// Imports `React` type namespace so 'React.ReactNode' is explicitly available.
import type React from "react"
// Client wrapper that exposes NextAuth session context to Client Components via useSession().
import AuthSessionProvider from "./components/SessionProvider"
// Shared navigation bar that conditionally renders login/logout UI based on the session.
import NavBar from "./components/NavBar"

// Defines the root layout component that wraps every route in app/.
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
        {/* Provides client-side session state to both NavBar and nested pages/components. */}
        <AuthSessionProvider>
          <NavBar />
          {children}
        </AuthSessionProvider>
      </body>
    </html>
  )
}
