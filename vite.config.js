import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  publicDir: "asset",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
