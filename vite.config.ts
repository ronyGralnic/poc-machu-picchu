import { defineConfig } from "vitest/config";
import { viteSingleFile } from "vite-plugin-singlefile";

// A single self-contained index.html: it opens straight from file:// and can be
// dropped into the gallery site without a server. See docs/adr/0002.
export default defineConfig({
  base: "./",
  plugins: [viteSingleFile()],
  build: {
    target: "es2022",
  },
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
  },
});
