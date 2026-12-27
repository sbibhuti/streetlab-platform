import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(() => ({
  root: import.meta.dirname,
  cacheDir: "../node_modules/.vite/streetlab",
  plugins: [react()],
  resolve: {
    alias: {
      "@streetlab-platform/design-system": fileURLToPath(
        new URL("../../design-system/src/index.ts", import.meta.url),
      ),
    },
  },
  test: {
    name: "streetlab",
    watch: false,
    globals: true,
    environment: "jsdom",
    include: [
      "{src,app,pages,specs}/**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}",
    ],
    reporters: ["default"],
    coverage: {
      reportsDirectory: "../coverage/streetlab",
      provider: "v8" as const,
    },
  },
}));
