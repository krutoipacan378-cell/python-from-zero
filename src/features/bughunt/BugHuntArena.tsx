import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { bugHunts, DIFFICULTY_LABEL, getBugHunt } from "@/content/extra";
import { getModule } from "@/content";
import { BUG_CATEGORIES, type BugHunt } from "@/content/schema";
import { saveBugHuntResult, useBugHuntStats } from "@/db/bughunt";
import { Page } from "@/app/Page";
import { CodePanel } from "@/features/workspace/CodePanel";
import { CodeEditor } from "@/editor/CodeEditor";
import { Button } from "@/ui/Button";
import { CheckIcon, XIcon } from "@/ui/Icon";
import { Markdown } from "@/ui/Markdown";
import { TaskFiles } from "@/ui/TaskFiles";
import { cn } from "@/lib/cn";
import { BugPicker, MIN_WHY, notesComplete } from "./BugPicker";
import { eloUpdate, fmtTime, gradeFind, gradeTotal, timeLimit, type Annotation, type FinalGrade, type FindGrade } from "./scoring";

type Phase = "find" | "review" | "fix" | "done";

export function BugHuntArena() {
  const { id = "" } = useParams();
  const bh = getBugHunt(id);
  if (!bh) {
    return (
      <Page>
        <p className="text-muted">Задание не найдено.</p>
        <Link to="/bughunt" className="mt-2 inline-block text-accent hover:underline">
          К списку
        </Link>
      </Page>
    );
  }
  return <Arena key={bh.id} bh={bh} />;
}

