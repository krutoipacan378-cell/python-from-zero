import { useEffect, useMemo, useRef, useState, type ComponentType, type ReactElement, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { getModule, neighbours, type Lesson } from "@/content";
import { missionsOf } from "@/content/missions";
import { reachCard, saveQuiz, useProgress } from "@/db/progress";
import { award, useGame } from "@/game/profile";
import { Stars } from "@/game/Stars";
import { OneQuestion } from "@/features/train/OneQuestion";
import { Button } from "@/ui/Button";
import { SnakeProgress } from "@/ui/SnakeProgress";
import { plural } from "@/lib/plural";
import { cn } from "@/lib/cn";
import { LessonContext } from "./LessonContext";
import { mdxComponents } from "./mdxComponents";
import { TaskList } from "./Tasks";

type Content = ComponentType<{ components?: Record<string, unknown> }>;
type Step = { kind: "card"; body: ReactNode } | { kind: "missions" } | { kind: "quiz" } | { kind: "tasks" };

/** The lesson text cut at its headings: one thought per card. */
function cardsOf(content: Content): ReactNode[] {
  // An MDX component without a layout has no hooks and returns a fragment with the blocks of the page.
  const page = (content as (p: object) => ReactElement<{ children: ReactNode }>)({ components: mdxComponents });
  const blocks = ([] as ReactNode[]).concat(page.props.children);
  const cards: ReactNode[][] = [[]];
  for (const b of blocks) {
    if ((b as ReactElement | null)?.type === "h2" && cards[cards.length - 1].some((x) => typeof x !== "string")) cards.push([]);
    cards[cards.length - 1].push(b);
  }
  return cards.map((c, i) => c.map((b, j) => (typeof b === "string" ? null : <Block key={`${i}-${j}`}>{b}</Block>)));
}
const Block = ({ children }: { children: ReactNode }) => <>{children}</>;

export function LessonPath({ lesson, content, atTasks, onAll }: { lesson: Lesson; content: Content; atTasks?: boolean; onAll: () => void }) {
  const missions = missionsOf(lesson.id);
  const steps = useMemo<Step[]>(() => {
    const s: Step[] = cardsOf(content).map((body) => ({ kind: "card", body }));
    if (missions.length) s.push({ kind: "missions" });
    if (lesson.quiz.length) s.push({ kind: "quiz" });
    s.push({ kind: "tasks" });
    return s;
  }, [content, lesson]); // eslint-disable-line react-hooks/exhaustive-deps
  const saved = useProgress((s) => s.lessons[lesson.id]);
  const [at, setAt] = useState(() => (atTasks ? steps.length - 1 : Math.min(saved?.card ?? 0, steps.length - 1)));
  const [dir, setDir] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const cards = steps.filter((s) => s.kind === "card").length;
  const mod = getModule(lesson.moduleId);
  const step = steps[at];

  const go = (to: number) => {
    if (to < 0 || to >= steps.length) return;
    setDir(to > at ? 1 : -1);
    setAt(to);
    top.current?.scrollIntoView({ block: "start" });
    if (to > at)
      void reachCard(lesson.id, to, to >= cards).then((first) => {
        if (first && step.kind === "card") award({ xp: 5, count: "steps", text: "", quiet: true });
      });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.ctrlKey || e.metaKey || e.altKey || t.closest("input, textarea, [contenteditable=true], [role=radiogroup]")) return;
      if (e.key === "ArrowRight" && step.kind === "card") go(at + 1);
      if (e.key === "ArrowLeft") go(at - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const nextKind = steps[at + 1]?.kind;
  const nextLabel = nextKind === "missions" ? "К миссии" : nextKind === "quiz" ? "К квизу" : nextKind === "tasks" ? "К задачам" : "Дальше";

  return (
    <div className="flex min-h-full flex-col">
      <div ref={top} className="px-4 pt-4 sm:px-8 sm:pt-6">
        <div className="flex items-start justify-between gap-4 text-[14px] text-subtle">
          <span>
            {mod?.title}, урок {(mod?.lessons.indexOf(lesson) ?? 0) + 1} из {mod?.lessons.length}
          </span>
          <button onClick={onAll} className="shrink-0 underline-offset-4 transition-colors hover:text-fg hover:underline">
            Всё сразу
          </button>
        </div>
        <h1 className={cn("font-display mt-2 text-balance font-extrabold leading-[1.08] tracking-[-0.03em]", at === 0 ? "text-[28px] sm:text-[36px]" : "text-[18px] sm:text-[20px]")}>
          {lesson.title}
        </h1>
        <div className="relative mt-4">
          <SnakeProgress value={at + 1} total={steps.length} label="Шаг урока" />
          <div className="absolute inset-0 flex">
            {steps.map((_, i) => (
              <button key={i} onClick={() => go(i)} className="flex-1" aria-label={`Шаг ${i + 1} из ${steps.length}`} aria-current={i === at ? "step" : undefined} />
            ))}
          </div>
        </div>
      </div>

      <LessonContext.Provider value={lesson}>
        <div className="flex-1 overflow-x-clip px-4 pb-10 pt-8 sm:px-8">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={at}
              initial={{ opacity: 0, x: 26 * dir }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -26 * dir }}
              transition={{ duration: 0.13 }}
            >
              {at === 0 && <p className="mb-7 max-w-[58ch] text-[18px] leading-relaxed text-muted">{lesson.summary}</p>}
              {step.kind === "card" && <div className="lesson-card prose">{step.body}</div>}
              {step.kind === "missions" && <Missions lesson={lesson} />}
              {step.kind === "quiz" && <PathQuiz lesson={lesson} onDone={() => go(at + 1)} />}
              {step.kind === "tasks" && <Finish lesson={lesson} />}
            </motion.div>
          </AnimatePresence>
        </div>
      </LessonContext.Provider>

      <div className="sticky bottom-0 z-10 flex items-center gap-3 bg-surface/95 px-4 py-3 shadow-[0_-1px_0_var(--color-line)] sm:px-8">
        {step.kind !== "tasks" && (
          <Button variant={step.kind === "card" ? "primary" : "secondary"} size="lg" onClick={() => go(at + 1)}>
            {step.kind === "quiz" ? "Пропустить квиз" : nextLabel}
          </Button>
        )}
        {at > 0 && (
          <Button variant="ghost" size="lg" className="px-4" onClick={() => go(at - 1)}>
            Назад
          </Button>
        )}
        <span className="tnum ml-auto text-[14px] text-subtle">
          {at + 1} из {steps.length}
        </span>
      </div>
    </div>
  );
}

export function Missions({ lesson }: { lesson: Lesson }) {
  const recs = useGame((s) => s.missions);
  const list = missionsOf(lesson.id);
  if (!list.length) return null;
  const next = list.find((m) => !recs[m.key]?.stars);
  return (
    <section aria-label="Миссии урока">
      <h2 className="font-display text-[26px] font-bold tracking-[-0.02em]">
        {next ? "Теперь руками" : "Миссии пройдены"}
      </h2>
      <p className="mt-2 max-w-[52ch] text-[16px] text-muted">То же самое, но кодом управляешь питоном на ферме.</p>
      <ul className="mt-6 grid gap-2">
        {list.map((m) => (
          <li key={m.key}>
            <Link
              to={`/play/${m.key}`}
              className={cn(
                "flex items-center gap-5 rounded-[16px] px-5 py-4 transition-colors",
                m === next ? "bg-accent text-accent-fg hover:bg-accent-hover" : "bg-raised hover:bg-hover",
              )}
            >
              <div className="min-w-0 flex-1">
                <div className="text-[18px] font-semibold tracking-[-0.01em]">{m.title}</div>
                <div className={cn("mt-1 text-[15px]", m === next ? "text-accent-fg/80" : "text-muted")}>{m.story}</div>
              </div>
              <Stars n={recs[m.key]?.stars ?? 0} ink={m === next} className="shrink-0" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PathQuiz({ lesson, onDone }: { lesson: Lesson; onDone: () => void }) {
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const qs = lesson.quiz;
  return (
    <div>
      <p className="tnum mb-4 text-[14px] text-subtle">
        Вопрос {at + 1} из {qs.length}
      </p>
      <OneQuestion
        key={at}
        q={qs[at]}
        last={at === qs.length - 1}
        onNext={(ok) => {
          const r = right + (ok ? 1 : 0);
          setRight(r);
          if (at < qs.length - 1) return setAt(at + 1);
          void saveQuiz(lesson.id, r, qs.length);
          onDone();
        }}
      />
    </div>
  );
}

function Finish({ lesson }: { lesson: Lesson }) {
  const navigate = useNavigate();
  const { next } = neighbours(lesson);
  const open = lesson.tasks.filter((t) => !t.inline).length;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-raised px-5 py-5">
        <div>
          <div className="text-[18px] font-semibold">Урок пройден</div>
          <p className="mt-1 max-w-[46ch] text-[15px] text-muted">
            Ниже {open} {plural(open, "задача", "задачи", "задач")}. Трёх хватит, чтобы идти дальше, к остальным можно вернуться.
          </p>
        </div>
        {next && (
          <Button variant="primary" onClick={() => navigate(`/learn/${next.moduleId}/${next.slug}`)}>
            {next.title}
          </Button>
        )}
      </div>
      <TaskList lesson={lesson} />
    </div>
  );
}
