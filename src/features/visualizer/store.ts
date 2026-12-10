import { create } from "zustand";

interface VisualizerState {
  open: boolean;
  code: string;
  stdin: string[];
  files: Record<string, string>;
  /** Bumped on every show() so the dialog re-traces. */
  nonce: number;
  show: (code: string, stdin?: string[], files?: Record<string, string>) => void;
  close: () => void;
}

export const useVisualizer = create<VisualizerState>((set) => ({
  open: false,
  code: "",
  stdin: [],
  files: {},
  nonce: 0,
  show: (code, stdin = [], files = {}) => set((s) => ({ open: true, code, stdin, files, nonce: s.nonce + 1 })),
  close: () => set({ open: false }),
}));
