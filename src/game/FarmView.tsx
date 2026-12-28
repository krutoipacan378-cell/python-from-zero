import { useEffect, useRef, useState } from "react";
import type { FarmEvent, FarmInit } from "@/python/types";
import { cn } from "@/lib/cn";
import type { FarmScene } from "./farm3d";
import { useGame } from "./profile";
import { play } from "./sound";
import { skinById } from "./skins";

const SOUND: Record<string, Parameters<typeof play>[0]> = {
  move: "step",
  eat: "eat",
  harvest: "harvest",
  sell: "harvest",
  bump: "bump",
  locked: "bump",
  spoil: "bad",
  gate: "gate",
};
const LENGTH: Record<string, number> = { move: 250, print: 620, look: 150, bump: 420, read: 480, locked: 420, scan: 420, gate: 420, wait: 170 };

export interface Playback {
  /** How many events have been shown. */
  at: number;
  playing: boolean;
  finished: boolean;
}

/**
 * Draws the field and replays a recorded run.
 * A new `events` array starts playing at once; `at` can be moved by the page for stepping.
 */
export function FarmView({
  init,
  events,
  at,
  playing,
  speed,
  onAt,
  className,
}: {
  init: FarmInit | null;
  events: FarmEvent[];
  at: number;
  playing: boolean;
  speed: number;
  onAt: (at: number) => void;
  className?: string;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState<FarmScene | null>(null);
  const skin = useGame((s) => s.p.skin);
  const shown = useRef<{ init: FarmInit | null; events: FarmEvent[]; at: number }>({ init: null, events: [], at: -1 });
  const cb = useRef(onAt);
  cb.current = onAt;

  useEffect(() => {
    let alive = true;
    let made: FarmScene | null = null;
    // A canvas that once had a WebGL context can't get a 2D one, so ask on a spare canvas first.
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    void document.fonts.load('700 40px "JetBrains Mono Variable"').catch(() => []).then(async () => {
      const mount = gl ? (await import("./farm3d")).mountFarm : (await import("./farm2d")).mountFarm2d;
      if (!alive || !host.current || !canvas.current || !bubble.current) return;
      made = mount(host.current, canvas.current, bubble.current, skinById(skin));
      shown.current.at = -1;
      setScene(made);
    });
    return () => {
      alive = false;
      made?.dispose();
      setScene(null);
    };
  }, [skin]);

  // Show position `at`: one event forward is animated, any other jump is instant.
  useEffect(() => {
    if (!scene || !init) return;
    const s = shown.current;
    const same = s.init === init && s.events === events;
    if (same && s.at === at) return;
    if (same && at === s.at + 1) {
      const e = events[at - 1];
      scene.play(e, (LENGTH[e.a] ?? 300) / speed);
      if (SOUND[e.a] && (e.a !== "move" || speed <= 2)) play(SOUND[e.a]);
    } else scene.seek(init, events, at);
    shown.current = { init, events, at };
  }, [scene, init, events, at, speed]);

  useEffect(() => {
    if (!playing || !scene || at >= events.length) return;
    const prev = at > 0 ? events[at - 1] : null;
    // Long programs play faster, so that nobody waits a minute for a loop.
    const rush = Math.max(1, events.length / 90);
    const ms = prev ? (LENGTH[prev.a] ?? 300) / speed / rush : 60;
    const t = setTimeout(() => cb.current(at + 1), ms);
    return () => clearTimeout(t);
  }, [playing, scene, at, events, speed]);

  const e = at > 0 ? events[at - 1] : null;
  let say: string | null = null;
  // Printed text stays in the bubble until the python does something else twice.
  for (let i = at - 1; i >= Math.max(0, at - 3); i--) {
    if (events[i].a === "print") {
      say = events[i].k ?? "";
      break;
    }
  }
  const saw = e && (e.a === "look" || e.a === "read") ? `${e.a === "read" ? "read()" : "вижу"}: ${e.k}` : null;

  return (
    <div ref={host} className={cn("relative overflow-hidden", className)}>
      <canvas key={skin} ref={canvas} className="absolute inset-0 size-full" role="img" aria-label="Поле с Питоном" />
      <div
        ref={bubble}
        className={cn(
          "pointer-events-none absolute left-0 top-0 max-w-[min(300px,80%)] truncate rounded-xl px-3 py-1.5 font-mono text-[14px] font-semibold transition-opacity duration-100",
          say !== null ? "bg-fg text-accent-fg" : "bg-raised text-muted",
          say === null && !saw && "opacity-0",
        )}
      >
        {say ?? saw ?? " "}
      </div>
    </div>
  );
}