function Arena({ bh }: { bh: BugHunt }) {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<Phase>("find");
  const [notes, setNotes] = useState<Annotation[]>([]);
  const [find, setFind] = useState<FindGrade | null>(null);
  const [code, setCode] = useState(bh.code.replace(/\n$/, ""));
  const [final, setFinal] = useState<FinalGrade | null>(null);
  const [ratingInfo, setRatingInfo] = useState<{ delta: number; first: boolean } | null>(null);
  const startedAt = useRef(Date.now());
  const [now, setNow] = useState(Date.now());
  const rating = useBugHuntStats((s) => s.rating);
  const limit = timeLimit(bh);

  useEffect(() => {
    if (phase === "done") return;
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, [phase]);

  const elapsed = Math.floor(((final ? startedAt.current + final.seconds * 1000 : now) - startedAt.current) / 1000);

  const submitFind = () => {
    setFind(gradeFind(bh, notes));
    setPhase("review");
  };

  const finish = async (fixed: boolean) => {
    const seconds = Math.floor((Date.now() - startedAt.current) / 1000);
    const g = gradeTotal(bh, find?.score ?? 0, fixed, seconds);
    setFinal(g);
    setPhase("done");
    const delta = eloUpdate(rating, bh, g.performance);
    const missed = bh.bugs.filter((_, i) => !find?.bugs[i]?.categoryOk).map((b) => b.category);
    const res = await saveBugHuntResult(bh.id, g.points, fixed, delta, missed);
    setRatingInfo({ delta, first: res.first });
  };

  const next = useMemo(() => {
    const i = bugHunts.findIndex((b) => b.id === bh.id);
    return bugHunts[(i + 1) % bugHunts.length];
  }, [bh.id]);

  const steps: Phase[] = ["find", "review", "fix", "done"];
  const stepLabel = { find: "Найди", review: "Разбор", fix: "Исправь", done: "Итог" };

  return (
    <Page width={980}>
      <div className="flex flex-wrap items-start gap-4">
        <div className="min-w-0 flex-1">
          <Link to="/bughunt" className="text-[13px] text-subtle transition-colors hover:text-fg">
            Все задания
          </Link>
          <h1 className="font-display mt-3 text-balance text-[28px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[38px]">{bh.title}</h1>
          <div className="mt-3 text-[14px] text-muted">
            После модуля «{getModule(bh.after)?.title ?? bh.after}». Сложность: {DIFFICULTY_LABEL[bh.difficulty]}. Багов:{" "}
            {bh.difficulty === 1 ? bh.bugs.length : "от 1 до 3"}
          </div>
        </div>
        <div className="text-right">
          <div className={cn("font-display tnum text-[34px] font-bold leading-none tracking-[-0.03em]", elapsed > limit && phase !== "done" ? "text-warn" : "text-fg")}>
            {fmtTime(elapsed)}
          </div>
          <div className="mt-1 text-[13px] text-subtle">цель {fmtTime(limit)}</div>
        </div>
      </div>

      <ol className="mt-6 flex gap-1" aria-label="Этапы">
        {steps.map((s, i) => {
          const cur = steps.indexOf(phase);
          return (
            <li key={s} className="flex-1">
              <div className={cn("h-2 rounded-full transition-colors duration-200", i <= cur ? "bg-accent" : "bg-line")} />
              <div className={cn("mt-2 text-[13px]", i === cur ? "text-fg" : "text-subtle")}>
                {i + 1}. {stepLabel[s]}
              </div>
            </li>
          );
        })}
      </ol>

      <section className="mt-6 rounded-[18px] bg-raised px-5 py-4">
        <div className="mb-1.5 text-[13px] text-subtle">Что просили у ИИ</div>
        <Markdown text={bh.task} />
        <TaskFiles files={bh.tests.find((t) => t.files)?.files} />
      </section>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={phase}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.16 }}
          className="mt-6"
        >
          {phase === "find" && (
            <>
              <BugPicker bh={bh} notes={notes} onChange={setNotes} />
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <Button variant="primary" onClick={submitFind} disabled={!notesComplete(notes)}>
                  Зафиксировать ответ
                </Button>
                {!notesComplete(notes) && (
                  <span className="text-[13px] text-subtle">
                    {notes.length === 0
                      ? "Отметь хотя бы одну строку"
                      : `Для каждой строки выбери тип и напиши объяснение (от ${MIN_WHY} символов)`}
                  </span>
                )}
              </div>
            </>
          )}

          {phase === "review" && find && (
            <>
              <Review bh={bh} find={find} notes={notes} />
              <div className="mt-5 flex items-center gap-3">
                <Button variant="primary" onClick={() => setPhase("fix")}>
                  Исправить код
                </Button>
                <span className="text-[13px] text-subtle">таймер идёт, исправление даёт 40% очков</span>
              </div>
            </>
          )}

          {phase === "fix" && (
            <>
              <CodePanel
                owner={`bughunt:${bh.id}`}
                code={code}
                onChange={setCode}
                tests={bh.tests}
                onReport={(rep) => {
                  if (!rep.compileError && rep.results.length > 0 && rep.results.every((x) => x.passed)) void finish(true);
                }}
              />
              <div className="mt-4 flex items-center gap-3">
                <Button variant="ghost" onClick={() => void finish(false)}>
                  Сдаться и показать исправление
                </Button>
              </div>
            </>
          )}

          {phase === "done" && final && (
            <Result
              bh={bh}
              final={final}
              ratingInfo={ratingInfo}
              onNext={() => navigate(`/bughunt/${next.id}`)}
              onRetry={() => navigate(0)}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </Page>
  );
}

function Review({ bh, find, notes }: { bh: BugHunt; find: FindGrade; notes: Annotation[] }) {
  const codeLines = bh.code.replace(/\n$/, "").split("\n");
  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <h2 className="text-[16px] font-semibold">Разбор</h2>
        <span className="font-mono text-xs text-muted">поиск: {Math.round(find.score * 100)}%</span>
      </div>
      {bh.bugs.map((b, i) => {
        const g = find.bugs[i];
        const mine = notes.find((n) => n.line === g.pickedLine);
        return (
          <div key={i} className="rounded-lg border border-line bg-surface">
            <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2.5">
              <span className={cn("grid size-4 place-items-center", g.found ? "text-ok" : "text-err")}>
                {g.found ? <CheckIcon size={13} /> : <XIcon size={12} />}
              </span>
              <span className="text-[13.5px] font-medium">
                Баг {i + 1}: строка {b.lines.join(", ")}
              </span>
              <code className="min-w-0 truncate font-mono text-[12px] text-muted">{codeLines[b.lines[0] - 1]?.trim()}</code>
              <span className="flex-1" />
              <span className={cn("text-2xs", g.found ? "text-ok" : "text-err")}>{g.found ? "найден" : "пропущен"}</span>
            </div>
            <div className="space-y-2 px-4 py-3 text-[13px]">
              <div className="text-muted">
                Тип: <span className="text-fg">{BUG_CATEGORIES[b.category]}</span>
                {g.found && (
                  <span className={cn("ml-2", g.categoryOk ? "text-ok" : "text-warn")}>
                    {g.categoryOk ? "ты назвал верно" : `ты выбрал: ${mine?.category ? BUG_CATEGORIES[mine.category] : "—"}`}
                  </span>
                )}
              </div>
              {mine?.why && (
                <div className="rounded border border-line bg-base px-3 py-2 text-muted">
                  <span className="text-xs text-subtle">твоё объяснение</span>
                  <div className="mt-0.5 text-fg">{mine.why}</div>
                </div>
              )}
              <Markdown text={b.explanation} className="text-muted" />
            </div>
          </div>
        );
      })}
      {find.wrongLines.length > 0 && (
        <div className="rounded-lg border border-line bg-surface px-4 py-3 text-[13px] text-muted">
          Строки {find.wrongLines.join(", ")} в порядке, бага там нет (−15% за каждую). Ложная тревога на ревью
          тоже стоит времени команде.
        </div>
      )}
    </div>
  );
}

