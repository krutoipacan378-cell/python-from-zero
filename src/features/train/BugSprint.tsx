import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { allLessons, course } from "@/content";
import { bugHunts } from "@/content/extra";
import { reachedLessons } from "@/db/cards";
import { useProgress } from "@/db/progress";
import { award, saveBest } from "@/game/profile";
import { play } from "@/game/sound";
import { highlight } from "@/lib/pyHighlight";
import { shuffle } from "@/lib/shuffle";
import { cn } from "@/lib/cn";
import { Button } from "@/ui/Button";
import { Markdown } from "@/ui/Markdown";
import { Round, RoundEnd } from "./Round";

const SIZE = 5;
const MAX_LINES = 22;

interface Puzzle {
  id: string;
  asked: string;
  code: string;
  lines: number[];
  near: number[];
  why: string;
}

function pool(): Puzzle[] {
  const reached = reachedLessons();
  const mods = new Set([...reached].map((l) => l.split("/")[0]));
  const short = (code: string) => code.trimEnd().split("\n").length <= MAX_LINES;
  const tasks = allLessons
    .filter((l) => reached.has(l.id))
    .flatMap((l) => l.tasks.flatMap((t) => (t.kind === "findbug" && t.bugLines.length === 1 && short(t.code) ? [{ id: `${l.id}/${t.id}`, asked: t.prompt, code: t.code, lines: t.bugLines, near: t.alsoOk, why: t.explanation }] : [])));
  const hunts = bugHunts
    .filter((b) => b.bugs.length === 1 && short(b.code) && mods.has(b.after))
    .map((b) => ({ id: b.id, asked: b.task, code: b.code, lines: b.bugs[0].lines, near: [], why: b.bugs[0].explanation }));
  return [...tasks, ...hunts];
}

/** Click the broken line. Two tries, then the answer with the reason. */
export function BugSprint() {
  const loaded = useProgress((s) => s.loaded);
  const [round, setRound] = useState(0);
  const set = useMemo(() => (loaded && course.length ? shuffle(pool()).slice(0, SIZE) : []), [loaded, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const [at, setAt] = useState(0);
  const [score, setScore] = useState(0);
  const [record, setRecord] = useState(false);
  const over = set.length > 0 && at >= set.length;
  useEffect(() => {
    if (over) void saveBest("bugsprint", score).then(setRecord);
  }, [over]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!set.length) return null;
  return (
    <Round title="Где баг" done={at} total={set.length} aside={<span className="tnum">{score} очков</span>}>
      {over ? (
        <RoundEnd
          mode="bugsprint"
          score={score}
          unit="очков"
          record={record}
          text="Первый клик в точку даёт 20 очков, второй 8. Полный разбор с исправлением ждёт в Bug Hunt."
          onAgain={() => {
            setAt(0);
            setScore(0);
            setRecord(false);
            setRound((r) => r + 1);
          }}
        />
      ) : (
        <AnimatePresence mode="wait">
          <One key={set[at].id} p={set[at]} last={at === set.length - 1} onScore={(n) => setScore((s) => s + n)} onNext={() => setAt(at + 1)} />
        </AnimatePresence>
      )}
    </Round>
  );
}

function One({ p, onScore, onNext, last }: { p: Puzzle; onScore: (n: number) => void; onNext: () => void; last: boolean }) {
  const [wrong, setWrong] = useState<number[]>([]);
  const [found, setFound] = useState(false);
  const shown = found || wrong.length >= 2;
  const click = (n: number) => {
    if (shown || wrong.includes(n)) return;
    if (p.lines.includes(n) || p.near.includes(n)) {
      setFound(true);
      play("good");
      onScore(wrong.length ? 8 : 20);
      award({ xp: wrong.length ? 3 : 6, count: "bugs", text: "", quiet: true });
    } else {
      setWrong((w) => [...w, n]);
      play("bad");
    }
  };
  return (
    <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.14 }}>
      <Markdown text={p.asked} className="text-[16px] text-muted" />
      <p className="mt-2 text-[17px] font-medium">Кликни по строке с багом</p>
      <div className="mt-4 overflow-x-auto rounded-[16px] bg-[#0c0c0d] py-3 font-mono text-[14px] ring-1 ring-line sm:text-[15px]">
        {p.code.trimEnd().split("\n").map((line, i) => {
          const n = i + 1;
          const hit = shown && p.lines.includes(n);
          return (
            <button
              key={n}
              onClick={() => click(n)}
              disabled={shown || !line.trim()}
              className={cn(
                "flex min-h-8 w-full min-w-max items-center whitespace-pre pr-5 text-left transition-colors duration-75",
                !shown && line.trim() && "hover:bg-hover",
                wrong.includes(n) && "bg-err/12 line-through decoration-err/60",
                hit && "bg-accent/20 shadow-[inset_4px_0_0_var(--color-accent)]",
              )}
              aria-label={`Строка ${n}: ${line}`}
            >
              <span className="tnum mr-4 w-10 shrink-0 text-right text-[12px] text-subtle">{n}</span>
              <span>{highlight(line)}</span>
            </button>
          );
        })}
      </div>
      {!shown && wrong.length === 1 && <p className="mt-4 text-[15px] text-err">Здесь всё в порядке. Ещё одна попытка.</p>}
      {shown && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-5" role="status">
          <p className={cn("text-[17px] font-semibold", found ? "text-ok" : "text-err")}>{found ? "Точно" : `Баг был в строке ${p.lines[0]}`}</p>
          <Markdown text={p.why} className="mt-2 text-[15px]" />
          <Button variant="primary" className="mt-5" autoFocus onClick={onNext}>
            {last ? "Закончить" : "Следующий код"}
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}
