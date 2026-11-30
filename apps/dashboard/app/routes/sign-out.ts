import { createFileRoute, redirect } from "@tanstack/react-router"
import { getAuth, signOut } from "@workos/authkit-tanstack-react-start"

import { appUrl } from "@/lib/config"

/** Ends the WorkOS session, then comes back to the projects page. */
export const Route = createFileRoute("/sign-out")({
  loader: async () => {
    // With no session, AuthKit would treat the absolute returnTo as a route.
    if (!(await getAuth()).user) throw redirect({ to: "/" })
    return signOut({ data: { returnTo: appUrl() } })
  },
})
