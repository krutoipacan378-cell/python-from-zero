import { create } from "zustand";
import { reference } from "@/content/reference";
import { allLessons } from "@/content";
import { db, safe } from "./index";
import { useProgress } from "./progress";

/** Flashcards with SM-2 scheduling. The cheat sheet is the built-in deck; own cards carry their text. */
export interface CardRec {
  id: string;
  ease: number;
  /** Days until the next review. */
  interval: number;
  reps: number;
  lapses: number;
  due: number;
  own?: { front: string; back: string };
}

export const useCards = create<{ loaded: boolean; recs: Record<string, CardRec> }>(() => ({ loaded: false, recs: {} }));

export async function loadCards() {
  const all = await safe(async () => (await db()).getAll("flashcards"), []);
  useCards.setState({ loaded: true, recs: Object.fromEntries(all.map((r) => [r.id, r as unknown as CardRec])) });
}

const DAY = 86_400_000;
const put = async (rec: CardRec) => {
  useCards.setState((s) => ({ recs: { ...s.recs, [rec.id]: rec } }));
  await safe(async () => (await db()).put("flashcards", rec as never), undefined);
};

/** SM-2: quality 0..5; below 3 the card starts over. */
export function schedule(prev: CardRec | undefined, id: string, quality: number, now = Date.now()): CardRec {
  const c = prev ?? { id, ease: 2.5, interval: 0, reps: 0, lapses: 0, due: now };
  const ease = Math.max(1.3, c.ease + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (quality < 3) return { ...c, ease, reps: 0, interval: 0, lapses: c.lapses + 1, due: now + 10 * 60_000 };
  const interval = c.reps === 0 ? 1 : c.reps === 1 ? 6 : Math.round(c.interval * ease);
  return { ...c, ease, reps: c.reps + 1, interval, due: now + interval * DAY };
}

export const grade = (id: string, quality: number) => put(schedule(useCards.getState().recs[id], id, quality));

export const addCard = (front: string, back: string) =>
  put({ id: `own:${Date.now()}`, ease: 2.5, interval: 0, reps: 0, lapses: 0, due: Date.now(), own: { front, back } });

export async function removeCard(id: string) {
  useCards.setState((s) => {
    const recs = { ...s.recs };
    delete recs[id];
    return { recs };
  });
  await safe(async () => (await db()).delete("flashcards", id), undefined);
}

/** Lessons whose commands may come up: everything up to the furthest one opened. */
export function reachedLessons(): Set<string> {
  const visited = useProgress.getState().lessons;
  let last = 1;
  allLessons.forEach((l, i) => {
    if (visited[l.id]) last = Math.max(last, i);
  });
  return new Set(allLessons.slice(0, last + 1).map((l) => l.id));
}

/** Cards to review now: due ones first, then new ones from the reached lessons. */
export function dueCards(limit = Infinity): string[] {
  const { recs } = useCards.getState();
  const now = Date.now();
  const reached = reachedLessons();
  const known = new Set(reference.map((r) => r.id));
  const due = Object.values(recs)
    .filter((r) => r.due <= now && (r.own || known.has(r.id)))
    .sort((a, b) => a.due - b.due)
    .map((r) => r.id);
  const fresh = reference.filter((r) => !recs[r.id] && reached.has(r.lesson)).map((r) => r.id);
  return [...due, ...fresh].slice(0, limit);
}
