import { createFileRoute } from "@tanstack/react-router"
import { handleCallbackRoute } from "@workos/authkit-tanstack-react-start"

/** WorkOS sends people back here (WORKOS_REDIRECT_URI) after signing in. */
export const Route = createFileRoute("/callback")({
  server: { handlers: { GET: handleCallbackRoute() } },
})
