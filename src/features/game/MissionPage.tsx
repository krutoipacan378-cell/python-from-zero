import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { getMission, lessonOf, missions, nextMission } from "@/content/missions";
import { linesOfCode, worldSpec, type Mission } from "@/content/missionSchema";
import { python, usePython } from "@/python/runtime";
import type { FarmResult } from "@/python/types";
import { CodeEditor } from "@/editor/CodeEditor";
import { TopBar } from "@/app/TopBar";
import { FarmView } from "@/game/FarmView";
import { FARM_COMMANDS } from "@/game/commands";
import { award, saveMission, useGame } from "@/game/profile";
import { play } from "@/game/sound";
import { Stars } from "@/game/Stars";
import { Button } from "@/ui/Button";
import { CheckIcon, PlayIcon, ResetIcon, StopIcon } from "@/ui/Icon";
import { Markdown } from "@/ui/Markdown";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/plural";

export function MissionPage() {
  const { moduleId = "", missionId = "" } = useParams();
  const m = getMission(`${moduleId}/${missionId}`);
  if (!m)
    return (
      <div className="flex h-full flex-col">
        <TopBar />
        <div className="grid flex-1 place-items-center">
          <Link to="/play" className="text-[16px] underline underline-offset-4">
            Такой миссии нет. К списку миссий
          </Link>
        </div>
      </div>
    );
  return <Game key={m.key} m={m} />;
}

const SPEEDS = [1, 2, 4];
const blankRun = { events: [], goals: [], ok: false } as unknown as FarmResult;

