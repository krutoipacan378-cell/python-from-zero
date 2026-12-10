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
      <pre className="overflow-x-auto rounded-lg border border-line bg-surface px-4 py-3 font-mono text-[12.5px]">
        {code}
      </pre>
    );
  }
  return <pre>{children}</pre>;
}

type Tone = "info" | "ai" | "warn";
const toneStyle: Record<Tone, { bar: string; label: string }> = {
  info: { bar: "bg-line-strong", label: "Заметка" },
  ai: { bar: "bg-accent", label: "Ревью ИИ-кода" },
  warn: { bar: "bg-warn", label: "Осторожно" },
};

function Note({ tone = "info", children }: { tone?: Tone; children?: ReactNode }) {
  const t = toneStyle[tone];
  return (
    <aside className="relative my-6 rounded-md border border-line bg-surface py-3 pl-5 pr-4 text-[14px]">
      <span className={cn("absolute inset-y-3 left-0 w-[2px] rounded-full", t.bar)} />
      <div className={cn("mb-1 text-2xs font-medium uppercase tracking-wider", tone === "ai" ? "text-accent" : "text-subtle")}>
        {t.label}
      </div>
      <div className="[&>p]:m-0 [&>p+p]:mt-2">{children}</div>
    </aside>
  );
}

export const mdxComponents = { pre: Pre, Note, AiBug };
