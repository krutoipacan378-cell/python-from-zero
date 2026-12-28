const KEY: Record<string, string> = { "#": "#77777d", "~": "#2f7fc4", H: "#e8e2d2", "?": "#e8e2d2", G: "#ff6a5a", w: "#6a452a", c: "#6a452a", p: "#6a452a", i: "#6a452a" };
const DOT: Record<string, string> = { b: "#ff3b3b", B: "#ff3b3b", w: "#ffcf33", c: "#ff7f1f", p: "#ff8d1c", i: "#6fbf4a", r: "#6d5a78", H: "#c79a24", "?": "#8a7650" };

/** The mission's field from above. */
export function MapPreview({ map, className }: { map: string; className?: string }) {
  const rows = map.replace(/^\n+|\n+$/g, "").split("\n");
  const w = Math.max(...rows.map((r) => r.length));
  return (
    <svg viewBox={`0 0 ${w * 10} ${rows.length * 10}`} preserveAspectRatio="xMidYMid meet" className={className} aria-hidden="true">
      {rows.flatMap((row, y) =>
        [...row.padEnd(w, ".")].map((ch, x) => {
          const digit = /\d/.test(ch);
          return (
            <g key={`${x}-${y}`} transform={`translate(${x * 10} ${y * 10})`}>
              <rect x="0.4" y="0.9" width="9.2" height="8.8" rx="1.8" fill="#000" opacity="0.4" />
              <rect x="0.4" y="0.4" width="9.2" height="8.6" rx="1.8" fill={digit ? "#6a452a" : (KEY[ch] ?? ((x + y) % 2 ? "#578a3a" : "#4d7d33"))} />
              {ch === "S" ? (
                <>
                  <circle cx="5" cy="4.7" r="3.1" fill="#ffd43b" />
                  <circle cx="3.9" cy="4" r="0.6" fill="#0a0a0a" />
                  <circle cx="6.1" cy="4" r="0.6" fill="#0a0a0a" />
                </>
              ) : digit ? (
                <circle cx="5" cy="4.7" r={1.4 + Number(ch) * 0.2} fill="#ff8d1c" />
              ) : DOT[ch] ? (
                <circle cx="5" cy="4.7" r={ch === "B" ? 3 : 2} fill={DOT[ch]} />
              ) : null}
            </g>
          );
        }),
      )}
    </svg>
  );
}
