import { parse } from "yaml";
import raw from "/content/reference.yaml?raw";

/** The cheat sheet: also the deck for the memory game and the flashcards. */
export interface RefItem {
  id: string;
  group: string;
  /** "02-basics/02-strings" */
  lesson: string;
  code: string;
  what: string;
  /** The word to recall; it occurs in `example`. */
  ask: string;
  example: string;
  result: string;
}
interface Group {
  group: string;
  lesson: string;
  items: [string, string, string, string, string][];
}

export const referenceGroups = parse(raw) as Group[];
export const reference: RefItem[] = referenceGroups.flatMap((g) =>
  g.items.map(([code, what, ask, example, result]) => ({
    id: `${g.group}:${code}`,
    group: g.group,
    lesson: g.lesson,
    code,
    what,
    ask: String(ask),
    example,
    result,
  })),
);

/** The example with the asked word cut out. */
export function cloze(r: RefItem): [before: string, after: string] {
  const word = /^\w+$/.test(r.ask) ? new RegExp(`(?<![\\w])${r.ask}(?![\\w])`) : null;
  const at = word ? r.example.search(word) : r.example.indexOf(r.ask);
  return [r.example.slice(0, at), r.example.slice(at + r.ask.length)];
}
