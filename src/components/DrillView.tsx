import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { DRILL_QUESTIONS } from '../constants/drills';
import { ORDER_PUZZLES } from '../constants/orderPuzzles';
import {
  DRILL_FORMAT_LABELS,
  DRILL_THEME_LABELS,
  RICH_UI,
} from '../constants/theme';
import type {
  AppStorageSchema,
  DrillFormat,
  DrillQuestion,
  DrillTheme,
} from '../types/app';
import { computeMasteryStats } from '../utils/validator';
import { DiagramRenderer } from './diagrams/DiagramRenderer';
import { GlossaryText } from './GlossaryText';

interface DrillViewProps {
  storageData: AppStorageSchema;
  activeQuestions: DrillQuestion[] | null;
  formatFilter: DrillFormat | 'ALL';
  themeFilter: DrillTheme | 'ALL';
  onLaunchDrill: (
    format: DrillFormat | 'ALL',
    theme: DrillTheme | 'ALL',
    count: number
  ) => void;
  onLaunchPuzzle: () => void;
  onRecordAnswer: (questionId: string, isCorrect: boolean) => void;
  onFinishSet: (result: {
    directCorrect: number;
    reasonTotal: number;
    reasonCorrect: number;
    totalQuestions: number;
  }) => void;
  onExitSession: () => void;
}

const CHOICE_LABELS = ['A', 'B', 'C', 'D'];
const DRILL_FORMATS: readonly (DrillFormat | 'ALL')[] = [
  'ALL',
  'DIRECT',
  'DIRECT_WITH_REASON',
  'FILL_CONNECTOR',
  'REWRITE_FIX',
  'AGENDA_DESIGN',
];
const DRILL_THEMES: readonly (DrillTheme | 'ALL')[] = [
  'ALL',
  'IMAGE_ESSENCE',
  'OVERVIEW_FIRST',
  'NO_INSIDER',
  'AGENDA_CRITERIA',
  'FLOW_ORDER',
];

