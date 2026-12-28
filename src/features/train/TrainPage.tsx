import { Link } from "react-router-dom";
import { dueCards, useCards } from "@/db/cards";
import { useProgress } from "@/db/progress";
import { useGame } from "@/game/profile";
import { Page } from "@/app/Page";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/plural";

const GAMES = [
  {
    to: "/train/commands",
    best: "commands",
    title: "Команды",
    text: "Видишь, что нужно сделать, и печатаешь команду. Ответ принимается сразу, без кнопок.",
    time: "2 минуты",
    art: '"a,b".▮(",")',
  },
  {
    to: "/train/bugs",
    best: "bugsprint",
    title: "Где баг",
    text: "Пять кусков кода от Claude. В каждом одна сломанная строка, кликни по ней.",
    time: "4 минуты",
    art: "for i in range(1, n):",
  },
  {
    to: "/train/lightning",
    best: "lightning",
    title: "Молния",
    text: "Восемь быстрых вопросов из пройденных уроков с объяснением после каждого.",
    time: "3 минуты",
    art: "bool([]) == ?",
  },
];

export function TrainPage() {
  const best = useGame((s) => s.best);
  useCards((s) => s.recs);
  useProgress((s) => s.lessons);
  const due = dueCards().length;
  return (
    <Page width={1180}>
      <h1 className="font-display text-[34px] font-extrabold tracking-[-0.03em] sm:text-[52px]">Тренажёр</h1>
      <p className="mt-4 max-w-[52ch] text-[17px] text-muted">Короткие раунды, чтобы команды и типичные баги узнавались с одного взгляда.</p>
      <ul className="mt-10 grid gap-3 lg:grid-cols-3">
        {GAMES.map((g, i) => (
          <li key={g.to}>
            <Link
              to={g.to}
              className={cn(
                "flex h-full flex-col rounded-[22px] p-6 transition-colors duration-150 sm:p-7",
                i === 0 ? "bg-accent text-accent-fg hover:bg-accent-hover" : "bg-surface hover:bg-raised",
              )}
            >
              <code className={cn("truncate rounded-xl px-4 py-5 font-mono text-[17px]", i === 0 ? "bg-accent-fg text-accent" : "bg-base text-fg")}>{g.art}</code>
              <h2 className="font-display mt-7 text-[28px] font-bold tracking-[-0.03em]">{g.title}</h2>
              <p className={cn("mt-2 text-[16px] leading-relaxed", i === 0 ? "text-accent-fg/85" : "text-muted")}>{g.text}</p>
              <p className={cn("tnum mt-auto pt-7 text-[14px]", i === 0 ? "text-accent-fg/75" : "text-subtle")}>
                {best[g.best] ? `Рекорд ${best[g.best]}` : g.time}
              </p>
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/train/cards" className="mt-3 flex flex-wrap items-center justify-between gap-4 rounded-[22px] bg-surface p-6 transition-colors duration-150 hover:bg-raised sm:p-7">
        <div>
          <h2 className="text-[22px] font-semibold tracking-[-0.02em]">Карточки с повторением</h2>
          <p className="mt-1 max-w-[56ch] text-[16px] text-muted">Спокойный режим без счёта. Можно добавлять свои.</p>
        </div>
        <span className="tnum text-[16px] font-semibold text-accent">
          {due} {plural(due, "карточка", "карточки", "карточек")} на сегодня
        </span>
      </Link>
    </Page>
  );
}
