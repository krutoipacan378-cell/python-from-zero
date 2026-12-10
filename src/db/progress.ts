import { create } from "zustand";
import { db, safe, type TaskStatusRec, type LessonProgressRec } from "./index";

interface ProgressState {
  loaded: boolean;
  tasks: Record<string, TaskStatusRec>;
  lessons: Record<string, LessonProgressRec>;
}

export const useProgress = create<ProgressState>(() => ({ loaded: false, tasks: {}, lessons: {} }));

export async function loadProgress() {
  const [tasks, lessons] = await Promise.all([
    safe(async () => (await db()).getAll("taskStatus"), []),
    safe(async () => (await db()).getAll("lessonProgress"), []),
  ]);
  useProgress.setState({
    loaded: true,
    tasks: Object.fromEntries(tasks.map((t) => [t.taskKey, t])),
    lessons: Object.fromEntries(lessons.map((l) => [l.lessonId, l])),
  });
}

function blankStatus(taskKey: string, lessonId: string): TaskStatusRec {
  return { taskKey, lessonId, solved: false, attempts: 0, hintsShown: 0, solutionViewed: false };
}

async function putStatus(rec: TaskStatusRec) {
  useProgress.setState((s) => ({ tasks: { ...s.tasks, [rec.taskKey]: rec } }));
  await safe(async () => (await db()).put("taskStatus", rec), undefined);
}

export async function recordAttempt(
  taskKey: string,
  lessonId: string,
  passed: boolean,
  failed: string[],
  topics: string[],
) {
  const prev = useProgress.getState().tasks[taskKey] ?? blankStatus(taskKey, lessonId);
  const next: TaskStatusRec = {
    ...prev,
    attempts: prev.attempts + 1,
    solved: prev.solved || passed,
    solvedAt: prev.solvedAt ?? (passed ? Date.now() : undefined),
  };
  await putStatus(next);
  await safe(
    async () => (await db()).add("attempts", { taskKey, lessonId, at: Date.now(), passed, failed, topics }),
    0,
  );
}

export async function markHint(taskKey: string, lessonId: string, level: number) {
  const prev = useProgress.getState().tasks[taskKey] ?? blankStatus(taskKey, lessonId);
  if (prev.hintsShown >= level) return;
  await putStatus({ ...prev, hintsShown: level });
}

export async function markSolutionViewed(taskKey: string, lessonId: string) {
  const prev = useProgress.getState().tasks[taskKey] ?? blankStatus(taskKey, lessonId);
  await putStatus({ ...prev, solutionViewed: true });
}

export async function visitLesson(lessonId: string) {
  const prev = useProgress.getState().lessons[lessonId];
  const rec: LessonProgressRec = { ...(prev ?? { completed: false }), lessonId, visitedAt: Date.now() };
  useProgress.setState((s) => ({ lessons: { ...s.lessons, [lessonId]: rec } }));
  await safe(async () => (await db()).put("lessonProgress", rec), undefined);
}

export async function saveQuiz(lessonId: string, correct: number, total: number) {
  const prev = useProgress.getState().lessons[lessonId] ?? { lessonId, visitedAt: Date.now(), completed: false };
  const best = prev.quiz && prev.quiz.correct > correct ? prev.quiz : { correct, total, at: Date.now() };
  const rec: LessonProgressRec = { ...prev, quiz: best };
  useProgress.setState((s) => ({ lessons: { ...s.lessons, [lessonId]: rec } }));
  await safe(async () => (await db()).put("lessonProgress", rec), undefined);
}

export async function loadSolution(taskKey: string): Promise<string | null> {
  return safe(async () => (await (await db()).get("solutions", taskKey))?.code ?? null, null);
}

export async function saveSolution(taskKey: string, code: string) {
  await safe(async () => (await db()).put("solutions", { taskKey, code, updatedAt: Date.now() }), undefined);
}
