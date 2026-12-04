// The shared rule base (js, typescript-eslint, react-hooks with the compiler rules,
// Prettier last), the same as in the applications that use this library.
import js from "@eslint/js"
import prettierConfig from "eslint-config-prettier"
import reactHooks from "eslint-plugin-react-hooks"
import { defineConfig, globalIgnores } from "eslint/config"
import globals from "globals"
import tseslint from "typescript-eslint"

export default defineConfig([
  js.configs.recommended,
  tseslint.configs.recommended,
  reactHooks.configs.flat.recommended,
  { languageOptions: { globals: { ...globals.browser, ...globals.node } } },
  prettierConfig,
  globalIgnores(["dist/**"])
])
