import { DASHBOARD_ROUTES, TOKEN_PREFIX } from "@nuni/shared"
import { createFileRoute } from "@tanstack/react-router"

import { IncompleteLink } from "@/components/flow"
import { TransferAccept } from "@/components/transfer-accept"
import { pageTitle } from "@/lib/config"
import {
  flowSearch,
  queryParam,
  requireSignIn,
  SignedInFlow,
  type FlowSearch,
} from "@/lib/flow-page"

/** The `?token=` of a transfer link, or "" when it isn't one. */
function transferToken(search: FlowSearch): string {
  const token = queryParam(search, "token").trim()
  return token.startsWith(TOKEN_PREFIX.transfer) ? token : ""
}

export const Route = createFileRoute("/_flows/transfer")({
  validateSearch: flowSearch,
  beforeLoad: ({ search }) => {
    const token = transferToken(search)
    return requireSignIn(DASHBOARD_ROUTES.transfer, token ? { token } : null)
  },
  head: () => pageTitle("Accept a project"),
  component: Page,
})

function Page() {
  const token = transferToken(Route.useSearch())
  if (!token) {
    return (
      <IncompleteLink>
        This transfer link is incomplete. Ask the owner to send it again.
      </IncompleteLink>
    )
  }
  return (
    <SignedInFlow>
      <TransferAccept token={token} />
    </SignedInFlow>
  )
}
