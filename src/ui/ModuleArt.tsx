import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * One small diagram per module, drawn from what the module really teaches.
 * Everything is built from the same keycaps as the hero keyboard, in syntax colours.
 */

const Y = "#ffd43b";
const R = "#ff6464";
const G = "#7bd88f";
const B = "#7db4ff";
const W = "#f0ede4";
const L = "#4a4a4e"; // lines
const M = "#8f8d87"; // quiet text
const INK = "#150f00";

/** A keycap: a face on a darker body, like the ones in the hero. */
function Key({
  x,
  y,
  w = 34,
  h = 34,
  c = "#333336",
  t,
  ink,
  size = 14,
  className,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  c?: string;
  t?: string;
  ink?: string;
  size?: number;
  className?: string;
}) {
  const dark = c === "#333336" || c === "#262628";
  return (
    <g className={className}>
      <rect x={x} y={y + 5} width={w} height={h} rx={8} fill={c} />
      <rect x={x} y={y + 5} width={w} height={h} rx={8} fill="#000" opacity={0.42} />
      <rect x={x} y={y} width={w} height={h} rx={8} fill={c} />
      <rect x={x + 0.5} y={y + 0.5} width={w - 1} height={h - 1} rx={7.5} fill="none" stroke="#fff" strokeOpacity={dark ? 0.09 : 0.35} />
      {t && (
        <text x={x + w / 2} y={y + h / 2 + size * 0.35} textAnchor="middle" fontSize={size} fontWeight={700} fill={ink ?? (dark ? W : INK)}>
          {t}
        </text>
      )}
    </g>
  );
}

const Line = ({ d, c = L, w = 3, dash }: { d: string; c?: string; w?: number; dash?: string }) => (
  <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />
);
const Bar = ({ x, y, w, c = L }: { x: number; y: number; w: number; c?: string }) => (
  <rect x={x} y={y} width={w} height={8} rx={4} fill={c} />
);
const T = ({ x, y, c = M, s = 13, a = "middle", children }: { x: number; y: number; c?: string; s?: number; a?: "start" | "middle"; children: ReactNode }) => (
  <text x={x} y={y} fill={c} fontSize={s} fontWeight={600} textAnchor={a}>
    {children}
  </text>
);

const UP = "transition-transform duration-300 ease-out group-hover:-translate-y-1.5";

