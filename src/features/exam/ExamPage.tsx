import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getModule } from "@/content";
import { getBugHunt, getExam } from "@/content/extra";
import type { BugHunt, Exam } from "@/content/schema";
import { abandonExam, finishExam, saveAnswers, startExam, useExams, type ExamAnswers, type ExamAttempt } from "@/db/exams";
import { Page } from "@/app/Page";
import { CodePanel } from "@/features/workspace/CodePanel";
import { BugPicker } from "@/features/bughunt/BugPicker";
import { fmtTime, gradeFind } from "@/features/bughunt/scoring";
import { CodeEditor } from "@/editor/CodeEditor";
import { python } from "@/python/runtime";
import type { TestSpec } from "@/python/types";
import { Button } from "@/ui/Button";
import { Markdown } from "@/ui/Markdown";
import { cn } from "@/lib/cn";
import { ModuleArt } from "@/ui/ModuleArt";

/** Points per item: theory 1, code 3, bug hunt 3 (find 1.5 + fix 1.5). */
const W = { theory: 1, code: 3, find: 1.5, fix: 1.5 };

export function ExamPage() {
  const { moduleId = "" } = useParams();
  const exam = getExam(moduleId);
  const rec = useExams((s) => s.recs[moduleId]);
  const [result, setResult] = useState<{ attempt: ExamAttempt; answers: ExamAnswers } | null>(null);

  if (!exam) {
    return (
      <Page>
        <p className="text-muted">Для этого модуля экзамена пока нет.</p>
        <Link to="/" className="mt-2 inline-block text-accent hover:underline">
          К курсу
        </Link>
      </Page>
    );
  }
  if (result) return <Results exam={exam} {...result} onBack={() => setResult(null)} />;
  if (rec?.current) return <Running exam={exam} startedAt={rec.current.startedAt} initial={rec.current.answers} onDone={setResult} />;
  return <Intro exam={exam} />;
}

function bhList(exam: Exam) {
  return exam.bughunt.map(getBugHunt).filter((b): b is BugHunt => !!b);
}

function Intro({ exam }: { exam: Exam }) {
  const rec = useExams((s) => s.recs[exam.id]);
  const mod = getModule(exam.id);
  const max = exam.theory.length * W.theory + exam.code.length * W.code + exam.bughunt.length * (W.find + W.fix);
  return (
    <Page width={900}>
      <div className="grid overflow-hidden rounded-[24px] bg-accent text-accent-fg sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="flex flex-col p-7 sm:p-9">
          <p className="text-[16px] font-medium text-accent-fg/75">Экзамен модуля</p>
          <h1 className="font-display mt-auto text-balance hyphens-auto pt-6 text-[30px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:pt-20 sm:text-[40px]">
            {mod?.title ?? exam.title}
          </h1>
        </div>
        <div className="art-ground m-2 mt-0 flex items-center rounded-[18px] px-5 py-8 sm:mt-2 sm:ml-0">
          <ModuleArt order={mod?.order ?? 1} />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-4">
        <Cell label="Время" value={`${exam.minutes} мин`} />
        <Cell label="Порог" value={`${exam.pass}%`} />
        <Cell label="Вопросы" value={`${exam.theory.length} × ${W.theory}`} />
        <Cell label="Код и баги" value={`${exam.code.length} + ${exam.bughunt.length} × 3`} />
      </div>
      <ul className="mt-8 max-w-[68ch] space-y-3 text-[15.5px] leading-relaxed text-muted">
        <li>Всего {max} баллов. Задачи на код проверяются скрытыми тестами при сдаче, во время экзамена видны только открытые.</li>
        <li>В Bug Hunt половина баллов за найденные строки, половина за исправление, проходящее тесты.</li>
        <li>Ответы сохраняются: можно закрыть вкладку и вернуться, таймер продолжит идти. По истечении времени экзамен сдаётся сам.</li>
        <li>Подсказок и эталонных решений во время экзамена нет. Визуализатор и консоль доступны.</li>
      </ul>
      <div className="mt-8 flex items-center gap-4">
        <Button variant="primary" size="lg" onClick={() => void startExam(exam.id)}>
          {rec?.attempts.length ? "Начать заново" : "Начать экзамен"}
        </Button>
        {rec?.passed && <span className="text-[13px] text-ok">Сдан, лучший результат {rec.best}%</span>}
        {rec && !rec.passed && rec.attempts.length > 0 && (
          <span className="text-[13px] text-muted">
            Попыток: {rec.attempts.length}, лучший {rec.best}%
          </span>
        )}
      </div>
      {rec && rec.attempts.length > 0 && (
        <ol className="mt-8 overflow-hidden rounded-lg border border-line">
          {[...rec.attempts].reverse().map((a) => (
            <li key={a.at} className="flex items-center gap-4 border-b border-line px-4 py-2.5 text-[13px] last:border-b-0">
              <span className="text-subtle">{new Date(a.at).toLocaleString("ru")}</span>
              <span className="flex-1" />
              <span className="font-mono text-muted">{fmtTime(a.seconds)}</span>
              <span className={cn("w-14 text-right font-mono", a.passed ? "text-ok" : "text-err")}>{a.percent}%</span>
            </li>
          ))}
        </ol>
      )}
    </Page>
  );
}