function Game({ m }: { m: Mission }) {
  const navigate = useNavigate();
  const rec = useGame((s) => s.missions[m.key]);
  const loaded = useGame((s) => s.loaded);
  const status = usePython((s) => s.status);
  const [code, setCode] = useState(m.starter);
  const [field, setField] = useState(0);
  const [preview, setPreview] = useState<Record<number, FarmResult>>({});
  const [run, setRun] = useState<{ field: number; result: FarmResult; ok: boolean; code: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [hints, setHints] = useState(0);
  const [solution, setSolution] = useState(false);
  const [won, setWon] = useState<number | null>(null);
  const [closed, setClosed] = useState(false);
  const usedSolution = useRef(false);
  const settled = useRef(false);

  // Restore the last program.
  const restored = useRef(false);
  useEffect(() => {
    if (!loaded || restored.current) return;
    restored.current = true;
    if (rec?.code) setCode(rec.code);
  }, [loaded, rec]);

  const shown = run && run.field === field ? run.result : (preview[field] ?? null);
  const events = run && run.field === field ? run.result.events : (blankRun.events as FarmResult["events"]);

  // The empty field before the first run comes from Python too.
  useEffect(() => {
    if (status !== "ready" || preview[field] || busy) return;
    void python.farm("", JSON.stringify(worldSpec(m, field))).then((r) => setPreview((p) => ({ ...p, [field]: r })));
  }, [status, field, preview, m, busy]);

  const start = useCallback(async () => {
    if (python.busy) return;
    setBusy(true);
    setWon(null);
    setClosed(false);
    settled.current = false;
    void saveMission(m.key, { code, tries: (useGame.getState().missions[m.key]?.tries ?? 0) + 1 });
    let pick = 0;
    let first: FarmResult | null = null;
    let bad: FarmResult | null = null;
    for (let i = 0; i < m.worlds.length; i++) {
      const r = await python.farm(code, JSON.stringify(worldSpec(m, i)));
      if (i === 0) first = r;
      if (!r.ok) {
        pick = i;
        bad = r;
        break;
      }
    }
    setBusy(false);
    setField(pick);
    setRun({ field: pick, result: bad ?? first!, ok: !bad, code });
    setAt(0);
    setPlaying(true);
  }, [code, m]);

  const done = !!run && run.field === field && at >= run.result.events.length;
  // The run has been shown to the end: count the result once.
  useEffect(() => {
    if (!done || !run || settled.current) return;
    settled.current = true;
    setPlaying(false);
    if (!run.ok) {
      play("bad");
      return;
    }
    const stars = 1 + (usedSolution.current ? 0 : 1) + (linesOfCode(run.code) <= m.par && !usedSolution.current ? 1 : 0);
    void saveMission(m.key, { code: run.code, stars }).then((prev) => {
      const gained = Math.max(0, stars - prev.stars);
      award({
        xp: gained ? (prev.stars ? 0 : 20) + gained * 10 : 3,
        coins: gained * 4 || undefined,
        count: "missions",
        text: gained ? "Миссия пройдена" : "Повторение",
      });
    });
    play("win");
    setWon(stars);
  }, [done, run, m]);

  const vars = useMemo(() => {
    const v: Record<string, string> = {};
    for (let i = 0; i < at; i++) for (const [k, x] of Object.entries(events[i]?.v ?? {})) {
      if (x === null) delete v[k];
      else v[k] = x;
    }
    return Object.entries(v);
  }, [events, at]);
  const changed = at > 0 ? Object.keys(events[at - 1]?.v ?? {}) : [];

  const next = nextMission(m);
  const lesson = lessonOf(m);
  const stale = !!run && run.code !== code;
  const err = done && run ? run.result.error : null;
  const goals = (done && run ? run.result.goals : preview[field]?.goals) ?? [];
  const activeLine = run && !stale && at > 0 && !(done && !err) ? (events[Math.min(at, events.length) - 1]?.l ?? null) : null;
  const waiting = status === "loading" || status === "restarting";

  return (
    <div className="flex h-full flex-col">
      <TopBar>
        <div className="hidden truncate text-[13px] text-subtle md:block">
          Миссия {missions.indexOf(m) + 1} из {missions.length}
        </div>
      </TopBar>
      <main className="min-h-0 flex-1 overflow-y-auto lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-2 lg:overflow-hidden lg:px-2 lg:pb-2">
        {/* The field */}
        <section aria-label="Поле" className="relative flex h-[46svh] min-h-[300px] flex-col lg:h-full lg:min-h-0">
          <FarmView
            init={shown?.init ?? null}
            events={events}
            at={run && run.field === field ? at : 0}
            playing={playing}
            speed={speed}
            onAt={setAt}
            className="farm-ground min-h-0 flex-1 rounded-[16px]"
          />
          {!shown && (
            <div className="absolute inset-0 grid place-items-center text-[14px] text-subtle">
              {waiting ? "Питон просыпается, это несколько секунд" : "Рисую поле"}
            </div>
          )}

          {m.worlds.length > 1 && (
            <div className="absolute left-3 top-3 flex gap-1" role="group" aria-label="Поля">
              {m.worlds.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setField(i);
                    setPlaying(false);
                  }}
                  aria-pressed={field === i}
                  className={cn(
                    "h-8 rounded-lg px-3 text-[13px] font-medium transition-colors",
                    field === i ? "bg-fg text-accent-fg" : "bg-raised/90 text-muted hover:text-fg",
                  )}
                >
                  Поле {i + 1}
                </button>
              ))}
            </div>
          )}

          {vars.length > 0 && (
            <dl className="pointer-events-none absolute right-3 top-3 hidden max-w-[46%] flex-col items-end gap-1 font-mono text-[13px] sm:flex">
              {vars.slice(-7).map(([k, v]) => (
                <div key={k} className={cn("flex max-w-full gap-2 rounded-md bg-raised/90 px-2.5 py-1 transition-colors duration-150", changed.includes(k) && "bg-accent text-accent-fg")}>
                  <dt className={changed.includes(k) ? "" : "text-subtle"}>{k}</dt>
                  <dd className="truncate">{v}</dd>
                </div>
              ))}
            </dl>
          )}

          <AnimatePresence>
            {won !== null && !closed && (
              <Win stars={won} m={m} lines={linesOfCode(run!.code)} next={next} lesson={lesson} onClose={() => setClosed(true)} />
            )}
          </AnimatePresence>

          {/* Timeline */}
          <div className="flex h-14 shrink-0 items-center gap-2 px-3">
            <Button
              size="sm"
              variant="ghost"
              aria-label="Шаг назад"
              disabled={!run || at === 0}
              onClick={() => (setPlaying(false), setAt((a) => Math.max(0, a - 1)))}
            >
              Назад
            </Button>
            <Button
              size="sm"
              variant="secondary"
              disabled={!run || run.field !== field || events.length === 0}
              onClick={() => {
                if (playing) return setPlaying(false);
                if (at >= events.length) setAt(0);
                setPlaying(true);
              }}
              icon={playing ? <StopIcon size={12} /> : <PlayIcon size={12} />}
            >
              {playing ? "Пауза" : done ? "Ещё раз" : "Смотреть"}
            </Button>
            <Button size="sm" variant="ghost" disabled={!run || at >= events.length} onClick={() => (setPlaying(false), setAt((a) => a + 1))}>
              Шаг
            </Button>
            <input
              type="range"
              min={0}
              max={events.length || 1}
              value={Math.min(at, events.length)}
              onChange={(e) => (setPlaying(false), setAt(Number(e.target.value)))}
              disabled={!run || events.length === 0}
              aria-label="Перемотка программы"
              className="farm-range min-w-0 flex-1"
            />
            <button
              onClick={() => setSpeed((s) => SPEEDS[(SPEEDS.indexOf(s) + 1) % SPEEDS.length])}
              className="tnum h-8 rounded-lg px-2.5 text-[13px] font-semibold text-muted transition-colors hover:bg-hover hover:text-fg"
              aria-label={`Скорость ${speed}, сменить`}
            >
              x{speed}
            </button>
          </div>
        </section>

        {/* Task and code */}
        <section aria-label="Задание" className="panel flex min-h-0 flex-col rounded-[16px] lg:h-full lg:overflow-hidden">
          <div className="shrink-0 px-5 pb-4 pt-5 lg:max-h-[46%] lg:overflow-y-auto">
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display text-balance text-[22px] font-bold leading-tight tracking-[-0.02em]">{m.title}</h1>
              <Stars n={rec?.stars ?? 0} className="mt-1 shrink-0" />
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">{m.story}</p>
            <Markdown text={m.task} className="mt-2 text-[15px]" />
            <ul className="mt-4 space-y-1.5 text-[14px]">
              {goals.map((g, i) => (
                <li key={i} className={cn("flex items-start gap-2.5", done && (g.done ? "text-ok" : "text-err"))}>
                  <span className={cn("mt-[3px] grid size-4 shrink-0 place-items-center rounded-[5px]", done && g.done ? "bg-ok text-base" : "ring-1 ring-inset ring-line-strong")}>
                    {done && g.done && <CheckIcon size={12} />}
                  </span>
                  {g.text}
                </li>
              ))}
            </ul>
            <Commands names={m.api} />
          </div>

          <div className="h-[340px] shrink-0 overflow-hidden bg-[#0c0c0d] lg:h-auto lg:min-h-0 lg:flex-1">
            <CodeEditor
              value={code}
              onChange={setCode}
              onRun={start}
              onCheck={start}
              activeLine={err ? null : activeLine}
              error={err?.line && !stale ? { line: err.line, message: `${err.type}: ${err.message}` } : null}
              fill
              ariaLabel="Программа для Питона"
            />
          </div>

          <div aria-live="polite" className="shrink-0">
            {done && run && !run.ok && <Failure r={run.result} m={m} field={run.field} />}
          </div>

          <div className="shrink-0 px-4 py-3">
            <AnimatePresence initial={false}>
              {hints > 0 && (
                <motion.ol initial={{ height: 0 }} animate={{ height: "auto" }} className="space-y-1.5 overflow-hidden text-[14px] text-muted">
                  {m.hints.slice(0, hints).map((h, i) => (
                    <li key={i} className="rounded-lg bg-raised px-3 py-2">
                      <Markdown inline text={h} />
                    </li>
                  ))}
                </motion.ol>
              )}
            </AnimatePresence>
            {solution && (
              <pre className="mt-2 max-h-52 overflow-auto rounded-lg bg-base p-3 font-mono text-[13px] leading-relaxed text-muted">{m.solution}</pre>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {busy ? (
                <Button variant="danger" onClick={() => python.stop()} icon={<StopIcon size={12} />}>
                  Стоп
                </Button>
              ) : (
                <Button variant="primary" onClick={start} disabled={waiting} icon={<PlayIcon size={12} />} kbd="Ctrl+↵">
                  Запустить
                </Button>
              )}
              {hints < m.hints.length ? (
                <Button variant="ghost" onClick={() => (setHints(hints + 1), void saveMission(m.key, { hints: hints + 1 }))}>
                  {hints ? "Ещё подсказка" : "Подсказка"}
                </Button>
              ) : (
                <Button
                  variant="ghost"
                  disabled={!rec?.tries}
                  title={rec?.tries ? undefined : "Сначала запусти свой вариант"}
                  onClick={() => {
                    usedSolution.current = true;
                    setSolution((s) => !s);
                  }}
                >
                  {solution ? "Скрыть решение" : "Показать решение"}
                </Button>
              )}
              <div className="flex-1" />
              {rec?.stars && next ? (
                <Button variant="secondary" onClick={() => navigate(`/play/${next.key}`)}>
                  Следующая
                </Button>
              ) : null}
              {code !== m.starter && (
                <Button variant="ghost" className="px-2.5" aria-label="Вернуть исходный код" title="Вернуть исходный код" onClick={() => setCode(m.starter)} icon={<ResetIcon size={14} />} />
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function Commands({ names }: { names: string[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const c = open ? FARM_COMMANDS[open] : null;
  return (
    <div className="mt-4">
      <div className="flex flex-wrap gap-1.5">
        {names.map((n) => {
          const known = !!FARM_COMMANDS[n];
          return known ? (
            <button
              key={n}
              onClick={() => setOpen(open === n ? null : n)}
              aria-expanded={open === n}
              className={cn(
                "h-8 rounded-lg px-2.5 font-mono text-[13px] transition-colors",
                open === n ? "bg-accent text-accent-fg" : "bg-hover text-fg hover:bg-[#333336]",
              )}
            >
              {n}
            </button>
          ) : (
            <span key={n} className="flex h-8 items-center px-1.5 font-mono text-[13px] text-subtle">
              {n}
            </span>
          );
        })}
      </div>
      {c && (
        <p className="mt-2.5 text-[14px] text-muted">
          <code className="mr-2 font-mono text-[13px] text-accent">{c.call}</code>
          {c.what}
        </p>
      )}
    </div>
  );
}

function Failure({ r, m, field }: { r: FarmResult; m: Mission; field: number }) {
  let title = "Пока не всё";
  let text = "Отмотай полоску под полем и посмотри, на каком шаге всё пошло не так.";
  if (r.timedOut || (r.interrupted && r.killed)) {
    title = "Программа зависла";
    text = "Цикл крутится без конца, и Питон ничего не делает. Проверь условие выхода.";
  } else if (r.interrupted) {
    title = "Остановлено";
    text = "";
  } else if (r.tooLong) {
    title = "Слишком много действий";
    text = "Питон ходит и ходит. Похоже, цикл не заканчивается или действий гораздо больше, чем нужно.";
  } else if (r.error) {
    title = `Строка ${r.error.line ?? "?"}: ${r.error.type}`;
    text = r.error.message + (r.error.hint ? `. ${r.error.hint}` : "");
  } else if (r.events.length === 0) {
    title = "Питон не сдвинулся с места";
    text = "Программа выполнилась, но не дала ни одной команды.";
  }
  return (
    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="border-t border-line px-5 py-3 text-[14px]">
      <div className="font-semibold text-err">{title}</div>
      {text && <p className="mt-0.5 break-words text-muted">{text}</p>}
      {m.worlds.length > 1 && field > 0 && (
        <p className="mt-1 text-fg">
          На {field === 1 ? "первом поле" : "предыдущих полях"} всё сработало, а на поле {field + 1} нет. Программа должна подходить к любому.
        </p>
      )}
    </motion.div>
  );
}

function Win({
  stars,
  m,
  lines,
  next,
  lesson,
  onClose,
}: {
  stars: number;
  m: Mission;
  lines: number;
  next?: Mission;
  lesson: ReturnType<typeof lessonOf>;
  onClose: () => void;
}) {
  const navigate = useNavigate();
  const sameLesson = next && next.moduleId === m.moduleId && next.lesson === m.lesson;
  const tip =
    stars === 3
      ? "Коротко и без подсмотренного решения."
      : lines > m.par
        ? `Сейчас ${lines} ${plural(lines, "строка", "строки", "строк")}. Третья звезда за ${m.par}.`
        : "Ещё звёзды за решение без подсмотренного ответа.";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
      className="absolute inset-x-3 bottom-[68px] mx-auto max-w-[520px] rounded-[18px] bg-accent p-5 text-accent-fg sm:p-6"
      role="status"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-display text-[24px] font-extrabold tracking-[-0.03em]">Готово</h2>
        <Stars n={stars} big ink />
      </div>
      <p className="mt-2 text-[15px]">{tip}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {next && sameLesson ? (
          <Button variant="ink" autoFocus onClick={() => navigate(`/play/${next.key}`)}>
            Следующая миссия
          </Button>
        ) : lesson ? (
          <Button variant="ink" autoFocus onClick={() => navigate(`/learn/${lesson.moduleId}/${lesson.slug}`)}>
            К уроку
          </Button>
        ) : null}
        {next && !sameLesson && (
          <Button variant="onAccent" onClick={() => navigate(`/play/${next.key}`)}>
            Следующая миссия
          </Button>
        )}
        <Button variant="onAccent" onClick={onClose}>
          Остаться
        </Button>
      </div>
    </motion.div>
  );
}
