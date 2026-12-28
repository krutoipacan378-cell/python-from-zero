import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { reference } from "@/content/reference";
import { addCard, dueCards, grade, removeCard, schedule, useCards } from "@/db/cards";
import { award } from "@/game/profile";
import { highlight } from "@/lib/pyHighlight";
import { plural } from "@/lib/plural";
import { Button } from "@/ui/Button";
import { Page } from "@/app/Page";

const byId = new Map(reference.map((r) => [r.id, r]));
const GRADES: [quality: number, label: string][] = [
  [1, "Забыл"],
  [3, "С трудом"],
  [4, "Вспомнил"],
  [5, "Легко"],
];
const inDays = (d: number) => (d < 1 ? "через 10 минут" : `через ${d} ${plural(d, "день", "дня", "дней")}`);

export function Flashcards() {
  const recs = useCards((s) => s.recs);
  const loaded = useCards((s) => s.loaded);
  const [skipped, setSkipped] = useState(0);
  const [open, setOpen] = useState(false);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const due = useMemo(() => (loaded ? dueCards() : []), [loaded, recs]); // eslint-disable-line react-hooks/exhaustive-deps
  const id = due[0];
  const ref = id ? byId.get(id) : undefined;
  const own = id ? recs[id]?.own : undefined;
  const mine = Object.values(recs).filter((r) => r.own);

  const rate = (q: number) => {
    void grade(id, q);
    award({ xp: 2, count: "cards", text: "", quiet: true });
    setOpen(false);
    setSkipped((s) => s + 1);
  };

  return (
    <Page width={860}>
      <h1 className="font-display text-[34px] font-extrabold tracking-[-0.03em] sm:text-[44px]">Карточки</h1>
      <p className="mt-3 max-w-[60ch] text-[16px] text-muted">
        Карточка возвращается ровно тогда, когда ты начинаешь её забывать. Сейчас к повторению{" "}
        <span className="tnum font-semibold text-fg">{due.length}</span>.
      </p>
      <div className="mt-8 min-h-[330px]">
        <AnimatePresence mode="wait">
          {id ? (
            <motion.div key={`${id}-${skipped}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.13 }} className="panel rounded-[22px] p-7 sm:p-10">
              <div className="font-display text-balance text-[26px] font-bold leading-tight tracking-[-0.02em] sm:text-[34px]">{ref?.what ?? own?.front}</div>
              {open ? (
                <div className="mt-6">
                  {ref ? (
                    <>
                      <code className="font-mono text-[22px] font-semibold text-accent">{ref.code}</code>
                      <pre className="mt-4 overflow-x-auto rounded-xl bg-[#0c0c0d] p-4 font-mono text-[14px] leading-relaxed">
                        {ref.example.split("\n").map((l, i) => (
                          <div key={i}>{highlight(l)}</div>
                        ))}
                        <div className="mt-2 text-muted">{ref.result}</div>
                      </pre>
                    </>
                  ) : (
                    <p className="whitespace-pre-wrap text-[18px]">{own?.back}</p>
                  )}
                  <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {GRADES.map(([q, label]) => (
                      <button key={q} onClick={() => rate(q)} className="rounded-xl bg-hover px-3 py-3 text-left transition-colors hover:bg-[#333336]">
                        <div className="text-[15px] font-semibold">{label}</div>
                        <div className="text-[13px] text-subtle">{inDays(schedule(recs[id], id, q).interval)}</div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <Button variant="primary" size="lg" className="mt-8" autoFocus onClick={() => setOpen(true)}>
                  Показать ответ
                </Button>
              )}
            </motion.div>
          ) : (
            <div className="panel rounded-[22px] p-10 text-[17px] text-muted">На сегодня всё повторено. Новые карточки появятся вместе с новыми уроками.</div>
          )}
        </AnimatePresence>
      </div>

      <h2 className="mt-14 text-[22px] font-semibold tracking-[-0.02em]">Своя карточка</h2>
      <form
        className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
        onSubmit={(e) => {
          e.preventDefault();
          if (!front.trim() || !back.trim()) return;
          void addCard(front.trim(), back.trim());
          setFront("");
          setBack("");
        }}
      >
        <input value={front} onChange={(e) => setFront(e.target.value)} placeholder="Вопрос" aria-label="Вопрос" className="field" />
        <input value={back} onChange={(e) => setBack(e.target.value)} placeholder="Ответ" aria-label="Ответ" className="field" />
        <Button type="submit" variant="secondary" disabled={!front.trim() || !back.trim()}>
          Добавить
        </Button>
      </form>
      {mine.length > 0 && (
        <ul className="mt-5 divide-y divide-line">
          {mine.map((m) => (
            <li key={m.id} className="flex items-center gap-4 py-2.5 text-[15px]">
              <span className="min-w-0 flex-1 truncate">{m.own!.front}</span>
              <span className="min-w-0 flex-1 truncate text-muted">{m.own!.back}</span>
              <Button size="sm" variant="ghost" onClick={() => void removeCard(m.id)}>
                Удалить
              </Button>
            </li>
          ))}
        </ul>
      )}
    </Page>
  );
}
