import { readSettings } from "@/lib/settings";

/** Tiny synthesised sounds: no files, nothing plays before the first click. */
let ctx: AudioContext | null = null;

type Note = [freq: number, at: number, length: number, type?: OscillatorType, volume?: number];
const SOUNDS: Record<string, Note[]> = {
  step: [[190, 0, 0.04, "triangle", 0.05]],
  eat: [[520, 0, 0.05, "square", 0.05], [780, 0.05, 0.07, "square", 0.05]],
  harvest: [[660, 0, 0.06, "triangle", 0.12], [990, 0.06, 0.1, "triangle", 0.1]],
  bump: [[110, 0, 0.16, "sawtooth", 0.09]],
  gate: [[330, 0, 0.08, "triangle", 0.12], [440, 0.08, 0.08, "triangle", 0.12], [660, 0.16, 0.16, "triangle", 0.12]],
  good: [[620, 0, 0.07, "triangle", 0.12], [930, 0.07, 0.12, "triangle", 0.12]],
  bad: [[220, 0, 0.1, "triangle", 0.12], [165, 0.1, 0.16, "triangle", 0.12]],
  win: [[523, 0, 0.1, "triangle", 0.14], [659, 0.1, 0.1, "triangle", 0.14], [784, 0.2, 0.1, "triangle", 0.14], [1047, 0.3, 0.3, "triangle", 0.14]],
  level: [[392, 0, 0.12, "triangle", 0.14], [523, 0.12, 0.12, "triangle", 0.14], [784, 0.24, 0.4, "triangle", 0.14]],
};

export function play(name: keyof typeof SOUNDS) {
  if (!readSettings().sound) return;
  try {
    ctx ??= new AudioContext();
    if (ctx.state === "suspended") void ctx.resume();
    const t0 = ctx.currentTime + 0.01;
    for (const [freq, at, length, type = "triangle", volume = 0.1] of SOUNDS[name]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(volume, t0 + at);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + at + length);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t0 + at);
      osc.stop(t0 + at + length + 0.02);
    }
  } catch {
    /* no audio device */
  }
}
