import { parse } from "yaml";
import type { ComponentType } from "react";
import { lessonFileSchema, moduleFileSchema, type LessonFile, type ModuleFile, type Task } from "./schema";

export interface Lesson extends LessonFile {
  /** "02-basics/07-for-loops" */
  id: string;
  slug: string;
  moduleId: string;
  order: number;
  load: () => Promise<{ default: ComponentType<{ components?: Record<string, unknown> }> }>;
}

export interface Module extends ModuleFile {
  id: string;
  order: number;
  lessons: Lesson[];
}

const moduleFiles = import.meta.glob<string>("/content/modules/*/module.yaml", {
  query: "?raw",
  import: "default",
  eager: true,
});
const lessonFiles = import.meta.glob<string>("/content/modules/*/*/tasks.yaml", {
  query: "?raw",
  import: "default",
  eager: true,
});
const lessonMdx = import.meta.glob<{ default: ComponentType }>("/content/modules/*/*/lesson.mdx");

const orderOf = (slug: string) => parseInt(slug.split("-")[0], 10) || 0;

function build(): Module[] {
  const modules = new Map<string, Module>();
  for (const [path, raw] of Object.entries(moduleFiles)) {
    const id = path.split("/")[3];
    const data = moduleFileSchema.parse(parse(raw));
    modules.set(id, { ...data, id, order: orderOf(id), lessons: [] });
  }
  for (const [path, raw] of Object.entries(lessonFiles)) {
    const [, , , moduleId, slug] = path.split("/");
    const mod = modules.get(moduleId);
    if (!mod) throw new Error(`Нет module.yaml для ${path}`);
    const parsed = lessonFileSchema.safeParse(parse(raw));
    if (!parsed.success) {
      throw new Error(`Ошибка в ${path}:\n${parsed.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`);
    }
    const mdxPath = path.replace("tasks.yaml", "lesson.mdx");
    const load = lessonMdx[mdxPath];
    if (!load) throw new Error(`Нет lesson.mdx рядом с ${path}`);
    mod.lessons.push({
      ...parsed.data,
      id: `${moduleId}/${slug}`,
      slug,
      moduleId,
      order: orderOf(slug),
      load: load as Lesson["load"],
    });
  }
  const list = [...modules.values()].sort((a, b) => a.order - b.order);
  list.forEach((m) => m.lessons.sort((a, b) => a.order - b.order));
  return list;
}

export const course: Module[] = build();
export const allLessons: Lesson[] = course.flatMap((m) => m.lessons);
export const totalHours = course.reduce((n, m) => n + m.hours, 0);

export const getLesson = (moduleId: string, slug: string) =>
  allLessons.find((l) => l.moduleId === moduleId && l.slug === slug);
export const getModule = (id: string) => course.find((m) => m.id === id);

export const taskKey = (lesson: Lesson, task: Task) => `${lesson.id}/${task.id}`;

export function neighbours(lesson: Lesson) {
  const i = allLessons.indexOf(lesson);
  return { prev: allLessons[i - 1], next: allLessons[i + 1] };
}
