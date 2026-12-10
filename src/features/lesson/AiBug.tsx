import { taskKey } from "@/content";
import { useProgress } from "@/db/progress";
import { FindbugBody } from "./Tasks";
import { useLesson } from "./LessonContext";

/** Prominent in-lesson "find the bug in AI code" block: <AiBug task="id" /> in lesson.mdx. */
export function AiBug({ task: id }: { task: string }) {
  const lesson = useLesson();
  const task = lesson?.tasks.find((t) => t.id === id);
  const key = lesson && task ? taskKey(lesson, task) : "";
  const solved = useProgress((s) => !!s.tasks[key]?.solved);
  if (!lesson || !task || task.kind !== "findbug") {
    return <div className="text-err">AiBug: нет findbug-задачи «{id}» в tasks.yaml</div>;
  }
  return (
    <section
      id={`task-${task.id}`}
      className="not-prose relative my-8 scroll-mt-4 overflow-hidden rounded-lg border border-accent/30 bg-surface"
    >
      <header className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span className="text-2xs font-semibold uppercase tracking-wider text-accent">Найди баг в коде от ИИ</span>
        <span className="min-w-0 flex-1 truncate text-[13px] text-fg">{task.title}</span>
        {solved && <span className="text-2xs text-ok">исправлено</span>}
      </header>
      <div className="px-4 pb-5 pt-3 text-[14px]">
        <FindbugBody lesson={lesson} task={task} taskKeyStr={key} />
      </div>
    </section>
  );
}
