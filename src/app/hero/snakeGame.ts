/**
 * Rules of the home page snake, without any drawing.
 * It finds bugs with BFS: the same algorithm module 9 teaches.
 */

export const BUGS: [glyph: string, name: string][] = [
  ["None", "забытый return"],
  ["+1", "ошибка на единицу"],
  ["=", "= вместо =="],
  ["[]", "общий список"],
  ["'5'", "строка вместо числа"],
  ["/0", "деление на ноль"],
  ["-1", "отрицательный индекс"],
  ["pass", "тихий except"],
];

const START_LEN = 11;
const MAX_LEN = 22;
const MAX_BUGS = 7;
/** Cells kept behind the tail so the drawing can interpolate. */
const EXTRA = 4;

export type Cell = { x: number; y: number };
export type Bug = Cell & { kind: number };

const same = (a: Cell, b: Cell) => a.x === b.x && a.y === b.y;
const DIRS: Cell[] = [
  { x: 1, y: 0 },
  { x: 0, y: 1 },
  { x: -1, y: 0 },
  { x: 0, y: -1 },
];

export class Game {
  /** Head first, with a few cells of history after the tail. */
  body: Cell[] = [];
  length = START_LEN;
  bugs: Bug[] = [];
  private dir: Cell = DIRS[0];
  private nextKind = 0;
  private open = new Set<number>();
  private openList: Cell[] = [];

  constructor(
    readonly cols: number,
    readonly rows: number,
  ) {}

  key = (c: Cell) => c.y * this.cols + c.x;
  free = (c: Cell) => c.x >= 0 && c.y >= 0 && c.x < this.cols && c.y < this.rows && this.open.has(this.key(c));
  private solid = () => this.body.slice(0, this.length);

  /** Tells the game which cells are visible and not covered by text. */
  setOpen(cells: Cell[]) {
    this.openList = cells;
    this.open = new Set(cells.map(this.key));
    this.bugs = this.bugs.filter(this.free);
    if (!this.body.length || !this.solid().every(this.free)) this.reset();
  }

  private reset() {
    this.bugs = [];
    this.body = [];
    this.length = START_LEN;
    const start = this.randomFree();
    if (!start) return;
    this.body = [start];
    for (let i = 0; i < 4; i++) this.spawn();
    // Uncurl before the first frame.
    for (let i = 0; i < START_LEN + EXTRA + 6; i++) this.step();
    this.length = START_LEN;
  }

  private randomFree(): Cell | null {
    for (let i = 0; i < 80 && this.openList.length; i++) {
      const c = this.openList[Math.floor(Math.random() * this.openList.length)];
      const exits = DIRS.filter((d) => this.free({ x: c.x + d.x, y: c.y + d.y })).length;
      if (exits > 2 && !this.taken(c)) return c;
    }
    return null;
  }

  private taken = (c: Cell) => this.body.some((b) => same(b, c)) || this.bugs.some((b) => same(b, c));

  spawn(at?: Cell): boolean {
    const c = at ?? this.randomFree();
    if (!c || !this.free(c) || this.taken(c) || this.bugs.length >= MAX_BUGS) return false;
    this.bugs.push({ x: c.x, y: c.y, kind: this.nextKind++ % BUGS.length });
    return true;
  }

  /** First move of the shortest path to the nearest bug. */
  private route(): Cell | null {
    const head = this.body[0];
    const blocked = new Set(this.solid().slice(0, -1).map(this.key));
    const targets = new Set(this.bugs.map(this.key));
    const seen = new Set<number>([this.key(head)]);
    const queue: { c: Cell; first: Cell | null }[] = [{ c: head, first: null }];
    for (let i = 0; i < queue.length; i++) {
      const { c, first } = queue[i];
      if (first && targets.has(this.key(c))) return first;
      // Keeping straight gives calm long lines instead of a staircase.
      const base = first ?? this.dir;
      const order = [...DIRS].sort((a, b) => Number(same(b, base)) - Number(same(a, base)));
      for (const d of order) {
        const n = { x: c.x + d.x, y: c.y + d.y };
        const k = this.key(n);
        if (!this.free(n) || blocked.has(k) || seen.has(k)) continue;
        seen.add(k);
        queue.push({ c: n, first: first ?? d });
      }
    }
    return null;
  }

  /** One move. Returns the bug that has just been eaten. */
  step(): Bug | null {
    if (!this.body.length) return null;
    const head = this.body[0];
    const can = (d: Cell) => {
      const n = { x: head.x + d.x, y: head.y + d.y };
      return this.free(n) && !this.solid().slice(0, -1).some((b) => same(b, n));
    };
    const d = this.route() ?? (can(this.dir) ? this.dir : DIRS.find(can));
    if (!d) {
      // Tied itself in a knot: shorten until there is room.
      if (this.length > 3) this.length--;
      else this.reset();
      return null;
    }
    this.dir = d;
    const next = { x: head.x + d.x, y: head.y + d.y };
    this.body.unshift(next);
    let eaten: Bug | null = null;
    const hit = this.bugs.findIndex((b) => same(b, next));
    if (hit >= 0) {
      eaten = this.bugs.splice(hit, 1)[0];
      this.length = Math.min(MAX_LEN, this.length + 1);
    } else if (this.length < START_LEN) this.length++;
    this.body.length = Math.min(this.body.length, this.length + EXTRA);
    if (this.bugs.length < 4) this.spawn();
    return eaten;
  }
}
