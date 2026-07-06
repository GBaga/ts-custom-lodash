import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "index.ts",
      name: "Autocomplete",
      formats: ["es"],
      fileName: (): string => {
        return "index.js";
      },
    },
    outDir: "dist",
    minify: false,
  },
});
