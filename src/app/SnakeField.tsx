import { useEffect, useRef, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { useGame } from "@/game/profile";
import { skinById } from "@/game/skins";
import type { Scene } from "./hero/snake3d";

/**
 * Hosts the 3D hero. three.js loads after the page is readable; without WebGL
 * the dotted ground stays. Elements marked `data-snake-wall` are never covered.
 */
export function SnakeField({ children, className }: { children: ReactNode; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const scene = useRef<Scene | null>(null);

  useEffect(() => {
    let alive = true;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    void Promise.all([import("./hero/snake3d"), document.fonts.load('700 50px "JetBrains Mono Variable"'), document.fonts.ready])
      .then(([m]) => {
        if (!alive || !host.current || !canvas.current) return;
        scene.current = m.mountSnake(host.current, canvas.current, labels.current.filter((x) => x !== null), still, skinById(useGame.getState().p.skin));
        canvas.current.style.opacity = "1";
      })
      .catch((e: unknown) => console.warn("3D-сцена недоступна", e));
    return () => {
      alive = false;
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  const drop = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("a,button")) return;
    scene.current?.drop(e.clientX, e.clientY);
  };

  return (
    <div ref={host} onClick={drop} className={cn("snake-grid relative isolate overflow-hidden", className)}>
      <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 -z-10 size-full opacity-0 transition-opacity duration-700" />
      <div aria-hidden="true" className="hero-shade pointer-events-none absolute inset-0 -z-10" />
      {children}
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          ref={(el) => {
            labels.current[i] = el;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 whitespace-nowrap rounded-lg bg-fg px-3 py-1.5 text-[14px] font-semibold text-base opacity-0"
        />
      ))}
    </div>
  );
}
