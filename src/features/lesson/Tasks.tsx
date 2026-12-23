import { plural } from "@/lib/plural";
import { useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Lesson } from "@/content";
import { taskKey } from "@/content";
import type { CodeTask, FindbugTask, PredictTask, Task } from "@/content/schema";
import { recordAttempt, useProgress } from "@/db/progress";
import { useWorkspace } from "@/features/workspace/store";
import { CodeEditor } from "@/editor/CodeEditor";
import { Button } from "@/ui/Button";
import { Difficulty, StatusDot, type Status } from "@/ui/Dots";
import { ChevronIcon } from "@/ui/Icon";
import { Markdown } from "@/ui/Markdown";
import { TaskFiles } from "@/ui/TaskFiles";
import { cn } from "@/lib/cn";
import { HintLadder } from "./HintLadder";

const kindLabel: Record<Task["kind"], string> = {
  code: "код",
  predict: "предскажи вывод",
  findbug: "найди баг",
};

function useTaskStatus(key: string): Status {
  const s = useProgress((st) => st.tasks[key]);
  if (s?.solved) return "done";
  if (s && s.attempts > 0) return "tried";
  return "todo";
}

export function TaskList({ lesson }: { lesson: Lesson }) {
  const solved = useProgress((s) => lesson.tasks.filter((t) => s.tasks[taskKey(lesson, t)]?.solved).length);
  return (
    <section id="tasks" className="mt-14 scroll-mt-4">
      <div className="mb-5 mt-20 flex items-baseline justify-between">
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em]">Задачи</h2>
        <span className="tnum text-[13px] text-subtle">
          решено {solved} из {lesson.tasks.length}
        </span>
      </div>
      {lesson.tasks.some((t) => t.inline) && (
        <p className="-mt-3 mb-4 text-[13px] text-subtle">
          В счёт входят и задачи «найди баг» из текста урока: {lesson.tasks.filter((t) => t.inline).length}.
        </p>
      )}
      <div className="overflow-hidden rounded-[18px] bg-surface ring-1 ring-line">
        {lesson.tasks
          .filter((t) => !t.inline)
          .map((t, i) => (
            <TaskRow key={t.id} lesson={lesson} task={t} index={i + 1} />
          ))}
      </div>
    </section>
  );
}

