import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/cn";
import { useGame } from "./profile";

export function Toasts() {
  const toasts = useGame((s) => s.toasts);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-16 z-50 flex flex-col items-center gap-2 px-4" aria-live="polite">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: -16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ type: "spring", stiffness: 520, damping: 34 }}
            className={cn(
              "flex items-center gap-3 rounded-xl px-4 py-2 text-[14px] font-medium shadow-[0_12px_30px_-10px_#000]",
              t.big ? "bg-accent text-[16px] text-accent-fg" : "bg-raised text-fg ring-1 ring-line-strong",
            )}
          >
            {t.text}
            {t.xp ? <span className={cn("tnum font-semibold", !t.big && "text-accent")}>+{t.xp} опыта</span> : null}
            {t.coins ? <span className="tnum font-semibold">+{t.coins} монет</span> : null}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
