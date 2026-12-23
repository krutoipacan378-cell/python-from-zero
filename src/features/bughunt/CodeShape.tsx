import { useMemo } from "react";
import { cn } from "@/lib/cn";
import { tokens, type Tone } from "@/lib/pyHighlight";

const ROWS = 11;
const COLS = 46;
const W = 6;
const H = 13;

type Seg = { x: number; y: number; w: number; tone: Tone };

const FILL: Record<Tone, string> = {
  key: "fill-[#e27676]",
  fn: "fill-[#6f9ddb]",
  str: "fill-[#84ad6c]",
  num: "fill-[#ffd43b]",
  note: "fill-[#4a4a4e]",
  word: "fill-[#5c5c61]",
  sign: "fill-none",
};

/** The silhouette of a real program: every bar is a word of the code, blurred just enough not to spoil the task. */
export function CodeShape({ code, className }: { code: string; className?: string }) {
  const segs = useMemo(() => {
    const out: Seg[] = [];
    const lines = code.replace(/\n$/, "").split("\n").slice(0, ROWS);
    lines.forEach((line, y) => {
      for (const t of tokens(line)) {
        if (t.at >= COLS) break;
        if (t.tone === "sign") continue;
        out.push({ x: t.at, y, w: Math.min(t.text.length, COLS - t.at), tone: t.tone });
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
          className={FILL[s.tone]}
        />
      ))}
    </svg>
  );
}
