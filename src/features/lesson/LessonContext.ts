import { createContext, useContext } from "react";
import type { Lesson } from "@/content";

export const LessonContext = createContext<Lesson | null>(null);
export const useLesson = () => useContext(LessonContext);
