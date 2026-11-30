import { createFileRoute, Outlet } from "@tanstack/react-router"

import { ProjectShell } from "@/components/project-shell"

export const Route = createFileRoute("/_projects/p/$publicId")({
  component: Layout,
})

function Layout() {
  const { publicId } = Route.useParams()
  return (
    <ProjectShell publicId={publicId}>
      <Outlet />
    </ProjectShell>
  )
}
