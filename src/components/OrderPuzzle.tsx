import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  RotateCcw,
  Undo2,
  XCircle,
} from 'lucide-react';
import { FRAMEWORK_MAP } from '../constants/frameworks';
import { RICH_UI } from '../constants/theme';
import type { OrderPuzzleCard, OrderPuzzleItem } from '../types/app';
import { evaluateOrderPuzzle, shufflePuzzleCards } from '../utils/validator';
import { DiagramRenderer } from './diagrams/DiagramRenderer';
import { GlossaryText } from './GlossaryText';

interface OrderPuzzleProps {
  puzzles: OrderPuzzleItem[];
  onRecordPuzzleAnswer: (puzzleId: string, isCorrect: boolean) => void;
  onFinishSet: (result: { perfectCount: number; totalPuzzles: number }) => void;
  onRestartSet: () => void;
  onBackDrillMenu: () => void;
}

export function OrderPuzzle({
  puzzles,
  onRecordPuzzleAnswer,
  onFinishSet,
  onRestartSet,
  onBackDrillMenu,
}: OrderPuzzleProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [placedIds, setPlacedIds] = useState<(string | null)[]>([
    null,
    null,
    null,
    null,
  ]);
  const [submitted, setSubmitted] = useState(false);
  const [showRoleHint, setShowRoleHint] = useState(false);
  const [perfectCount, setPerfectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const puzzle = puzzles[currentIndex];

  const shuffledPool: OrderPuzzleCard[] = useMemo(() => {
    if (!puzzle) return [];
    return shufflePuzzleCards(puzzle.cards);
  }, [puzzle]);

  useEffect(() => {
    setPlacedIds([null, null, null, null]);
    setSubmitted(false);
    setShowRoleHint(false);
  }, [currentIndex, puzzles]);

  useEffect(() => {
    setCurrentIndex(0);
    setPerfectCount(0);
    setFinished(false);
  }, [puzzles]);

  if (puzzles.length === 0 || !puzzle) {
    return (
      <div className="min-h-screen bg-[#FAFBFD] p-6 text-slate-900">
        <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm text-slate-600">該当するパズルが見つかりませんでした。</p>
          <button
            type="button"
            onClick={onBackDrillMenu}
            className={`${RICH_UI.primaryBtn} mt-4`}
          >
            演習メニューへ戻る
          </button>
        </div>
      </div>
    );
  }

  const framework = FRAMEWORK_MAP[puzzle.frameworkId];
  const cardById = new Map(puzzle.cards.map((c) => [c.id, c]));
  const placedSet = new Set(placedIds.filter((id): id is string => id !== null));
  const remainingCards = shuffledPool.filter((c) => !placedSet.has(c.id));
  const allFilled = placedIds.every((id) => id !== null);

  const handlePlaceCard = (cardId: string) => {
    if (submitted) return;
    const emptyIdx = placedIds.findIndex((id) => id === null);
    if (emptyIdx === -1) return;
    const next = [...placedIds];
    next[emptyIdx] = cardId;
    setPlacedIds(next);
  };

  const handleRemoveSlot = (slotIdx: number) => {
    if (submitted) return;
    const next = [...placedIds];
    next[slotIdx] = null;
    setPlacedIds(next);
  };

  const handleSwapSlot = (idxA: number, idxB: number) => {
    if (submitted || idxB < 0 || idxB >= 4) return;
    const next = [...placedIds];
    [next[idxA], next[idxB]] = [next[idxB], next[idxA]];
    setPlacedIds(next);
  };

  const evalResult = submitted
    ? evaluateOrderPuzzle(
        placedIds.map((id) => id ?? ''),
        puzzle.cards
      )
    : null;

  const handleSubmit = () => {
    if (!allFilled || submitted) return;
    const res = evaluateOrderPuzzle(
      placedIds.map((id) => id ?? ''),
      puzzle.cards
    );
    if (res.isAllCorrect) {
      setPerfectCount((prev) => prev + 1);
    }
    onRecordPuzzleAnswer(puzzle.id, res.isAllCorrect);
    setSubmitted(true);
  };

  const handleNext = () => {
    if (currentIndex >= puzzles.length - 1) {
      setFinished(true);
      onFinishSet({
        perfectCount,
        totalPuzzles: puzzles.length,
      });
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  };

  if (finished) {
    return (
      <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
        <main className="mx-auto max-w-2xl px-4 pt-8 sm:px-6">
          <section className={`${RICH_UI.card} p-6 sm:p-8`}>
            <span className={RICH_UI.pinkPill}>順番パズル完了</span>
            <h1 className="mt-2 text-xl font-bold text-indigo-950">
              おつかれさまでした
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              「何をどの順番で置くとイメージがつながるか」が着実に身についています。
            </p>

            <div className={`${RICH_UI.gunjoBox} mt-5 p-5`}>
              <div className="text-xs font-bold text-indigo-900">完全正答数</div>
              <div className="mt-1 font-mono text-2xl font-bold text-indigo-950">
                {perfectCount}{' '}
                <span className="text-sm font-normal text-slate-600">
                  / {puzzles.length} 問
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={onBackDrillMenu}
                className={RICH_UI.secondaryBtn}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>演習メニューへ戻る</span>
              </button>
              <button
                type="button"
                onClick={onRestartSet}
                className={RICH_UI.primaryBtn}
              >
                <RotateCcw className="h-4 w-4" />
                <span>もう1セット解く</span>
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  const progressPercent = Math.round(((currentIndex + 1) / puzzles.length) * 100);
  const sortedCorrectCards = [...puzzle.cards].sort(
    (a, b) => a.correctIndex - b.correctIndex
  );

  return (
    <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
      <main className="mx-auto max-w-2xl space-y-5 px-4 pt-6 sm:px-6">
        <div>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBackDrillMenu}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>演習メニューへ戻る</span>
            </button>
            <div className="font-mono text-xs font-bold text-indigo-900">
              パズル {currentIndex + 1} / {puzzles.length}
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={RICH_UI.gunjoPill}>
              {framework.code}：{framework.title}
            </span>
            <button
              type="button"
              onClick={() => setShowRoleHint((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-bold text-lime-700 hover:text-lime-900"
            >
              {showRoleHint ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>構成ヒントを隠す</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>構成のヒントを見る</span>
                </>
              )}
            </button>
          </div>

          <h1 className="mt-3 text-lg font-bold text-slate-900">{puzzle.topicTitle}</h1>
          <p className="mt-1 text-xs text-slate-600">場面：{puzzle.situation}</p>

          {showRoleHint && (
            <div className={`${RICH_UI.peridotBox} mt-3 p-3 text-xs`}>
              <span className="font-bold">この型の順番：</span>
              {framework.steps.map((s, i) => (
                <span key={s.stepIndex}>
                  {i + 1}.{s.roleName}
                  {i < framework.steps.length - 1 ? ' → ' : ''}
                </span>
              ))}
            </div>
          )}

          {/* 4 Answer Slots */}
          <div className="mt-5 space-y-2.5">
            <div className="text-xs font-bold text-slate-600">
              1番目〜4番目にカードを並べてください
            </div>

            {placedIds.map((cardId, slotIdx) => {
              const card = cardId ? cardById.get(cardId) : null;
              const slotCorrect = evalResult?.correctSlots[slotIdx];

              let slotStyle = 'border-slate-200 bg-white';
              if (!card) {
                slotStyle = 'border-dashed border-slate-300 bg-slate-50/70';
              } else if (submitted) {
                slotStyle = slotCorrect
                  ? 'border-lime-600 bg-lime-50/75'
                  : 'border-pink-400 bg-pink-50/75';
              }

              return (
                <div
                  key={slotIdx}
                  className={`rounded-xl border p-3.5 transition ${slotStyle}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                          card
                            ? 'bg-indigo-900 text-lime-300'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {slotIdx + 1}
                      </span>

                      {card ? (
                        <div>
                          {submitted && (
                            <div className="mb-1 flex items-center gap-1.5 text-xs font-bold">
                              {slotCorrect ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-lime-700" />
                              ) : (
                                <XCircle className="h-3.5 w-3.5 text-pink-700" />
                              )}
                              <span
                                className={
                                  slotCorrect ? 'text-lime-900' : 'text-pink-900'
                                }
                              >
                                このカードの役割：{card.roleName}（本来 {card.correctIndex + 1}番目）
                              </span>
                            </div>
                          )}
                          <p className="text-sm leading-relaxed text-slate-900">
                            {card.text}
                          </p>
                        </div>
                      ) : (
                        <p className="py-0.5 text-xs text-slate-400">
                          下のカードをクリックするとここに入ります
                        </p>
                      )}
                    </div>

                    {card && !submitted && (
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleSwapSlot(slotIdx, slotIdx - 1)}
                          disabled={slotIdx === 0}
                          aria-label="1つ上へ"
                          className="rounded border border-slate-200 p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSwapSlot(slotIdx, slotIdx + 1)}
                          disabled={slotIdx === 3}
                          aria-label="1つ下へ"
                          className="rounded border border-slate-200 p-1 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveSlot(slotIdx)}
                          aria-label="候補に戻す"
                          className="rounded border border-slate-200 p-1 text-slate-500 hover:bg-pink-50 hover:text-pink-700"
                        >
                          <Undo2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Remaining Candidate Cards */}
          {!submitted && remainingCards.length > 0 && (
            <div className="mt-6 border-t border-slate-200 pt-5">
              <div className="mb-2.5 text-xs font-bold text-slate-600">
                残りのカード（クリックで上の空き枠に入ります）
              </div>
              <div className="space-y-2">
                {remainingCards.map((card) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handlePlaceCard(card.id)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left text-sm leading-relaxed text-slate-800 transition hover:border-indigo-400 hover:bg-indigo-50/40"
                  >
                    {card.text}
                  </button>
                ))}
              </div>
            </div>
          )}

          {!submitted ? (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                disabled={!allFilled}
                onClick={handleSubmit}
                className={RICH_UI.primaryBtn}
              >
                <span>この順番で答え合わせ</span>
              </button>
            </div>
          ) : (
            <div className="mt-6 space-y-4 border-t border-slate-200 pt-5">
              <div
                className={`p-4 ${
                  evalResult?.isAllCorrect ? RICH_UI.correctBox : RICH_UI.wrongBox
                }`}
              >
                <div className="flex items-center gap-1.5 text-sm font-bold">
                  {evalResult?.isAllCorrect ? (
                    <>
                      <CheckCircle2 className="h-4 w-4 text-lime-700" />
                      <span>すべて正しい順番です</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4 text-pink-700" />
                      <span>
                        {evalResult?.correctCount} / 4 箇所が一致しました
                      </span>
                    </>
                  )}
                </div>
              </div>

              {!evalResult?.isAllCorrect && (
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="text-xs font-bold text-slate-700">正しい組み立て順</div>
                  <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-800 sm:text-sm">
                    {sortedCorrectCards.map((c, idx) => (
                      <li key={c.id} className="flex items-start gap-2">
                        <span className="mt-0.5 shrink-0 rounded bg-indigo-100 px-1.5 py-0.5 font-mono text-[11px] font-bold text-indigo-900">
                          {idx + 1}. {c.roleName}
                        </span>
                        <span>{c.text}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <DiagramRenderer diagramId={puzzle.diagramId} compact />

              <div className={`${RICH_UI.pinkBox} p-4`}>
                <div className="flex items-center gap-1.5 text-xs font-bold text-pink-800">
                  <Lightbulb className="h-4 w-4 text-pink-600" />
                  <span>なぜこの順番だとイメージが湧くのか</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-pink-950">
                  <GlossaryText text={puzzle.explanation} />
                </p>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className={RICH_UI.primaryBtn}
                >
                  <span>
                    {currentIndex >= puzzles.length - 1
                      ? '結果を見る'
                      : '次のパズルへ'}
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
