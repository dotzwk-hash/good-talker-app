import { Fragment, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Grid,
  HelpCircle,
  Lightbulb,
  PlayCircle,
  XCircle,
} from 'lucide-react';
import { LEARNING_SLIDES } from '../constants/slides';
import { RICH_UI, SLIDE_CHAPTER_LABELS } from '../constants/theme';
import type { DrillTheme, SlideChapterId } from '../types/app';
import { DiagramRenderer } from './diagrams/DiagramRenderer';
import { GlossaryText } from './GlossaryText';

interface SlidesViewProps {
  completedSlideIds: string[];
  initialSlideIndex?: number | null;
  onToggleSlideCompleted: (slideId: string) => void;
  onMarkSlideCompleted: (slideId: string) => void;
  onStartThemeDrill: (theme: DrillTheme) => void;
}

const CHAPTERS: readonly SlideChapterId[] = [
  'ESSENCE',
  'ENTRANCE',
  'AGENDA',
  'FRAMEWORKS',
  'TECHNIQUES',
];

const CIRCLED_NUMS = ['①', '②', '③', '④'];

export function SlidesView({
  completedSlideIds,
  initialSlideIndex = null,
  onToggleSlideCompleted,
  onMarkSlideCompleted,
  onStartThemeDrill,
}: SlidesViewProps) {
  const [activeSlideIndex, setActiveSlideIndex] = useState<number | null>(
    initialSlideIndex
  );

  useEffect(() => {
    setActiveSlideIndex(initialSlideIndex);
  }, [initialSlideIndex]);

  const completedSet = new Set(completedSlideIds);

  if (activeSlideIndex !== null && LEARNING_SLIDES[activeSlideIndex]) {
    const slide = LEARNING_SLIDES[activeSlideIndex];
    const chapterInfo = SLIDE_CHAPTER_LABELS[slide.chapter];
    const isRead = completedSet.has(slide.id);
    const hasPrev = activeSlideIndex > 0;
    const hasNext = activeSlideIndex < LEARNING_SLIDES.length - 1;
    const ex = slide.concreteExample;

    const handleGoNext = () => {
      if (!isRead) {
        onMarkSlideCompleted(slide.id);
      }
      if (hasNext) {
        setActiveSlideIndex(activeSlideIndex + 1);
      }
    };

    return (
      <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
        <main className="mx-auto max-w-3xl space-y-5 px-4 pt-6 sm:px-6">
          {/* Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setActiveSlideIndex(null)}
              className={RICH_UI.secondaryBtn}
            >
              <Grid className="h-3.5 w-3.5 text-indigo-700" />
              <span>スライド一覧に戻る</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold text-indigo-900">
                SLIDE {slide.slideNumber} / {LEARNING_SLIDES.length}
              </span>
              <button
                type="button"
                onClick={() => onToggleSlideCompleted(slide.id)}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-bold transition ${
                  isRead
                    ? 'border-lime-500 bg-lime-100 text-lime-900'
                    : 'border-slate-300 bg-white text-slate-600 hover:border-lime-400'
                }`}
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>{isRead ? '読了済み' : '読了にする'}</span>
              </button>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-indigo-100">
            <div
              className="h-full bg-gradient-to-r from-indigo-900 via-lime-500 to-pink-500 transition-all duration-300"
              style={{
                width: `${Math.round(
                  ((activeSlideIndex + 1) / LEARNING_SLIDES.length) * 100
                )}%`,
              }}
            />
          </div>

          {/* Slide Card */}
          <article className={`${RICH_UI.card} p-6 sm:p-8`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`inline-block rounded-full border px-3 py-0.5 text-xs font-bold ${chapterInfo.badgeClass}`}
              >
                {chapterInfo.title}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
                <HelpCircle className="h-3.5 w-3.5 text-indigo-500" />
                <span>点線の言葉にカーソルを合わせるかタップすると説明が出ます</span>
              </span>
            </div>

            <h1 className="mt-3 text-xl font-bold leading-snug text-indigo-950 sm:text-2xl">
              <GlossaryText text={slide.title} />
            </h1>
            <p className="mt-1.5 text-sm text-slate-600">
              <GlossaryText text={slide.subtitle} />
            </p>

            {/* Bespoke SVG Diagram */}
            <div className="mt-5">
              <DiagramRenderer diagramId={slide.diagramId} />
            </div>

            {/* 3 Key Points */}
            <ul className="mt-5 space-y-2.5">
              {slide.keyPoints.map((pt, idx) => (
                <li
                  key={pt}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-800"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-indigo-900 font-mono text-[11px] font-bold text-lime-300">
                    {idx + 1}
                  </span>
                  <span>
                    <GlossaryText text={pt} />
                  </span>
                </li>
              ))}
            </ul>

            {/* Concrete Good vs Bad Example Section */}
            <section className="mt-6 space-y-4 rounded-2xl border border-indigo-100 bg-indigo-50/30 p-4 sm:p-5">
              <div>
                <span className={RICH_UI.gunjoPill}>具体例でくらべる</span>
                <h2 className="mt-1.5 text-sm font-bold text-indigo-950 sm:text-base">
                  お題：{ex.topic}
                </h2>
              </div>

              {/* Good Example with Inline Segment Annotations */}
              <div className="rounded-xl border border-lime-400 bg-white p-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-lime-900">
                  <CheckCircle2 className="h-4 w-4 text-lime-600" />
                  <span>{ex.speakerName} ならこう答える</span>
                </div>

                <p className="mt-2.5 rounded-lg bg-lime-50/70 px-3.5 py-3 text-sm leading-relaxed font-semibold text-slate-900">
                  {ex.goodSegments.map((seg, sIdx) => (
                    <Fragment key={sIdx}>
                      <span className="mr-1 inline-flex items-center justify-center rounded bg-indigo-900 px-1.5 py-0.2 font-mono text-[11px] font-bold text-lime-300">
                        {CIRCLED_NUMS[sIdx] ?? sIdx + 1}
                      </span>
                      <span className="mr-1.5">
                        <GlossaryText text={seg.phrase} />
                      </span>
                    </Fragment>
                  ))}
                </p>

                <div className="mt-3 space-y-2">
                  {ex.goodSegments.map((seg, sIdx) => (
                    <div
                      key={sIdx}
                      className="flex items-start gap-2 rounded-lg border border-lime-200 bg-lime-50/35 px-3 py-2 text-xs leading-relaxed"
                    >
                      <span className="mt-0.5 shrink-0 font-bold text-indigo-900">
                        {CIRCLED_NUMS[sIdx] ?? sIdx + 1}
                      </span>
                      <span className="text-slate-800">
                        <GlossaryText text={seg.annotation} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bad Example + Why Bad */}
              <div className="rounded-xl border border-pink-300 bg-white p-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-pink-800">
                  <XCircle className="h-4 w-4 text-pink-600" />
                  <span>やりがちなダメな例</span>
                </div>
                <p className="mt-2 rounded-lg bg-pink-50/60 px-3.5 py-2.5 text-sm leading-relaxed text-pink-950">
                  「<GlossaryText text={ex.badText} />」
                </p>
                <div className="mt-2.5 rounded-lg border border-pink-100 bg-pink-50/35 px-3 py-2 text-xs leading-relaxed text-slate-800">
                  <strong className="text-pink-800">どうしてダメ？：</strong>
                  <GlossaryText text={ex.whyBad} />
                </div>
              </div>
            </section>

            {/* Core Takeaway Box (ピンク) */}
            <div className={`${RICH_UI.pinkBox} mt-5 p-4`}>
              <div className="flex items-center gap-1.5 text-xs font-bold text-pink-800">
                <Lightbulb className="h-4 w-4 text-pink-600" />
                <span>このスライドの要点</span>
              </div>
              <p className="mt-1 text-sm font-bold text-pink-950">
                <GlossaryText text={slide.takeaway} />
              </p>
            </div>

            {/* Navigation & Practice CTA */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
              <button
                type="button"
                disabled={!hasPrev}
                onClick={() => setActiveSlideIndex(activeSlideIndex - 1)}
                className={`${RICH_UI.secondaryBtn} disabled:opacity-40`}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>前のスライド</span>
              </button>

              <div className="flex flex-wrap items-center gap-2.5">
                {slide.relatedTheme && (
                  <button
                    type="button"
                    onClick={() => {
                      if (!isRead) onMarkSlideCompleted(slide.id);
                      onStartThemeDrill(slide.relatedTheme!);
                    }}
                    className={RICH_UI.peridotBtn}
                  >
                    <PlayCircle className="h-4 w-4" />
                    <span>このテーマの問題を解く</span>
                  </button>
                )}

                {hasNext ? (
                  <button
                    type="button"
                    onClick={handleGoNext}
                    className={RICH_UI.primaryBtn}
                  >
                    <span>次へ（読了にする）</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      if (!isRead) onMarkSlideCompleted(slide.id);
                      setActiveSlideIndex(null);
                    }}
                    className={RICH_UI.primaryBtn}
                  >
                    <span>全22枚を完了して一覧へ</span>
                  </button>
                )}
              </div>
            </div>
          </article>
        </main>
      </div>
    );
  }

  // Slide Index Grid
  return (
    <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
      <main className="mx-auto max-w-4xl space-y-8 px-4 pt-6 sm:px-6">
        <section className={`${RICH_UI.gunjoBox} p-5 sm:p-6`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-lg font-bold text-indigo-950 sm:text-xl">
                学ぶこと一覧：図解スライド（全{LEARNING_SLIDES.length}枚）
              </h1>
              <p className="mt-1 text-xs text-indigo-900/80 sm:text-sm">
                すべてのスライドに「図解」「良い例（注釈つき）」「ダメな例と理由」を載せています。1枚目から順に見ていきましょう。
              </p>
            </div>
            <div className="rounded-xl bg-white px-4 py-2 text-right ring-1 ring-indigo-200">
              <div className="text-[11px] font-semibold text-slate-500">読了状況</div>
              <div className="font-mono text-lg font-bold text-indigo-900">
                {completedSlideIds.length}{' '}
                <span className="text-xs font-normal text-slate-500">
                  / {LEARNING_SLIDES.length} 枚
                </span>
              </div>
            </div>
          </div>
        </section>

        {CHAPTERS.map((chapter) => {
          const info = SLIDE_CHAPTER_LABELS[chapter];
          const slides = LEARNING_SLIDES.filter((s) => s.chapter === chapter);
          return (
            <section key={chapter} className="space-y-3">
              <div>
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 text-xs font-bold ${info.badgeClass}`}
                >
                  {info.title}
                </span>
                <p className="mt-1 text-xs text-slate-600">
                  <GlossaryText text={info.subtitle} />
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {slides.map((slide) => {
                  const globalIdx = LEARNING_SLIDES.findIndex((s) => s.id === slide.id);
                  const isRead = completedSet.has(slide.id);
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(globalIdx)}
                      className={`${RICH_UI.card} group flex flex-col justify-between p-4 text-left transition hover:border-indigo-400 hover:shadow-sm`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded bg-indigo-900 px-2 py-0.5 font-mono text-[11px] font-bold text-lime-300">
                            #{String(slide.slideNumber).padStart(2, '0')}
                          </span>
                          {isRead ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-lime-100 px-2 py-0.5 text-[11px] font-bold text-lime-900">
                              <CheckCircle2 className="h-3 w-3" />
                              読了
                            </span>
                          ) : (
                            <span className="text-[11px] font-medium text-pink-700">
                              未読
                            </span>
                          )}
                        </div>
                        <h3 className="mt-2.5 text-sm font-bold leading-snug text-slate-900 group-hover:text-indigo-900">
                          {slide.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-500">
                          {slide.subtitle}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </main>
    </div>
  );
}
