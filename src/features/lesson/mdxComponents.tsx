import { Children, isValidElement, type ReactNode } from "react";
import { RunnableCode, StaticCode } from "./RunnableCode";
import { cn } from "@/lib/cn";
import { AiBug } from "./AiBug";

function textOf(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(textOf).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children);
  return "";
}

function Pre({ children }: { children?: ReactNode }) {
  const child = Children.only(children);
  if (isValidElement<{ className?: string; "data-meta"?: string; children?: ReactNode }>(child)) {
    const lang = child.props.className?.replace("language-", "") ?? "";
    const meta = child.props["data-meta"] ?? "";
    const code = textOf(child.props.children);
    if (lang === "python" && meta.split(/\s+/).includes("run")) return <RunnableCode code={code} />;
    if (lang === "python") return <StaticCode code={code} />;
    return (
      <pre className="overflow-x-auto rounded-lg border border-line bg-surface px-4 py-3 font-mono text-[12.5px] leading-relaxed text-[#cfcfcf]">
        {code}
      </pre>
    );
  }
  return <pre>{children}</pre>;
}

type Tone = "info" | "ai" | "warn";
const toneStyle: Record<Tone, { bar: string; bg: string; label: string; labelCls: string }> = {
  info: { bar: "bg-line-strong", bg: "", label: "Заметка", labelCls: "text-muted" },
  ai: { bar: "bg-accent", bg: "bg-accent/[0.045]", label: "Ревью кода от ИИ", labelCls: "text-accent" },
  warn: { bar: "bg-warn", bg: "bg-warn/[0.05]", label: "Осторожно", labelCls: "text-warn" },
};

function Note({ tone = "info", children }: { tone?: Tone; children?: ReactNode }) {
  const t = toneStyle[tone];
  return (
    <aside className={cn("relative my-7 rounded-r-lg py-4 pl-6 pr-5 text-[14.5px] leading-relaxed", t.bg)}>
      <span className={cn("absolute inset-y-0 left-0 w-[3px] rounded-full", t.bar)} />
      <div className={cn("mb-1.5 text-[13px] font-semibold", t.labelCls)}>{t.label}</div>
      <div className="[&>ol]:mt-2 [&>p]:m-0 [&>p+p]:mt-2 [&>ul]:mt-2">{children}</div>
    </aside>
  );
}

export const mdxComponents = { pre: Pre, Note, AiBug };
