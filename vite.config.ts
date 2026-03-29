import * as path from "path";

import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { defineConfig } from "vitest/config";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), svgr()],
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    // Исключаем e2e тесты из vitest
    exclude: ["**/node_modules/**", "**/e2e/**", "**/dist/**"],
    // Настройка для обработки CSS/SCSS
    css: true,
  },
  server: {
    fs: {
      // Исключаем тестовые файлы из файловой системы сервера
      deny: ["**/*.test.tsx", "**/*.test.ts", "**/*.spec.tsx", "**/*.spec.ts"],
    },
    proxy: {
      "/api": {
        target: "http://127.0.0.1:1337",
        changeOrigin: true,
      },
      "/api/auth": {
        target: "http://127.0.0.1:3001",
        changeOrigin: true,
      },
      "/graphql": {
        target: "http://127.0.0.1:3001",
        changeOrigin: true,
        secure: false,
      },
      "/graphql-strapi": {
        target: "http://127.0.0.1:1337",
        changeOrigin: true,
      },
      "/uploads": {
        target: "http://127.0.0.1:1337",
        changeOrigin: true,
      },
    },
  },
  resolve: {
    alias: {
      "@/atoms": path.resolve(__dirname, "./src/components/atoms"),
      "@/core": path.resolve(__dirname, "./src/core"),
      "@/core/urls": path.resolve(__dirname, "./src/core/urls.ts"),
      "@/assets": path.resolve(__dirname, "./src/assets"),
      "@/modules": path.resolve(__dirname, "./src/modules"),
      "@/interfaces": path.resolve(__dirname, "./src/interfaces"),
      "@/Modals": path.resolve(__dirname, "./src/components/Modals"),
      "@/Diary": path.resolve(__dirname, "./src/modules/Diary"),
      "@/Searching": path.resolve(__dirname, "./src/modules/Searching"),
      "@/Profile": path.resolve(__dirname, "./src/modules/Profile"),
      "@/Notes": path.resolve(__dirname, "./src/modules/Notes"),
      "@/Diaries": path.resolve(__dirname, "./src/modules/Diaries"),
      "@/Brands": path.resolve(__dirname, "./src/modules/Brands"),
    },
  },
  define: { global: "window" },
});
