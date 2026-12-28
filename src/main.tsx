import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./app/App";
import { loadProgress } from "./db/progress";
import { loadBugHunt } from "./db/bughunt";
import { loadExams } from "./db/exams";
import { loadCards } from "./db/cards";
import { loadGame, trackTime } from "./game/profile";
import { python } from "./python/runtime";
import { ensureIsolation } from "./lib/isolation";
import "./styles/index.css";

// On hosts without isolation headers the page reloads once; don't start anything before that.
if (!(await ensureIsolation())) {
  void loadProgress();
  void loadBugHunt();
  void loadExams();
  void loadCards();
  void loadGame().then(trackTime);
  void python.start();

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
