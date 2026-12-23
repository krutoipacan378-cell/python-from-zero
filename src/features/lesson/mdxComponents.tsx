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
      <pre className="overflow-x-auto rounded-[14px] bg-[#0c0c0d] px-5 py-4 font-mono text-[13px] ring-1 ring-line leading-relaxed text-[#cfcfcf]">
        {code}
      </pre>
    );
  }
  return <pre>{children}</pre>;
}

type Tone = "info" | "ai" | "warn";
const toneStyle: Record<Tone, { bg: string; label: string; labelCls: string }> = {
  info: { bg: "bg-hover", label: "Заметка", labelCls: "text-muted" },
  ai: { bg: "bg-accent/[0.09]", label: "Ревью кода от ИИ", labelCls: "text-accent" },
  warn: { bg: "bg-warn/[0.1]", label: "Осторожно", labelCls: "text-warn" },
};

function Note({ tone = "info", children }: { tone?: Tone; children?: ReactNode }) {
  const t = toneStyle[tone];
  return (
    <aside className={cn("relative my-8 rounded-[14px] px-5 py-4 text-[15px] leading-relaxed", t.bg)}>
      <div className={cn("mb-1.5 text-[14px] font-semibold", t.labelCls)}>{t.label}</div>
      <div className="[&>ol]:mt-2 [&>p]:m-0 [&>p+p]:mt-2 [&>ul]:mt-2">{children}</div>
    </aside>
  );
}

export const mdxComponents = { pre: Pre, Note, AiBug };
