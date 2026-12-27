// app/components/SessionProvider.tsx:

// Mark the file as a Client Component. NextAuth's SessionProvider uses React context
// and browser-side session state, which cannot be created directly inside a Server Component layout.
"use client"
// Import NextAuth's client-side context provider that supplies session data to 'useSession()'.
import { SessionProvider } from "next-auth/react"
// Thin client wrapper around SessionProvider so app/layout.tsx (a Server Component), can provide session
// context to Client Components like NavBar, without turning the whole layout into a client bundle.
export default function AuthSessionProvider({
  children,
}: {
  children: React.ReactNode
}) {
  // Renders the subtree inside NextAuth's provider. Pages themselves stay Server Components unless marked "use client".
  return <SessionProvider>{children}</SessionProvider>
}