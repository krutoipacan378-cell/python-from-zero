import { Link, NavLink } from "react-router-dom";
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
    <header className="flex h-14 shrink-0 items-center gap-3 sm:gap-5 border-b border-line bg-base px-4">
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
      <nav className={cn("h-full items-stretch sm:flex sm:gap-1", onMenu ? "hidden" : "flex")} aria-label="Разделы">
        {[
          ["/", "Курс"],
          ["/bughunt", "Bug Hunt"],
          ["/settings", "Настройки"],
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
      </nav>
      <div className="min-w-0 flex-1">{children}</div>
      <div className="hidden sm:block">
        <PyStatus />
      </div>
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
