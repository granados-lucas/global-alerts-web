import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { files: ["**/*.{ts,tsx,mjs}"], rules: { "max-lines": ["error", { max: 350, skipBlankLines: true, skipComments: true }], "no-console": "error" } },
  globalIgnores([".next/**", "out/**", "build/**", "next-env.d.ts", "src/lib/api-types.ts"]),
]);
