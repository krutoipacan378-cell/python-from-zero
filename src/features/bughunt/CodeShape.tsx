import { useMemo } from "react";
import { cn } from "@/lib/cn";

const KEYWORDS = new Set(
  "def class if elif else for in while return try except finally raise with as import from not and or is lambda yield pass break continue None True False".split(" "),
);
const ROWS = 11;
const COLS = 46;
const W = 6;
const H = 13;

type Seg = { x: number; y: number; w: number; tone: "word" | "key" | "str" };

/** The silhouette of a real program: every bar is a word of the code, blurred just enough not to spoil the task. */
export function CodeShape({ code, className }: { code: string; className?: string }) {
  const segs = useMemo(() => {
    const out: Seg[] = [];
    const lines = code.replace(/\n$/, "").split("\n").slice(0, ROWS);
    lines.forEach((line, y) => {
      for (const m of line.matchAll(/f?"[^"]*"|f?'[^']*'|\w+/g)) {
        const x = m.index;
        if (x >= COLS) break;
        const tone = /["']/.test(m[0]) ? "str" : KEYWORDS.has(m[0]) ? "key" : "word";
        out.push({ x, y, w: Math.min(m[0].length, COLS - x), tone });
      }
    });
    return out;
  }, [code]);

  return (
    <svg
      viewBox={`0 0 ${COLS * W} ${ROWS * H}`}
      preserveAspectRatio="xMinYMin meet"
      aria-hidden="true"
      className={cn("block w-full", className)}
    >
      {segs.map((s, i) => (
        <rect
          key={i}
          x={s.x * W}
          y={s.y * H + 3}
          width={Math.max(W, s.w * W - 2)}
          height={7}
          rx={3.5}
          className={s.tone === "key" ? "fill-[#6b6b6b]" : s.tone === "str" ? "fill-[#4a4a4a]" : "fill-[#363636]"}
        />
      ))}
    </svg>
  );
}
