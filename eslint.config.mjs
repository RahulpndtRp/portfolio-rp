import { defineConfig, globalIgnores } from "eslint/config";
import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextCoreWebVitals,
  ...nextTypescript,
  {
    rules: {
      // Pre-existing `any` usages; typing them is out of scope for the upgrade.
      "@typescript-eslint/no-explicit-any": "warn",
      // Projects.tsx defines ProjectDetailModal inside the component; refactor is out of scope for the upgrade.
      "react-hooks/static-components": "warn",
    },
  },
  globalIgnores([".next/**", "node_modules/**", ".temp/**", "next-env.d.ts"]),
]);
