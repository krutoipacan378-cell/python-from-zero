import { Button } from "@/ui/Button";
import { useModuleLock } from "@/features/exam/gating";
import { LockIcon } from "@/ui/Icon";
import { useEffect, useRef, useState, type ComponentType } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Panel, PanelGroup, PanelResizeHandle } from "react-resizable-panels";
import { getLesson, getModule, neighbours, type Lesson } from "@/content";
import { visitLesson } from "@/db/progress";
import { TopBar } from "@/app/TopBar";
import { CourseTree } from "@/features/course/CourseTree";
import { useLessonStats } from "@/features/course/lessonStats";
import { Workspace } from "@/features/workspace/Workspace";
import { useWorkspace } from "@/features/workspace/store";
import { useMedia } from "@/lib/useMedia";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/plural";
import { Spinner } from "@/ui/Spinner";
import { SnakeProgress } from "@/ui/SnakeProgress";
import { ModuleArt } from "@/ui/ModuleArt";
import { mdxComponents } from "./mdxComponents";
import { useSettings } from "@/lib/settings";
import { useProgress } from "@/db/progress";
import { LessonPath, Missions } from "./LessonPath";
import { TaskList } from "./Tasks";
import { Quiz } from "./Quiz";
import { LessonContext } from "./LessonContext";

