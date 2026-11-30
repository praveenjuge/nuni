import { createFileRoute } from "@tanstack/react-router"
import { signOut } from "@workos/authkit-tanstack-react-start"

import { appUrl } from "@/lib/config"

/** Ends the WorkOS session, then comes back to the projects page. */
export const Route = createFileRoute("/sign-out")({
  loader: () => signOut({ data: { returnTo: appUrl() } }),
})
