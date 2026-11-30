import { isProjectId } from "@nuni/shared"
import { redirect } from "@tanstack/react-router"
import { getAuth } from "@workos/authkit-tanstack-react-start"
import type { ReactNode } from "react"

import { FlowSkeleton } from "@/components/flow"
import { SignedIn } from "@/components/user"
import { signInUrl } from "@/lib/config"
import { cleanOrigin } from "@/lib/format"

/** A flow page's query, as the router parses it (strings, or arrays when repeated). */
export type FlowSearch = Record<string, unknown>

/** Takes the query as is; each page reads what it needs with `queryParam`. */
export function flowSearch(search: FlowSearch): FlowSearch {
  return search
}

/**
 * For a flow page's `beforeLoad`: anyone not signed in goes to sign in, and
 * back to `route` with `query`. A null `query` is an incomplete link, which
 * the page explains without asking anyone to sign in.
 */
export async function requireSignIn(
  route: string,
  query: Record<string, string> | null
) {
  if (!query) return
  const { user } = await getAuth()
  if (!user) throw redirect({ href: signInUrl(route, query) })
}

/** A one-step flow page for the signed-in person. */
export function SignedInFlow({ children }: { children: ReactNode }) {
  return <SignedIn fallback={<FlowSkeleton />}>{children}</SignedIn>
}

/** One query parameter; "" when it is missing or repeated. */
export function queryParam(params: FlowSearch, name: string): string {
  const value = params[name]
  return typeof value === "string" ? value : ""
}

/**
 * The project and site a widget popup is for (`?project=&origin=`), or null
 * when the link is incomplete.
 */
export function popupParams(
  params: FlowSearch
): { project: string; origin: string } | null {
  const project = queryParam(params, "project")
  const origin = cleanOrigin(queryParam(params, "origin"))
  return isProjectId(project) && origin ? { project, origin } : null
}
