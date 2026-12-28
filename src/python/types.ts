export interface PyErrorInfo {
  type: string;
  message: string;
  line: number | null;
  text: string;
  hint: string | null;
}

export interface RunResult {
  ok: boolean;
  error?: PyErrorInfo;
  interrupted?: boolean;
  /** Stopped because the time limit was hit (not by the user). */
  timedOut?: boolean;
  /** Worker had to be killed and restarted (code ignored the interrupt). */
  killed?: boolean;
}

export interface TestSpec {
  name: string;
  hidden?: boolean;
  stdin?: string[];
  output?: string;
  code?: string;
  explain?: string;
  files?: Record<string, string>;
}

export interface TestResult {
  name: string;
  hidden: boolean;
  passed: boolean;
  kind?: "output" | "mismatch" | "assert" | "error" | "timeout" | "skipped";
  message?: string;
  expected?: string;
  got?: string;
  traceback?: string;
  line?: number | null;
  hint?: string | null;
}

export interface TestReport {
  compileError?: PyErrorInfo;
  results: TestResult[];
  timedOut?: boolean;
  killed?: boolean;
}

export type TraceValue = { p: string; t: string } | { ref: string };
export type HeapObject =
  | { kind: "list" | "tuple" | "set"; type: string; items: TraceValue[]; more: number }
  | { kind: "dict"; type: string; entries: [TraceValue, TraceValue][]; more: number }
  | { kind: "object"; type: string; attrs: [string, TraceValue][] }
  | { kind: "other"; type: string; repr: string }
  | { kind: "pending" };
export interface TraceFrame {
  name: string;
  line: number;
  vars: [string, TraceValue][];
}
export interface TraceStep {
  line: number;
  event: "line" | "return" | "exception";
  stack: TraceFrame[];
  heap: Record<string, HeapObject>;
  out: string;
  ret?: TraceValue;
  exc?: string;
}
export interface TraceResult {
  steps: TraceStep[];
  error: PyErrorInfo | null;
  limited: boolean;
  out: string;
  interrupted?: boolean;
  timedOut?: boolean;
  killed?: boolean;
}

/** One recorded action of the game; `c` lists cells that changed: [x, y, kind, value]. */
export interface FarmEvent {
  a: string;
  x: number;
  y: number;
  l?: number;
  v?: Record<string, string | null>;
  c?: FarmCell[];
  k?: string;
  n?: number;
  dx?: number;
  dy?: number;
}
export type FarmCell = [x: number, y: number, kind: string, value: number | string];
export interface FarmInit {
  w: number;
  h: number;
  x: number;
  y: number;
  cells: FarmCell[];
}
export interface FarmResult {
  init: FarmInit | null;
  events: FarmEvent[];
  goals: { text: string; done: boolean }[];
  ok: boolean;
  error: PyErrorInfo | null;
  tooLong: boolean;
  out: string;
  actions: number;
  coins: number;
  bag: string[];
  interrupted?: boolean;
  timedOut?: boolean;
  killed?: boolean;
}

export type ToWorker =
  | { type: "init"; interrupt: SharedArrayBuffer | null; ctrl: SharedArrayBuffer | null; data: SharedArrayBuffer | null }
  | { type: "run"; id: number; code: string; files?: Record<string, string> }
  | { type: "test"; id: number; code: string; tests: TestSpec[] }
  | { type: "trace"; id: number; code: string; stdin: string[]; files?: Record<string, string> }
  | { type: "farm"; id: number; code: string; world: string };

export type FromWorker =
  | { type: "ready"; version: string }
  | { type: "init-error"; message: string }
  | { type: "stdout"; id: number; text: string }
  | { type: "stderr"; id: number; text: string }
  | { type: "stdin-request"; id: number; prompt: string }
  | { type: "run-done"; id: number; result: RunResult }
  | { type: "test-done"; id: number; report: TestReport }
  | { type: "trace-done"; id: number; result: TraceResult }
  | { type: "farm-done"; id: number; result: FarmResult }
  /** Extra packages are being fetched: the time limit waits. */
  | { type: "tools"; id: number; loading: boolean }
  | { type: "fatal"; id: number; message: string };

/** ctrl[0] states for the stdin handshake. */
export const STDIN_WAITING = 0;
export const STDIN_READY = 1;
export const STDIN_CANCELLED = 2;
export const STDIN_BYTES = 64 * 1024;
