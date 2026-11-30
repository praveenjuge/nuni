import { createFileRoute, Outlet } from "@tanstack/react-router"

import { FlowShell } from "@/components/flow"

/** One-step pages people reach from a link: the widget, the CLI, an email. */
export const Route = createFileRoute("/_flows")({
  component: () => (
    <FlowShell>
      <Outlet />
    </FlowShell>
  ),
})
