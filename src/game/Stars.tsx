import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

export function Stars({ n, big, ink, className }: { n: number; big?: boolean; ink?: boolean; className?: string }) {
  const s = big ? 30 : 17;
  return (
    <span className={cn("flex gap-1", className)} role="img" aria-label={`Звёзды: ${n} из 3`}>
      {[0, 1, 2].map((i) => (
        <motion.svg
          key={i}
          width={s}
          height={s}
          viewBox="0 0 20 20"
          aria-hidden="true"
          initial={big ? { scale: 0, rotate: -40 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.15 + i * 0.12, type: "spring", stiffness: 500, damping: 18 }}
        >
          <path
            d="M10 1.6l2.5 5.3 5.8.7-4.3 4 1.1 5.8L10 14.5l-5.1 2.9L6 11.6l-4.3-4 5.8-.7z"
            fill={i < n ? (ink ? "var(--color-accent-fg)" : "var(--color-accent)") : "none"}
            stroke={ink ? "var(--color-accent-fg)" : i < n ? "var(--color-accent)" : "var(--color-line-strong)"}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </motion.svg>
      ))}
    </span>
  );
}
