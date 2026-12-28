import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { allLessons, course, taskKey, totalHours } from "@/content";
import { missions } from "@/content/missions";
import { BUG_CATEGORIES, type BugCategory } from "@/content/schema";
import { db, safe, type AttemptRec } from "@/db";
import { useBugHuntStats } from "@/db/bughunt";
import { useProgress } from "@/db/progress";
import { buySkin, dayKey, levelOf, titleOf, toast, useGame } from "@/game/profile";
import { SKINS, type Skin } from "@/game/skins";
import { Quests } from "@/game/Today";
import { Button } from "@/ui/Button";
import { Page } from "@/app/Page";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/plural";

const hours = (s: number) => (s < 3600 ? `${Math.round(s / 60)} мин` : `${(s / 3600).toFixed(1).replace(".", ",")} ч`);

export function MePage() {
  const p = useGame((s) => s.p);
  const days = useGame((s) => s.days);
  const lv = levelOf(p.xp);
  const total = Object.values(days).reduce((n, d) => n + d.seconds, 0);
  return (
    <Page width={1180}>
      <section className="grid gap-3 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <div className="rounded-[24px] bg-accent p-7 text-accent-fg sm:p-10">
          <h1 className="font-display text-balance text-[clamp(32px,5.4vw,62px)] font-extrabold leading-[1.02] tracking-[-0.035em]">{titleOf(lv.level)}</h1>
          <p className="tnum mt-4 text-[18px]">
            Уровень {lv.level}, до следующего {lv.need - lv.into} опыта
          </p>
          <div className="mt-5 h-4 overflow-hidden rounded-full bg-accent-fg/15">
            <div className="h-full rounded-full bg-accent-fg" style={{ width: `${(lv.into / lv.need) * 100}%` }} />
          </div>
          <dl className="tnum mt-9 flex flex-wrap gap-x-10 gap-y-4">
            {[
              ["Дней подряд", p.streak.count],
              ["Лучшая серия", p.streak.best],
              ["Монет", p.coins],
              ["Время", `${hours(total)} из ${totalHours} ч`],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[14px] text-accent-fg/75">{k}</dt>
                <dd className="mt-0.5 text-[22px] font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-[24px] bg-surface p-6 sm:p-7">
          <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Задания на сегодня</h2>
          <Quests className="mt-4" />
          <p className="mt-4 text-[14px] text-subtle">
            Пропущенный день серию не ломает: в запасе {p.streak.freezes} {plural(p.streak.freezes, "заморозка", "заморозки", "заморозок")}. Каждые пять дней прибавляется ещё одна.
          </p>
        </div>
      </section>
      <Activity />
      <Modules />
      <Weak />
      <Shop />
    </Page>
  );
}

const STEPS = ["#242427", "#5c4a0c", "#957712", "#cfa81f", "#ffd43b"];
const LEVELS = [0, 1, 40, 100, 200];

function Activity() {
  const days = useGame((s) => s.days);
  const [tip, setTip] = useState<string | null>(null);
  const weeks = useMemo(() => {
    const end = new Date();
    const start = new Date(end);
    start.setDate(end.getDate() - ((end.getDay() + 6) % 7) - 25 * 7);
    const out: { key: string; date: Date; xp: number; seconds: number }[][] = [];
    for (let w = 0; w < 26; w++) {
      const week = [];
      for (let d = 0; d < 7; d++) {
        const date = new Date(start);
        date.setDate(start.getDate() + w * 7 + d);
        if (date > end) break;
        const rec = days[dayKey(date)];
        week.push({ key: dayKey(date), date, xp: rec?.xp ?? 0, seconds: rec?.seconds ?? 0 });
      }
      out.push(week);
    }
    return out;
  }, [days]);
  const active = Object.values(days).filter((d) => d.xp).length;
  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-[24px] font-semibold tracking-[-0.025em]">Полгода занятий</h2>
        <span className="tnum text-[14px] text-muted" aria-live="polite">
          {tip ?? `Дней с занятиями: ${active}`}
        </span>
      </div>
      <div className="mt-5 max-w-[860px] overflow-x-auto pb-2">
        <div className="flex min-w-[560px] gap-[3px]" onMouseLeave={() => setTip(null)}>
          {weeks.map((week, i) => {
            const first = week[0];
            const month = first && (i === 0 || weeks[i - 1][0].date.getMonth() !== first.date.getMonth()) ? first.date.toLocaleDateString("ru", { month: "short" }) : "";
            return (
              <div key={i} className="flex flex-1 flex-col gap-[3px]">
                <span className="h-5 overflow-visible whitespace-nowrap text-[12px] text-subtle">{month}</span>
                {week.map((d) => {
                  const text = `${d.date.toLocaleDateString("ru", { day: "numeric", month: "long" })}: ${d.xp ? `${d.xp} опыта, ${hours(d.seconds)}` : "нет занятий"}`;
                  return (
                    <span
                      key={d.key}
                      role="img"
                      aria-label={text}
                      onMouseEnter={() => setTip(text)}
                      className="aspect-square rounded-[4px] hover:outline-2 hover:outline-fg"
                      style={{ background: STEPS[LEVELS.filter((l) => d.xp >= l).length - 1] }}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1.5 text-[13px] text-subtle">
        меньше
        {STEPS.map((c) => (
          <span key={c} className="size-3 rounded-[3px]" style={{ background: c }} />
        ))}
        больше
      </div>
    </section>
  );
}

function Modules() {
  const tasks = useProgress((s) => s.tasks);
  const recs = useGame((s) => s.missions);
  return (
    <section className="mt-16">
      <h2 className="text-[24px] font-semibold tracking-[-0.025em]">Модули</h2>
      <ul className="mt-5 grid gap-x-12 gap-y-4 md:grid-cols-2">
        {course.map((m) => {
          const all = m.lessons.flatMap((l) => l.tasks.map((t) => taskKey(l, t)));
          const ms = missions.filter((x) => x.moduleId === m.id);
          const done = all.filter((k) => tasks[k]?.solved).length + ms.filter((x) => recs[x.key]?.stars).length;
          const total = all.length + ms.length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          return (
            <li key={m.id} title={`${done} из ${total} задач и миссий`}>
              <div className="flex justify-between gap-4 text-[15px]">
                <span className="truncate">{m.title}</span>
                <span className="tnum text-muted">
                  {done} из {total}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-[4px] bg-line">
                <div className="h-full rounded-r-[4px] bg-accent" style={{ width: `${pct}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** Lessons and kinds of bugs that failed most often lately. */
function Weak() {
  const [attempts, setAttempts] = useState<AttemptRec[]>([]);
  const hunts = useBugHuntStats((s) => s.results);
  useEffect(() => {
    void safe(async () => (await db()).getAll("attempts"), []).then(setAttempts);
  }, []);
  const lessons = useMemo(() => {
    const m = new Map<string, { fails: number; all: number }>();
    for (const a of attempts) {
      const r = m.get(a.lessonId) ?? { fails: 0, all: 0 };
      r.all++;
      if (!a.passed) r.fails++;
      m.set(a.lessonId, r);
    }
    return [...m]
      .filter(([, r]) => r.fails >= 2 && r.fails / r.all >= 0.4)
      .sort((a, b) => b[1].fails - a[1].fails)
      .slice(0, 5)
      .flatMap(([id, r]) => {
        const l = allLessons.find((x) => x.id === id);
        return l ? [{ l, r }] : [];
      });
  }, [attempts]);
  const bugs = useMemo(() => {
    const n = new Map<string, number>();
    for (const r of Object.values(hunts)) for (const c of r.missed) n.set(c, (n.get(c) ?? 0) + 1);
    return [...n].sort((a, b) => b[1] - a[1]).slice(0, 5);
  }, [hunts]);
  return (
    <section className="mt-16">
      <h2 className="text-[24px] font-semibold tracking-[-0.025em]">Что подтянуть</h2>
      {!lessons.length && !bugs.length ? (
        <p className="mt-3 max-w-[56ch] text-[16px] text-muted">Пока слабых мест не видно. Список соберётся сам из неудачных попыток в задачах и пропущенных багов.</p>
      ) : (
        <div className="mt-5 grid gap-8 md:grid-cols-2">
          <ul className="divide-y divide-line">
            {lessons.map(({ l, r }) => (
              <li key={l.id}>
                <Link to={`/learn/${l.moduleId}/${l.slug}`} className="flex justify-between gap-4 py-3 text-[16px] transition-colors hover:text-accent">
                  <span>{l.title}</span>
                  <span className="tnum shrink-0 text-[14px] text-subtle">
                    мимо {r.fails} из {r.all}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="divide-y divide-line">
            {bugs.map(([c, n]) => (
              <li key={c} className="flex justify-between gap-4 py-3 text-[16px]">
                <span>{BUG_CATEGORIES[c as BugCategory] ?? c}</span>
                <span className="tnum shrink-0 text-[14px] text-subtle">пропущено {n}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

function Shop() {
  const p = useGame((s) => s.p);
  return (
    <section className="mt-16">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="text-[24px] font-semibold tracking-[-0.025em]">Окраска питона</h2>
        <span className="tnum text-[15px] text-muted">
          {p.coins} {plural(p.coins, "монета", "монеты", "монет")}
        </span>
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {SKINS.map((s) => {
          const own = p.skins.includes(s.id);
          const on = p.skin === s.id;
          return (
            <li key={s.id} className={cn("rounded-[20px] bg-surface p-4", on && "ring-2 ring-accent")}>
              <SkinArt skin={s} />
              <div className="mt-4 flex items-center justify-between gap-3">
                <span className="text-[17px] font-semibold">{s.name}</span>
                <Button
                  size="sm"
                  variant={on ? "ghost" : own ? "secondary" : "primary"}
                  disabled={on || (!own && p.coins < s.price)}
                  onClick={() => {
                    if (buySkin(s.id, s.price) && !own) toast({ text: `Новая окраска: ${s.name}`, big: true });
                  }}
                >
                  {on ? "Надета" : own ? "Надеть" : `${s.price} монет`}
                </Button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function SkinArt({ skin }: { skin: Skin }) {
  const d = "M14 62 C 40 62 44 26 74 26 S 108 62 138 62 S 168 34 190 34";
  return (
    <svg viewBox="0 0 220 88" className="farm-ground w-full rounded-[13px]" aria-hidden="true">
      <path d={d} fill="none" stroke={skin.base} strokeWidth="20" strokeLinecap="round" />
      <path d={d} fill="none" stroke={skin.ring} strokeWidth="13" strokeDasharray="15 13" strokeDashoffset="-6" />
      <path d={d} fill="none" stroke={skin.saddle} strokeWidth="9" strokeDasharray="11 17" strokeDashoffset="-8" />
      <ellipse cx="192" cy="34" rx="17" ry="13" fill={skin.base} />
      <circle cx="198" cy="28" r="2.8" fill={skin.id === "terminal" ? skin.saddle : "#0a0a0a"} />
      <circle cx="198" cy="40" r="2.8" fill={skin.id === "terminal" ? skin.saddle : "#0a0a0a"} />
    </svg>
  );
}
