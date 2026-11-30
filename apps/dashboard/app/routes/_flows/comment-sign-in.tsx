import { DASHBOARD_ROUTES } from "@nuni/shared"
import { createFileRoute } from "@tanstack/react-router"

import { CommentSignIn } from "@/components/comment-sign-in"
import { IncompleteLink } from "@/components/flow"
import { pageTitle } from "@/lib/config"
import {
  flowSearch,
  popupParams,
  requireSignIn,
  SignedInFlow,
} from "@/lib/flow-page"

/** Opened by the widget's "Sign in with GitHub" button, in a popup. */
export const Route = createFileRoute("/_flows/comment-sign-in")({
  validateSearch: flowSearch,
  beforeLoad: ({ search }) =>
    requireSignIn(DASHBOARD_ROUTES.commentSignIn, popupParams(search)),
  head: () => pageTitle("Sign in to comment"),
  component: Page,
})

function Page() {
  const link = popupParams(Route.useSearch())
  if (!link) {
    return (
      <IncompleteLink>
        This sign-in link is incomplete. Open it from the Nuni comments on the
        site.
      </IncompleteLink>
    )
  }
  return (
    <SignedInFlow>
      <CommentSignIn {...link} />
    </SignedInFlow>
  )
}
