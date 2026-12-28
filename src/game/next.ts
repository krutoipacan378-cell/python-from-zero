import { allLessons, taskKey, type Lesson } from "@/content";
import { missionsOf } from "@/content/missions";
import type { LessonProgressRec, TaskStatusRec } from "@/db";
import type { MissionRec } from "./profile";

export interface NextStep {
  to: string;
  title: string;
  /** What kind of thing it is, for the button. */
  verb: string;
}
interface Known {
  lessons: Record<string, LessonProgressRec>;
  tasks: Record<string, TaskStatusRec>;
  missions: Record<string, MissionRec>;
}

const url = (l: Lesson) => `/learn/${l.moduleId}/${l.slug}`;

/** A lesson counts as walked when its cards, missions and quiz are done; the task list may wait. */
function openPart(l: Lesson, k: Known): NextStep | null {
  const p = k.lessons[l.id];
  if (!p?.completed) return { to: url(l), title: l.title, verb: p ? "Продолжить урок" : "Начать урок" };
  const m = missionsOf(l.id).find((x) => !k.missions[x.key]?.stars);
  if (m) return { to: `/play/${m.key}`, title: m.title, verb: "Миссия" };
  if (l.quiz.length && !p.quiz) return { to: url(l), title: l.title, verb: "Квиз урока" };
  const solved = l.tasks.filter((t) => k.tasks[taskKey(l, t)]?.solved).length;
  if (solved < Math.min(3, l.tasks.length)) return { to: url(l), title: l.title, verb: "Задачи урока" };
  return null;
}

/** The one thing to do now. */
export function nextStep(k: Known): NextStep {
  const last = Object.values(k.lessons).sort((a, b) => b.visitedAt - a.visitedAt)[0];
  const from = Math.max(0, allLessons.findIndex((l) => l.id === last?.lessonId));
  for (const l of [...allLessons.slice(from), ...allLessons.slice(0, from)]) {
    const s = openPart(l, k);
    if (s) return s;
  }
  return { to: "/final", title: "Экзамен по всему курсу", verb: "Финал" };
}