type Section = "theory" | "code" | "bughunt";

function Running({
  exam,
  startedAt,
  initial,
  onDone,
}: {
  exam: Exam;
  startedAt: number;
  initial: ExamAnswers;
  onDone: (r: { attempt: ExamAttempt; answers: ExamAnswers }) => void;
}) {
  const bhs = useMemo(() => bhList(exam), [exam]);
  const [answers, setAnswers] = useState<ExamAnswers>(initial);
  const [section, setSection] = useState<Section>(exam.theory.length ? "theory" : exam.code.length ? "code" : "bughunt");
  const [now, setNow] = useState(Date.now());
  const [grading, setGrading] = useState<string | null>(null);
  const submitted = useRef(false);
  const endAt = startedAt + exam.minutes * 60_000;
  const left = Math.max(0, Math.floor((endAt - now) / 1000));

  // Debounced autosave.
  useEffect(() => {
    const t = setTimeout(() => void saveAnswers(exam.id, answers), 400);
    return () => clearTimeout(t);
  }, [answers, exam.id]);

  const submit = async () => {
    if (submitted.current) return;
    submitted.current = true;
    const seconds = Math.min(exam.minutes * 60, Math.floor((Date.now() - startedAt) / 1000));
    const theory = exam.theory.reduce((s, q, i) => s + (answers.theory[i] === q.answer ? W.theory : 0), 0);
    let code = 0;
    for (const [i, t] of exam.code.entries()) {
      setGrading(`Проверяю код ${i + 1}/${exam.code.length}`);
      const src = answers.code[t.id];
      if (src && src.trim() && (await allPass(src, t.tests, `exam:${exam.id}`))) code += W.code;
    }
    let bug = 0;
    for (const [i, b] of bhs.entries()) {
      setGrading(`Проверяю Bug Hunt ${i + 1}/${bhs.length}`);
      const a = answers.bughunt[b.id];
      if (!a) continue;
      bug += W.find * gradeFind(b, a.notes).score;
      if (a.code.trim() && a.code.trim() !== b.code.trim() && (await allPass(a.code, b.tests, `exam:${exam.id}`))) bug += W.fix;
    }
    const max = exam.theory.length * W.theory + exam.code.length * W.code + bhs.length * (W.find + W.fix);
    const percent = max ? Math.round(((theory + code + bug) / max) * 100) : 0;
    const attempt: ExamAttempt = {
      at: Date.now(),
      seconds,
      percent,
      passed: percent >= exam.pass,
      sections: {
        theory: [theory, exam.theory.length * W.theory],
        code: [code, exam.code.length * W.code],
        bughunt: [Math.round(bug * 10) / 10, bhs.length * (W.find + W.fix)],
      },
    };
    await finishExam(exam.id, attempt);
    onDone({ attempt, answers });
  };

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (left === 0) void submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [left]);

  const answered = {
    theory: Object.keys(answers.theory).length,
    code: exam.code.filter((t) => answers.code[t.id]?.trim()).length,
    bughunt: bhs.filter((b) => answers.bughunt[b.id]?.notes.length).length,
  };
  const tabs: [Section, string, number, number][] = (
    [
      ["theory", "Теория", answered.theory, exam.theory.length],
      ["code", "Код", answered.code, exam.code.length],
      ["bughunt", "Bug Hunt", answered.bughunt, bhs.length],
    ] as [Section, string, number, number][]
  ).filter((t) => t[3] > 0);

  if (grading) {
    return (
      <Page width={760}>
        <div className="grid place-items-center py-24 text-center">
          <div className="text-[15px] text-fg">{grading}</div>
          <div className="mt-2 text-[13px] text-subtle">Запускаю все тесты, включая скрытые</div>
        </div>
      </Page>
    );
  }

  return (
    <Page width={980}>
      <div className="sticky top-0 z-10 -mx-5 flex flex-wrap items-center gap-3 border-b border-line bg-base/95 px-5 py-3 sm:-mx-8 sm:px-8">
        <div className="min-w-0 flex-1">
          <div className="text-xs text-subtle">Экзамен</div>
          <div className="truncate text-[15px] font-medium">{exam.title}</div>
        </div>
        <div className={cn("tnum text-[24px] font-semibold tracking-[-0.02em]", left < 300 ? "text-warn" : "text-fg", left < 60 && "text-err")}>
          {fmtTime(left)}
        </div>
        <Button
          variant="primary"
          onClick={() => {
            if (window.confirm("Сдать экзамен? Изменить ответы после этого нельзя.")) void submit();
          }}
        >
          Сдать
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            if (window.confirm("Прервать экзамен? Попытка не засчитается, ответы пропадут.")) void abandonExam(exam.id);
          }}
        >
          Прервать
        </Button>
      </div>

      <div className="mt-5 flex gap-1" role="tablist">
        {tabs.map(([id, label, done, total]) => (
          <button
            key={id}
            role="tab"
            aria-selected={section === id}
            onClick={() => setSection(id)}
            className={cn(
              "relative rounded-md px-3 py-1.5 text-[13px] transition-colors duration-150",
              section === id ? "text-fg" : "text-subtle hover:text-muted",
            )}
          >
            {section === id && <motion.span layoutId="exam-tab" className="absolute inset-0 rounded-md bg-hover" transition={{ duration: 0.15 }} />}
            <span className="relative">
              {label} <span className="font-mono text-2xs text-subtle">{done}/{total}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6">
        {section === "theory" && (
          <ol className="space-y-7">
            {exam.theory.map((q, qi) => (
              <li key={qi} className="flex gap-3">
                <span className="mt-[2px] font-mono text-xs text-subtle">{qi + 1}.</span>
                <div className="min-w-0 flex-1">
                  <div className="text-[17px] font-medium"><Markdown text={q.q} inline /></div>
                  {q.code && (
                    <div className="mt-2 overflow-hidden rounded-md border border-line bg-surface">
                      <CodeEditor value={q.code.replace(/\n$/, "")} readOnly />
                    </div>
                  )}
                  <div className="mt-3 grid gap-1.5" role="radiogroup" aria-label={q.q}>
                    {q.options.map((opt, oi) => {
                      const picked = answers.theory[qi] === oi;
                      return (
                        <button
                          key={oi}
                          role="radio"
                          aria-checked={picked}
                          onClick={() => setAnswers((a) => ({ ...a, theory: { ...a.theory, [qi]: oi } }))}
                          className={cn(
                            "rounded-[12px] border px-4 py-3 text-left text-[15px] transition-colors duration-150",
                            picked ? "border-accent/60 bg-accent/[0.06] text-fg" : "border-line text-muted hover:border-line-strong hover:bg-surface hover:text-fg",
                          )}
                        >
                          <Markdown text={opt} inline />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}

        {section === "code" && (
          <div className="space-y-10">
            {exam.code.map((t, i) => (
              <div key={t.id}>
                <h3 className="text-[15px] font-semibold">
                  <span className="mr-2 font-mono text-xs text-subtle">{i + 1}.</span>
                  {t.title}
                </h3>
                <Markdown text={t.prompt} className="mt-2" />
                <div className="mt-3">
                  <CodePanel
                    owner={`exam:${exam.id}:${t.id}`}
                    code={answers.code[t.id] ?? t.starter.replace(/\n$/, "")}
                    onChange={(v) => setAnswers((a) => ({ ...a, code: { ...a.code, [t.id]: v } }))}
                    tests={t.tests.filter((x) => !x.hidden)}
                    checkLabel="Открытые тесты"
                    height={220}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {section === "bughunt" && (
          <div className="space-y-12">
            {bhs.map((b, i) => {
              const a = answers.bughunt[b.id] ?? { notes: [], code: b.code.replace(/\n$/, "") };
              const set = (patch: Partial<typeof a>) =>
                setAnswers((s) => ({ ...s, bughunt: { ...s.bughunt, [b.id]: { ...a, ...patch } } }));
              return (
                <div key={b.id}>
                  <h3 className="text-[15px] font-semibold">
                    <span className="mr-2 font-mono text-xs text-subtle">{i + 1}.</span>
                    {b.title}
                  </h3>
                  <div className="mt-2 rounded-lg border border-line bg-surface px-4 py-3">
                    <div className="mb-1 text-xs text-subtle">Что просили у ИИ</div>
                    <Markdown text={b.task} />
                  </div>
                  <div className="mt-4 text-[13px] font-medium text-muted">а. Отметь строки с багами и тип каждого</div>
                  <div className="mt-2">
                    <BugPicker bh={b} notes={a.notes} onChange={(notes) => set({ notes })} requireWhy={false} />
                  </div>
                  <div className="mt-6 text-[13px] font-medium text-muted">б. Исправь код</div>
                  <div className="mt-2">
                    <CodePanel
                      owner={`exam:${exam.id}:${b.id}`}
                      code={a.code}
                      onChange={(code) => set({ code })}
                      tests={b.tests.filter((x) => !x.hidden)}
                      checkLabel="Открытые тесты"
                      height={220}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </Page>
  );
}

async function allPass(code: string, tests: TestSpec[], owner: string) {
  if (python.busy) {
    python.stop();
    for (let i = 0; i < 40 && python.busy; i++) await new Promise((r) => setTimeout(r, 100));
  }
  try {
    const rep = await python.test(code, tests, owner);
    return !rep.compileError && !rep.timedOut && rep.results.length === tests.length && rep.results.every((r) => r.passed);
  } catch {
    return false;
  }
}

function Results({ exam, attempt, answers, onBack }: { exam: Exam; attempt: ExamAttempt; answers: ExamAnswers; onBack: () => void }) {
  const s = attempt.sections;
  return (
    <Page width={760}>
      <div className="text-xs text-subtle">Результат экзамена</div>
      <h1 className="font-display mt-3 text-balance text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[44px]">{exam.title}</h1>
      <div className={cn("mt-8 rounded-[18px] px-6 py-6", attempt.passed ? "bg-accent text-accent-fg" : "bg-err/15 text-fg")}>
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
          <span className={cn("font-display text-[48px] font-extrabold leading-none tracking-[-0.03em]", !attempt.passed && "text-err")}>{attempt.percent}%</span>
          <span className="text-[15px]">
            {attempt.passed ? "Сдан. Следующий модуль открыт." : `Не сдан, нужно ${exam.pass}%. Разбери ошибки ниже и попробуй снова.`}
          </span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-4">
        <Cell label="Теория" value={`${s.theory[0]}/${s.theory[1]}`} />
        <Cell label="Код" value={`${s.code[0]}/${s.code[1]}`} />
        <Cell label="Bug Hunt" value={`${s.bughunt[0]}/${s.bughunt[1]}`} />
        <Cell label="Время" value={fmtTime(attempt.seconds)} />
      </div>

      {exam.theory.length > 0 && (
        <>
          <h2 className="font-display mt-12 text-[22px] font-bold tracking-[-0.02em]">Разбор теории</h2>
          <ol className="mt-3 space-y-3">
            {exam.theory.map((q, i) => {
              const ok = answers.theory[i] === q.answer;
              return (
                <li key={i} className="rounded-[14px] border border-line bg-surface px-5 py-4 text-[14.5px]">
                  <div className="flex gap-2">
                    <span className={ok ? "text-ok" : "text-err"}>{ok ? "верно" : "неверно"}</span>
                    <Markdown text={q.q} inline className="text-fg" />
                  </div>
                  {!ok && (
                    <div className="mt-1.5 text-muted">
                      Правильно: <Markdown text={q.options[q.answer]} inline />
                    </div>
                  )}
                  <Markdown text={q.explain} className="mt-1.5 text-muted" />
                </li>
              );
            })}
          </ol>
        </>
      )}

      <div className="mt-8 flex gap-3">
        <Button variant="primary" onClick={onBack}>
          К экзамену
        </Button>
        <Link to="/">
          <Button variant="secondary">К курсу</Button>
        </Link>
      </div>
    </Page>
  );
}

function Cell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-surface px-5 py-4">
      <div className="text-[13px] text-subtle">{label}</div>
      <div className="tnum mt-1 text-[20px] font-semibold tracking-[-0.02em] text-fg">{value}</div>
    </div>
  );
}
