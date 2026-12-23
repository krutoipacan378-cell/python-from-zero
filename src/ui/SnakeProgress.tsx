import { cn } from "@/lib/cn";

/**
 * Progress as a snake: one cell per item, the body fills as items get done and
 * the head (with eyes) sits on the last one.
 */
export function SnakeProgress({
  value,
  total,
  size = "md",
  label,
  className,
}: {
  value: number;
  total: number;
  size?: "sm" | "md";
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`${label}: ${value} из ${total}`}
      className={cn("flex", size === "sm" ? "gap-[3px]" : "gap-1", className)}
    >
      {Array.from({ length: total }, (_, i) => {
        const on = i < value;
        const head = i === value - 1;
        return (
          <span
            key={i}
            className={cn(
              "relative min-w-0 flex-1 transition-colors duration-300",
              size === "sm" ? "h-1.5" : "h-4",
              on ? "bg-accent" : "bg-line",
              // Filled cells join into one body.
              on && !head && (size === "sm" ? "-mr-[3px]" : "-mr-1"),
              i === 0 && "rounded-l-full",
              (head || (!on && i === total - 1)) && "rounded-r-full",
              !on && i !== total - 1 && i !== 0 && "rounded-[3px]",
              !on && i === 0 && "rounded-r-[3px]",
              !on && i === total - 1 && "rounded-l-[3px]",
            )}
          >
            {head && size === "md" && (
              <>
                <span className="absolute right-1.5 top-[4px] size-[3px] rounded-full bg-accent-fg" />
                <span className="absolute bottom-[4px] right-1.5 size-[3px] rounded-full bg-accent-fg" />
              </>
            )}
          </span>
        );
      })}
    </div>
  );
}
