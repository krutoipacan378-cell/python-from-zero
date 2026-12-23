import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * The home page's signature: a python crawling over a grid and eating bugs.
 * It finds its way with BFS (module 9 teaches exactly this) and treats every
 * element marked `data-snake-wall` as an obstacle, so it never covers text.
 * Clicking an empty cell drops a new bug there.
 */

const BUGS: [glyph: string, name: string][] = [
  ["None", "забытый return"],
  ["+1", "ошибка на единицу"],
  ["=", "= вместо =="],
  ["[]", "общий список"],
  ["'5'", "строка вместо числа"],
  ["/0", "деление на ноль"],
  ["-1", "отрицательный индекс"],
  ["pass", "тихий except"],
];
const YELLOW = "#ffd43b";
const RED = "#ff5c5c";
const INK = "#0a0a0a";
const STEP_MS = 160;
const START_LEN = 12;
const MAX_LEN = 24;
const MAX_BUGS = 5;

type Cell = { x: number; y: number };
type Bug = Cell & { kind: number; born: number };
type Crumb = Cell & { text: string; at: number };
const same = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y;
const DIRS: Cell[] = [
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
  { x: 0, y: -1 },
];

class Game {
  cols = 0;
  rows = 0;
  size = 44;
  walls = new Set<number>();
  /** Head first. */
  body: Cell[] = [];
  /** Cell the tail has just left, for smooth interpolation. */
  ghost: Cell | null = null;
  length = START_LEN;
  dir: Cell = DIRS[0];
  bugs: Bug[] = [];
  crumbs: Crumb[] = [];
  nextKind = 0;

  key = (c: Cell) => c.y * this.cols + c.x;
  free = (c: Cell) => c.x >= 0 && c.y >= 0 && c.x < this.cols && c.y < this.rows && !this.walls.has(this.key(c));

  resize(cols: number, rows: number, size: number, walls: Set<number>) {
    const changed = cols !== this.cols || rows !== this.rows || size !== this.size;
    this.cols = cols;
    this.rows = rows;
    this.size = size;
    this.walls = walls;
    if (changed || !this.body.length || !this.body.every(this.free)) this.reset();
    this.bugs = this.bugs.filter(this.free);
  }

  reset() {
    this.bugs = [];
    this.crumbs = [];
    this.length = START_LEN;
    this.ghost = null;
    const start = this.randomFree(true);
    this.body = start ? [start] : [];
    if (!start) return;
    // Let it uncurl before the first frame so it never appears as a dot.
    for (let i = 0; i < 3; i++) this.spawn(0);
    for (let i = 0; i < START_LEN + 6; i++) this.step(0);
    this.crumbs = [];
  }

  randomFree(central = false): Cell | null {
    for (let i = 0; i < 300; i++) {
      const c = { x: Math.floor(Math.random() * this.cols), y: Math.floor(Math.random() * this.rows) };
      if (central && (c.x < 1 || c.y < 1 || c.x > this.cols - 2 || c.y > this.rows - 2)) continue;
      if (this.free(c) && !this.body.some((b) => same(b, c)) && !this.bugs.some((b) => same(b, c))) return c;
    }
    return null;
  }

  spawn(now: number, at?: Cell) {
    const c = at ?? this.randomFree(true);
    if (!c || !this.free(c) || this.body.some((b) => same(b, c)) || this.bugs.some((b) => same(b, c))) return;
    if (this.bugs.length >= MAX_BUGS + 3) this.bugs.shift();
    this.bugs.push({ ...c, kind: this.nextKind++ % BUGS.length, born: now });
  }

