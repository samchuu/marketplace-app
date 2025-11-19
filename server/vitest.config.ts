import { defineConfig } from "vitest/config"

export default defineConfig({
  test: {
    globals: true,
    setupFiles: "./src/setup.ts",
    environment: "node",
  },
})
