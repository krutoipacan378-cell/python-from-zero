import { parse } from "yaml";
import { missionFileSchema, type Mission } from "./missionSchema";
import { allLessons } from "./index";

const files = import.meta.glob<string>("/content/missions/*.yaml", { query: "?raw", import: "default", eager: true });

/** In course order: module, then lesson, then the order in the file. */
export const missions: Mission[] = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b))
  .flatMap(([path, raw]) => {
    const moduleId = path.split("/").pop()!.replace(/\.yaml$/, "");
    const r = missionFileSchema.safeParse(parse(raw));
    if (!r.success) {
      throw new Error(`Ошибка в ${path}:\n${r.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n")}`);
    }
    return r.data.map((m) => ({ ...m, moduleId, key: `${moduleId}/${m.id}` }));
  });

export const getMission = (key: string) => missions.find((m) => m.key === key);
export const missionsOf = (lessonId: string) => missions.filter((m) => `${m.moduleId}/${m.lesson}` === lessonId);
export const lessonOf = (m: Mission) => allLessons.find((l) => l.id === `${m.moduleId}/${m.lesson}`);
export const nextMission = (m: Mission) => missions[missions.indexOf(m) + 1];
