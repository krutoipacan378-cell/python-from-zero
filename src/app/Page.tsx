import type { ReactNode } from "react";
import { TopBar } from "./TopBar";

/** Simple scrolling page with the top bar. */
export function Page({ children, width = 1180 }: { children: ReactNode; width?: number }) {
  return (
    <div className="flex h-full flex-col">
      <TopBar />
      <main className="flex-1 overflow-y-auto">
        <div className="mx-auto px-5 pb-24 pt-12 sm:px-8 sm:pt-16" style={{ maxWidth: width }}>
          {children}
        </div>
      </main>
    </div>
  );
}
