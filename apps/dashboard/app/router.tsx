import {
  createRouter,
  parseSearchWith,
  stringifySearchWith,
} from "@tanstack/react-router"

import { NotFound } from "@/components/not-found"

import { routeTree } from "./routeTree.gen"

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultNotFoundComponent: NotFound,
    // Query values stay strings: a code or token that looks like a number or
    // `true` must reach the page as typed.
    parseSearch: parseSearchWith((value) => value),
    stringifySearch: stringifySearchWith(JSON.stringify),
  })
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