  /** First move of the shortest path to the nearest bug. */
  route(): Cell | null {
    const head = this.body[0];
    const blocked = new Set(this.body.slice(0, -1).map(this.key));
    const targets = new Set(this.bugs.map(this.key));
    const from = new Map<number, Cell | null>([[this.key(head), null]]);
    const queue: { c: Cell; first: Cell | null }[] = [{ c: head, first: null }];
    for (let i = 0; i < queue.length; i++) {
      const { c, first } = queue[i];
      if (targets.has(this.key(c)) && first) return first;
      // Prefer keeping straight: long calm lines instead of a staircase.
      const base = first ?? this.dir;
      const order = [...DIRS].sort((a, b) => Number(same(b, base)) - Number(same(a, base)));
      for (const d of order) {
        const n = { x: c.x + d.x, y: c.y + d.y };
        const k = this.key(n);
        if (!this.free(n) || blocked.has(k) || from.has(k)) continue;
        from.set(k, c);
        queue.push({ c: n, first: first ?? d });
      }
    }
    return null;
  }

  step(now: number) {
    if (!this.body.length) return;
    const head = this.body[0];
    let d = this.route();
    if (!d) {
      const ok = (m: Cell) => {
        const n = { x: head.x + m.x, y: head.y + m.y };
        return this.free(n) && !this.body.slice(0, -1).some((b) => same(b, n));
      };
      d = ok(this.dir) ? this.dir : DIRS.find(ok) ?? null;
    }
    if (!d) {
      // Tied itself in a knot: let the tail go until there is room.
      this.ghost = this.body.length > 2 ? this.body.pop()! : null;
      this.length = Math.max(START_LEN, this.body.length);
      return;
    }
    this.dir = d;
    const next = { x: head.x + d.x, y: head.y + d.y };
    this.body.unshift(next);
    const hit = this.bugs.findIndex((b) => same(b, next));
    if (hit >= 0) {
      const [b] = this.bugs.splice(hit, 1);
      this.crumbs.push({ x: b.x, y: b.y, text: BUGS[b.kind][1], at: now });
      this.length = Math.min(MAX_LEN, this.length + 2);
    }
    this.ghost = this.body.length > this.length ? this.body.pop()! : null;
    if (this.bugs.length < 3) this.spawn(now);
  }
}

