import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { TopBar } from "@/app/TopBar";
import { useGame } from "@/game/profile";
import { Button } from "@/ui/Button";
import { SnakeProgress } from "@/ui/SnakeProgress";

/** The frame of every short game: where you are, how many are left, nothing else on the screen. */
export function Round({ title, done, total, children, aside }: { title: string; done: number; total: number; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="flex h-full flex-col">
      <TopBar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto flex min-h-full max-w-[860px] flex-col px-5 pb-16 pt-4 sm:px-8 sm:pt-8">
          <div className="flex items-center justify-between gap-4 text-[14px]">
            <h1 className="font-semibold">{title}</h1>
            <div className="flex items-center gap-5 text-muted">
              {aside}
              <Link to="/train" className="underline-offset-4 hover:text-fg hover:underline">
                Выйти
              </Link>
            </div>
          </div>
          <SnakeProgress value={done} total={total} label={title} className="mt-4" />
          <div className="flex flex-1 flex-col justify-center py-10">{children}</div>
        </div>
      </main>
    </div>
  );
}

export function RoundEnd({
  mode,
  score,
  unit,
  record,
  text,
  onAgain,
  children,
}: {
  mode: string;
  score: number;
  unit: string;
  record: boolean;
  text: string;
  onAgain: () => void;
  children?: ReactNode;
}) {
  const best = useGame((s) => s.best[mode] ?? 0);
  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[22px] bg-accent p-7 text-accent-fg sm:p-10">
      <div className="font-display text-[clamp(52px,12vw,104px)] font-extrabold leading-none tracking-[-0.04em]">{score}</div>
      <div className="mt-2 text-[18px] font-medium">
        {unit}
        {record ? ", новый рекорд" : best ? `, рекорд ${best}` : ""}
      </div>
      <p className="mt-4 max-w-[52ch] text-[16px]">{text}</p>
      {children}
      <div className="mt-7 flex flex-wrap gap-3">
        <Button variant="ink" size="lg" autoFocus onClick={onAgain}>
          Ещё раз
        </Button>
        <Link to="/train" className="inline-flex h-13 items-center px-3 text-[16px] font-medium underline-offset-4 hover:underline">
          Другая игра
        </Link>
      </div>
    </motion.div>
  );
}
