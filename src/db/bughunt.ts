import { create } from "zustand";
import { getBugHunt } from "@/content/extra";
import { award } from "@/game/profile";
import { db, safe } from "./index";

export interface BugHuntRec {
  id: string;
  attempts: number;
  best: number;
  solved: boolean;
  firstAt: number;
  /** Categories missed or misnamed: feeds "weak topics" on the dashboard. */
  missed: string[];
}
interface RatingRec {
  id: "__rating";
  rating: number;
  history: { at: number; task: string; delta: number }[];
}

interface State {
  results: Record<string, BugHuntRec>;
  rating: number;
  history: RatingRec["history"];
}

export const START_RATING = 1000;
export const useBugHuntStats = create<State>(() => ({ results: {}, rating: START_RATING, history: [] }));

export async function loadBugHunt() {
  const all = await safe(async () => (await db()).getAll("bughunt"), []);
  const results: Record<string, BugHuntRec> = {};
  let rating = START_RATING;
  let history: RatingRec["history"] = [];
  for (const r of all) {
    if (r.id === "__rating") {
      rating = (r as unknown as RatingRec).rating;
      history = (r as unknown as RatingRec).history;
    } else results[r.id] = r as unknown as BugHuntRec;
  }
  useBugHuntStats.setState({ results, rating, history });
}

/** Save a finished attempt. Rating changes only on the first completed attempt of a task. */
export async function saveBugHuntResult(id: string, points: number, solved: boolean, ratingDelta: number, missed: string[]) {
  const st = useBugHuntStats.getState();
  const prev = st.results[id];
  const first = !prev;
  const rec: BugHuntRec = {
    id,
    attempts: (prev?.attempts ?? 0) + 1,
    best: Math.max(prev?.best ?? 0, points),
    solved: (prev?.solved ?? false) || solved,
    firstAt: prev?.firstAt ?? Date.now(),
    missed: [...new Set([...(prev?.missed ?? []), ...missed])],
  };
  if (solved && !prev?.solved) {
    const d = getBugHunt(id)?.difficulty ?? 1;
    award({ xp: 15 * d, coins: 4 * d, count: "bugs", text: "Баги найдены и исправлены" });
  }
  const rating = first ? st.rating + ratingDelta : st.rating;
  const history = first ? [...st.history, { at: Date.now(), task: id, delta: ratingDelta }] : st.history;
  useBugHuntStats.setState({ results: { ...st.results, [id]: rec }, rating, history });
  await safe(async () => {
    const d = await db();
    await d.put("bughunt", rec as never);
    await d.put("bughunt", { id: "__rating", rating, history } as never);
  }, undefined);
  return { first, rating };
}
