import type { FarmCell, FarmEvent } from "@/python/types";
import type { FarmScene } from "./farm3d";
import type { Skin } from "./skins";

const FILL: Record<string, string> = { empty: "#43682f", wall: "#77777d", water: "#2f7fc4", home: "#e8e2d2", sign: "#e8e2d2", gate: "#ff6a5a" };
const MARK: Record<string, [string, string]> = {
  bug: ["#ff3b3b", "баг"],
  wheat: ["#ffcf33", "пш"],
  carrot: ["#ff7f1f", "мор"],
  pumpkin: ["#ff8d1c", ""],
  sprout: ["#7bd05c", "рост"],
  rotten: ["#8f7a9c", "гниль"],
  home: ["#c79a24", "флаг"],
};

/** The same field drawn flat: for browsers without WebGL. */
export function mountFarm2d(host: HTMLElement, canvas: HTMLCanvasElement, bubble: HTMLElement, look: Skin): FarmScene {
  const g = canvas.getContext("2d")!;
  let w = 1;
  let h = 1;
  let trail: [number, number][] = [[0, 0]];
  const cells = new Map<string, FarmCell>();

  const draw = () => {
    const box = host.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = box.width * dpr;
    canvas.height = box.height * dpr;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, box.width, box.height);
    const s = Math.min((box.width - 40) / w, (box.height - 40) / h, 90);
    const ox = (box.width - s * w) / 2;
    const oy = (box.height - s * h) / 2;
    g.textAlign = "center";
    g.textBaseline = "middle";
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const c = cells.get(`${x},${y}`);
      const kind = c?.[2] ?? "empty";
      g.fillStyle = FILL[kind] ?? (kind === "bug" || kind === "rotten" ? FILL.empty : "#6a452a");
      g.beginPath();
      g.roundRect(ox + x * s + 2, oy + y * s + 2, s - 4, s - 4, 6);
      g.fill();
      const [color, word] = MARK[kind] ?? ["#1a1500", kind === "sign" ? String(c?.[3]) : kind === "gate" ? "ворота" : ""];
      const text = kind === "pumpkin" || (kind === "bug" && Number(c?.[3]) > 1) ? `${word} ${c?.[3] || "ты"}`.trim() : word;
      g.fillStyle = color;
      g.font = `700 ${Math.min(s * 0.3, 18)}px "JetBrains Mono Variable", monospace`;
      if (text) g.fillText(text, ox + (x + 0.5) * s, oy + (y + 0.5) * s, s - 8);
    }
    g.lineCap = g.lineJoin = "round";
    g.strokeStyle = look.base;
    g.lineWidth = s * 0.28;
    g.beginPath();
    trail.slice(-4).forEach(([x, y], i) => (i ? g.lineTo : g.moveTo).call(g, ox + (x + 0.5) * s, oy + (y + 0.5) * s));
    g.stroke();
    const [hx, hy] = trail[trail.length - 1];
    g.fillStyle = look.base;
    g.beginPath();
    g.arc(ox + (hx + 0.5) * s, oy + (hy + 0.5) * s, s * 0.24, 0, 7);
    g.fill();
    g.fillStyle = "#0a0a0a";
    for (const d of [-1, 1]) {
      g.beginPath();
      g.arc(ox + (hx + 0.5 + d * 0.09) * s, oy + (hy + 0.45) * s, s * 0.04, 0, 7);
      g.fill();
    }
    bubble.style.transform = `translate(${ox + (hx + 0.5) * s}px, ${Math.max(40, oy + hy * s)}px) translate(-50%, -100%)`;
  };
  const apply = (e: FarmEvent) => {
    if (e.a === "move") trail.push([e.x, e.y]);
    for (const c of e.c ?? []) cells.set(`${c[0]},${c[1]}`, c);
  };
  const ro = new ResizeObserver(draw);
  ro.observe(host);
  const load: FarmScene["load"] = (init) => {
    w = init.w;
    h = init.h;
    trail = [[init.x, init.y]];
    cells.clear();
    for (const c of init.cells) cells.set(`${c[0]},${c[1]}`, c);
    draw();
  };
  return {
    load,
    play(e) {
      apply(e);
      draw();
    },
    seek(init, events, count) {
      load(init);
      events.slice(0, count).forEach(apply);
      draw();
    },
    dispose: () => ro.disconnect(),
  };
}