export function DrillView({
  storageData,
  activeQuestions,
  formatFilter,
  themeFilter,
  onLaunchDrill,
  onLaunchPuzzle,
  onRecordAnswer,
  onFinishSet,
  onExitSession,
}: DrillViewProps) {
  const [selectedFormat, setSelectedFormat] = useState<DrillFormat | 'ALL'>(formatFilter);
  const [selectedTheme, setSelectedTheme] = useState<DrillTheme | 'ALL'>(themeFilter);
  const [questionCount, setQuestionCount] = useState<number>(5);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedDirect, setSelectedDirect] = useState<number | null>(null);
  const [selectedReason, setSelectedReason] = useState<number | null>(null);
  const [directCorrectCount, setDirectCorrectCount] = useState(0);
  const [reasonTotalCount, setReasonTotalCount] = useState(0);
  const [reasonCorrectCount, setReasonCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setSelectedFormat(formatFilter);
  }, [formatFilter]);

  useEffect(() => {
    setSelectedTheme(themeFilter);
  }, [themeFilter]);

  useEffect(() => {
    setCurrentIndex(0);
    setSelectedDirect(null);
    setSelectedReason(null);
    setDirectCorrectCount(0);
    setReasonTotalCount(0);
    setReasonCorrectCount(0);
    setFinished(false);
  }, [activeQuestions]);

  // LAUNCHER MODE
  if (!activeQuestions) {
    const mastery = computeMasteryStats(storageData, DRILL_QUESTIONS, ORDER_PUZZLES);
    const matchingCount = DRILL_QUESTIONS.filter((q) => {
      const fOk = selectedFormat === 'ALL' || q.format === selectedFormat;
      const tOk = selectedTheme === 'ALL' || q.theme === selectedTheme;
      return fOk && tOk;
    }).length;
    const progressPct = Math.round(
      (mastery.masteredQuestions / mastery.totalQuestions) * 100
    );

    return (
      <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
        <main className="mx-auto max-w-3xl space-y-6 px-4 pt-6 sm:px-6">
          {/* Mastery Header */}
          <section className={`${RICH_UI.gunjoBox} p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-bold text-indigo-950">
                  100問演習メニュー（6形式）
                </h1>
                <p className="mt-1 text-xs text-indigo-900/80 sm:text-sm">
                  まだ解いていない問題や間違えた問題から優先して5問ずつ出題します。時間制限はありません。
                </p>
              </div>
              <div className="rounded-xl bg-white px-4 py-2 text-right ring-1 ring-indigo-200">
                <div className="text-[11px] font-semibold text-slate-500">全体の習得</div>
                <div className="font-mono text-lg font-bold text-indigo-900">
                  {mastery.masteredQuestions}{' '}
                  <span className="text-xs font-normal text-slate-500">
                    / {mastery.totalQuestions} 問
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/80">
              <div
                className="h-full bg-gradient-to-r from-indigo-800 via-lime-500 to-pink-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </section>

          {/* Select Format */}
          <section className={`${RICH_UI.card} p-6`}>
            <h2 className="text-base font-bold text-indigo-950">
              1. 問題の形式を選ぶ
            </h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {DRILL_FORMATS.map((fmt) => {
                const active = selectedFormat === fmt;
                const label =
                  fmt === 'ALL'
                    ? 'おまかせ（全形式ミックス）'
                    : DRILL_FORMAT_LABELS[fmt].label;
                const desc =
                  fmt === 'ALL'
                    ? '5形式からバランスよく出題'
                    : DRILL_FORMAT_LABELS[fmt].shortDesc;
                const stat =
                  fmt === 'ALL'
                    ? null
                    : mastery.byFormat.find((b) => b.format === fmt);

                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setSelectedFormat(fmt)}
                    className={`rounded-xl border p-3.5 text-left transition ${
                      active
                        ? 'border-indigo-900 bg-indigo-50/70 ring-2 ring-indigo-900/10'
                        : 'border-slate-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-slate-900">{label}</span>
                      {stat && (
                        <span className="font-mono text-[11px] font-semibold text-lime-700">
                          {stat.mastered}/{stat.total}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] text-slate-500">{desc}</p>
                  </button>
                );
              })}

              {/* 6th Format: Order Puzzle Shortcut Card */}
              <button
                type="button"
                onClick={onLaunchPuzzle}
                className="rounded-xl border border-pink-200 bg-pink-50/50 p-3.5 text-left transition hover:border-pink-400 hover:bg-pink-50"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-pink-900">
                    順番パズル（並び替え問題）→
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-pink-700">
                    {mastery.byFormat.find((b) => b.format === 'ORDER_PUZZLE')?.mastered ?? 0}
                    /{ORDER_PUZZLES.length}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-pink-800/80">
                  4つの文を伝わる順番に並べるパズルをすぐ解く
                </p>
              </button>
            </div>
          </section>

          {/* Select Theme & Count */}
          <section className={`${RICH_UI.card} p-6`}>
            <h2 className="text-base font-bold text-indigo-950">
              2. テーマと問題数を選ぶ
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {DRILL_THEMES.map((th) => {
                const active = selectedTheme === th;
                const label =
                  th === 'ALL' ? 'すべてのテーマ' : DRILL_THEME_LABELS[th].label;
                return (
                  <button
                    key={th}
                    type="button"
                    onClick={() => setSelectedTheme(th)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-lime-600 bg-lime-100 text-lime-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-lime-400'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-semibold text-slate-600">1セットの問題数：</span>
                {[5, 10].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setQuestionCount(num)}
                    className={`rounded-lg border px-3 py-1 font-mono font-bold transition ${
                      questionCount === num
                        ? 'border-indigo-900 bg-indigo-900 text-white'
                        : 'border-slate-200 bg-white text-slate-700'
                    }`}
                  >
                    {num}問
                  </button>
                ))}
                <span className="text-slate-400">（該当 {matchingCount}問）</span>
              </div>

              <button
                type="button"
                disabled={matchingCount === 0}
                onClick={() =>
                  onLaunchDrill(selectedFormat, selectedTheme, questionCount)
                }
                className={RICH_UI.primaryBtn}
              >
                <Play className="h-4 w-4 text-lime-300" />
                <span>演習をはじめる</span>
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  // SUMMARY MODE
  if (finished) {
    return (
      <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
        <main className="mx-auto max-w-2xl space-y-6 px-4 pt-8 sm:px-6">
          <section className={`${RICH_UI.card} p-6 sm:p-8`}>
            <span className={RICH_UI.peridotPill}>演習完了</span>
            <h1 className="mt-2 text-xl font-bold text-indigo-950">
              おつかれさまでした
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              解答した結果は学習ダッシュボードに自動で記録されました。
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className={`${RICH_UI.gunjoBox} p-4`}>
                <div className="text-xs font-bold text-indigo-900">直接の設問</div>
                <div className="mt-1 font-mono text-2xl font-bold text-indigo-950">
                  {directCorrectCount}{' '}
                  <span className="text-sm font-normal text-slate-600">
                    / {activeQuestions.length} 問正解
                  </span>
                </div>
              </div>
              <div className={`${RICH_UI.peridotBox} p-4`}>
                <div className="text-xs font-bold text-lime-900">理由の設問</div>
                <div className="mt-1 font-mono text-2xl font-bold text-lime-950">
                  {reasonTotalCount > 0 ? (
                    <>
                      {reasonCorrectCount}{' '}
                      <span className="text-sm font-normal text-slate-600">
                        / {reasonTotalCount} 問正解
                      </span>
                    </>
                  ) : (
                    <span className="text-sm font-normal text-slate-600">出題なし</span>
                  )}
                </div>
              </div>
            </div>

            <div className={`${RICH_UI.pinkBox} mt-6 p-5`}>
              <div className="flex items-center gap-2 text-xs font-bold text-pink-800">
                <Lightbulb className="h-4 w-4 text-pink-600" />
                <span>今回確認した本質ポイント</span>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-pink-950 sm:text-sm">
                {activeQuestions.map((q, idx) => (
                  <li key={q.id} className="flex items-start gap-2">
                    <span className="font-mono font-bold text-pink-700">{idx + 1}.</span>
                    <span>{q.coreTakeaway}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onExitSession}
                className={RICH_UI.secondaryBtn}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>演習メニューへ戻る</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onLaunchDrill(selectedFormat, selectedTheme, questionCount)
                }
                className={RICH_UI.primaryBtn}
              >
                <RotateCcw className="h-4 w-4" />
                <span>次の問題セットを解く</span>
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  // ACTIVE QUESTION MODE
  const question = activeQuestions[currentIndex];
  const themeInfo = DRILL_THEME_LABELS[question.theme];
  const formatInfo = DRILL_FORMAT_LABELS[question.format];
  const isTwoStep =
    question.format === 'DIRECT_WITH_REASON' && Boolean(question.reasonStep);
  const directAnswered = selectedDirect !== null;
  const reasonAnswered = !isTwoStep || selectedReason !== null;
  const questionCompleted = directAnswered && reasonAnswered;

  const handleSelectDirect = (choiceIdx: number) => {
    if (selectedDirect !== null) return;
    setSelectedDirect(choiceIdx);
    const isOk = choiceIdx === question.correctIndex;
    if (isOk) {
      setDirectCorrectCount((prev) => prev + 1);
    }
    if (isTwoStep) {
      setReasonTotalCount((prev) => prev + 1);
    } else {
      onRecordAnswer(question.id, isOk);
    }
  };

  const handleSelectReason = (choiceIdx: number) => {
    if (!question.reasonStep || selectedReason !== null) return;
    setSelectedReason(choiceIdx);
    const reasonOk = choiceIdx === question.reasonStep.correctIndex;
    if (reasonOk) {
      setReasonCorrectCount((prev) => prev + 1);
    }
    const bothOk = selectedDirect === question.correctIndex && reasonOk;
    onRecordAnswer(question.id, bothOk);
  };

  const handleNext = () => {
    if (currentIndex >= activeQuestions.length - 1) {
      setFinished(true);
      onFinishSet({
        directCorrect: directCorrectCount,
        reasonTotal: reasonTotalCount,
        reasonCorrect: reasonCorrectCount,
        totalQuestions: activeQuestions.length,
      });
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSelectedDirect(null);
    setSelectedReason(null);
  };

  const progressPercent = Math.round(
    ((currentIndex + 1) / activeQuestions.length) * 100
  );

  return (
    <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
      <main className="mx-auto max-w-2xl space-y-5 px-4 pt-6 sm:px-6">
        {/* Progress Header */}
        <div>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onExitSession}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>演習メニューへ戻る</span>
            </button>
            <div className="font-mono text-xs font-bold text-indigo-900">
              問題 {currentIndex + 1} / {activeQuestions.length}
            </div>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-indigo-100">
            <div
              className="h-full bg-gradient-to-r from-indigo-900 via-lime-500 to-pink-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <article className={`${RICH_UI.card} p-6 sm:p-7`}>
          <div className="flex flex-wrap items-center gap-2">
            <span className={RICH_UI.gunjoPill}>{formatInfo.label}</span>
            <span className={RICH_UI.peridotPill}>{themeInfo.label}</span>
          </div>

          <h1 className="mt-4 text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
            <GlossaryText text={question.prompt} />
          </h1>

          {question.context && (
            <div
              className={`mt-4 whitespace-pre-line rounded-xl border p-4 text-sm leading-relaxed ${
                question.format === 'REWRITE_FIX'
                  ? 'border-pink-200 bg-pink-50/50 text-pink-950'
                  : question.format === 'AGENDA_DESIGN'
                    ? 'border-indigo-200 bg-indigo-50/50 text-indigo-950'
                    : 'border-slate-200 bg-slate-50 text-slate-800'
              }`}
            >
              <GlossaryText text={question.context} />
            </div>
          )}

          {/* Direct Choices */}
          <div className="mt-5 space-y-2.5">
            {question.choices.map((choice, idx) => {
              const isSelected = selectedDirect === idx;
              const isCorrect = idx === question.correctIndex;

              let styleClass =
                'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/35';
              if (directAnswered) {
                if (isCorrect) {
                  styleClass = 'border-lime-600 bg-lime-50 text-lime-950';
                } else if (isSelected) {
                  styleClass = 'border-pink-500 bg-pink-50 text-pink-950';
                } else {
                  styleClass = 'border-slate-200 bg-slate-50/60 text-slate-400';
                }
              }

              return (
                <button
                  key={choice}
                  type="button"
                  disabled={directAnswered}
                  onClick={() => handleSelectDirect(idx)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm leading-relaxed transition ${styleClass}`}
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/20 font-mono text-xs font-bold">
                    {CHOICE_LABELS[idx]}
                  </span>
                  <span className="flex-1 font-medium">{choice}</span>
                </button>
              );
            })}
          </div>

          {/* Direct Feedback */}
          {directAnswered && (
            <div
              className={`mt-5 p-4 ${
                selectedDirect === question.correctIndex
                  ? RICH_UI.correctBox
                  : RICH_UI.wrongBox
              }`}
            >
              <div className="flex items-center gap-1.5 text-sm font-bold">
                {selectedDirect === question.correctIndex ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-lime-700" />
                    <span>正解です</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-4 w-4 text-pink-700" />
                    <span>
                      正解は「{CHOICE_LABELS[question.correctIndex]}」です
                    </span>
                  </>
                )}
              </div>
              <p className="mt-1.5 text-sm leading-relaxed">
                <GlossaryText text={question.explanation} />
              </p>
            </div>
          )}

          {/* Step 2: Reason Question */}
          {directAnswered && isTwoStep && question.reasonStep && (
            <div className="mt-6 border-t border-slate-200 pt-6">
              <div className={`${RICH_UI.gunjoPill} mb-2`}>
                つづけて理由を答えてみましょう
              </div>
              <h2 className="text-base font-bold leading-relaxed text-slate-900">
                {question.reasonStep.prompt}
              </h2>

              <div className="mt-4 space-y-2.5">
                {question.reasonStep.choices.map((choice, idx) => {
                  const isSelected = selectedReason === idx;
                  const isCorrect = idx === question.reasonStep!.correctIndex;

                  let styleClass =
                    'border-slate-200 bg-white text-slate-800 hover:border-indigo-400 hover:bg-indigo-50/35';
                  if (selectedReason !== null) {
                    if (isCorrect) {
                      styleClass = 'border-lime-600 bg-lime-50 text-lime-950';
                    } else if (isSelected) {
                      styleClass = 'border-pink-500 bg-pink-50 text-pink-950';
                    } else {
                      styleClass = 'border-slate-200 bg-slate-50/60 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={choice}
                      type="button"
                      disabled={selectedReason !== null}
                      onClick={() => handleSelectReason(idx)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm leading-relaxed transition ${styleClass}`}
                    >
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/20 font-mono text-xs font-bold">
                        {CHOICE_LABELS[idx]}
                      </span>
                      <span className="flex-1 font-medium">{choice}</span>
                    </button>
                  );
                })}
              </div>

              {selectedReason !== null && (
                <div
                  className={`mt-4 p-4 ${
                    selectedReason === question.reasonStep.correctIndex
                      ? RICH_UI.correctBox
                      : RICH_UI.wrongBox
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-sm font-bold">
                    {selectedReason === question.reasonStep.correctIndex ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-lime-700" />
                        <span>その通りです</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-pink-700" />
                        <span>
                          正解は「{CHOICE_LABELS[question.reasonStep.correctIndex]}」です
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed">
                    <GlossaryText text={question.reasonStep.explanation} />
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Diagram + Takeaway + Next */}
          {questionCompleted && (
            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
              {question.diagramId && (
                <DiagramRenderer diagramId={question.diagramId} compact />
              )}

              <div className={`${RICH_UI.pinkBox} p-4`}>
                <div className="flex items-center gap-1.5 text-xs font-bold text-pink-800">
                  <Lightbulb className="h-4 w-4 text-pink-600" />
                  <span>本質メモ</span>
                </div>
                <p className="mt-1 text-sm font-bold text-pink-950">
                  <GlossaryText text={question.coreTakeaway} />
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className={RICH_UI.primaryBtn}
                >
                  <span>
                    {currentIndex >= activeQuestions.length - 1
                      ? '結果を見る'
                      : '次の問題へ'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </article>
      </main>
    </div>
  );
}
