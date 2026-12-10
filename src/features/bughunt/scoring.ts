import type { BugCategory, BugHunt } from "@/content/schema";
import { DEFAULT_TIME, DIFFICULTY_RATING } from "@/content/extra";

export interface Annotation {
  line: number;
  category: BugCategory | "";
  why: string;
}

export interface FindGrade {
  bugs: { found: boolean; categoryOk: boolean; pickedLine: number | null; picked: BugCategory | "" | null }[];
  wrongLines: number[];
  /** 0..1 */
  score: number;
}

export function gradeFind(bh: BugHunt, notes: Annotation[]): FindGrade {
  const used = new Set<number>();
  const bugs = bh.bugs.map((b) => {
    const hit = notes.find((n) => b.lines.includes(n.line));
    if (hit) used.add(hit.line);
    const ok = !!hit && (hit.category === b.category || b.also.includes(hit.category as BugCategory));
    return { found: !!hit, categoryOk: ok, pickedLine: hit?.line ?? null, picked: hit?.category ?? null };
  });
  // Several picks inside one bug's range are fine; picks outside every bug are wrong.
  const allBugLines = new Set(bh.bugs.flatMap((b) => b.lines));
  const wrongLines = notes.filter((n) => !allBugLines.has(n.line)).map((n) => n.line);
  const per = bugs.reduce((s, b) => s + (b.found ? 0.7 : 0) + (b.categoryOk ? 0.3 : 0), 0) / bh.bugs.length;
  const score = Math.max(0, Math.min(1, per - 0.15 * wrongLines.length));
  return { bugs, wrongLines, score };
}

export function timeLimit(bh: BugHunt) {
  return bh.time ?? DEFAULT_TIME[bh.difficulty];
}

export function timeFactor(seconds: number, limit: number) {
  if (seconds <= limit) return 1 + 0.2 * (1 - seconds / limit);
  return Math.max(0.7, 1 - (0.3 * (seconds - limit)) / limit);
}

export interface FinalGrade {
  find: number;
  fixed: boolean;
  seconds: number;
  factor: number;
  /** 0..1 performance used for rating */
  performance: number;
  points: number;
  maxPoints: number;
}

export function gradeTotal(bh: BugHunt, find: number, fixed: boolean, seconds: number): FinalGrade {
  const factor = timeFactor(seconds, timeLimit(bh));
  const raw = 0.6 * find + 0.4 * (fixed ? 1 : 0);
  const performance = Math.min(1, raw * factor);
  const maxPoints = 100 * bh.difficulty;
  return { find, fixed, seconds, factor, performance, points: Math.round(performance * maxPoints), maxPoints };
}

export function eloUpdate(rating: number, bh: BugHunt, performance: number) {
  const expected = 1 / (1 + 10 ** ((DIFFICULTY_RATING[bh.difficulty] - rating) / 400));
  return Math.round(32 * (performance - expected));
}

export function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}