function TaskRow({ lesson, task, index }: { lesson: Lesson; task: Task; index: number }) {
  const key = taskKey(lesson, task);
  const status = useTaskStatus(key);
  const isActive = useWorkspace((s) => s.active?.lesson.id === lesson.id && s.active.task.id === task.id);
  const [open, setOpen] = useState(false);
  const expanded = open || isActive;

  return (
    <div id={`task-${task.id}`} className={cn("relative border-b border-line last:border-b-0", isActive && "bg-raised")}>
      <button
        onClick={() => setOpen(!expanded)}
        aria-expanded={expanded}
        className="group flex w-full items-center gap-3 px-5 py-4 text-left transition-colors duration-150 hover:bg-raised"
      >
        {isActive && <span className="absolute inset-y-0 left-0 w-1 bg-accent" />}
        <StatusDot status={status} />
        <span className="tnum w-4 text-[13px] text-subtle">{index}</span>
        <span className="min-w-0 flex-1 truncate text-[15.5px] font-medium text-fg">{task.title}</span>
        {isActive && <span className="hidden text-xs text-accent sm:inline">в редакторе</span>}
        <span className="hidden shrink-0 whitespace-nowrap text-right text-[13px] text-subtle sm:inline">{kindLabel[task.kind]}</span>
        <Difficulty value={task.difficulty} />
        <ChevronIcon
          size={12}
          className={cn("text-subtle transition-transform duration-150", expanded && "rotate-90")}
        />
      </button>
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-6 pt-1 sm:pl-[3.9rem]">
              {task.kind === "code" && <CodeTaskBody lesson={lesson} task={task} taskKeyStr={key} />}
              {task.kind === "predict" && <PredictBody lesson={lesson} task={task} taskKeyStr={key} />}
              {task.kind === "findbug" && <FindbugBody lesson={lesson} task={task} taskKeyStr={key} />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OpenInEditor({ lesson, task, label }: { lesson: Lesson; task: CodeTask | FindbugTask; label: string }) {
  const open = useWorkspace((s) => s.open);
  const isActive = useWorkspace((s) => s.active?.lesson.id === lesson.id && s.active.task.id === task.id);
  return (
    <Button size="sm" variant={isActive ? "secondary" : "primary"} onClick={() => open({ lesson, task })}>
      {isActive ? "Открыто в редакторе" : label}
    </Button>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mt-4">
      <div className="mb-2 text-xs font-medium text-subtle">{title}</div>
      {children}
    </div>
  );
}

// ---------------------------------------------------------------------------
function CodeTaskBody({ lesson, task, taskKeyStr }: { lesson: Lesson; task: CodeTask; taskKeyStr: string }) {
  return (
    <>
      <Markdown text={task.prompt} />
      <TaskFiles files={task.files} />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <OpenInEditor lesson={lesson} task={task} label="Решать в редакторе" />
        <span className="text-2xs text-subtle">
          {task.tests.length} {plural(task.tests.length, "тест", "теста", "тестов")}
          {task.tests.some((t) => t.hidden) && `, скрытых: ${task.tests.filter((t) => t.hidden).length}`}
        </span>
      </div>
      <Section title="Помощь">
        <HintLadder taskKey={taskKeyStr} lessonId={lesson.id} hints={task.hints} solution={task.solution} />
      </Section>
    </>
  );
}

// ---------------------------------------------------------------------------
const normOut = (s: string) =>
  s
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((l) => l.trimEnd())
    .join("\n")
    .replace(/\n+$/, "")
    .replace(/^\n+/, "");

function PredictBody({ lesson, task, taskKeyStr }: { lesson: Lesson; task: PredictTask; taskKeyStr: string }) {
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState<null | boolean>(null);
  const [revealed, setRevealed] = useState(false);

  const check = () => {
    const ok = normOut(answer) === normOut(task.output);
    setResult(ok);
    if (ok) setRevealed(true);
    void recordAttempt(taskKeyStr, lesson.id, ok, ok ? [] : ["predict"], task.topics);
  };

  return (
    <>
      <Markdown text={task.prompt} />
      <div className="mt-3 overflow-hidden rounded-[10px] border border-line bg-base">
        <CodeEditor value={task.code.replace(/\n$/, "")} readOnly />
      </div>
      <label className="mt-4 block text-xs font-medium text-subtle" htmlFor={`ans-${task.id}`}>
        Твой ответ: вывод построчно
      </label>
      <textarea
        id={`ans-${task.id}`}
        value={answer}
        onChange={(e) => {
          setAnswer(e.target.value);
          setResult(null);
        }}
        rows={Math.max(2, task.output.split("\n").length)}
        spellCheck={false}
        className="mt-1.5 w-full resize-y rounded-[10px] border border-line bg-base px-3 py-2 font-mono text-[12.5px] text-fg outline-none transition-colors placeholder:text-subtle focus:border-accent/60"
        placeholder="Что напечатает программа?"
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) check();
        }}
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <Button size="sm" variant="primary" onClick={check} disabled={!answer.trim() && !task.raises} kbd="Ctrl+↵">
          Проверить
        </Button>
        {result === false && !revealed && (
          <Button size="sm" variant="ghost" onClick={() => setRevealed(true)}>
            Показать ответ
          </Button>
        )}
        <Feedback ok={result} okText="Верно" badText="Не совпадает. Пройди код строка за строкой." />
      </div>
      {revealed && (
        <div className="mt-4 grid gap-3">
          <div>
            <div className="mb-1 text-xs font-medium text-subtle">Реальный вывод</div>
            <pre className="rounded-[10px] border border-line bg-base px-3 py-2 font-mono text-[12.5px] text-fg">
              {normOut(task.output) || <span className="text-subtle">(ничего)</span>}
              {task.raises && <div className="mt-1 text-err">…и дальше программа падает с ошибкой</div>}
            </pre>
          </div>
          <Markdown text={task.explanation} className="text-muted" />
        </div>
      )}
    </>
  );
}

