import { course } from "@/content";
import { getExam } from "@/content/extra";
import { useExams } from "@/db/exams";
import { useSettings } from "@/lib/settings";

/**
 * A module is locked when gating is on and some earlier module has an exam
 * that has not been passed. Returns the id of that blocking module.
 */
export function useModuleLock(): (moduleId: string) => string | null {
  const gating = useSettings((s) => s.examGating);
  const recs = useExams((s) => s.recs);
  return (moduleId: string) => {
    if (!gating) return null;
    for (const m of course) {
      if (m.id === moduleId) return null;
      if (getExam(m.id) && !recs[m.id]?.passed) return m.id;
    }
    return null;
  };
}
