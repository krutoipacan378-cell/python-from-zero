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
      className="not-prose relative my-12 scroll-mt-4 overflow-hidden rounded-[18px] bg-surface ring-2 ring-accent"
    >
      <header className="flex items-start gap-4 bg-accent px-5 py-4 text-accent-fg">
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-[17px] font-bold tracking-[-0.02em]">Найди баг в коде от ИИ</h3>
          <p className="mt-1 text-[14px] text-accent-fg/75">{task.title}</p>
        </div>
        {solved && <span className="text-[13px] font-semibold">исправлено</span>}
      </header>
      <div className="px-5 pb-6 pt-4 text-[14.5px]">
        <FindbugBody lesson={lesson} task={task} taskKeyStr={key} />
      </div>
    </section>
  );
}