function draw(ctx: CanvasRenderingContext2D, g: Game, t: number, now: number) {
  const s = g.size;
  const mid = (c: Cell) => ({ x: (c.x + 0.5) * s, y: (c.y + 0.5) * s });
  ctx.clearRect(0, 0, g.cols * s, g.rows * s);

  // Bugs
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const b of g.bugs) {
    const { x, y } = mid(b);
    const age = Math.min(1, (now - b.born) / 260);
    const pop = b.born === 0 ? 1 : 1 - Math.pow(1 - age, 3);
    const r = s * 0.4 * pop;
    ctx.fillStyle = RED;
    ctx.beginPath();
    ctx.roundRect(x - r, y - r, r * 2, r * 2, s * 0.17 * pop);
    ctx.fill();
    if (pop > 0.6) {
      const glyph = BUGS[b.kind][0];
      ctx.fillStyle = INK;
      ctx.font = `700 ${s * (glyph.length > 3 ? 0.25 : 0.32)}px "JetBrains Mono Variable", monospace`;
      ctx.fillText(glyph, x, y + 1);
    }
  }

  // Body: one thick rounded line through the cells, head and tail interpolated.
  if (g.body.length > 1) {
    const pts = g.body.map(mid);
    const neck = pts[1];
    const head = { x: neck.x + (pts[0].x - neck.x) * t, y: neck.y + (pts[0].y - neck.y) * t };
    const tail = pts[pts.length - 1];
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = YELLOW;
    ctx.lineWidth = s * 0.68;
    ctx.beginPath();
    ctx.moveTo(head.x, head.y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    if (g.ghost) {
      const gp = mid(g.ghost);
      ctx.lineTo(gp.x + (tail.x - gp.x) * t, gp.y + (tail.y - gp.y) * t);
    }
    ctx.stroke();

    // Spots along the back
    ctx.fillStyle = "rgb(10 10 10 / 0.16)";
    for (let i = 2; i < pts.length; i++) {
      const k = i - 1 + t;
      const a = pts[Math.min(pts.length - 1, Math.floor(k) + 1)];
      const c = pts[Math.floor(k)];
      const f = k - Math.floor(k);
      ctx.beginPath();
      ctx.arc(c.x + (a.x - c.x) * (1 - f), c.y + (a.y - c.y) * (1 - f), s * 0.085, 0, Math.PI * 2);
      ctx.fill();
    }

    // Head
    const d = g.dir;
    const side = { x: -d.y, y: d.x };
    const flick = now % 2600 < 260;
    if (flick) {
      ctx.strokeStyle = RED;
      ctx.lineWidth = Math.max(2, s * 0.06);
      ctx.beginPath();
      ctx.moveTo(head.x + d.x * s * 0.35, head.y + d.y * s * 0.35);
      ctx.lineTo(head.x + d.x * s * 0.62, head.y + d.y * s * 0.62);
      ctx.stroke();
    }
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.arc(head.x, head.y, s * 0.44, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    for (const k of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(
        head.x + d.x * s * 0.1 + side.x * k * s * 0.18,
        head.y + d.y * s * 0.1 + side.y * k * s * 0.18,
        s * 0.07,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }

  // What has just been eaten
  g.crumbs = g.crumbs.filter((c) => now - c.at < 1700);
  ctx.font = `600 13px "Geist Variable", sans-serif`;
  for (const c of g.crumbs) {
    const k = (now - c.at) / 1700;
    const { x, y } = mid(c);
    const w = ctx.measureText(c.text).width + 20;
    const cx = Math.min(g.cols * s - w / 2 - 6, Math.max(w / 2 + 6, x));
    const cy = Math.max(18, y - s * 0.85 - k * 14);
    ctx.globalAlpha = k > 0.7 ? (1 - k) / 0.3 : 1;
    ctx.fillStyle = "#f4f3ef";
    ctx.beginPath();
    ctx.roundRect(cx - w / 2, cy - 14, w, 28, 8);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.fillText(c.text, cx, cy + 1);
    ctx.globalAlpha = 1;
  }
}

export function SnakeField({ children, className }: { children: ReactNode; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const game = useRef<Game | null>(null);

  useEffect(() => {
    const el = host.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const g = (game.current = new Game());
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    let visible = true;

    const layout = () => {
      const box = el.getBoundingClientRect();
      const target = box.width < 640 ? 40 : 62;
      // Whole number of columns, so the grid always meets both edges.
      const cols = Math.max(8, Math.round(box.width / target));
      const size = box.width / cols;
      const rows = Math.max(4, Math.floor(box.height / size));
      const walls = new Set<number>();
      el.querySelectorAll("[data-snake-wall]").forEach((w) => {
        const r = w.getBoundingClientRect();
        const x0 = Math.floor((r.left - box.left - 6) / size);
        const x1 = Math.floor((r.right - box.left + 6) / size);
        const y0 = Math.floor((r.top - box.top - 6) / size);
        const y1 = Math.floor((r.bottom - box.top + 6) / size);
        for (let y = Math.max(0, y0); y <= Math.min(rows - 1, y1); y++)
          for (let x = Math.max(0, x0); x <= Math.min(cols - 1, x1); x++) walls.add(y * cols + x);
      });
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(box.width * dpr);
      cv.height = Math.round(rows * size * dpr);
      cv.style.height = `${rows * size}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      el.style.setProperty("--cell", `${size}px`);
      g.resize(cols, rows, size, walls);
      draw(ctx, g, 1, performance.now());
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(100, now - last);
      last = now;
      if (!visible) return;
      acc += dt;
      while (acc >= STEP_MS) {
        acc -= STEP_MS;
        g.step(now);
      }
      draw(ctx, g, acc / STEP_MS, now);
    };

    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    void document.fonts?.ready.then(layout);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    if (!still) raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  const drop = (e: MouseEvent<HTMLDivElement>) => {
    const g = game.current;
    if (!g || (e.target as HTMLElement).closest("a,button")) return;
    const box = host.current!.getBoundingClientRect();
    g.spawn(performance.now(), {
      x: Math.floor((e.clientX - box.left) / g.size),
      y: Math.floor((e.clientY - box.top) / g.size),
    });
  };

  return (
    <div ref={host} onClick={drop} className={cn("snake-grid relative overflow-hidden", className)}>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-x-0 top-0 w-full" />
      {children}
    </div>
  );
}
