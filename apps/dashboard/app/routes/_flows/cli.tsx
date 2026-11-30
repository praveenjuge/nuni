import {
  cliCommand,
  DASHBOARD_ROUTES,
  isUserCode,
  normalizeUserCode,
} from "@nuni/shared"
import { createFileRoute } from "@tanstack/react-router"

import { CliApprove } from "@/components/cli-approve"
import { IncompleteLink } from "@/components/flow"
import { pageTitle } from "@/lib/config"
import {
  flowSearch,
  queryParam,
  requireSignIn,
  SignedInFlow,
  type FlowSearch,
} from "@/lib/flow-page"

/** The `?code=` a `nuni login` printed, or "" when it isn't one. */
function userCode(search: FlowSearch): string {
  const code = normalizeUserCode(queryParam(search, "code"))
  return isUserCode(code) ? code : ""
}

export const Route = createFileRoute("/_flows/cli")({
  validateSearch: flowSearch,
  beforeLoad: ({ search }) => {
    const code = userCode(search)
    return requireSignIn(DASHBOARD_ROUTES.cli, code ? { code } : null)
  },
  head: () => pageTitle("Sign in the Nuni CLI"),
  component: Page,
})

function Page() {
  const code = userCode(Route.useSearch())
  if (!code) {
    return (
      <IncompleteLink>
        This sign-in link is incomplete. Run{" "}
        <code className="font-mono">{cliCommand("login")}</code> and open the
        link it prints.
      </IncompleteLink>
    )
  }
  return (
    <SignedInFlow>
      <CliApprove code={code} />
    </SignedInFlow>
  )
}