function Feedback({ ok, okText, badText }: { ok: boolean | null; okText: string; badText: string }) {
  return (
    <AnimatePresence mode="wait">
      {ok !== null && (
        <motion.span
          key={String(ok)}
          initial={{ opacity: 0, x: -4 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          className={cn("text-[13px]", ok ? "text-ok" : "text-err")}
        >
          {ok ? okText : badText}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

// ---------------------------------------------------------------------------
export function FindbugBody({ lesson, task, taskKeyStr }: { lesson: Lesson; task: FindbugTask; taskKeyStr: string }) {
  const [picked, setPicked] = useState<number[]>([]);
  const [why, setWhy] = useState("");
  const [verdict, setVerdict] = useState<null | { ok: boolean; missing: number; extra: number }>(null);
  const [tries, setTries] = useState(0);
  const revealed = verdict?.ok || tries >= 2;

  const toggle = (line: number) => {
    if (revealed) return;
    setVerdict(null);
    setPicked((p) => (p.includes(line) ? p.filter((l) => l !== line) : [...p, line].sort((a, b) => a - b)));
  };

  const check = () => {
    const allowed = new Set([...task.bugLines, ...task.alsoOk]);
    const missing = task.bugLines.filter((l) => !picked.includes(l)).length;
    const extra = picked.filter((l) => !allowed.has(l)).length;
    setVerdict({ ok: missing === 0 && extra === 0, missing, extra });
    setTries((t) => t + 1);
  };

  let feedback = "";
  if (verdict && !verdict.ok) {
    const parts = [];
    if (verdict.missing) parts.push(`пропущено багов: ${verdict.missing}`);
    if (verdict.extra) parts.push(`лишних строк: ${verdict.extra}`);
    feedback = parts.join(", ");
  }

  return (
    <>
      <Markdown text={task.prompt} />
      <TaskFiles files={task.files} />
      <div className="mt-3 text-2xs text-subtle">
        Шаг 1. Кликни по строкам, где есть баг. Багов: {task.bugLines.length}.
      </div>
      <div className="mt-1.5 overflow-hidden rounded-[10px] border border-line bg-base">
        <CodeEditor
          value={task.code.replace(/\n$/, "")}
          readOnly
          onLineClick={toggle}
          pickedLines={revealed ? task.bugLines : picked}
          ariaLabel="Код с багом: кликни по строке"
        />
      </div>
      <label className="mt-4 block text-2xs text-subtle" htmlFor={`why-${task.id}`}>
        Шаг 2. Объясни своими словами, в чём баг и на каких данных он проявится.
      </label>
      <textarea
        id={`why-${task.id}`}
        value={why}
        onChange={(e) => setWhy(e.target.value)}
        rows={2}
        className="mt-1.5 w-full resize-y rounded-[10px] border border-line bg-base px-3 py-2 text-[13px] text-fg outline-none transition-colors placeholder:text-subtle focus:border-accent/60"
        placeholder="Например: при вводе … код выдаст …, потому что …"
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {!revealed && (
          <Button
            size="sm"
            variant="primary"
            onClick={check}
            disabled={picked.length === 0 || why.trim().length < 10}
            title={why.trim().length < 10 ? "Сначала объясни баг (хотя бы пару слов)" : undefined}
          >
            Проверить строки
          </Button>
        )}
        <Feedback ok={verdict?.ok ?? null} okText="Строки найдены верно" badText={`Не совсем: ${feedback}`} />
        {!verdict?.ok && tries >= 2 && <span className="text-[13px] text-muted">Правильные строки подсвечены.</span>}
      </div>

      {revealed && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4">
          <div className="mb-1 text-xs font-medium text-subtle">Эталонное объяснение</div>
          <div className="rounded-[10px] border border-line bg-base px-3 py-2.5">
            <Markdown text={task.explanation} className="text-muted" />
          </div>
          <div className="mt-2 text-2xs text-subtle">Сравни со своим объяснением: совпала ли причина и пример данных?</div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <OpenInEditor lesson={lesson} task={task} label="Шаг 3. Исправить в редакторе" />
            <span className="text-2xs text-subtle">исправление проверят {task.tests.length} теста</span>
          </div>
        </motion.div>
      )}

      <Section title="Помощь">
        <HintLadder
          taskKey={taskKeyStr}
          lessonId={lesson.id}
          hints={task.hints}
          solution={task.solution}
          solutionLabel="Исправленный код"
        />
      </Section>
    </>
  );
}
