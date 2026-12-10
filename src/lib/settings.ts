import { create } from "zustand";

// Settings live in localStorage (small, synchronous). Every access is guarded.
export interface Settings {
  /** Next module opens only after passing the previous module's exam. */
  examGating: boolean;
}
const KEY = "pfz:settings";
const defaults: Settings = { examGating: true };

export function readSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

export const useSettings = create<Settings & { set: (p: Partial<Settings>) => void }>((set) => ({
  ...readSettings(),
  set: (patch) => {
    set(patch);
    try {
      const { examGating } = { ...readSettings(), ...patch };
      localStorage.setItem(KEY, JSON.stringify({ examGating }));
    } catch {
      /* storage unavailable: setting lives for this session only */
    }
  },
}));

export function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}
export function writeLocal(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}
