import { create } from "zustand";

interface VisualizerState {
  open: boolean;
  code: string;
  stdin: string[];
  /** Bumped on every show() so the dialog re-traces. */
  nonce: number;
  show: (code: string, stdin?: string[]) => void;
  close: () => void;
}

export const useVisualizer = create<VisualizerState>((set) => ({
  open: false,
  code: "",
  stdin: [],
  nonce: 0,
  show: (code, stdin = []) => set((s) => ({ open: true, code, stdin, nonce: s.nonce + 1 })),
  close: () => set({ open: false }),
}));
