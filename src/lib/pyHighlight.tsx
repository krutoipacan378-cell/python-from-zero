import type { ReactNode } from "react";

const KEYWORDS = new Set(
  "def class if elif else for in while return try except finally raise with as import from not and or is lambda yield pass break continue None True False".split(" "),
);
const BUILTINS = new Set("print len range int str float list dict set sum min max sorted open input enumerate zip round abs any all map filter isinstance".split(" "));

export type Tone = "key" | "fn" | "str" | "num" | "note" | "word" | "sign";

export const TONE_TEXT: Record<Tone, string> = {
  key: "text-[#ff8b8b]",
  fn: "text-[#8cb8ff]",
  str: "text-[#a6d189]",
  num: "text-[#ffd43b]",
  note: "text-[#85837c]",
  word: "text-[#e9e7e1]",
  sign: "text-[#9a9a9a]",
};

/** A tiny Python tokenizer: enough for previews, without loading the editor. */
export function tokens(line: string): { text: string; at: number; tone: Tone }[] {
  const out: { text: string; at: number; tone: Tone }[] = [];
  const re = /#.*|[rfb]?"[^"]*"|[rfb]?'[^']*'|[A-Za-zА-Яа-яЁё_]\w*|\d[\d_.]*|\s+|[^\s\w]/g;
  let prev = "";
  for (const m of line.matchAll(re)) {
    const text = m[0];
    let tone: Tone = "sign";
    if (!text.trim()) tone = "sign";
    else if (text.startsWith("#")) tone = "note";
    else if (/["']/.test(text)) tone = "str";
    else if (/^\d/.test(text)) tone = "num";
    else if (KEYWORDS.has(text)) tone = "key";
    else if (prev === "def" || prev === "class" || BUILTINS.has(text)) tone = "fn";
    else if (/^[^\W\d]/u.test(text) || /^[А-Яа-яЁё]/.test(text)) tone = "word";
    out.push({ text, at: m.index, tone });
    if (text.trim()) prev = text;
  }
  return out;
}

export function highlight(line: string): ReactNode {
  return tokens(line).map((t, i) => (
    <span key={i} className={TONE_TEXT[t.tone]}>
      {t.text}
    </span>
  ));
}
