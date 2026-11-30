import {
  DASHBOARD_PATH,
  DASHBOARD_ROUTES,
  dashboardPath,
  dashboardUrl,
} from "@nuni/shared"
import { DEV_URLS } from "@nuni/shared/build"

/** The basePath. vite.config.ts sets `base` to the same path. */
export const BASE_PATH = DASHBOARD_PATH
if (import.meta.env.BASE_URL !== `${BASE_PATH}/`) {
  throw new Error(`vite.config.ts base must be "${BASE_PATH}/"`)
}

/**
 * Public origin the dashboard is served from: https://nuni.praveenjuge.com in
 * production (the docs Worker serves the rest of that hostname),
 * http://localhost:3000 locally.
 */
export const APP_URL = (import.meta.env.VITE_APP_URL ?? DEV_URLS.app).replace(
  /\/+$/,
  ""
)

export const CONVEX_URL = import.meta.env.VITE_CONVEX_URL ?? DEV_URLS.convex

/**
 * A dashboard URL on the public origin, for links that leave the app: sign-in
 * redirects and links people send to others. Pages link to each other with
 * `<Link to={route}>`, which adds the basePath itself.
 */
export function appUrl(route = "", query?: Record<string, string>): string {
  return dashboardUrl(APP_URL, route, query)
}

/** Only allow redirects back into the dashboard. */
export function safeReturnTo(value: string | null): string {
  return value?.startsWith(BASE_PATH) ? value : BASE_PATH
}

/** Sign in first, then come back to `route` in the dashboard. */
export function signInUrl(
  route: string,
  query?: Record<string, string>
): string {
  return appUrl(DASHBOARD_ROUTES.signIn, {
    returnTo: dashboardPath(route, query),
  })
}

/** A page's <title>. */
export function pageTitle(title: string) {
  return { meta: [{ title: `${title} · Nuni` }] }
}
