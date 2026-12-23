import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CommandPalette } from "@/features/palette/CommandPalette";
import { LessonPage } from "@/features/lesson/LessonPage";
import { VisualizerDialog } from "@/features/visualizer/Visualizer";
import { BugHuntList } from "@/features/bughunt/BugHuntList";
import { BugHuntArena } from "@/features/bughunt/BugHuntArena";
import { ExamPage } from "@/features/exam/ExamPage";
import { SettingsPage } from "./SettingsPage";
import { Home } from "./Home";

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn/:moduleId/:lessonSlug" element={<LessonPage />} />
        <Route path="/bughunt" element={<BugHuntList />} />
        <Route path="/bughunt/:id" element={<BugHuntArena />} />
        <Route path="/exam/:moduleId" element={<ExamPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <CommandPalette />
      <VisualizerDialog />
    </BrowserRouter>
  );
}
