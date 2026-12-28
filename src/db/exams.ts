import { create } from "zustand";
import { award } from "@/game/profile";
import { db, safe } from "./index";
import type { Annotation } from "@/features/bughunt/scoring";

export interface ExamAnswers {
  theory: Record<number, number>;
  code: Record<string, string>;
  bughunt: Record<string, { notes: Annotation[]; code: string }>;
}
export interface ExamAttempt {
  at: number;
  seconds: number;
  percent: number;
  passed: boolean;
  /** Per-section points for the results screen. */
  sections: { theory: [number, number]; code: [number, number]; bughunt: [number, number] };
}
export interface ExamRec {
  id: string;
  passed: boolean;
  best: number;
  attempts: ExamAttempt[];
  current?: { startedAt: number; answers: ExamAnswers };
}

export const useExams = create<{ recs: Record<string, ExamRec> }>(() => ({ recs: {} }));

export async function loadExams() {
  const all = await safe(async () => (await db()).getAll("exams"), []);
  useExams.setState({ recs: Object.fromEntries(all.map((r) => [r.id, r as unknown as ExamRec])) });
}

async function put(rec: ExamRec) {
  useExams.setState((s) => ({ recs: { ...s.recs, [rec.id]: rec } }));
  await safe(async () => (await db()).put("exams", rec as never), undefined);
}

const blank = (id: string): ExamRec => ({ id, passed: false, best: 0, attempts: [] });

export async function startExam(id: string) {
  const prev = useExams.getState().recs[id] ?? blank(id);
  await put({ ...prev, current: { startedAt: Date.now(), answers: { theory: {}, code: {}, bughunt: {} } } });
}

export async function saveAnswers(id: string, answers: ExamAnswers) {
  const prev = useExams.getState().recs[id];
  if (!prev?.current) return;
  await put({ ...prev, current: { ...prev.current, answers } });
}

export async function finishExam(id: string, attempt: ExamAttempt) {
  const prev = useExams.getState().recs[id] ?? blank(id);
  if (attempt.passed && !prev.passed) award({ xp: 100, coins: 40, text: "Экзамен сдан" });
  await put({
    id,
    passed: prev.passed || attempt.passed,
    best: Math.max(prev.best, attempt.percent),
    attempts: [...prev.attempts, attempt],
    current: undefined,
  });
}

export async function abandonExam(id: string) {
  const prev = useExams.getState().recs[id];
  if (prev) await put({ ...prev, current: undefined });
}
