import { createFileRoute } from "@tanstack/react-router"
import { getSignInUrl } from "@workos/authkit-tanstack-react-start"

import { safeReturnTo } from "@/lib/config"

/** Starts the hosted AuthKit flow, including email verification for new users. */
export const Route = createFileRoute("/sign-in")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const returnPathname = safeReturnTo(
          new URL(request.url).searchParams.get("returnTo")
        )
        const url = await getSignInUrl({ data: { returnPathname } })
        return new Response(null, { status: 307, headers: { Location: url } })
      },
    },
  },
})
