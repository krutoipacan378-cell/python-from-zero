import { useEffect, useRef, useState } from "react";
import type { Chunk } from "@/python/useRunner";
import { cn } from "@/lib/cn";

interface Props {
  chunks: Chunk[];
  prompt: string | null;
  onSubmit: (text: string) => void;
  className?: string;
  empty?: React.ReactNode;
}

export function Console({ chunks, prompt, onSubmit, className, empty }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState("");

  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [chunks, prompt]);

  useEffect(() => {
    if (prompt !== null) input.current?.focus();
  }, [prompt]);

  const isEmpty = chunks.length === 0 && prompt === null;

  return (
    <div
      ref={box}
      className={cn("overflow-auto font-mono text-[12.5px] leading-[1.6]", className)}
      onClick={() => prompt !== null && input.current?.focus()}
    >
      {isEmpty && empty}
      <pre className="whitespace-pre-wrap break-words">
        {chunks.map((c, i) => (
          <span
            key={i}
            className={cn(
              c.kind === "out" && "text-[#e4e4e4]",
              c.kind === "err" && "text-err",
              c.kind === "in" && "text-accent",
              c.kind === "sys" && "text-subtle",
            )}
          >
            {c.text}
          </span>
        ))}
        {prompt !== null && (
          <form
            className="inline"
            onSubmit={(e) => {
              e.preventDefault();
              onSubmit(value);
              setValue("");
            }}
          >
            <input
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              aria-label="Ввод для input()"
              className="inline-block min-w-[8ch] border-0 bg-transparent p-0 font-mono text-[12.5px] text-accent caret-accent outline-none"
              style={{ width: `${Math.max(8, value.length + 2)}ch` }}
              autoComplete="off"
              spellCheck={false}
            />
          </form>
        )}
      </pre>
    </div>
  );
}
