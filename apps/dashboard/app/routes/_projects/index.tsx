import { createFileRoute } from "@tanstack/react-router"

import { ProjectsList } from "@/components/projects-list"

export const Route = createFileRoute("/_projects/")({
  component: ProjectsList,
})
