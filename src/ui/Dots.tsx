import { cn } from "@/lib/cn";

/** Difficulty meter: n of max filled bars. */
export function Difficulty({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <span className="inline-flex items-end gap-[2px]" aria-label={`Сложность ${value} из ${max}`}>
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={cn("w-[3px] rounded-[1px]", i < value ? "bg-muted" : "bg-line-strong")}
          style={{ height: 5 + i * 2 }}
        />
      ))}
    </span>
  );
}

export type Status = "todo" | "tried" | "done";
export function StatusDot({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block size-2 shrink-0 rounded-full",
        status === "done" && "bg-ok shadow-[0_0_8px_rgb(62_207_142/0.6)]",
        status === "tried" && "border border-accent/70 bg-accent/25",
        status === "todo" && "border border-line-strong",
        className,
      )}
    />
  );
}
