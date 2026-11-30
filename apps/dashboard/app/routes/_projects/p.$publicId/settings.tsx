import { createFileRoute } from "@tanstack/react-router"

import { ProjectSettings } from "@/components/project-settings"
import { pageTitle } from "@/lib/config"

export const Route = createFileRoute("/_projects/p/$publicId/settings")({
  head: () => pageTitle("Project settings"),
  component: ProjectSettings,
})
