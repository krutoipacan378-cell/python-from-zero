import { useState } from "react";
import { motion } from "framer-motion";
import type { Lesson } from "@/content";
import { saveQuiz, useProgress } from "@/db/progress";
import { CodeEditor } from "@/editor/CodeEditor";
import { Button } from "@/ui/Button";
import { cn } from "@/lib/cn";

export function Quiz({ lesson }: { lesson: Lesson }) {
  const qs = lesson.quiz;
  const [answers, setAnswers] = useState<(number | null)[]>(() => qs.map(() => null));
  const [submitted, setSubmitted] = useState(false);
  const best = useProgress((s) => s.lessons[lesson.id]?.quiz);
  if (!qs.length) return null;

  const correct = answers.filter((a, i) => a === qs[i].answer).length;
  const allAnswered = answers.every((a) => a !== null);

  const submit = () => {
    setSubmitted(true);
    void saveQuiz(lesson.id, correct, qs.length);
  };
  const retry = () => {
    setAnswers(qs.map(() => null));
    setSubmitted(false);
  };

  return (
    <section id="quiz" className="mt-16 scroll-mt-4 border-t border-line pt-10">
      <div className="mb-5 flex items-baseline justify-between">
        <h2 className="font-display text-[28px] font-bold tracking-[-0.02em]">Квиз</h2>
        {best && (
          <span className="tnum text-[13px] text-subtle">
            лучший результат {best.correct} из {best.total}
          </span>
        )}
      </div>
      <ol className="space-y-7">
        {qs.map((q, qi) => (
          <li key={qi}>
            <div className="flex gap-3">
              <span className="tnum mt-[1px] w-4 text-[14px] text-subtle">{qi + 1}</span>
              <div className="min-w-0 flex-1">
                <div className="text-[17px] font-medium leading-snug text-fg">{q.q}</div>
                {q.code && (
                  <div className="mt-3 overflow-hidden rounded-lg border border-line bg-surface">
                    <CodeEditor value={q.code.replace(/\n$/, "")} readOnly />
                  </div>
                )}
                <div className="mt-3 grid gap-1.5" role="radiogroup" aria-label={q.q}>
                  {q.options.map((opt, oi) => {
                    const picked = answers[qi] === oi;
                    const isRight = oi === q.answer;
                    return (
                      <motion.button
                        key={oi}
                        role="radio"
                        aria-checked={picked}
                        disabled={submitted}
                        whileTap={submitted ? undefined : { scale: 0.99 }}
                        onClick={() => setAnswers((a) => a.map((v, i) => (i === qi ? oi : v)))}
                        className={cn(
                          "flex items-center gap-3 rounded-[12px] border px-4 py-3 text-left text-[15px] transition-colors duration-150",
                          !submitted && !picked && "border-line text-muted hover:border-line-strong hover:bg-surface hover:text-fg",
                          !submitted && picked && "border-accent/60 bg-accent/[0.07] text-fg",
                          submitted && isRight && "border-ok/50 bg-ok/[0.06] text-fg",
                          submitted && picked && !isRight && "border-err/50 bg-err/[0.06] text-fg",
                          submitted && !picked && !isRight && "border-line text-subtle",
                        )}
                      >
                        <span
                          className={cn(
                            "grid size-3.5 shrink-0 place-items-center rounded-full border",
                            picked ? "border-accent" : "border-line-strong",
                            submitted && isRight && "border-ok",
                            submitted && picked && !isRight && "border-err",
                          )}
                        >
                          {picked && (
                            <span
                              className={cn(
                                "size-1.5 rounded-full bg-accent",
                                submitted && (isRight ? "bg-ok" : "bg-err"),
                              )}
                            />
                          )}
                        </span>
                        <span className="font-[450]">{opt}</span>
                      </motion.button>
                    );
                  })}
                </div>
                {submitted && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={cn("mt-2 text-[13px]", answers[qi] === q.answer ? "text-muted" : "text-fg")}
                  >
                    <span className={answers[qi] === q.answer ? "text-ok" : "text-err"}>
                      {answers[qi] === q.answer ? "Верно. " : "Неверно. "}
                    </span>
                    {q.explain}
                  </motion.p>
                )}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-7 flex items-center gap-3">
        {!submitted ? (
          <Button variant="primary" onClick={submit} disabled={!allAnswered}>
            Завершить квиз
          </Button>
        ) : (
          <>
            <span className="text-[14px]">
              Результат: <span className="tnum font-medium text-fg">{correct} из {qs.length}</span>
            </span>
            <Button variant="outline" size="sm" onClick={retry}>
              Пройти заново
            </Button>
          </>
        )}
        {!submitted && !allAnswered && (
          <span className="tnum text-[13px] text-subtle">
            отвечено {answers.filter((a) => a !== null).length} из {qs.length}
          </span>
        )}
      </div>
    </section>
  );
}
