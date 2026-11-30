import base from "@nuni/eslint-config/base"
import reactHooks from "eslint-plugin-react-hooks"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  globalIgnores(["dist/**", ".wrangler/**", "app/routeTree.gen.ts"]),
  ...base,
  reactHooks.configs.flat.recommended,
])
