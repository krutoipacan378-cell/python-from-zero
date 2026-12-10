import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { loadProgress } from "./db/progress";
import { python } from "./python/runtime";
import "./styles/index.css";

void loadProgress();
void python.start();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
