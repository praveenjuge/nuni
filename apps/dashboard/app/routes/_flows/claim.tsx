import { DASHBOARD_ROUTES } from "@nuni/shared"
import { createFileRoute } from "@tanstack/react-router"

import { ClaimFlow } from "@/components/claim-flow"
import { IncompleteLink } from "@/components/flow"
import { pageTitle } from "@/lib/config"
import {
  flowSearch,
  popupParams,
  requireSignIn,
  SignedInFlow,
} from "@/lib/flow-page"

export const Route = createFileRoute("/_flows/claim")({
  validateSearch: flowSearch,
  beforeLoad: ({ search }) =>
    requireSignIn(DASHBOARD_ROUTES.claim, popupParams(search)),
  head: () => pageTitle("Claim this site"),
  component: Page,
})

function Page() {
  const link = popupParams(Route.useSearch())
  if (!link) {
    return (
      <IncompleteLink>
        This claim link is incomplete. Open it from the Nuni button on your
        site.
      </IncompleteLink>
    )
  }
  return (
    <SignedInFlow>
      <ClaimFlow {...link} />
    </SignedInFlow>
  )
}
