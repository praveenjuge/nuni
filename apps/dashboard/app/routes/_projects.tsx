import { createFileRoute, Outlet } from "@tanstack/react-router"
import { getAuth } from "@workos/authkit-tanstack-react-start"

import { SignedOut } from "@/components/signed-out"
import { SiteHeader } from "@/components/site-header"
import { Skeleton } from "@/components/ui/skeleton"
import { SignedIn } from "@/components/user"

/** The owner's pages: their projects, each project's comments and settings. */
export const Route = createFileRoute("/_projects")({
  // Signing in or out loads a new document, so this holds for the page.
  loader: async () => ({ email: (await getAuth()).user?.email ?? null }),
  staleTime: Infinity,
  component: Layout,
})

function Layout() {
  const { email } = Route.useLoaderData()
  return (
    <>
      <SiteHeader email={email ?? undefined} />
      <main className="mx-auto max-w-5xl px-4 py-10">
        {email ? (
          <SignedIn fallback={<Skeleton className="h-72 rounded-3xl" />}>
            <Outlet />
          </SignedIn>
        ) : (
          <SignedOut />
        )}
      </main>
    </>
  )
}
