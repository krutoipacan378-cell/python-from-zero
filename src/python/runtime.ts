import { create } from "zustand";
import {
  STDIN_BYTES,
  STDIN_CANCELLED,
  STDIN_READY,
  type FarmResult,
  type FromWorker,
  type RunResult,
  type TestReport,
  type TestSpec,
  type ToWorker,
  type TraceResult,
} from "./types";

export type PyStatus = "loading" | "ready" | "running" | "input" | "restarting" | "error";

interface PyState {
  status: PyStatus;
  version: string | null;
  error: string | null;
  /** Which surface owns the current job (so other Run buttons can disable). */
  owner: string | null;
  isolated: boolean;
}

export const usePython = create<PyState>(() => ({
  status: "loading",
  version: null,
  error: null,
  owner: null,
  isolated: typeof crossOriginIsolated !== "undefined" && crossOriginIsolated,
}));

export interface RunHandlers {
  onStdout?: (text: string) => void;
  onStderr?: (text: string) => void;
  onInput?: (prompt: string) => void;
}

type AnyResult = RunResult | TestReport | TraceResult | FarmResult;
type JobKind = "run" | "test" | "trace" | "farm";

interface Job {
  id: number;
  kind: JobKind;
  owner: string;
  handlers: RunHandlers;
  resolve: (v: AnyResult) => void;
  remainingMs: number;
  startedAt: number;
  timer: ReturnType<typeof setTimeout> | null;
  killTimer: ReturnType<typeof setTimeout> | null;
  timedOut: boolean;
}

const EMPTY_FARM: FarmResult = { init: null, events: [], goals: [], ok: false, error: null, tooLong: false, out: "", actions: 0, coins: 0, bag: [] };
const RUN_TIMEOUT_MS = 10_000;
const TEST_TIMEOUT_MS = 8_000;
const FARM_TIMEOUT_MS = 5_000;
const KILL_GRACE_MS = 1_500;

class PythonRuntime {
  private worker: Worker | null = null;
  private interrupt: Int32Array | null = null;
  private ctrl: Int32Array | null = null;
  private data: Uint8Array | null = null;
  private sabs: { interrupt: SharedArrayBuffer; ctrl: SharedArrayBuffer; data: SharedArrayBuffer } | null = null;
  private job: Job | null = null;
  private nextId = 1;
  private readyPromise: Promise<void> | null = null;
  private readyResolve: (() => void) | null = null;

  constructor() {
    if (typeof SharedArrayBuffer !== "undefined" && usePython.getState().isolated) {
      this.sabs = {
        interrupt: new SharedArrayBuffer(4),
        ctrl: new SharedArrayBuffer(8),
        data: new SharedArrayBuffer(STDIN_BYTES),
      };
      this.interrupt = new Int32Array(this.sabs.interrupt);
      this.ctrl = new Int32Array(this.sabs.ctrl);
      this.data = new Uint8Array(this.sabs.data);
    }
  }

  /** Start (or restart) the worker. Idempotent while a start is in flight. */
  start(): Promise<void> {
    if (this.readyPromise) return this.readyPromise;
    this.readyPromise = new Promise<void>((res) => (this.readyResolve = res));
    const w = new Worker(new URL("./worker.ts", import.meta.url), { type: "module" });
    w.onmessage = (e: MessageEvent<FromWorker>) => this.onMessage(e.data);
    w.onerror = (e) => {
      usePython.setState({ status: "error", error: e.message || "Ошибка воркера Python" });
    };
    this.worker = w;
    const init: ToWorker = {
      type: "init",
      interrupt: this.sabs?.interrupt ?? null,
      ctrl: this.sabs?.ctrl ?? null,
      data: this.sabs?.data ?? null,
    };
    w.postMessage(init);
    return this.readyPromise;
  }

  private onMessage(m: FromWorker) {
    switch (m.type) {
      case "ready":
        usePython.setState({ status: "ready", version: m.version, error: null, owner: null });
        this.readyResolve?.();
        return;
      case "init-error":
        usePython.setState({ status: "error", error: m.message });
        return;
    }
    const job = this.job;
    if (!job || job.id !== m.id) return;
    switch (m.type) {
      case "stdout":
        job.handlers.onStdout?.(m.text);
        break;
      case "stderr":
        job.handlers.onStderr?.(m.text);
        break;
      case "stdin-request":
        this.pauseTimer(job);
        usePython.setState({ status: "input" });
        job.handlers.onInput?.(m.prompt);
        break;
      case "tools":
        if (m.loading) this.pauseTimer(job);
        else this.startTimer(job);
        break;
      case "run-done":
        this.finish({ ...m.result, timedOut: job.timedOut || undefined });
        break;
      case "test-done":
        this.finish({ ...m.report, timedOut: job.timedOut || undefined });
        break;
      case "trace-done":
        this.finish({ ...m.result, timedOut: job.timedOut || undefined });
        break;
      case "farm-done":
        this.finish({ ...m.result, timedOut: job.timedOut || undefined });
        break;
      case "fatal":
        job.handlers.onStderr?.(`Внутренняя ошибка Python: ${m.message}\n`);
        // The interpreter is unusable after a fatal error: start a fresh worker.
        this.worker?.terminate();
        this.worker = null;
        this.readyPromise = null;
        this.finish(this.failure(job, m.message));
        usePython.setState({ status: "loading" });
        void this.start();
        break;
    }
  }

