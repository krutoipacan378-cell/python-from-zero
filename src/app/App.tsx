import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CommandPalette } from "@/features/palette/CommandPalette";
import { LessonPage } from "@/features/lesson/LessonPage";
import { Home } from "./Home";

export function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn/:moduleId/:lessonSlug" element={<LessonPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <CommandPalette />
    </BrowserRouter>
  );
}
