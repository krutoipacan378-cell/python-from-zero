/// <reference lib="webworker" />
import type { PyodideInterface } from "pyodide";
import runtimeSource from "./py/runtime.py?raw";
import tracerSource from "./py/tracer.py?raw";
import farmSource from "./py/farm.py?raw";
import toolsSource from "./py/tools.py?raw";
import requestsSource from "./py/requests_stub.py?raw";
import {
  STDIN_CANCELLED,
  STDIN_WAITING,
  type FromWorker,
  type ToWorker,
} from "./types";

declare const self: DedicatedWorkerGlobalScope;

let py: PyodideInterface | null = null;
let ctrl: Int32Array | null = null;
let stdinData: Uint8Array | null = null;
let currentId = 0;

const post = (m: FromWorker) => self.postMessage(m);

// ---- Output buffering: one postMessage per ~4KB or ~40ms, not per print().
const decOut = new TextDecoder();
const decErr = new TextDecoder();
let outBuf = "";
let errBuf = "";
let lastFlush = 0;

function flush() {
  if (outBuf) post({ type: "stdout", id: currentId, text: outBuf });
  if (errBuf) post({ type: "stderr", id: currentId, text: errBuf });
  outBuf = "";
  errBuf = "";
  lastFlush = performance.now();
}
function maybeFlush() {
  if (outBuf.length + errBuf.length > 4096 || performance.now() - lastFlush > 40) flush();
}

function readline(prompt: string): string | null {
  flush();
  if (!ctrl || !stdinData) {
    throw new Error("input() недоступен: браузер не дал SharedArrayBuffer");
  }
  Atomics.store(ctrl, 0, STDIN_WAITING);
  post({ type: "stdin-request", id: currentId, prompt });
  Atomics.wait(ctrl, 0, STDIN_WAITING);
  if (Atomics.load(ctrl, 0) === STDIN_CANCELLED) return null;
  const len = Atomics.load(ctrl, 1);
  return new TextDecoder().decode(stdinData.slice(0, len));
}

async function init(msg: Extract<ToWorker, { type: "init" }>) {
  try {
    const indexURL = new URL(`${import.meta.env.BASE_URL}pyodide/`, self.location.origin).href;
    const url = indexURL + "pyodide.mjs";
    const mod = (await import(/* @vite-ignore */ url)) as typeof import("pyodide");
    py = await mod.loadPyodide({ indexURL });

    py.setStdout({
      write: (b: Uint8Array) => {
        outBuf += decOut.decode(b, { stream: true });
        maybeFlush();
        return b.length;
      },
    });
    py.setStderr({
      write: (b: Uint8Array) => {
        errBuf += decErr.decode(b, { stream: true });
        maybeFlush();
        return b.length;
      },
    });

    if (msg.interrupt) py.setInterruptBuffer(new Int32Array(msg.interrupt));
    if (msg.ctrl && msg.data) {
      ctrl = new Int32Array(msg.ctrl);
      stdinData = new Uint8Array(msg.data);
    }
    py.registerJsModule("_bridge", { readline });
    py.runPython(runtimeSource);
    py.runPython(tracerSource);
    py.runPython(farmSource);
    py.runPython(toolsSource);
    py.globals.get("_install_requests")(requestsSource);
    post({ type: "ready", version: py.version });
  } catch (e) {
    post({ type: "init-error", message: e instanceof Error ? e.message : String(e) });
  }
}

/** pytest and sqlite3 are separate files: load them when a program first mentions them. */
const loaded = new Set<string>();
async function loadExtras(id: number, text: string) {
  const names = ["pytest", "sqlite3"].filter((name) => !loaded.has(name) && text.includes(name));
  if (!names.length) return;
  post({ type: "tools", id, loading: true });
  await py!.loadPackage(names, { messageCallback: () => {}, errorCallback: () => {} });
  names.forEach((name) => loaded.add(name));
  post({ type: "tools", id, loading: false });
}

function call(fn: string, ...args: unknown[]): string {
  const f = py!.globals.get(fn);
  try {
    return f(...args) as string;
  } finally {
    f.destroy();
  }
}

self.onmessage = async (e: MessageEvent<ToWorker>) => {
  const msg = e.data;
  if (msg.type === "init") return init(msg);
  if (!py) return post({ type: "fatal", id: msg.id, message: "Python ещё не загружен" });

  currentId = msg.id;
  lastFlush = performance.now();
  try {
    const more = msg.type === "farm" ? msg.world : JSON.stringify(msg.type === "test" ? msg.tests : (msg.files ?? {}));
    await loadExtras(msg.id, msg.code + more);
    if (msg.type === "run") {
      const res = JSON.parse(call("run_main", msg.code, JSON.stringify(msg.files ?? {})));
      flush();
      post({ type: "run-done", id: msg.id, result: res });
    } else if (msg.type === "test") {
      const res = JSON.parse(call("run_tests", msg.code, JSON.stringify(msg.tests)));
      flush();
      post({ type: "test-done", id: msg.id, report: res });
    } else if (msg.type === "trace") {
      const res = JSON.parse(call("trace_code", msg.code, JSON.stringify(msg.stdin), 1000, JSON.stringify(msg.files ?? {})));
      flush();
      post({ type: "trace-done", id: msg.id, result: res });
    } else if (msg.type === "farm") {
      const res = JSON.parse(call("run_farm", msg.code, msg.world));
      post({ type: "farm-done", id: msg.id, result: res });
    }
  } catch (err) {
    flush();
    post({ type: "fatal", id: msg.id, message: err instanceof Error ? err.message : String(err) });
  }
};
