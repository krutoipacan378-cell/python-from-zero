import { z } from "zod";

export const testSchema = z
  .object({
    name: z.string().min(1),
    hidden: z.boolean().optional(),
    stdin: z.array(z.coerce.string()).optional(),
    output: z.string().optional(),
    code: z.string().optional(),
    explain: z.string().optional(),
  })
  .refine((t) => t.output !== undefined || t.code !== undefined, {
    message: "тест должен содержать output или code",
  });

const hints = z.array(z.string()).length(3, "нужно ровно 3 подсказки");

const base = {
  id: z.string().regex(/^[a-z0-9-]+$/, "id: латиница, цифры, дефис"),
  title: z.string(),
  difficulty: z.number().int().min(1).max(5),
  topics: z.array(z.string()).default([]),
  /** Rendered inside lesson.mdx via <AiBug task="id" />, not in the task list. */
  inline: z.boolean().default(false),
};

export const codeTaskSchema = z.object({
  ...base,
  kind: z.literal("code"),
  prompt: z.string(),
  starter: z.string().default(""),
  solution: z.string(),
  hints,
  tests: z.array(testSchema).min(1),
  /** Plausible wrong solutions; verify ensures each fails at least one test. */
  wrong: z.array(z.string()).default([]),
});

export const predictTaskSchema = z.object({
  ...base,
  kind: z.literal("predict"),
  prompt: z.string().default("Что выведет этот код?"),
  code: z.string(),
  /** Filled in and checked by `npm run verify` against the real interpreter. */
  output: z.string(),
  explanation: z.string(),
});

export const findbugTaskSchema = z.object({
  ...base,
  kind: z.literal("findbug"),
  prompt: z.string(),
  code: z.string(),
  /** Lines that must be picked: one per bug. */
  bugLines: z.array(z.number().int().min(1)).min(1),
  /** Related lines that may also be picked without penalty. */
  alsoOk: z.array(z.number().int().min(1)).default([]),
  explanation: z.string(),
  solution: z.string(),
  hints,
  tests: z.array(testSchema).min(1),
});

export const taskSchema = z.discriminatedUnion("kind", [codeTaskSchema, predictTaskSchema, findbugTaskSchema]);

export const quizSchema = z.object({
  q: z.string(),
  code: z.string().optional(),
  options: z.array(z.string()).min(2),
  answer: z.number().int().min(0),
  explain: z.string(),
});

export const lessonFileSchema = z
  .object({
    title: z.string(),
    minutes: z.number().int().positive(),
    summary: z.string(),
    topics: z.array(z.string()).default([]),
    tasks: z.array(taskSchema).default([]),
    quiz: z.array(quizSchema).default([]),
  })
  .superRefine((l, ctx) => {
    const seen = new Set<string>();
    l.tasks.forEach((t, i) => {
      if (seen.has(t.id)) ctx.addIssue({ code: "custom", path: ["tasks", i, "id"], message: `повтор id ${t.id}` });
      seen.add(t.id);
    });
    l.quiz.forEach((q, i) => {
      if (q.answer >= q.options.length)
        ctx.addIssue({ code: "custom", path: ["quiz", i, "answer"], message: "answer вне диапазона options" });
    });
  });

export const moduleFileSchema = z.object({
  title: z.string(),
  hours: z.number().positive(),
  summary: z.string(),
});

export type TestCase = z.infer<typeof testSchema>;
export type CodeTask = z.infer<typeof codeTaskSchema>;
export type PredictTask = z.infer<typeof predictTaskSchema>;
export type FindbugTask = z.infer<typeof findbugTaskSchema>;
export type Task = z.infer<typeof taskSchema>;
export type QuizQuestion = z.infer<typeof quizSchema>;
export type LessonFile = z.infer<typeof lessonFileSchema>;
export type ModuleFile = z.infer<typeof moduleFileSchema>;
