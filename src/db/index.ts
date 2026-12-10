import { openDB, type DBSchema, type IDBPDatabase } from "idb";

export interface SolutionRec {
  taskKey: string;
  code: string;
  updatedAt: number;
}
export interface AttemptRec {
  id?: number;
  taskKey: string;
  lessonId: string;
  at: number;
  passed: boolean;
  failed: string[];
  topics: string[];
}
export interface TaskStatusRec {
  taskKey: string;
  lessonId: string;
  solved: boolean;
  attempts: number;
  hintsShown: number;
  solutionViewed: boolean;
  solvedAt?: number;
}
export interface LessonProgressRec {
  lessonId: string;
  visitedAt: number;
  quiz?: { correct: number; total: number; at: number };
  completed: boolean;
}

interface PfzDB extends DBSchema {
  solutions: { key: string; value: SolutionRec };
  attempts: { key: number; value: AttemptRec; indexes: { byTask: string; byAt: number } };
  taskStatus: { key: string; value: TaskStatusRec; indexes: { byLesson: string } };
  lessonProgress: { key: string; value: LessonProgressRec };
  // Reserved for later stages (declared now to avoid schema migrations).
  notes: { key: string; value: { id: string; [k: string]: unknown } };
  flashcards: { key: string; value: { id: string; [k: string]: unknown } };
  studySessions: { key: string; value: { day: string; seconds: number } };
  exams: { key: string; value: { id: string; [k: string]: unknown } };
  bughunt: { key: string; value: { id: string; [k: string]: unknown } };
  reviews: { key: string; value: { id: string; [k: string]: unknown } };
  sandboxFiles: { key: string; value: { path: string; content: string; updatedAt: number } };
}

export type StoreName =
  | "solutions"
  | "attempts"
  | "taskStatus"
  | "lessonProgress"
  | "notes"
  | "flashcards"
  | "studySessions"
  | "exams"
  | "bughunt"
  | "reviews"
  | "sandboxFiles";

let dbp: Promise<IDBPDatabase<PfzDB>> | null = null;

export function db(): Promise<IDBPDatabase<PfzDB>> {
  if (!dbp) {
    dbp = openDB<PfzDB>("python-from-zero", 1, {
      upgrade(d) {
        d.createObjectStore("solutions", { keyPath: "taskKey" });
        const a = d.createObjectStore("attempts", { keyPath: "id", autoIncrement: true });
        a.createIndex("byTask", "taskKey");
        a.createIndex("byAt", "at");
        const s = d.createObjectStore("taskStatus", { keyPath: "taskKey" });
        s.createIndex("byLesson", "lessonId");
        d.createObjectStore("lessonProgress", { keyPath: "lessonId" });
        d.createObjectStore("notes", { keyPath: "id" });
        d.createObjectStore("flashcards", { keyPath: "id" });
        d.createObjectStore("studySessions", { keyPath: "day" });
        d.createObjectStore("exams", { keyPath: "id" });
        d.createObjectStore("bughunt", { keyPath: "id" });
        d.createObjectStore("reviews", { keyPath: "id" });
        d.createObjectStore("sandboxFiles", { keyPath: "path" });
      },
    });
  }
  return dbp;
}

/** Run a DB op; on failure (private mode, quota) log and return fallback. */
export async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.warn("[db]", e);
    return fallback;
  }
}
