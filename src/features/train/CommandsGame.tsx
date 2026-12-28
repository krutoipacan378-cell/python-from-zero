import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cloze, reference, type RefItem } from "@/content/reference";
import { dueCards, grade, reachedLessons, useCards } from "@/db/cards";
import { award, saveBest } from "@/game/profile";
import { play } from "@/game/sound";
import { highlight } from "@/lib/pyHighlight";
import { shuffle } from "@/lib/shuffle";
import { cn } from "@/lib/cn";
import { Button } from "@/ui/Button";
import { Round, RoundEnd } from "./Round";

const SIZE = 10;

function pick(): RefItem[] {
  const byId = new Map(reference.map((r) => [r.id, r]));
  const due = dueCards(SIZE).flatMap((id) => byId.get(id) ?? []);
  const reached = reachedLessons();
  const rest = shuffle(reference.filter((r) => reached.has(r.lesson) && !due.includes(r)));
  return shuffle([...due, ...rest].slice(0, SIZE));
}

/** Type the missing command. The answer is accepted the moment it is right: no button. */
export function CommandsGame() {
  const loaded = useCards((s) => s.loaded);
  const [round, setRound] = useState(0);
  const deck = useMemo(() => (loaded ? pick() : []), [loaded, round]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!deck.length) return null;
  return <Play key={round} deck={deck} onAgain={() => setRound((r) => r + 1)} />;
}

function Play({ deck, onAgain }: { deck: RefItem[]; onAgain: () => void }) {
  const [queue, setQueue] = useState(deck);
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);
  const [right, setRight] = useState(false);
  const [combo, setCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [missed, setMissed] = useState<RefItem[]>([]);
  const [record, setRecord] = useState(false);
  const started = useRef(performance.now());
  const input = useRef<HTMLInputElement>(null);
  const card = queue[0];
  const solved = deck.length - new Set(queue.map((q) => q.id)).size;

  useEffect(() => {
    started.current = performance.now();
    input.current?.focus();
  }, [card]);

  const type = (v: string) => {
    if (right) return;
    setText(v);
    if (v.trim() !== card.ask) return;
    setRight(true);
    play("good");
    const fast = performance.now() - started.current < 7000;
    const again = missed.includes(card);
    if (!open && !again) {
      const c = combo + 1;
      setCombo(c);
      setScore((s) => s + 10 + Math.min(c, 5) * 2 + (fast ? 5 : 0));
      void grade(card.id, fast ? 5 : 4);
    }
    award({ xp: open ? 1 : 3, count: "cards", text: "", quiet: true });
    setTimeout(() => {
      setText("");
      setOpen(false);
      setRight(false);
      setQueue((q) => (open ? [...q.slice(1), card] : q.slice(1)));
    }, 750);
  };

  const reveal = () => {
    setOpen(true);
    setCombo(0);
    setText("");
    if (!missed.includes(card)) {
      setMissed((m) => [...m, card]);
      void grade(card.id, 1);
    }
    input.current?.focus();
  };

  useEffect(() => {
    if (card) return;
    play("win");
    void saveBest("commands", score).then(setRecord);
  }, [card]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!card)
    return (
      <Round title="Команды" done={deck.length} total={deck.length}>
        <RoundEnd
          mode="commands"
          score={score}
          unit="очков"
          record={record}
          onAgain={onAgain}
          text={missed.length ? "Эти команды ты подсмотрел. Они вернутся сегодня ещё раз:" : "Все команды вспомнились с первого раза."}
        >
          {missed.length > 0 && (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {missed.map((m) => (
                <li key={m.id} className="rounded-lg bg-accent-fg/10 px-3 py-2">
                  <code className="font-mono text-[14px] font-semibold">{m.code}</code>
                  <div className="text-[14px]">{m.what}</div>
                </li>
              ))}
            </ul>
          )}
        </RoundEnd>
      </Round>
    );

  const [before, after] = cloze(card);
  const lines = before.split("\n");
  const tail = after.split("\n");
  return (
    <Round title="Команды" done={solved} total={deck.length} aside={<span className="tnum">{combo > 1 ? `подряд ${combo}` : `${score} очков`}</span>}>
      <AnimatePresence mode="wait">
        <motion.div key={card.id + queue.length} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.14 }}>
          <h2 className="font-display max-w-[24ch] text-balance text-[clamp(26px,4.6vw,44px)] font-bold leading-[1.12] tracking-[-0.03em]">{card.what}</h2>
          <div className="mt-8 overflow-x-auto rounded-[16px] bg-[#0c0c0d] px-5 py-5 font-mono text-[17px] leading-[2] ring-1 ring-line sm:text-[20px]">
            {lines.slice(0, -1).map((l, i) => (
              <div key={i} className="whitespace-pre">{highlight(l) || " "}</div>
            ))}
            <div className="flex items-center whitespace-pre">
              {highlight(lines[lines.length - 1])}
              <input
                ref={input}
                value={text}
                onChange={(e) => type(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !open) reveal();
                }}
                style={{ width: `${Math.max(3, card.ask.length + 1)}ch` }}
                placeholder={open ? card.ask : ""}
                autoCapitalize="off"
                autoCorrect="off"
                autoComplete="off"
                spellCheck={false}
                aria-label="Пропущенная команда"
                className={cn(
                  "mx-0.5 h-10 rounded-lg text-center font-semibold outline-none transition-colors",
                  right ? "bg-ok text-base" : "bg-hover text-accent ring-2 ring-accent placeholder:text-subtle",
                )}
              />
              {highlight(tail[0])}
            </div>
            {tail.slice(1).map((l, i) => (
              <div key={i} className="whitespace-pre">{highlight(l) || " "}</div>
            ))}
            <div className="mt-2 whitespace-pre-wrap border-t border-line pt-2 text-[0.85em] text-muted">{card.result}</div>
          </div>
          <div className="mt-5 flex min-h-10 items-center gap-4">
            {open ? (
              <p className="text-[15px] text-muted">
                Напечатай <code className="font-mono font-semibold text-accent">{card.ask}</code> сам: так пальцы запомнят быстрее.
              </p>
            ) : (
              <Button variant="secondary" onClick={reveal} kbd="↵">
                Не помню
              </Button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </Round>
  );
}
