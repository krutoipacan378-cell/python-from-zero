import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Command } from "cmdk";
import { AnimatePresence, motion } from "framer-motion";
import { create } from "zustand";
import { course, allLessons, getModule } from "@/content";
import { useWorkspace } from "@/features/workspace/store";
import { Kbd } from "@/ui/Kbd";
import { SearchIcon } from "@/ui/Icon";

export const usePalette = create<{ open: boolean; set: (o: boolean) => void }>((set) => ({
  open: false,
  set: (open) => set({ open }),
}));

const kindLabel = { code: "задача", predict: "предскажи вывод", findbug: "найди баг" } as const;

export function CommandPalette() {
  const open = usePalette((s) => s.open);
  const setOpen = usePalette((s) => s.set);
  const navigate = useNavigate();
  const closeTask = useWorkspace((s) => s.close);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(!usePalette.getState().open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  const go = (path: string) => {
    setOpen(false);
    navigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.12 }}
          onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -6 }}
            transition={{ duration: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
            className="w-full max-w-[600px] overflow-hidden rounded-xl border border-line-strong bg-surface shadow-[0_24px_64px_rgb(0_0_0/0.6)]"
          >
            <Command
              label="Командная палитра"
              loop
              onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
              className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:pb-1 [&_[cmdk-group-heading]]:pt-3 [&_[cmdk-group-heading]]:text-2xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-subtle"
            >
              <div className="flex items-center gap-2.5 border-b border-line px-4">
                <SearchIcon size={15} className="text-subtle" />
                <Command.Input
                  autoFocus
                  value={query}
                  onValueChange={setQuery}
                  placeholder="Уроки, задачи, темы…"
                  className="h-12 flex-1 bg-transparent text-[14px] text-fg outline-none placeholder:text-subtle"
                />
                <Kbd>Esc</Kbd>
              </div>
              <Command.List className="max-h-[min(420px,60vh)] overflow-auto p-1.5">
                <Command.Empty className="px-3 py-8 text-center text-[13px] text-subtle">Ничего не найдено</Command.Empty>

                <Command.Group heading="Переходы">
                  <Item onSelect={() => go("/")} title="Обзор курса" meta="главная" />
                  <Item
                    onSelect={() => {
                      closeTask();
                      setOpen(false);
                    }}
                    title="Свободный код в редакторе"
                    meta="редактор"
                  />
                </Command.Group>

                <Command.Group heading="Уроки">
                  {allLessons.map((l) => (
                    <Item
                      key={l.id}
                      value={`lesson ${l.id} ${l.title}`}
                      keywords={[getModule(l.moduleId)?.title ?? "", ...l.topics, l.summary]}
                      onSelect={() => go(`/learn/${l.moduleId}/${l.slug}`)}
                      title={l.title}
                      meta={getModule(l.moduleId)?.title}
                    />
                  ))}
                </Command.Group>

                {query.length > 0 && (
                  <Command.Group heading="Задачи">
                    {allLessons.flatMap((l) =>
                      l.tasks.map((t) => (
                        <Item
                          key={`${l.id}/${t.id}`}
                          value={`task ${l.id}/${t.id} ${t.title}`}
                          keywords={[l.title, ...t.topics, kindLabel[t.kind]]}
                          onSelect={() => go(`/learn/${l.moduleId}/${l.slug}?task=${t.id}`)}
                          title={t.title}
                          meta={`${kindLabel[t.kind]} · ${l.title}`}
                        />
                      )),
                    )}
                  </Command.Group>
                )}

                <Command.Group heading="Модули">
                  {course.map((m) => (
                    <Item
                      key={m.id}
                      value={`module ${m.id} ${m.title}`}
                      keywords={[m.summary]}
                      onSelect={() => (m.lessons[0] ? go(`/learn/${m.id}/${m.lessons[0].slug}`) : go(`/#${m.id}`))}
                      title={`${String(m.order).padStart(2, "0")}  ${m.title}`}
                      meta={`${m.hours} ч${m.lessons.length ? "" : " · скоро"}`}
                    />
                  ))}
                </Command.Group>
              </Command.List>
              <div className="flex items-center gap-4 border-t border-line px-4 py-2 text-2xs text-subtle">
                <span className="flex items-center gap-1.5">
                  <Kbd>↑</Kbd>
                  <Kbd>↓</Kbd> выбор
                </span>
                <span className="flex items-center gap-1.5">
                  <Kbd>↵</Kbd> открыть
                </span>
                <span className="ml-auto">заметки и справочник появятся на этапе 4</span>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Item({
  title,
  meta,
  onSelect,
  value,
  keywords,
}: {
  title: string;
  meta?: string;
  onSelect: () => void;
  value?: string;
  keywords?: string[];
}) {
  return (
    <Command.Item
      value={value ?? title}
      keywords={keywords}
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-[13.5px] text-muted transition-colors duration-100 data-[selected=true]:bg-hover data-[selected=true]:text-fg"
    >
      <span className="min-w-0 flex-1 truncate">{title}</span>
      {meta && <span className="shrink-0 truncate text-2xs text-subtle">{meta}</span>}
    </Command.Item>
  );
}
