import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router"
import type { ReactNode } from "react"

import { ConvexClientProvider } from "@/components/convex-provider"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { BASE_PATH } from "@/lib/config"

import appCss from "../globals.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Nuni dashboard" },
      {
        name: "description",
        content: "Manage the comments pinned to your site.",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: `${BASE_PATH}/favicon.ico`, sizes: "any" },
      { rel: "icon", href: `${BASE_PATH}/icon.svg`, type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootDocument,
  component: () => <Outlet />,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="font-sans antialiased">
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider>
          <ConvexClientProvider>
            <TooltipProvider>{children}</TooltipProvider>
            <Toaster position="bottom-center" />
          </ConvexClientProvider>
        </ThemeProvider>
        <Scripts />
      </body>
    </html>
  )
}
