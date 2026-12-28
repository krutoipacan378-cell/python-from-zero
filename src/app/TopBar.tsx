import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { levelOf, useGame } from "@/game/profile";
import { cn } from "@/lib/cn";
import { usePalette } from "@/features/palette/CommandPalette";
import { PyStatus } from "@/features/course/PyStatus";
import { Kbd } from "@/ui/Kbd";
import { MenuIcon, SearchIcon } from "@/ui/Icon";

export function Logo() {
  return (
    <Link to="/" aria-label="Python с нуля, главная" className="flex shrink-0 items-center gap-2.5 rounded-sm text-fg">
      <svg width="30" height="24" viewBox="0 0 30 24" fill="none" aria-hidden="true">
        <path d="M4 20h15a4 4 0 0 0 0-8H11a4 4 0 0 1 0-8h13" stroke="var(--color-accent)" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="24" cy="2.6" r="1.15" fill="#0a0a0a" />
        <circle cx="24" cy="5.6" r="1.15" fill="#0a0a0a" />
      </svg>
      <span className="font-display hidden text-[14px] font-bold tracking-[-0.02em] min-[420px]:inline">с нуля</span>
    </Link>
  );
}

export function TopBar({ children, onMenu }: { children?: React.ReactNode; onMenu?: () => void }) {
  const openPalette = usePalette((s) => s.set);
  return (
    <header className="flex h-14 shrink-0 items-center gap-3 sm:gap-5 bg-base px-4">
      {onMenu && (
        <button
          onClick={onMenu}
          className="-ml-1 grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-hover hover:text-fg lg:hidden"
          aria-label="Открыть курс"
        >
          <MenuIcon size={16} />
        </button>
      )}
      <Logo />
      <nav className={cn("h-full items-stretch md:flex md:gap-0.5", onMenu ? "hidden" : "hidden md:flex")} aria-label="Разделы">
        {[
          ["/", "Курс"],
          ["/play", "Ферма"],
          ["/train", "Тренажёр"],
          ["/bughunt", "Bug Hunt"],
        ].map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              cn(
                "my-auto flex h-9 items-center rounded-lg px-2 text-[13.5px] sm:px-3 sm:text-[14px] font-medium transition-colors duration-150",
                isActive ? "bg-hover text-fg" : "text-muted hover:text-fg",
              )
            }
          >
            {label}
          </NavLink>
        ))}
        <More />
      </nav>
      {!onMenu && (
        <div className="flex h-full md:hidden">
          <More phone />
        </div>
      )}
      <div className="min-w-0 flex-1">{children}</div>
      <div className="hidden xl:block">
        <PyStatus />
      </div>
      <Me />
      <button
        aria-label="Поиск"
        onClick={() => openPalette(true)}
        className="flex h-9 items-center gap-2 rounded-lg bg-raised px-2.5 sm:pl-3 sm:pr-2 text-[13.5px] text-subtle transition-colors duration-150 hover:bg-hover hover:text-fg"
      >
        <SearchIcon size={13} />
        <span className="hidden sm:inline">Поиск</span>
        <span className="hidden sm:inline-flex">
          <Kbd>Ctrl K</Kbd>
        </span>
      </button>
    </header>
  );
}

const MORE: [to: string, label: string, text: string][] = [
  ["/review", "Ревью кода", "Комментируй код Claude построчно"],
  ["/final", "Финальный экзамен", "Три часа по всему курсу"],
  ["/sandbox", "Песочница", "Свои программы из нескольких файлов"],
  ["/notebook", "Тетрадь", "Заметки с кодом, который запускается"],
  ["/cheatsheet", "Шпаргалка", "Команды с примерами и поиском"],
  ["/glossary", "Словарь", "Термины на русском и английском"],
  ["/settings", "Настройки", "Звук, порядок модулей, копия прогресса"],
];
const MAIN: [string, string][] = [
  ["/", "Курс"],
  ["/play", "Ферма"],
  ["/train", "Тренажёр"],
  ["/bughunt", "Bug Hunt"],
];

/** Everything that is not a daily destination. On phones it holds the whole navigation. */
export function More({ phone }: { phone?: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("pointerdown", out);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("pointerdown", out);
      window.removeEventListener("keydown", esc);
    };
  }, [open]);
  const here = MORE.some(([to]) => pathname.startsWith(to));
  return (
    <div ref={box} className="relative my-auto">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={cn(
          "flex h-9 items-center rounded-lg px-3 text-[14px] font-medium transition-colors duration-150",
          here || open ? "bg-hover text-fg" : "text-muted hover:text-fg",
        )}
      >
        {phone ? "Меню" : "Ещё"}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.12 }}
            className={cn(
              "z-40 max-h-[calc(100svh-72px)] overflow-y-auto rounded-[16px] bg-raised p-2 shadow-[0_24px_60px_-16px_#000] ring-1 ring-line-strong",
              phone ? "fixed inset-x-3 top-14" : "absolute left-0 top-11 w-[340px]",
            )}
          >
            {phone &&
              MAIN.map(([to, label]) => (
                <Link key={to} to={to} className="block rounded-[10px] px-3 py-3 text-[18px] font-semibold hover:bg-hover">
                  {label}
                </Link>
              ))}
            {MORE.map(([to, label, text]) => (
              <Link key={to} to={to} className="block rounded-[10px] px-3 py-2.5 transition-colors hover:bg-hover">
                <span className="block text-[15px] font-medium text-fg">{label}</span>
                <span className="block text-[13.5px] text-subtle">{text}</span>
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Level and streak; opens the profile. */
function Me() {
  const p = useGame((s) => s.p);
  const lv = levelOf(p.xp);
  return (
    <Link
      to="/me"
      aria-label={`Профиль: уровень ${lv.level}, монет ${p.coins}`}
      className="tnum flex h-9 shrink-0 items-center gap-2.5 rounded-lg px-2 text-[14px] font-semibold transition-colors hover:bg-hover"
    >
      <span className="relative grid size-7 place-items-center rounded-[8px] bg-accent text-[13px] text-accent-fg shadow-[0_2px_0_var(--color-accent-deep)]">{lv.level}</span>
      <span className="hidden h-1.5 w-14 overflow-hidden rounded-full bg-line-strong sm:block">
        <span className="block h-full rounded-full bg-accent transition-[width] duration-500" style={{ width: `${(lv.into / lv.need) * 100}%` }} />
      </span>
    </Link>
  );
}
