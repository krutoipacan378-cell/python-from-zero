import { create } from "zustand";
import type { Lesson } from "@/content";
import type { CodeTask, FindbugTask } from "@/content/schema";

export type WorkspaceTask = { lesson: Lesson; task: CodeTask | FindbugTask };

interface WorkspaceState {
  active: WorkspaceTask | null;
  /** Bumped to ask the workspace to reload code (reset / load solution). */
  nonce: number;
  /** Mobile: which pane is visible. */
  mobilePane: "lesson" | "code";
  open: (t: WorkspaceTask) => void;
  close: () => void;
  setMobilePane: (p: "lesson" | "code") => void;
}

export const useWorkspace = create<WorkspaceState>((set) => ({
  active: null,
  nonce: 0,
  mobilePane: "lesson",
  open: (t) => set((s) => ({ active: t, nonce: s.nonce + 1, mobilePane: "code" })),
  close: () => set({ active: null }),
  setMobilePane: (p) => set({ mobilePane: p }),
}));
