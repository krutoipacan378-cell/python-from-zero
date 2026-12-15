import { z } from "zod";

export const testSchema = z
  .object({
    name: z.coerce.string().min(1),
    hidden: z.boolean().optional(),
    stdin: z.array(z.coerce.string()).optional(),
    output: z.string().optional(),
    code: z.string().optional(),
    explain: z.string().optional(),
    /** Files created in the working directory before the solution runs. */
    files: z.record(z.string()).optional(),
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
  /** Files available to Run and to every test (a test's own files win). */
  files: z.record(z.string()).default({}),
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
  /** The code ends with an exception; `output` is what is printed before it. */
  raises: z.boolean().default(false),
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
  files: z.record(z.string()).default({}),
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
  })
  .transform((l) => ({
    ...l,
    tasks: l.tasks.map((t) =>
      t.kind === "predict" || Object.keys(t.files).length === 0
        ? t
        : { ...t, tests: t.tests.map((x) => ({ ...x, files: { ...t.files, ...x.files } })) },
    ),
  }));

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

// ---------------------------------------------------------------------------
// Bug Hunt

export const BUG_CATEGORIES = {
  "off-by-one": "Ошибка на единицу: границы range, индексы",
  "edge-case": "Не обработан крайний случай: пусто, ноль, один элемент",
  accumulator: "Неверное начальное значение или сброс счётчика",
  logic: "Неверная логика или порядок условий",
  types: "Неверный тип: str вместо int и т.п.",
  none: "None или отсутствующее значение",
  float: "Неточность float, сравнение дробных",
  "mutation-iteration": "Изменение коллекции во время обхода",
  "mutable-default": "Изменяемый аргумент по умолчанию",
  "shared-state": "Общее состояние: один список или словарь на несколько объектов",
  iterator: "Одноразовый итератор: данные уже прочитаны",
  performance: "Лишняя работа: медленно на больших данных",
  hallucination: "Выдуманная функция, метод или библиотека",
  "silent-except": "Тихий except: ошибка проглочена",
  scope: "Область видимости, затенение имени",
  "async-race": "Гонка или забытый await в async",
  "sql-injection": "SQL-инъекция",
  eval: "eval/exec на пользовательском вводе",
  secrets: "Секрет в коде",
  "path-traversal": "Path traversal: путь из ввода",
} as const;
export type BugCategory = keyof typeof BUG_CATEGORIES;
const categoryEnum = z.enum(Object.keys(BUG_CATEGORIES) as [BugCategory, ...BugCategory[]]);

export const bugHuntSchema = z
  .object({
    title: z.string(),
    difficulty: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    /** Module whose knowledge is needed (shown as a tag). */
    after: z.string(),
    /** What the user asked the AI for. */
    task: z.string(),
    code: z.string(),
    bugs: z
      .array(
        z.object({
          /** Any of these lines counts as finding this bug. */
          lines: z.array(z.number().int().min(1)).min(1),
          category: categoryEnum,
          also: z.array(categoryEnum).default([]),
          explanation: z.string(),
        }),
      )
      .min(1)
      .max(3),
    fixed: z.string(),
    tests: z.array(testSchema).min(1),
    /** Target time in seconds (soft limit for the time bonus). */
    time: z.number().int().positive().optional(),
  })
  .superRefine((b, ctx) => {
    const all = b.bugs.flatMap((x) => x.lines);
    if (new Set(all).size !== all.length) ctx.addIssue({ code: "custom", path: ["bugs"], message: "строка указана в двух багах" });
  });

export type BugHunt = z.infer<typeof bugHuntSchema> & { id: string };

// ---------------------------------------------------------------------------
// Exams

export const examSchema = z.object({
  title: z.string(),
  minutes: z.number().int().positive(),
  pass: z.number().int().min(1).max(100).default(70),
  theory: z.array(quizSchema).default([]),
  code: z.array(codeTaskSchema.omit({ kind: true }).extend({ kind: z.literal("code").default("code") })).default([]),
  bughunt: z.array(z.string()).default([]),
});
export type Exam = z.infer<typeof examSchema> & { id: string };
