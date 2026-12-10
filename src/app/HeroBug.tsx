import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/cn";
import { bugHunts } from "@/content/extra";

/** The home page's one memorable thing: a real AI bug you can find right away. */

const CODE = [
  "def discount(price):",
  "    if price >= 500:",
  "        return price * 0.1",
  "    return 0",
  "",
  "def final_price(price):",
  "    print(price - discount(price))",
  "",
  "print(final_price(1000) + 50)",
];
const BUG_LINE = 7;
const CRASH_LINE = 9;

const TRACEBACK = [
  "Traceback (most recent call last):",
  '  File "main.py", line 9, in <module>',
  "    print(final_price(1000) + 50)",
  "TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'",
];

const KEYWORDS = new Set(["def", "if", "return", "else", "for", "in", "while"]);
const BUILTINS = new Set(["print"]);

function highlight(line: string) {
  const parts: { text: string; cls?: string }[] = [];
  const re = /(\s+|[A-Za-z_][A-Za-z0-9_]*|\d+(?:\.\d+)?|>=|[()+\-*:.,])/g;
  let m: RegExpExecArray | null;
  let prev = "";
  while ((m = re.exec(line))) {
    const tok = m[0];
    let cls: string | undefined;
    if (KEYWORDS.has(tok)) cls = "text-[#ff8b8b]";
    else if (BUILTINS.has(tok)) cls = "text-[#7fd6c2]";
    else if (/^\d/.test(tok)) cls = "text-[#e3a1ff]";
    else if (prev === "def") cls = "text-[#8cb8ff] font-medium";
    else if (/^[()+\-*:.,]|>=$/.test(tok)) cls = "text-[#9a9a9a]";
    parts.push({ text: tok, cls });
    if (tok.trim()) prev = tok;
  }
  return parts.map((p, i) => (
    <span key={i} className={p.cls}>
      {p.text}
    </span>
  ));
}

type Verdict = { line: number; ok: boolean } | null;

export function HeroBug() {
  const reduce = useReducedMotion();
  const [verdict, setVerdict] = useState<Verdict>(null);
  const found = verdict?.ok === true;

  const pick = (n: number) => {
    if (found || !CODE[n - 1].trim()) return;
    setVerdict({ line: n, ok: n === BUG_LINE });
  };

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_30px_80px_-40px_rgb(0_0_0/0.9)]">
        <div className="flex h-10 items-center gap-3 border-b border-line px-4">
          <span className="font-mono text-[12px] text-muted">main.py</span>
          <span className="hidden text-xs text-subtle sm:inline">написал Claude</span>
          <span className="ml-auto truncate text-xs text-subtle">
            {found ? "баг найден" : "где причина?"}
          </span>
        </div>

        <div className="py-3 font-mono text-[13px] leading-[1.75] [font-variant-ligatures:none]" role="list" aria-label="Код от ИИ">
          {CODE.map((text, i) => {
            const n = i + 1;
            const isBug = found && n === BUG_LINE;
            const isMiss = verdict && !verdict.ok && verdict.line === n;
            const isCrash = n === CRASH_LINE;
            const empty = !text.trim();
            return (
              <button
                key={n}
                type="button"
                role="listitem"
                disabled={empty || found}
                onClick={() => pick(n)}
                aria-label={`Строка ${n}${empty ? ", пустая" : ""}`}
                className={cn(
                  "relative flex w-full items-center pr-4 text-left transition-colors duration-150",
                  !empty && !found && "cursor-pointer hover:bg-white/[0.035]",
                  isBug && "bg-accent/[0.11]",
                  isMiss && "bg-err/[0.08]",
                )}
              >
                <span
                  className={cn(
                    "absolute inset-y-0 left-0 w-[2px] transition-colors duration-150",
                    isBug ? "bg-accent" : isMiss ? "bg-err" : isCrash ? "bg-err/50" : "bg-transparent",
                  )}
                />
                <span className="tnum w-11 shrink-0 select-none pr-4 text-right text-[12px] text-[#4a4a4a]">{n}</span>
                <span className="whitespace-pre text-[#e4e4e4]">{highlight(text)}</span>
                {isBug && (
                  <motion.span
                    initial={reduce ? false : { opacity: 0, x: -4 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="ml-auto hidden pl-4 font-sans text-xs font-medium text-accent sm:inline"
                  >
                    причина здесь
                  </motion.span>
                )}
                {isCrash && !isBug && (
                  <span className="ml-auto hidden pl-4 font-sans text-xs text-err/80 sm:inline">упало здесь</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="border-t border-line bg-base px-4 py-3 font-mono text-[12px] leading-[1.65]">
          {TRACEBACK.map((t, i) => (
            <motion.div
              key={i}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + i * 0.14, duration: 0.2 }}
              className={cn("whitespace-pre-wrap break-words", i === TRACEBACK.length - 1 ? "text-err" : "text-subtle")}
            >
              {t}
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-4 min-h-[4.5rem] text-[14px] leading-relaxed" aria-live="polite">
        <AnimatePresence mode="wait">
          {!verdict && (
            <motion.p key="ask" exit={{ opacity: 0 }} className="text-muted">
              Программа упала на строке 9, но там ошибка только всплыла. Кликни по строке, где её причина.
            </motion.p>
          )}
          {verdict && !verdict.ok && (
            <motion.p
              key={`miss-${verdict.line}`}
              initial={reduce ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-muted"
            >
              {verdict.line === CRASH_LINE
                ? "Здесь ошибка стала видна. В traceback сказано NoneType: какая функция вернула None?"
                : "Эта строка работает как задумано. Подсказка: что возвращает final_price?"}
            </motion.p>
          )}
          {found && (
            <motion.div
              key="found"
              initial={reduce ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-fg"
            >
              Да. <code className="font-mono text-[13px]">final_price</code> печатает результат, а не возвращает его,
              поэтому её значение <code className="font-mono text-[13px]">None</code>. Исправление:{" "}
              <code className="font-mono text-[13px] text-accent">return price - discount(price)</code>.{" "}
              <Link to="/bughunt" className="text-muted underline decoration-accent/50 underline-offset-4 hover:text-accent">
                Ещё {bugHunts.length} таких задач в Bug Hunt
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
