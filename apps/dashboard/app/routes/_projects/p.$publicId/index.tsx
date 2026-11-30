import { createFileRoute } from "@tanstack/react-router"

import { ProjectView } from "@/components/project-view"
import { pageTitle } from "@/lib/config"

export const Route = createFileRoute("/_projects/p/$publicId/")({
  head: () => pageTitle("Project"),
  component: ProjectView,
})
