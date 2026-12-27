// \app\api\auth\[...nextauth]\route.ts:

// Imports the handlers object created in our root auth.ts config file.
import { handlers } from "@/auth"

// Re-exports NextAuth's GET and POST route handlers so Next.js can process
// all /api/auth/* requests (sign-in, sign-out, session lookups, CSRF, etc.).
export const { GET, POST } = handlers
