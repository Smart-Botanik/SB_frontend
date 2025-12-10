import * as path from "path";

import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { defineConfig } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr()],
  test: {
    globals: true,
    environment: "node",
    include: ["**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
  },
  server: {
    proxy: {
      "/api": {
        target: "http://localhost:1337",
        changeOrigin: true,
      },
      "/graphql": {
        target: "http://localhost:1337",
        changeOrigin: true,
        secure: false,
      },
      "/uploads": {
        target: "http://localhost:1337",
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      "@/atoms": path.resolve(__dirname, "./src/components/atoms"),
      "@/molecules": path.resolve(__dirname, "./src/components/molecules"),
      "@/organisms": path.resolve(__dirname, "./src/components/organisms"),
      "@/templates": path.resolve(__dirname, "./src/components/templates"),
      "@/pages": path.resolve(__dirname, "./src/components/pages"),
      "@/containers": path.resolve(__dirname, "./src/containers"),
      "@/store": path.resolve(__dirname, "./src/store"),
      "@/hooks": path.resolve(__dirname, "./src/hooks"),
      "@/utils": path.resolve(__dirname, "./src/utils"),
      "@/urls": path.resolve(__dirname, "./src/urls.ts"),
      "@/services": path.resolve(__dirname, "./src/api/services"),
      "@/api": path.resolve(__dirname, "./src/api"),
      "@/enums": path.resolve(__dirname, "./src/enums"),
      "@/mocks": path.resolve(__dirname, "./src/api/dev/mocks.ts"),
      "@/assets": path.resolve(__dirname, "./src/assets"),
      "@/examples": path.resolve(__dirname, "./src/api/dev/examples"),
      "@/constants": path.resolve(__dirname, "./src/constants"),
      "@/interfaces": path.resolve(__dirname, "./src/interfaces"),
      "@/Modals": path.resolve(__dirname, "./src/components/Modals"),
    },
  },
  define: { global: "window" },
});
