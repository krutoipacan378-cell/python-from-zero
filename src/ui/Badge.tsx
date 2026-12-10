import { cn } from "@/lib/cn";

type Tone = "neutral" | "accent" | "ok" | "err" | "warn";
const tones: Record<Tone, string> = {
  neutral: "text-muted border-line-strong",
  accent: "text-accent border-accent/30 bg-accent/5",
  ok: "text-ok border-ok/30 bg-ok/5",
  err: "text-err border-err/30 bg-err/5",
  warn: "text-warn border-warn/30 bg-warn/5",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center gap-1 rounded border px-1.5 font-mono text-[10.5px] uppercase tracking-wide",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
