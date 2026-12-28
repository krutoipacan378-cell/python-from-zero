import { create } from "zustand";
import { db, safe, type DayRec } from "@/db";
import { play } from "./sound";

/** Points, coins, levels, daily quests and the streak. Everything the learner earns goes through award(). */

export type Counter = "missions" | "cards" | "bugs" | "tasks" | "steps" | "quiz";

export interface MissionRec {
  id: string;
  /** 0 = tried, 1..3 = done. */
  stars: number;
  tries: number;
  hints: number;
  code: string;
  at: number;
}

interface ProfileRec {
  id: "profile";
  xp: number;
  coins: number;
  skin: string;
  skins: string[];
  streak: { count: number; best: number; last: string; freezes: number };
  day: { date: string; counts: Partial<Record<Counter, number>>; paid: string[] };
}

export interface Toast {
  id: number;
  xp?: number;
  coins?: number;
  text: string;
  big?: boolean;
}

interface State {
  loaded: boolean;
  p: ProfileRec;
  missions: Record<string, MissionRec>;
  best: Record<string, number>;
  days: Record<string, DayRec>;
  toasts: Toast[];
}

export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const blank = (): ProfileRec => ({
  id: "profile",
  xp: 0,
  coins: 0,
  skin: "royal",
  skins: ["royal"],
  streak: { count: 0, best: 0, last: "", freezes: 1 },
  day: { date: dayKey(), counts: {}, paid: [] },
});

export const useGame = create<State>(() => ({ loaded: false, p: blank(), missions: {}, best: {}, days: {}, toasts: [] }));

export async function loadGame() {
  const [all, days] = await Promise.all([
    safe(async () => (await db()).getAll("game"), []),
    safe(async () => (await db()).getAll("studySessions"), []),
  ]);
  const missions: Record<string, MissionRec> = {};
  const best: Record<string, number> = {};
  let p = blank();
  for (const r of all) {
    if (r.id === "profile") p = { ...p, ...(r as unknown as ProfileRec) };
    else if (r.id.startsWith("m:")) missions[r.id.slice(2)] = r as unknown as MissionRec;
    else if (r.id.startsWith("a:")) best[r.id.slice(2)] = r.score as number;
  }
  useGame.setState({ loaded: true, p: today(p), missions, best, days: Object.fromEntries(days.map((d) => [d.day, d])) });
}

const today = (p: ProfileRec): ProfileRec => (p.day.date === dayKey() ? p : { ...p, day: { date: dayKey(), counts: {}, paid: [] } });

const saveProfile = (p: ProfileRec) => safe(async () => (await db()).put("game", p as never), undefined);
const saveDay = (d: DayRec) => safe(async () => (await db()).put("studySessions", d), undefined);

// ---------------------------------------------------------------- levels
export function levelOf(xp: number) {
  let level = 1;
  let need = 100;
  let left = xp;
  while (left >= need) {
    left -= need;
    level++;
    need = 60 + level * 40;
  }
  return { level, into: left, need };
}

const TITLES = [
  "Яйцо",
  "Змеёныш",
  "Ползун",
  "Охотник на баги",
  "Гроза циклов",
  "Укротитель функций",
  "Читатель трейсбеков",
  "Ревьюер",
  "Гроза Claude",
  "Мастер хакатона",
];
export const titleOf = (level: number) => TITLES[Math.min(TITLES.length - 1, Math.floor((level - 1) / 2))];

// ---------------------------------------------------------------- quests
export interface Quest {
  id: Counter;
  text: string;
  goal: number;
  coins: number;
}
const POOL: Quest[] = [
  { id: "missions", text: "Пройди миссию на ферме", goal: 1, coins: 10 },
  { id: "cards", text: "Вспомни 10 команд", goal: 10, coins: 10 },
  { id: "bugs", text: "Найди 3 бага", goal: 3, coins: 15 },
  { id: "tasks", text: "Реши 2 задачи", goal: 2, coins: 15 },
  { id: "steps", text: "Пройди 3 карточки урока", goal: 3, coins: 10 },
  { id: "quiz", text: "Ответь верно на 5 вопросов", goal: 5, coins: 10 },
];
/** Three quests a day, the same all day long; a mission is always one of them. */
export function questsFor(date: string): Quest[] {
  const n = [...date].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 9973, 7);
  const rest = POOL.slice(1);
  const a = n % rest.length;
  const b = (a + 1 + (Math.floor(n / 7) % (rest.length - 1))) % rest.length;
  return [POOL[0], rest[a], rest[b]];
}

// ---------------------------------------------------------------- award
let toastId = 0;
export function toast(t: Omit<Toast, "id">) {
  const item = { ...t, id: ++toastId };
  useGame.setState((s) => ({ toasts: [...s.toasts.slice(-2), item] }));
  setTimeout(() => useGame.setState((s) => ({ toasts: s.toasts.filter((x) => x.id !== item.id) })), t.big ? 3600 : 2200);
}

