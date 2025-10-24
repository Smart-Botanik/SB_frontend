import { StrictMode } from "react";

import dayjs from "dayjs";
import { createRoot } from "react-dom/client";

import App from "./App.tsx";

import { setupDevServer } from "@/api/dev";

import "./index.css";

import "dayjs/locale/ru";

dayjs.locale("ru");
setupDevServer();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
