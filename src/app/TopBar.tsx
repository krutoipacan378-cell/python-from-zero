import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/cn";
import { usePalette } from "@/features/palette/CommandPalette";
import { PyStatus } from "@/features/course/PyStatus";
import { Kbd } from "@/ui/Kbd";
import { MenuIcon, SearchIcon } from "@/ui/Icon";

export function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2 rounded-sm text-[14px] font-semibold tracking-[-0.02em] text-fg">
      <span aria-hidden="true" className="h-[15px] w-[7px] rounded-[1.5px] bg-accent transition-shadow duration-150 group-hover:shadow-[var(--glow-accent)]" />
      <span>
        python<span className="font-normal text-subtle">zero</span>
      </span>
    </Link>
  );
}

export function TopBar({ children, onMenu }: { children?: React.ReactNode; onMenu?: () => void }) {
  const openPalette = usePalette((s) => s.set);
  return (
    <header className="flex h-12 shrink-0 items-center gap-4 border-b border-line bg-base px-4">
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
      <nav className="hidden h-full items-stretch gap-1 sm:flex" aria-label="Разделы">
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
                "relative flex items-center px-2 text-[13px] transition-colors duration-150",
                "after:absolute after:inset-x-2 after:-bottom-px after:h-[2px] after:rounded-full after:transition-colors",
                isActive ? "text-fg after:bg-accent" : "text-subtle after:bg-transparent hover:text-fg",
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
