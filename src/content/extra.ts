import { parse } from "yaml";
import { bugHuntSchema, examSchema, type BugHunt, type Exam } from "./schema";

const bhFiles = import.meta.glob<string>("/content/bughunt/*.yaml", { query: "?raw", import: "default", eager: true });
const examFiles = import.meta.glob<string>("/content/exams/*.yaml", { query: "?raw", import: "default", eager: true });

const nameOf = (path: string) => path.split("/").pop()!.replace(/\.yaml$/, "");

function load<T>(files: Record<string, string>, schema: { safeParse: (x: unknown) => { success: boolean; data?: T; error?: { issues: { path: PropertyKey[]; message: string }[] } } }) {
  return Object.entries(files).map(([path, raw]) => {
    const r = schema.safeParse(parse(raw));
    if (!r.success) {
      throw new Error(`Ошибка в ${path}:\n${r.error!.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`);
    }
    return { ...(r.data as T), id: nameOf(path) };
  });
}

export const bugHunts: BugHunt[] = load<Omit<BugHunt, "id">>(bhFiles, bugHuntSchema).sort(
  (a, b) => a.difficulty - b.difficulty || a.id.localeCompare(b.id),
);
export const exams: Exam[] = load<Omit<Exam, "id">>(examFiles, examSchema);

export const getBugHunt = (id: string) => bugHunts.find((b) => b.id === id);
export const getExam = (id: string) => exams.find((e) => e.id === id);

export const DIFFICULTY_LABEL = { 1: "лёгкий", 2: "средний", 3: "сложный" } as const;
export const DIFFICULTY_RATING = { 1: 1100, 2: 1400, 3: 1700 } as const;
export const DEFAULT_TIME = { 1: 240, 2: 420, 3: 600 } as const;