function Result({
  bh,
  final,
  ratingInfo,
  onNext,
  onRetry,
}: {
  bh: BugHunt;
  final: FinalGrade;
  ratingInfo: { delta: number; first: boolean } | null;
  onNext: () => void;
  onRetry: () => void;
}) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-4">
        <Cell label="очки" value={`${final.points}/${final.maxPoints}`} strong />
        <Cell label="поиск" value={`${Math.round(final.find * 100)}%`} />
        <Cell label="исправление" value={final.fixed ? "тесты пройдены" : "нет"} tone={final.fixed ? "ok" : "err"} />
        <Cell
          label="время"
          value={`${fmtTime(final.seconds)} · ×${final.factor.toFixed(2)}`}
        />
      </div>
      <div className="mt-3 text-[13px] text-muted">
        {ratingInfo === null
          ? "Сохраняю…"
          : ratingInfo.first
            ? (
              <>
                Рейтинг:{" "}
                <span className={ratingInfo.delta >= 0 ? "text-ok" : "text-err"}>
                  {ratingInfo.delta >= 0 ? "+" : ""}
                  {ratingInfo.delta}
                </span>
              </>
            )
            : "Повторная попытка: рейтинг не меняется, лучший результат обновлён."}
      </div>
      <div className="mt-6">
        <div className="mb-2 text-xs text-subtle">Эталонное исправление</div>
        <div className="overflow-hidden rounded-md border border-line bg-surface">
          <CodeEditor value={bh.fixed.replace(/\n$/, "")} readOnly />
        </div>
      </div>
      <div className="mt-6 flex gap-3">
        <Button variant="primary" onClick={onNext}>
          Следующее задание
        </Button>
        <Button variant="secondary" onClick={onRetry}>
          Ещё раз
        </Button>
      </div>
    </div>
  );
}

function Cell({ label, value, strong, tone }: { label: string; value: string; strong?: boolean; tone?: "ok" | "err" }) {
  return (
    <div className="bg-surface px-4 py-3">
      <div className="text-xs text-subtle">{label}</div>
      <div
        className={cn(
          "mt-1 font-mono",
          strong ? "text-[20px] text-fg" : "text-[14px] text-fg",
          tone === "ok" && "text-ok",
          tone === "err" && "text-err",
        )}
      >
        {value}
      </div>
    </div>
  );
}
