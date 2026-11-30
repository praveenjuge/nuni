import { TOKEN_PREFIX } from "@nuni/shared"
import { createFileRoute } from "@tanstack/react-router"

import { EmailUnsubscribe } from "@/components/email-unsubscribe"
import { IncompleteLink } from "@/components/flow"
import { pageTitle } from "@/lib/config"
import { flowSearch, queryParam } from "@/lib/flow-page"

/** No sign-in: the link from the email is enough to turn its emails off. */
export const Route = createFileRoute("/_flows/unsubscribe")({
  validateSearch: flowSearch,
  head: () => pageTitle("Turn off emails"),
  component: Page,
})

function Page() {
  const token = queryParam(Route.useSearch(), "token").trim()
  if (!token.startsWith(TOKEN_PREFIX.unsubscribe)) {
    return (
      <IncompleteLink>
        This link is incomplete. Open it from the email again, or change your
        emails in the project&apos;s settings.
      </IncompleteLink>
    )
  }
  return <EmailUnsubscribe token={token} />
}