/** viewBox 0 0 320 150, content centred. */
const ART: Record<number, ReactNode> = {
  // print → output
  1: (
    <>
      <Key x={26} y={28} w={150} h={40} t='print("Привет")' size={14} />
      <Line d="M192 48h26l0 32" dash="1 8" />
      <Key x={150} y={88} w={144} h={36} c={Y} t="Привет" size={16} className={UP} />
      <T x={26} y={111} s={12} a="start">
        на экране
      </T>
    </>
  ),
  // a loop over a string with a condition
  2: (
    <>
      <Line d="M52 60v-16a16 16 0 0 1 16-16h68M184 28h68a16 16 0 0 1 16 16v14" />
      <Line d="M261 50l7 9 7-9" />
      <T x={160} y={34} c="#ff8b8b" s={15}>
        for
      </T>
      {["0", "1", "2", "3", "4", "5"].map((t, i) => (
        <Key key={t} x={35 + i * 43} y={72} w={36} h={36} t={t} c={i === 3 ? Y : "#333336"} className={i === 3 ? UP : undefined} />
      ))}
      <T x={182} y={135}>
        i = 3
      </T>
    </>
  ),
  // list cells and a dict pair
  3: (
    <>
      {["7", "2", "9", "4"].map((t, i) => (
        <g key={t}>
          <Key x={78 + i * 42} y={20} w={38} h={38} t={t} c={i === 2 ? Y : "#333336"} className={i === 2 ? UP : undefined} />
          <T x={97 + i * 42} y={80} s={11}>
            {i}
          </T>
        </g>
      ))}
      <Key x={66} y={98} w={76} h={32} c={G} t="'anya'" size={13} />
      <Line d="M152 115h20" />
      <Key x={184} y={98} w={70} h={32} t="17" />
    </>
  ),
  // in → function → out
  4: (
    <>
      <Key x={22} y={36} t="3" />
      <Key x={22} y={84} t="4" />
      <Line d="M62 54c26 0 20 22 44 22M62 102c26 0 20-24 44-24" />
      <Key x={110} y={48} w={104} h={54} c={B} t="area()" size={18} />
      <Line d="M222 76h22" />
      <Key x={252} y={56} w={44} h={38} c={Y} t="12" size={16} className={UP} />
    </>
  ),
  // traceback
  5: (
    <>
      <Bar x={36} y={24} w={150} />
      <Bar x={52} y={44} w={104} />
      <Bar x={52} y={62} w={172} c="#6a3a3c" />
      <Line d="M108 84l6-7 6 7M126 84l6-7 6 7M144 84l6-7 6 7" c={R} />
      <Key x={36} y={96} w={128} h={34} c={R} t="KeyError" size={15} className={UP} />
      <Line d="M176 114h26" />
      <Key x={212} y={96} w={74} h={34} t="except" size={13} ink="#ff8b8b" />
    </>
  ),
  // file → object
  6: (
    <>
      <path d="M44 22h58l24 24v82a8 8 0 0 1-8 8H44a8 8 0 0 1-8-8V30a8 8 0 0 1 8-8z" fill="#29292c" stroke={L} strokeWidth={2} />
      <path d="M102 22v18a6 6 0 0 0 6 6h18" fill="none" stroke={L} strokeWidth={2} />
      <Bar x={52} y={62} w={50} />
      <Bar x={52} y={80} w={58} c={G} />
      <Bar x={52} y={98} w={36} />
      <T x={81} y={128} s={11}>
        .json
      </T>
      <Line d="M142 80h30M164 71l9 9-9 9" />
      <Key x={186} y={34} w={30} h={88} c={Y} t="{" size={30} />
      <Bar x={226} y={52} w={32} c={B} />
      <Bar x={226} y={74} w={24} c={G} />
      <Bar x={226} y={96} w={30} c={R} />
      <Key x={268} y={34} w={30} h={88} c={Y} t="}" size={30} />
    </>
  ),
  // class → instances
  7: (
    <>
      <rect x={24} y={32} width={104} height={86} rx={12} fill="none" stroke={B} strokeWidth={2.5} strokeDasharray="7 6" />
      <T x={76} y={58} c={B} s={15}>
        class Cat
      </T>
      <Bar x={44} y={74} w={64} />
      <Bar x={44} y={92} w={44} />
      <Line d="M140 75h22M162 75c18 0 12-41 34-41M162 75h34M162 75c18 0 12 41 34 41" />
      <Key x={206} y={16} w={88} h={32} c={Y} t="Мурка" size={13} />
      <Key x={206} y={58} w={88} h={32} c={G} t="Барсик" size={13} className={UP} />
      <Key x={206} y={100} w={88} h={32} c={R} t="Рыжик" size={13} />
    </>
  ),
  // decorator around a function, generator output
  8: (
    <>
      <rect x={24} y={18} width={150} height={114} rx={18} fill="#1f1f22" stroke={L} strokeWidth={2} />
      <T x={42} y={42} c={Y} s={13} a="start">
        @cache
      </T>
      <Key x={46} y={58} w={106} h={48} c={B} t="fib(n)" size={17} />
      <T x={214} y={44} c="#ff8b8b" s={14} a="start">
        yield
      </T>
      <Line d="M186 82h12" />
      {[1, 1, 2, 3].map((n, i) => (
        <Key key={i} x={208 + i * 26} y={70} w={22} h={24} t={String(n)} size={12} c={i === 0 ? Y : "#333336"} className={i === 0 ? UP : undefined} />
      ))}
    </>
  ),
  // shortest path in a graph
  9: (
    <>
      <Line d="M56 76L118 34M118 34L196 40M118 116L196 112M196 40L264 76M118 34L118 116" />
      <Line d="M56 76L118 116L196 112L264 76" c={Y} w={5} />
      <Key x={38} y={58} t="A" c={Y} />
      <Key x={101} y={16} t="B" />
      <Key x={101} y={98} t="C" c={Y} />
      <Key x={179} y={22} t="D" />
      <Key x={179} y={94} t="E" c={Y} />
      <Key x={247} y={58} t="F" c={G} className={UP} />
    </>
  ),
  // test run
  10: (
    <>
      {Array.from({ length: 21 }, (_, i) => {
        const bad = i === 10;
        return (
          <Key
            key={i}
            x={43 + (i % 7) * 34}
            y={18 + Math.floor(i / 7) * 36}
            w={28}
            h={26}
            c={bad ? R : i > 16 ? "#333336" : G}
            t={bad ? "F" : undefined}
            size={13}
            className={bad ? UP : undefined}
          />
        );
      })}
      <T x={160} y={142} s={12}>
        16 passed, 1 failed
      </T>
    </>
  ),
  // git branches
  11: (
    <>
      <Line d="M36 98h248" w={4} />
      <Line d="M84 98c24 0 18-50 44-50h72c26 0 20 50 44 50" c={Y} w={4} />
      {[52, 100, 160, 262].map((x, i) => (
        <circle key={x} cx={i === 3 ? 256 : x} cy={98} r={9} fill={i === 3 ? G : W} stroke="#161616" strokeWidth={4} />
      ))}
      {[142, 186].map((x) => (
        <circle key={x} cx={x} cy={48} r={9} fill={Y} stroke="#161616" strokeWidth={4} />
      ))}
      <T x={164} y={28} c={Y}>
        fix-bug
      </T>
      <T x={60} y={130}>
        main
      </T>
    </>
  ),
  // code review
  12: (
    <>
      <rect x={28} y={18} width={264} height={114} rx={12} fill="#1d1d20" stroke={L} strokeWidth={2} />
      <Bar x={50} y={36} w={96} />
      <rect x={30} y={52} width={260} height={24} fill={R} opacity={0.2} />
      <T x={44} y={69} c={R} s={15}>
        −
      </T>
      <Bar x={62} y={60} w={128} c={R} />
      <rect x={30} y={76} width={260} height={24} fill={G} opacity={0.2} />
      <T x={44} y={93} c={G} s={15}>
        +
      </T>
      <Bar x={62} y={84} w={150} c={G} />
      <Bar x={50} y={110} w={70} />
      <Key x={226} y={46} w={78} h={32} c={Y} t="баг тут" size={13} className={UP} />
    </>
  ),
  // the whole program
  13: (
    <>
      <rect x={40} y={14} width={240} height={122} rx={12} fill="#1d1d20" stroke={L} strokeWidth={2} />
      <Line d="M40 40h240" w={2} />
      {[R, Y, G].map((c, i) => (
        <circle key={c} cx={58 + i * 15} cy={27} r={4.5} fill={c} />
      ))}
      <Bar x={58} y={56} w={54} />
      <Bar x={58} y={74} w={40} />
      <Bar x={58} y={92} w={48} c={Y} />
      <Bar x={58} y={110} w={34} />
      {[28, 44, 36, 58].map((h, i) => (
        <rect key={i} x={140 + i * 32} y={122 - h} width={22} height={h} rx={5} fill={[B, G, R, Y][i]} className={i === 3 ? UP : undefined} />
      ))}
    </>
  ),
};

export function ModuleArt({ order, className }: { order: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 320 150"
      aria-hidden="true"
      className={cn("block w-full font-mono", className)}
      style={{ fontVariantLigatures: "none" }}
    >
      {ART[order]}
    </svg>
  );
}