  private failure(job: Job, message: string): AnyResult {
    const error = { type: "RuntimeError", message, line: null, text: message, hint: null };
    if (job.kind === "run") return { ok: false, error };
    if (job.kind === "trace") return { steps: [], error, limited: false, out: "" };
    if (job.kind === "farm") return { ...EMPTY_FARM, error };
    return { results: [] };
  }

  private finish(value: AnyResult) {
    const job = this.job;
    if (!job) return;
    if (job.timer) clearTimeout(job.timer);
    if (job.killTimer) clearTimeout(job.killTimer);
    this.job = null;
    usePython.setState((s) => ({ status: s.status === "restarting" ? s.status : "ready", owner: null }));
    job.resolve(value);
  }

  private startTimer(job: Job) {
    job.startedAt = performance.now();
    job.timer = setTimeout(() => {
      job.timedOut = true;
      this.interruptJob(job);
    }, job.remainingMs);
  }

  private pauseTimer(job: Job) {
    if (job.timer) clearTimeout(job.timer);
    job.timer = null;
    job.remainingMs = Math.max(500, job.remainingMs - (performance.now() - job.startedAt));
  }

  private interruptJob(job: Job) {
    if (this.interrupt) {
      Atomics.store(this.interrupt, 0, 2); // SIGINT -> KeyboardInterrupt
      if (this.ctrl && usePython.getState().status === "input") {
        Atomics.store(this.ctrl, 0, STDIN_CANCELLED);
        Atomics.notify(this.ctrl, 0);
      }
      job.killTimer = setTimeout(() => this.kill(job), KILL_GRACE_MS);
    } else {
      this.kill(job);
    }
  }

  /** Code ignored the interrupt (e.g. bare except in a loop): terminate the worker. */
  private kill(job: Job) {
    if (this.job !== job) return;
    this.worker?.terminate();
    this.worker = null;
    this.readyPromise = null;
    usePython.setState({ status: "restarting" });
    job.handlers.onStderr?.("Python перезапущен: код не реагировал на остановку.\n");
    const killed: AnyResult =
      job.kind === "run"
        ? { ok: false, interrupted: true, timedOut: job.timedOut || undefined, killed: true }
        : job.kind === "trace"
          ? { steps: [], error: null, limited: false, out: "", interrupted: true, timedOut: job.timedOut || undefined, killed: true }
          : job.kind === "farm"
            ? { ...EMPTY_FARM, interrupted: true, timedOut: job.timedOut || undefined, killed: true }
            : { results: [], timedOut: true, killed: true };
    this.finish(killed);
    usePython.setState({ status: "loading" });
    void this.start();
  }

  private async submit<T extends AnyResult>(
    kind: JobKind,
    owner: string,
    handlers: RunHandlers,
    build: (id: number) => ToWorker,
  ): Promise<T> {
    await this.start();
    if (this.job) throw new Error("Python уже выполняет код");
    const id = this.nextId++;
    if (this.interrupt) Atomics.store(this.interrupt, 0, 0);
    return new Promise<T>((resolve) => {
      const job: Job = {
        id,
        kind,
        owner,
        handlers,
        resolve: resolve as Job["resolve"],
        remainingMs: kind === "farm" ? FARM_TIMEOUT_MS : kind === "test" ? TEST_TIMEOUT_MS : RUN_TIMEOUT_MS,
        startedAt: 0,
        timer: null,
        killTimer: null,
        timedOut: false,
      };
      this.job = job;
      usePython.setState({ status: "running", owner });
      this.startTimer(job);
      this.worker!.postMessage(build(id));
    });
  }

  run(code: string, owner: string, handlers: RunHandlers = {}, files?: Record<string, string>): Promise<RunResult> {
    return this.submit<RunResult>("run", owner, handlers, (id) => ({ type: "run", id, code, files }));
  }

  test(code: string, tests: TestSpec[], owner: string): Promise<TestReport> {
    return this.submit<TestReport>("test", owner, {}, (id) => ({ type: "test", id, code, tests }));
  }

  trace(code: string, stdin: string[], owner: string, files?: Record<string, string>): Promise<TraceResult> {
    return this.submit<TraceResult>("trace", owner, {}, (id) => ({ type: "trace", id, code, stdin, files }));
  }

  /** Play a program on a field of the game. `world` is JSON from worldSpec(). */
  farm(code: string, world: string): Promise<FarmResult> {
    return this.submit<FarmResult>("farm", "farm", {}, (id) => ({ type: "farm", id, code, world }));
  }

  /** Answer a pending input() call. */
  provideInput(text: string) {
    const job = this.job;
    if (!job || !this.ctrl || !this.data) return;
    const bytes = new TextEncoder().encode(text);
    const n = Math.min(bytes.length, this.data.length);
    this.data.set(bytes.subarray(0, n));
    Atomics.store(this.ctrl, 1, n);
    Atomics.store(this.ctrl, 0, STDIN_READY);
    Atomics.notify(this.ctrl, 0);
    usePython.setState({ status: "running" });
    this.startTimer(job);
  }

  stop() {
    const job = this.job;
    if (!job || job.killTimer) return;
    if (job.timer) clearTimeout(job.timer);
    this.interruptJob(job);
  }

  get busy() {
    return this.job !== null;
  }
}

export const python = new PythonRuntime();
