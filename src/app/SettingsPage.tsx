import { useSettings } from "@/lib/settings";
import { exams } from "@/content/extra";
import { getModule } from "@/content";
import { useExams } from "@/db/exams";
import { Link } from "react-router-dom";
import { Page } from "./Page";
import { cn } from "@/lib/cn";

export function SettingsPage() {
  const gating = useSettings((s) => s.examGating);
  const set = useSettings((s) => s.set);
  const recs = useExams((s) => s.recs);
  return (
    <Page width={720}>
      <h1 className="text-[28px] font-semibold tracking-tight">Настройки</h1>

      <section className="mt-8 rounded-lg border border-line">
        <Row
          title="Экзамены открывают модули"
          desc="Следующий модуль откроется только после экзамена предыдущего (порог 70%). Выключи, если хочешь читать курс в любом порядке."
        >
          <Toggle checked={gating} onChange={(v) => set({ examGating: v })} label="Экзамены открывают модули" />
        </Row>
      </section>

      <h2 className="mt-10 text-[13px] font-medium uppercase tracking-wider text-subtle">Экзамены</h2>
      <ol className="mt-3 overflow-hidden rounded-lg border border-line">
        {exams.map((e) => {
          const r = recs[e.id];
          return (
            <li key={e.id} className="border-b border-line last:border-b-0">
              <Link to={`/exam/${e.id}`} className="flex items-center gap-4 px-4 py-3 text-[13.5px] transition-colors hover:bg-surface">
                <span className="min-w-0 flex-1 truncate">{getModule(e.id)?.title ?? e.title}</span>
                <span className="text-2xs text-subtle">{e.minutes} мин</span>
                <span className={cn("w-20 text-right font-mono text-xs", r?.passed ? "text-ok" : "text-subtle")}>
                  {r?.passed ? `сдан ${r.best}%` : r?.attempts.length ? `${r.best}%` : "не сдавал"}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </Page>
  );
}

function Row({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-6 px-4 py-4">
      <div className="min-w-0 flex-1">
        <div className="text-[14px] font-medium">{title}</div>
        <p className="mt-1 text-[13px] text-subtle">{desc}</p>
      </div>
      {children}
    </div>
  );
}

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative mt-0.5 h-5 w-9 shrink-0 rounded-full border transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        checked ? "border-accent bg-accent" : "border-line-strong bg-raised",
      )}
    >
      <span
        className={cn(
          "absolute top-[2px] size-3.5 rounded-full bg-white transition-transform duration-150",
          checked ? "translate-x-[17px]" : "translate-x-[2px]",
        )}
      />
    </button>
  );
}
