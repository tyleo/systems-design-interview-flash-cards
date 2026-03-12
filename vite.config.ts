import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/cli.tsx",
      formats: ["es"],
      fileName: "cli",
    },
    rollupOptions: {
      external: (id) => !id.startsWith(".") && !id.startsWith("/") && !id.startsWith("src/"),
      output: {
        banner: "#!/usr/bin/env node",
      },
    },
    target: "node18",
    outDir: "dist",
    minify: false,
  },
});
