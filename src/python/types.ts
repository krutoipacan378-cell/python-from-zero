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

export type ToWorker =
  | { type: "init"; interrupt: SharedArrayBuffer | null; ctrl: SharedArrayBuffer | null; data: SharedArrayBuffer | null }
  | { type: "run"; id: number; code: string }
  | { type: "test"; id: number; code: string; tests: TestSpec[] };

export type FromWorker =
  | { type: "ready"; version: string }
  | { type: "init-error"; message: string }
  | { type: "stdout"; id: number; text: string }
  | { type: "stderr"; id: number; text: string }
  | { type: "stdin-request"; id: number; prompt: string }
  | { type: "run-done"; id: number; result: RunResult }
  | { type: "test-done"; id: number; report: TestReport }
  | { type: "fatal"; id: number; message: string };

/** ctrl[0] states for the stdin handshake. */
export const STDIN_WAITING = 0;
export const STDIN_READY = 1;
export const STDIN_CANCELLED = 2;
export const STDIN_BYTES = 64 * 1024;
