import { useEffect, useMemo, useState } from "react";
import { allLessons } from "@/content";
import { reachedLessons } from "@/db/cards";
import { useProgress } from "@/db/progress";
import { award, saveBest } from "@/game/profile";
import { shuffle } from "@/lib/shuffle";
import { OneQuestion } from "./OneQuestion";
import { Round, RoundEnd } from "./Round";

const SIZE = 8;

export function Lightning() {
  const loaded = useProgress((s) => s.loaded);
  const [round, setRound] = useState(0);
  const [at, setAt] = useState(0);
  const [right, setRight] = useState(0);
  const [record, setRecord] = useState(false);
  const qs = useMemo(() => {
    if (!loaded) return [];
    const reached = reachedLessons();
    return shuffle(allLessons.filter((l) => reached.has(l.id)).flatMap((l) => l.quiz)).slice(0, SIZE);
  }, [loaded, round]); // eslint-disable-line react-hooks/exhaustive-deps
  const over = qs.length > 0 && at >= qs.length;
  useEffect(() => {
    if (!over) return;
    award({ xp: right * 2, count: "quiz", n: right, text: "Молния" });
    void saveBest("lightning", right).then(setRecord);
  }, [over]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!qs.length) return null;
  return (
    <Round title="Молния" done={at} total={qs.length} aside={<span className="tnum">верно {right}</span>}>
      {over ? (
        <RoundEnd
          mode="lightning"
          score={right}
          unit={`верных из ${qs.length}`}
          record={record}
          text={right === qs.length ? "Ни одной ошибки." : "Вопросы из пройденных уроков. В следующий раз будут другие."}
          onAgain={() => {
            setAt(0);
            setRight(0);
            setRecord(false);
            setRound((r) => r + 1);
          }}
        />
      ) : (
        <OneQuestion
          key={`${round}-${at}`}
          q={qs[at]}
          last={at === qs.length - 1}
          onNext={(ok) => {
            if (ok) setRight((r) => r + 1);
            setAt((a) => a + 1);
          }}
        />
      )}
    </Round>
  );
}
