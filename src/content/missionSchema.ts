import { z } from "zod";

/** The game: every mission is a field, a goal and a program to write or to fix. */
const goalSchema = z.object({
  bugs: z.boolean().optional(),
  crops: z.boolean().optional(),
  home: z.boolean().optional(),
  gate: z.boolean().optional(),
  clean: z.boolean().optional(),
  bag: z.record(z.number()).optional(),
  coins: z.number().optional(),
  actions: z.number().optional(),
  printed: z.string().optional(),
  printed_text: z.string().optional(),
  check: z.array(z.object({ text: z.string(), code: z.string() })).optional(),
});

const worldSchema = z.object({
  map: z.string(),
  signs: z.array(z.string()).optional(),
  /** Codes of the gates in reading order; the type matters. */
  gates: z.array(z.any()).optional(),
  /** Bites needed for every big bug. */
  hp: z.array(z.number()).optional(),
  prices: z.record(z.number()).optional(),
  stdin: z.array(z.string()).optional(),
  files: z.record(z.string()).optional(),
  setup: z.string().optional(),
  goal: goalSchema.optional(),
});

export const missionSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  /** Slug of the lesson this mission belongs to. */
  lesson: z.string(),
  /** "fix": the starter is Claude's broken program. */
  kind: z.enum(["write", "fix"]).default("write"),
  story: z.string(),
  task: z.string(),
  api: z.array(z.string()).default([]),
  setup: z.string().optional(),
  files: z.record(z.string()).optional(),
  max: z.number().optional(),
  goal: goalSchema.default({}),
  worlds: z.array(worldSchema).min(1),
  starter: z.string(),
  solution: z.string(),
  wrong: z.array(z.string()).default([]),
  /** Lines of code (no blanks, no comments) for the third star. */
  par: z.number().int().positive(),
  hints: z.array(z.string()).length(3),
});
export const missionFileSchema = z.array(missionSchema);

export type MissionData = z.infer<typeof missionSchema>;
export interface Mission extends MissionData {
  moduleId: string;
  /** "02-basics/one-too-few" */
  key: string;
}

/** What run_farm() gets for one of the mission's fields. */
export function worldSpec(m: MissionData, i: number) {
  const { goal, files, setup, ...world } = m.worlds[i];
  return {
    ...world,
    max: m.max,
    setup: setup ?? m.setup,
    files: { ...m.files, ...files },
    goal: { ...m.goal, ...goal, check: [...(m.goal.check ?? []), ...(goal?.check ?? [])] },
  };
}

export const linesOfCode = (code: string) => code.split("\n").filter((l) => l.trim() && !l.trim().startsWith("#")).length;
