import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";
import { usePalette } from "@/features/palette/CommandPalette";
import { PyStatus } from "@/features/course/PyStatus";
import { Kbd } from "@/ui/Kbd";
import { MenuIcon, SearchIcon } from "@/ui/Icon";

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 rounded-sm text-[13px] font-semibold tracking-tight text-fg">
      <svg width="18" height="18" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="0.5" y="0.5" width="31" height="31" rx="7" fill="#111" stroke="#2e2e2e" />
        <path d="M9 11l5 5-5 5" fill="none" stroke="#5b9dff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 21h7" stroke="#ededed" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
      <span>
        python<span className="text-subtle">/</span>zero
      </span>
    </Link>
  );
}

export function TopBar({ children, onMenu }: { children?: React.ReactNode; onMenu?: () => void }) {
  const openPalette = usePalette((s) => s.set);
  return (
    <header className="flex h-11 shrink-0 items-center gap-3 border-b border-line bg-base px-3">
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
      <nav className="hidden items-center gap-0.5 sm:flex" aria-label="Разделы">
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
                "rounded-md px-2 py-1 text-[12.5px] transition-colors duration-150",
                isActive ? "bg-hover text-fg" : "text-subtle hover:text-fg",
              )
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="min-w-0 flex-1">{children}</div>
      <PyStatus />
      <button
        onClick={() => openPalette(true)}
        className="flex h-7 items-center gap-2 rounded-md border border-line bg-surface pl-2 pr-1.5 text-[12.5px] text-subtle transition-colors duration-150 hover:border-line-strong hover:text-muted"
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
