import { StrictMode } from "react";

import { createRoot } from "react-dom/client";

import App from "./App.tsx";

import { setupDevServer } from "@/api/dev";



import "./index.css";

setupDevServer();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
