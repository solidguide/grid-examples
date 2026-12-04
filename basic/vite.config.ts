import { defineConfig } from "vite"

export default defineConfig({
  // Pre-bundling moves the grid out of node_modules and breaks the path to its sort and filter worker.
  optimizeDeps: { exclude: ["@solidguide/grid"] }
})
