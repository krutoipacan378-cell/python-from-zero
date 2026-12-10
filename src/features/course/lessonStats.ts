import { useShallow } from "zustand/react/shallow";
import type { Lesson } from "@/content";
import { taskKey } from "@/content";
import { useProgress } from "@/db/progress";

export function useLessonStats(lesson: Lesson) {
  return useProgress(
    useShallow((s) => ({
      solved: lesson.tasks.filter((t) => s.tasks[taskKey(lesson, t)]?.solved).length,
      total: lesson.tasks.length,
      quiz: s.lessons[lesson.id]?.quiz,
      visited: !!s.lessons[lesson.id],
    })),
  );
}
