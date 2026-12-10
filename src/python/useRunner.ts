import { useCallback, useEffect, useRef, useState } from "react";
import { python, usePython } from "./runtime";
import type { RunResult, TestReport, TestSpec } from "./types";

export type ChunkKind = "out" | "err" | "in" | "sys";
export interface Chunk {
  kind: ChunkKind;
  text: string;
}

const MAX_CHARS = 200_000;

/**
 * Console state for one "run surface" (an inline example, the workspace, a notebook cell).
 * Output arriving from the worker is batched per animation frame.
 */
export function useRunner(owner: string) {
  const [chunks, setChunks] = useState<Chunk[]>([]);
  const [prompt, setPrompt] = useState<string | null>(null);
  const [lastRun, setLastRun] = useState<RunResult | null>(null);
  const pending = useRef<Chunk[]>([]);
  const raf = useRef<number | null>(null);
  const status = usePython((s) => s.status);
  const activeOwner = usePython((s) => s.owner);

  const flush = useCallback(() => {
    raf.current = null;
    const add = pending.current;
    pending.current = [];
    if (!add.length) return;
    setChunks((prev) => {
      const next = prev.slice();
      for (const c of add) {
        const last = next[next.length - 1];
        if (last && last.kind === c.kind) next[next.length - 1] = { kind: c.kind, text: last.text + c.text };
        else next.push(c);
      }
      let total = next.reduce((n, c) => n + c.text.length, 0);
      while (total > MAX_CHARS && next.length > 1) total -= next.shift()!.text.length;
      if (total > MAX_CHARS) next[0] = { ...next[0], text: next[0].text.slice(total - MAX_CHARS) };
      return next;
    });
  }, []);

  const push = useCallback(
    (kind: ChunkKind, text: string) => {
      pending.current.push({ kind, text });
      if (raf.current == null) raf.current = requestAnimationFrame(flush);
    },
    [flush],
  );

  useEffect(() => () => {
    if (raf.current != null) cancelAnimationFrame(raf.current);
  }, []);

  const run = useCallback(
    async (code: string, files?: Record<string, string>): Promise<RunResult | null> => {
      if (python.busy) return null;
      setChunks([]);
      setLastRun(null);
      pending.current = [];
      const t0 = performance.now();
      const res = await python.run(code, owner, {
        onStdout: (t) => push("out", t),
        onStderr: (t) => push("err", t),
        onInput: (p) => {
          if (p) push("out", p);
          setPrompt(p);
        },
      }, files);
      setPrompt(null);
      const ms = Math.round(performance.now() - t0);
      if (res.timedOut) push("sys", `\nОстановлено по таймауту (${ms} мс). Проверь условие выхода из цикла.\n`);
      else if (res.interrupted) push("sys", "\nОстановлено.\n");
      else if (res.error?.hint) push("sys", `\n${res.error.hint}\n`);
      setLastRun(res);
      return res;
    },
    [owner, push],
  );

  const test = useCallback(
    async (code: string, tests: TestSpec[]): Promise<TestReport | null> => {
      if (python.busy) return null;
      return python.test(code, tests, owner);
    },
    [owner],
  );

  const submitInput = useCallback(
    (text: string) => {
      push("in", text + "\n");
      setPrompt(null);
      python.provideInput(text);
    },
    [push],
  );

  const clear = useCallback(() => {
    setChunks([]);
    setLastRun(null);
  }, []);

  const mine = activeOwner === owner;
  return {
    chunks,
    prompt,
    lastRun,
    run,
    test,
    stop: () => python.stop(),
    submitInput,
    clear,
    status,
    /** This surface's job is running. */
    running: mine && (status === "running" || status === "input"),
    /** Another surface is using Python, or it is not ready. */
    blocked: (!mine && (status === "running" || status === "input")) || status === "loading" || status === "restarting",
  };
}
