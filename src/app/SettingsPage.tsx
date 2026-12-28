import { useRef, useState } from "react";
import { download, exportAll, importAll } from "@/db/backup";
import { dayKey } from "@/game/profile";
import { Button } from "@/ui/Button";
import { useSettings } from "@/lib/settings";
import { exams } from "@/content/extra";
import { getModule } from "@/content";
import { useExams } from "@/db/exams";
import { Link } from "react-router-dom";
import { Page } from "./Page";
import { cn } from "@/lib/cn";

export function SettingsPage() {
  const gating = useSettings((s) => s.examGating);
  const sound = useSettings((s) => s.sound);
  const cards = useSettings((s) => s.lessonCards);
  const set = useSettings((s) => s.set);
  const recs = useExams((s) => s.recs);
  return (
    <Page width={720}>
      <h1 className="font-display text-[36px] font-extrabold tracking-[-0.03em] sm:text-[44px]">Настройки</h1>

      <section className="mt-8 panel rounded-[18px]">
        <Row
          title="Экзамены открывают модули"
          desc="Следующий модуль откроется только после экзамена предыдущего (порог 70%). Выключи, если хочешь читать курс в любом порядке."
        >
          <Toggle checked={gating} onChange={(v) => set({ examGating: v })} label="Экзамены открывают модули" />
        </Row>
        <Row title="Урок по одной карточке" desc="Теория идёт короткими шагами. Выключи, чтобы видеть урок одной страницей.">
          <Toggle checked={cards} onChange={(v) => set({ lessonCards: v })} label="Урок по одной карточке" />
        </Row>
        <Row title="Звуки" desc="Короткие сигналы на ферме и в тренажёре.">
          <Toggle checked={sound} onChange={(v) => set({ sound: v })} label="Звуки" />
        </Row>
      </section>

      <Backup />

      <h2 className="mt-10 text-[15px] font-semibold tracking-[-0.01em] text-fg">Экзамены</h2>
      <ol className="mt-3 overflow-hidden panel rounded-[18px]">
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

/** Everything lives in this browser, so the only copy elsewhere is the one saved here. */
function Backup() {
  const file = useRef<HTMLInputElement>(null);
  const [picked, setPicked] = useState<{ name: string; text: string } | null>(null);
  const [note, setNote] = useState("");
  return (
    <section className="mt-10">
      <h2 className="text-[20px] font-semibold tracking-[-0.02em]">Копия прогресса</h2>
      <p className="mt-2 max-w-[60ch] text-[15px] text-muted">
        Прогресс хранится только в этом браузере. Сохрани файл, чтобы перенести его на другой компьютер.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Button variant="primary" onClick={() => void exportAll().then((t) => download(`python-s-nulya-${dayKey()}.json`, t))}>
          Сохранить в файл
        </Button>
        <Button variant="secondary" onClick={() => file.current?.click()}>
          Загрузить из файла
        </Button>
        <input
          ref={file}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            setNote("");
            if (f) void f.text().then((text) => setPicked({ name: f.name, text }));
            e.target.value = "";
          }}
        />
      </div>
      {picked && (
        <div className="mt-4 rounded-[14px] bg-raised p-5 text-[15px]">
          <p>
            Заменить весь прогресс в этом браузере на <span className="font-semibold">{picked.name}</span>? Текущий пропадёт.
          </p>
          <div className="mt-3 flex gap-2">
            <Button
              variant="danger"
              onClick={() =>
                void importAll(picked.text)
                  .then(() => location.reload())
                  .catch((e: Error) => {
                    setNote(`Файл не загружен: ${e.message}`);
                    setPicked(null);
                  })
              }
            >
              Заменить
            </Button>
            <Button variant="ghost" onClick={() => setPicked(null)}>
              Отмена
            </Button>
          </div>
        </div>
      )}
      {note && <p className="mt-3 text-[15px] text-err">{note}</p>}
    </section>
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
        "relative mt-0.5 h-6 w-11 shrink-0 rounded-full transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        checked ? "bg-accent" : "bg-line-strong",
      )}
    >
      <span
        className={cn(
          "absolute left-0 top-1 size-4 rounded-full transition-transform duration-150",
          checked ? "translate-x-6 bg-accent-fg" : "translate-x-1 bg-fg",
        )}
      />
    </button>
  );
}
