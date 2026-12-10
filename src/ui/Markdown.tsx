import { useMemo } from "react";
import { marked } from "marked";
import { cn } from "@/lib/cn";

marked.setOptions({ gfm: true, breaks: false });

/** Renders trusted course markdown (task statements, explanations). */
export function Markdown({ text, className }: { text: string; className?: string }) {
  const html = useMemo(() => marked.parse(text, { async: false }) as string, [text]);
  return <div className={cn("prose prose-sm", className)} dangerouslySetInnerHTML={{ __html: html }} />;
}
