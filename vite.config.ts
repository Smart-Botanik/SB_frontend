import * as path from "path";

import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { defineConfig } from "vitest/config";

const repoRoot = path.resolve(__dirname, "..");
const growingUiSourceEntry = path.resolve(repoRoot, "packages/ui/src/index.ts");
const mstGqlEntry = path.resolve(repoRoot, "packages/mst-models/node_modules/mst-gql");

/**
 * Dev / Vitest: resolve `@growing/ui` to package source so edits in `packages/ui`
 * hot-reload in the main app without `npm run build` in the UI package.
 * Set `VITE_UI_FROM_SOURCE=0` (or `false`) to use the built `dist` from the linked package.
 */
function useGrowingUiFromSource(command: string, mode: string): boolean {
  if (process.env.VITE_UI_FROM_SOURCE === "0" || process.env.VITE_UI_FROM_SOURCE === "false") {
    return false;
  }
  if (command === "build") {
    return false;
  }
  return command === "serve" || mode === "test";
}

// https://vite.dev/config/
export default defineConfig(({ command, mode }) => {
  const uiFromSource = useGrowingUiFromSource(command, mode);

  return {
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
      ...(uiFromSource ? { fs: { allow: [repoRoot] } } : {}),
      proxy: {
        "/api": {
          target: "http://127.0.0.1:3001",
          changeOrigin: true,
        },
        "/graphql": {
          target: "http://127.0.0.1:3001",
          changeOrigin: true,
          secure: false,
        },
        "/media": {
          target: "http://127.0.0.1:3001",
          changeOrigin: true,
        },
        "/uploads": {
          target: "http://127.0.0.1:3001",
          changeOrigin: true,
        },
      },
    },
    resolve: {
      dedupe: ["react", "react-dom", "mobx", "mobx-state-tree", "mst-gql"],
      alias: {
        ...(uiFromSource ? { "@growing/ui": growingUiSourceEntry } : {}),
        "mst-gql": mstGqlEntry,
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
  };
});