const daysBetween = (a: string, b: string) => Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);

/** Give points for something done. `count` moves the daily quests. */
export function award(a: { xp?: number; coins?: number; count?: Counter; n?: number; text: string; quiet?: boolean }) {
  const st = useGame.getState();
  const p = structuredClone(today(st.p));
  const xp = Math.round(a.xp ?? 0);
  let coins = a.coins ?? 0;
  const before = levelOf(p.xp).level;
  p.xp += xp;
  if (a.count) p.day.counts[a.count] = (p.day.counts[a.count] ?? 0) + (a.n ?? 1);

  const extra: Omit<Toast, "id">[] = [];
  for (const q of questsFor(p.day.date)) {
    if (p.day.paid.includes(q.id) || (p.day.counts[q.id] ?? 0) < q.goal) continue;
    p.day.paid.push(q.id);
    coins += q.coins;
    extra.push({ text: `Задание дня: ${q.text.toLowerCase()}`, coins: q.coins });
  }
  if (p.day.paid.length >= 3 && !p.day.paid.includes("all")) {
    p.day.paid.push("all");
    coins += 30;
    extra.push({ text: "Все задания дня", coins: 30, big: true });
  }

  const now = p.day.date;
  if (xp > 0 && p.streak.last !== now) {
    // Days off are covered by "freezes": a missed day must not erase the work before it.
    const missed = p.streak.last ? Math.max(0, daysBetween(p.streak.last, now) - 1) : 0;
    if (missed <= p.streak.freezes) {
      p.streak.freezes -= missed;
      p.streak.count += 1;
    } else p.streak.count = 1;
    p.streak.best = Math.max(p.streak.best, p.streak.count);
    p.streak.last = now;
    if (p.streak.count % 5 === 0) p.streak.freezes = Math.min(3, p.streak.freezes + 1);
    if (p.streak.count > 1) extra.push({ text: `${p.streak.count} дней подряд` });
  }
  p.coins += coins;

  const day: DayRec = { ...(st.days[now] ?? { day: now, seconds: 0 }) };
  day.xp = (day.xp ?? 0) + xp;
  useGame.setState({ p, days: { ...st.days, [now]: day } });
  void saveProfile(p);
  void saveDay(day);

  if (!a.quiet) toast({ xp: xp || undefined, coins: a.coins, text: a.text });
  extra.forEach((t, i) => setTimeout(() => toast(t), 500 * (i + 1)));
  const after = levelOf(p.xp).level;
  if (after > before) {
    setTimeout(() => {
      play("level");
      toast({ text: `Уровень ${after}: ${titleOf(after)}`, big: true });
    }, 700);
  }
}

// ---------------------------------------------------------------- missions and arcade
export async function saveMission(key: string, patch: Partial<MissionRec>) {
  const prev = useGame.getState().missions[key] ?? { id: `m:${key}`, stars: 0, tries: 0, hints: 0, code: "", at: 0 };
  const rec: MissionRec = { ...prev, ...patch, stars: Math.max(prev.stars, patch.stars ?? 0), at: Date.now() };
  useGame.setState((s) => ({ missions: { ...s.missions, [key]: rec } }));
  await safe(async () => (await db()).put("game", rec as never), undefined);
  return prev;
}

export async function saveBest(mode: string, score: number) {
  const prev = useGame.getState().best[mode] ?? 0;
  if (score <= prev) return false;
  useGame.setState((s) => ({ best: { ...s.best, [mode]: score } }));
  await safe(async () => (await db()).put("game", { id: `a:${mode}`, score } as never), undefined);
  return true;
}

export function buySkin(id: string, price: number) {
  const p = structuredClone(useGame.getState().p);
  if (!p.skins.includes(id)) {
    if (p.coins < price) return false;
    p.coins -= price;
    p.skins.push(id);
  }
  p.skin = id;
  useGame.setState({ p });
  void saveProfile(p);
  return true;
}

// ---------------------------------------------------------------- study time
/** Counts seconds only while the page is visible and the learner did something in the last two minutes. */
export function trackTime() {
  let active = Date.now();
  const poke = () => (active = Date.now());
  for (const e of ["pointerdown", "keydown", "wheel"]) window.addEventListener(e, poke, { passive: true });
  const TICK = 15;
  setInterval(() => {
    if (document.visibilityState !== "visible" || Date.now() - active > 120_000) return;
    const { days } = useGame.getState();
    const key = dayKey();
    const day: DayRec = { ...(days[key] ?? { day: key, seconds: 0 }) };
    day.seconds += TICK;
    useGame.setState({ days: { ...days, [key]: day } });
    void saveDay(day);
  }, TICK * 1000);
}