export function LessonPage() {
  const { moduleId = "", lessonSlug = "" } = useParams();
  const lesson = getLesson(moduleId, lessonSlug);
  const desktop = useMedia("(min-width: 1024px)");
  const [drawer, setDrawer] = useState(false);
  /** Grows when a link leads straight to a task: the lesson then opens at its task list. */
  const [jump, setJump] = useState(0);
  const pane = useWorkspace((s) => s.mobilePane);
  const setPane = useWorkspace((s) => s.setMobilePane);
  const [params, setParams] = useSearchParams();
  const openTask = useWorkspace((s) => s.open);
  const blocker = useModuleLock()(moduleId);

  useEffect(() => {
    if (lesson) void visitLesson(lesson.id);
  }, [lesson]);

  // ?task=<id> from the command palette: open it and scroll to it.
  useEffect(() => {
    const id = params.get("task");
    if (!lesson || !id) return;
    const task = lesson.tasks.find((t) => t.id === id);
    if (task && (task.kind === "code" || task.kind === "findbug")) openTask({ lesson, task });
    if (task) setPane("lesson");
    setJump((j) => j + 1);
    setTimeout(() => document.getElementById(`task-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 700);
    params.delete("task");
    setParams(params, { replace: true });
  }, [lesson, params, setParams, openTask, setPane]);

  if (!lesson) {
    return (
      <div className="flex h-full flex-col">
        <TopBar />
        <div className="grid flex-1 place-items-center text-center">
          <div>
            <div className="text-[15px] text-fg">Урок не найден</div>
            <Link to="/" className="mt-2 inline-block text-[13px] text-accent hover:underline">
              К обзору курса
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (blocker) {
    const bm = getModule(blocker);
    return (
      <div className="flex h-full flex-col">
        <TopBar />
        <div className="grid flex-1 place-items-center px-6 text-center">
          <div className="max-w-[46ch]">
            <LockIcon size={18} className="mx-auto text-subtle" />
            <div className="mt-3 text-[16px] font-medium text-fg">Модуль закрыт</div>
            <p className="mt-2 text-[13.5px] text-muted">
              Сначала сдай экзамен модуля «{bm?.title ?? blocker}» на 70%. Порядок можно отключить в настройках.
            </p>
            <div className="mt-5 flex justify-center gap-3">
              <Link to={`/exam/${blocker}`}>
                <Button variant="primary">К экзамену</Button>
              </Link>
              <Link to="/settings">
                <Button variant="secondary">Настройки</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const crumbs = (
    <div className="hidden min-w-0 items-center gap-1.5 truncate text-[12.5px] text-subtle md:flex">
      <span className="truncate">{getModule(lesson.moduleId)?.title}</span>
      <span className="text-line-strong">/</span>
      <span className="truncate text-muted">{lesson.title}</span>
    </div>
  );

  if (desktop) {
    return (
      <div className="flex h-full flex-col">
        <TopBar>{crumbs}</TopBar>
        <PanelGroup direction="horizontal" autoSaveId="pfz-learn-h" className="min-h-0 flex-1 px-2 pb-2">
          <Panel defaultSize={19} minSize={14} maxSize={28} className="min-h-0">
            <div className="h-full overflow-y-auto">
              <CourseTree />
            </div>
          </Panel>
          <PanelResizeHandle />
          <Panel defaultSize={44} minSize={28} className="panel min-h-0 rounded-[16px]">
            <LessonScroll lesson={lesson} jump={jump} />
          </Panel>
          <PanelResizeHandle />
          <Panel defaultSize={37} minSize={24} className="panel min-h-0 rounded-[16px]">
            <Workspace />
          </Panel>
        </PanelGroup>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <TopBar onMenu={() => setDrawer(true)} />
      <div className="flex h-10 shrink-0 border-b border-line" role="tablist">
        {(["lesson", "code"] as const).map((p) => (
          <button
            key={p}
            role="tab"
            aria-selected={pane === p}
            onClick={() => setPane(p)}
            className={cn(
              "relative flex-1 text-[13px] transition-colors",
              pane === p ? "text-fg" : "text-subtle",
            )}
          >
            {p === "lesson" ? "Урок" : "Код"}
            {pane === p && <motion.span layoutId="m-tab" className="absolute inset-x-6 bottom-0 h-px bg-accent" />}
          </button>
        ))}
      </div>
      <div className="min-h-0 flex-1">
        {pane === "lesson" ? <LessonScroll lesson={lesson} jump={jump} /> : <Workspace />}
      </div>
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-black/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawer(false)}
            />
            <motion.aside
              className="fixed inset-y-0 left-0 z-50 w-[300px] max-w-[85vw] overflow-y-auto border-r border-line bg-base"
              initial={{ x: -320 }}
              animate={{ x: 0 }}
              exit={{ x: -320 }}
              transition={{ type: "spring", stiffness: 500, damping: 45 }}
            >
              <CourseTree onNavigate={() => setDrawer(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function formatMinutes(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (!h) return `${m} мин`;
  return m ? `${h} ч ${m} мин` : `${h} ч`;
}

function LessonScroll({ lesson, jump }: { lesson: Lesson; jump: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [Content, setContent] = useState<ComponentType<{ components?: Record<string, unknown> }> | null>(null);
  const stats = useLessonStats(lesson);
  const byCards = useSettings((s) => s.lessonCards);
  const setSetting = useSettings((s) => s.set);
  const loaded = useProgress((s) => s.loaded);
  const { prev, next } = neighbours(lesson);
  const mod = getModule(lesson.moduleId);
  const lessonIndex = mod ? mod.lessons.findIndex((l) => l.id === lesson.id) : 0;

  useEffect(() => {
    let alive = true;
    setContent(null);
    ref.current?.scrollTo({ top: 0 });
    void lesson.load().then((m) => alive && setContent(() => m.default));
    return () => {
      alive = false;
    };
  }, [lesson]);

  if (byCards && Content && loaded)
    return (
      <div ref={ref} className="@container h-full overflow-y-auto">
        <LessonPath key={`${lesson.id}-${jump}`} atTasks={jump > 0} lesson={lesson} content={Content} onAll={() => setSetting({ lessonCards: false })} />
      </div>
    );

  return (
    <div ref={ref} className="h-full overflow-y-auto">
      <article className="@container mx-auto max-w-[800px] px-4 pb-24 pt-4 sm:px-8 sm:pt-8">
        <header className="mb-12">
          <div className="overflow-hidden rounded-[18px] bg-accent text-accent-fg">
            <div className="grid items-stretch @[440px]:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              <div className="flex flex-col p-6 @[440px]:p-7">
                <div className="text-[14px] font-medium text-accent-fg/75">
                  {mod?.title}, урок {lessonIndex + 1} из {mod?.lessons.length}
                </div>
                <h1 className="font-display mt-auto pt-5 text-balance hyphens-auto text-[25px] font-extrabold leading-[1.08] tracking-[-0.03em] @[440px]:pt-14 @[620px]:text-[32px]">
                  {lesson.title}
                </h1>
              </div>
              <div className="art-ground m-2 mt-0 hidden items-center rounded-[12px] px-3 py-6 @[440px]:mt-2 @[440px]:ml-0 @[440px]:flex">
                <ModuleArt order={mod?.order ?? 1} />
              </div>
            </div>
          </div>
          <p className="mt-7 max-w-[58ch] text-[18px] leading-relaxed text-[#dbd9d3]">{lesson.summary}</p>
          <Button variant="secondary" size="sm" className="mt-5" onClick={() => setSetting({ lessonCards: true })}>
            По одной карточке
          </Button>
          <SnakeProgress value={stats.solved} total={stats.total} label="Решено задач" className="mt-7" />
          <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-[14px]">
            <div>
              <dt className="text-subtle">Время</dt>
              <dd className="tnum mt-0.5 text-fg">{formatMinutes(lesson.minutes)}</dd>
            </div>
            <div>
              <dt className="text-subtle">Задачи</dt>
              <dd className="tnum mt-0.5">
                <a href="#tasks" className="text-fg transition-colors hover:text-accent">
                  {stats.solved} из {stats.total}
                </a>
              </dd>
            </div>
            {lesson.quiz.length > 0 && (
              <div>
                <dt className="text-subtle">Квиз</dt>
                <dd className="tnum mt-0.5">
                  <a href="#quiz" className="text-fg transition-colors hover:text-accent">
                    {stats.quiz ? `${stats.quiz.correct} из ${stats.quiz.total}` : `${lesson.quiz.length} ${plural(lesson.quiz.length, "вопрос", "вопроса", "вопросов")}`}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </header>

        {Content ? (
          <motion.div className="prose" initial={false} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
            <LessonContext.Provider value={lesson}>
              <Content components={mdxComponents} />
            </LessonContext.Provider>
          </motion.div>
        ) : (
          <div className="flex items-center gap-2 py-10 text-[13px] text-subtle">
            <Spinner /> Загружаю урок…
          </div>
        )}

        {Content && (
          <>
            <div className="mt-16">
              <Missions lesson={lesson} />
            </div>
            <TaskList lesson={lesson} />
            <Quiz lesson={lesson} />
          </>
        )}

        <nav className="mt-20 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link
              to={`/learn/${prev.moduleId}/${prev.slug}`}
              className="rounded-[16px] bg-hover px-5 py-4 transition-colors duration-150 hover:bg-[#303033]"
            >
              <div className="text-[13px] text-subtle">Назад</div>
              <div className="mt-1 text-[17px] font-semibold leading-snug text-fg">{prev.title}</div>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              to={`/learn/${next.moduleId}/${next.slug}`}
              className="rounded-[16px] bg-accent px-5 py-4 text-accent-fg transition-colors duration-150 hover:bg-accent-hover"
            >
              <div className="text-[13px] text-accent-fg/70">Дальше</div>
              <div className="mt-1 text-[17px] font-semibold leading-snug">{next.title}</div>
            </Link>
          ) : (
            <div className="rounded-[16px] bg-raised px-5 py-4">
              <div className="text-xs text-subtle">Дальше</div>
              <div className="mt-0.5 text-[15px] text-subtle">следующий модуль готовится</div>
            </div>
          )}
        </nav>
      </article>
    </div>
  );
}
