import { Link, useNavigate } from "react-router-dom";
import { course } from "@/content";
import { missions } from "@/content/missions";
import type { Mission } from "@/content/missionSchema";
import { useGame } from "@/game/profile";
import { Stars } from "@/game/Stars";
import { Button } from "@/ui/Button";
import { Page } from "@/app/Page";
import { cn } from "@/lib/cn";
import { MapPreview } from "./MapPreview";

/** Every mission of the farm, module by module, with the next one on top. */
export function PlayHub() {
  const navigate = useNavigate();
  const recs = useGame((s) => s.missions);
  const next = missions.find((m) => !recs[m.key]?.stars) ?? missions[0];
  const stars = missions.reduce((n, m) => n + (recs[m.key]?.stars ?? 0), 0);
  return (
    <Page width={1240}>
      <section className="overflow-hidden rounded-[24px] bg-accent text-accent-fg">
        <div className="grid items-stretch lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col p-7 sm:p-10">
            <h1 className="font-display text-balance text-[clamp(32px,5vw,58px)] font-extrabold leading-[1.02] tracking-[-0.035em]">{next.title}</h1>
            <p className="mt-5 max-w-[44ch] text-[18px] leading-relaxed">{next.story}</p>
            <div className="mt-8 lg:mt-auto lg:pt-10">
              <Button variant="ink" size="lg" onClick={() => navigate(`/play/${next.key}`)}>
                {recs[next.key]?.tries ? "Продолжить миссию" : "Играть"}
              </Button>
            </div>
          </div>
          <div className="farm-ground m-2 mt-0 grid min-h-[220px] place-items-center rounded-[18px] p-6 lg:ml-0 lg:mt-2 lg:min-h-[380px]">
            <MapPreview map={next.worlds[0].map} className="max-h-[320px] w-full" />
          </div>
        </div>
      </section>
      <p className="tnum mt-6 text-[16px] text-muted">
        Собрано звёзд: <span className="font-semibold text-fg">{stars}</span> из {missions.length * 3}. Любую миссию можно открыть сразу, порядок только советует.
      </p>
      {course.map((mod) => {
        const list = missions.filter((m) => m.moduleId === mod.id);
        if (!list.length) return null;
        return (
          <section key={mod.id} className="mt-14">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-[24px] font-semibold tracking-[-0.025em]">{mod.title}</h2>
              <span className="tnum text-[14px] text-subtle">
                {list.filter((m) => recs[m.key]?.stars).length} из {list.length}
              </span>
            </div>
            <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((m) => (
                <MissionCard key={m.key} m={m} stars={recs[m.key]?.stars ?? 0} next={m === next} />
              ))}
            </ul>
          </section>
        );
      })}
    </Page>
  );
}

function MissionCard({ m, stars, next }: { m: Mission; stars: number; next: boolean }) {
  return (
    <li>
      <Link
        to={`/play/${m.key}`}
        className={cn(
          "group flex h-full items-center gap-4 rounded-[16px] bg-surface p-3 pr-5 transition-colors duration-150 hover:bg-raised",
          next && "ring-2 ring-accent",
        )}
      >
        <span className="grid size-[76px] shrink-0 place-items-center overflow-hidden rounded-[11px] bg-base p-1.5">
          <MapPreview map={m.worlds[0].map} className="max-h-full w-full" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[17px] font-semibold leading-snug tracking-[-0.01em]">{m.title}</span>
          <span className="mt-2 flex items-center gap-3 text-[13px] text-subtle">
            <Stars n={stars} />
            {m.kind === "fix" && "чинить код Claude"}
          </span>
        </span>
      </Link>
    </li>
  );
}
