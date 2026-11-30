import { cloudflare } from "@cloudflare/vite-plugin"
import tailwindcss from "@tailwindcss/vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, type Plugin } from "vite"

// DASHBOARD_PATH in @nuni/shared. The router takes its basepath from `base`;
// lib/config.ts checks they agree.
const BASE = "/dashboard"

/**
 * Links everywhere point at the bare `/dashboard`, which the Worker serves in
 * production. Vite's dev server only knows `/dashboard/`, so hand it that.
 */
function bareBaseInDev(): Plugin {
  return {
    name: "nuni:bare-base",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        if (req.url === BASE || req.url?.startsWith(`${BASE}?`)) {
          req.url = `${BASE}/${req.url.slice(BASE.length)}`
        }
        next()
      })
    },
  }
}

export default defineConfig({
  base: `${BASE}/`,
  resolve: { tsconfigPaths: true },
  server: { port: 3000, strictPort: true },
  plugins: [
    bareBaseInDev(),
    cloudflare({ viteEnvironment: { name: "ssr" } }),
    tailwindcss(),
    tanstackStart({ srcDirectory: "app" }),
    react(),
  ],
})
