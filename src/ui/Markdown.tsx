import { useMemo } from "react";
import { marked } from "marked";
import { cn } from "@/lib/cn";

marked.setOptions({ gfm: true, breaks: false });

/** Renders trusted course markdown (task statements, explanations). `inline` skips paragraph wrapping. */
export function Markdown({ text, className, inline }: { text: string; className?: string; inline?: boolean }) {
  const html = useMemo(
    () => (inline ? marked.parseInline(text, { async: false }) : marked.parse(text, { async: false })) as string,
    [text, inline],
  );
  if (inline) return <span className={cn("prose-inline", className)} dangerouslySetInnerHTML={{ __html: html }} />;
  return <div className={cn("prose prose-sm", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
