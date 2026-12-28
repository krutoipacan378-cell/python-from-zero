import { BrowserRouter, Route, Routes } from "react-router-dom";
import { CommandPalette } from "@/features/palette/CommandPalette";
import { LessonPage } from "@/features/lesson/LessonPage";
import { VisualizerDialog } from "@/features/visualizer/Visualizer";
import { BugHuntList } from "@/features/bughunt/BugHuntList";
import { BugHuntArena } from "@/features/bughunt/BugHuntArena";
import { ExamPage } from "@/features/exam/ExamPage";
import { MissionPage } from "@/features/game/MissionPage";
import { PlayHub } from "@/features/game/PlayHub";
import { TrainPage } from "@/features/train/TrainPage";
import { CommandsGame } from "@/features/train/CommandsGame";
import { BugSprint } from "@/features/train/BugSprint";
import { Lightning } from "@/features/train/Lightning";
import { Flashcards } from "@/features/train/Flashcards";
import { MePage } from "@/features/me/MePage";
import { Toasts } from "@/game/Toasts";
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
        <Route path="/play" element={<PlayHub />} />
        <Route path="/train" element={<TrainPage />} />
        <Route path="/train/commands" element={<CommandsGame />} />
        <Route path="/train/bugs" element={<BugSprint />} />
        <Route path="/train/lightning" element={<Lightning />} />
        <Route path="/train/cards" element={<Flashcards />} />
        <Route path="/me" element={<MePage />} />
        <Route path="/play/:moduleId/:missionId" element={<MissionPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <CommandPalette />
      <VisualizerDialog />
      <Toasts />
    </BrowserRouter>
  );
}
