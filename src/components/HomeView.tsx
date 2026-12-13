import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckSquare,
  Info,
  PenLine,
  Sparkles,
} from 'lucide-react';
import { DRILL_QUESTIONS } from '../constants/drills';
import { ORDER_PUZZLES } from '../constants/orderPuzzles';
import { LEARNING_SLIDES } from '../constants/slides';
import { RICH_UI } from '../constants/theme';
import type { AppScreen, AppStorageSchema } from '../types/app';
import { computeMasteryStats } from '../utils/validator';
import { DiagramRenderer } from './diagrams/DiagramRenderer';

interface HomeViewProps {
  storageData: AppStorageSchema;
  onOpenSlides: (startSlideIndex?: number) => void;
  onNavigate: (screen: AppScreen) => void;
}

export function HomeView({
  storageData,
  onOpenSlides,
  onNavigate,
}: HomeViewProps) {
  const mastery = computeMasteryStats(storageData, DRILL_QUESTIONS, ORDER_PUZZLES);
  const completedSlides = storageData.completedSlideIds.length;
  const totalSlides = LEARNING_SLIDES.length;

  return (
    <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
      <main className="mx-auto max-w-3xl space-y-6 px-4 pt-6 sm:px-6">
        {/* Internal-Group Notice */}
        <section className={`${RICH_UI.peridotBox} flex items-start gap-2.5 px-4 py-3 text-xs leading-relaxed`}>
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" />
          <div>
            <strong className="text-lime-950">ご利用にあたって（身内向け公開）：</strong>
            <span className="text-lime-950/90">
              このサイトは身内・仲間内での練習用に公開しているトレーニングアプリです。入力内容や学習履歴はお使いのブラウザ内にのみ保存され、外部へ送信されることはありません。
            </span>
          </div>
        </section>

        {/* Hero Principle Banner (群青 × ペリドット × ピンク) */}
        <section className="overflow-hidden rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-950 via-indigo-900 to-indigo-800 p-6 text-white shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-lime-400/20 px-3 py-0.5 text-xs font-bold text-lime-300 ring-1 ring-lime-400/40">
              時間制限なし・すべて記述＆選択
            </span>
            <span className="rounded-full bg-pink-500/20 px-3 py-0.5 text-xs font-bold text-pink-200 ring-1 ring-pink-400/40">
              未経験からステップ学習
            </span>
          </div>

          <h1 className="mt-4 text-xl font-bold leading-snug sm:text-2xl">
            伝え方の本質は、相手の頭の中に
            <span className="text-lime-300">「イメージ」</span>が湧くこと
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-indigo-100/90">
            全体像や背景から話すのも、身内話を避けるのも、目的と達成基準を決めるのも、すべて「相手の頭に映像を浮かべるため」。まずは図解スライドで仕組みを見て、100問の演習で定着させましょう。
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onOpenSlides(0)}
              className="inline-flex items-center gap-2 rounded-xl bg-lime-500 px-5 py-3 text-sm font-bold text-indigo-950 shadow-xs transition hover:bg-lime-400"
            >
              <Sparkles className="h-4 w-4" />
              <span>はじめての方：スライド1枚目から学ぶ</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('DASHBOARD')}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-400/50 bg-indigo-950/40 px-4 py-3 text-xs font-semibold text-indigo-100 transition hover:bg-indigo-800/70"
            >
              <BarChart3 className="h-4 w-4 text-pink-300" />
              <span>学習ダッシュボードを見る</span>
            </button>
          </div>
        </section>

        {/* Visual Roadmap Diagram */}
        <DiagramRenderer
          diagramId="BEGINNER_ROADMAP"
          caption="スライドで理解 → ドリルとパズルで定着 → お題で書いてお手本と比べる、無理のない順番です"
        />

        {/* 4-Step Learning Course Cards */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-indigo-950">
              学習の順番（上から順に進めるのがおすすめです）
            </h2>
          </div>

          {/* Step 1: Slides */}
          <div className={`${RICH_UI.card} p-5 sm:p-6`}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-900 text-lime-300">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={RICH_UI.gunjoPill}>STEP 1：まず知る</span>
                    <span className="font-mono text-xs font-bold text-lime-700">
                      {completedSlides} / {totalSlides} 枚 読了
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900">
                    図解スライド一覧（全22枚）
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    イメージの本質・全体像・身内話の回避・番組にもある目的と達成基準・6つの型を「良い例（注釈つき）とダメな例」で学びます。
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenSlides()}
                className={`${RICH_UI.primaryBtn} shrink-0`}
              >
                <span>スライドを見る</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Step 2: 100-Question Drills & Puzzles */}
          <div className={`${RICH_UI.card} p-5 sm:p-6`}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-lime-600 text-white">
                  <CheckSquare className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={RICH_UI.peridotPill}>STEP 2：100問演習</span>
                    <span className="font-mono text-xs font-bold text-indigo-800">
                      {mastery.masteredQuestions} / {mastery.totalQuestions} 問 習得
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900">
                    6形式の演習問題（全100問・5問ずつ）
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    一問一答・理由つき2段階・穴埋め・NG文改善・目的と達成基準の設計・順番パズルから選んで解けます。
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('DRILL')}
                className={`${RICH_UI.peridotBtn} shrink-0`}
              >
                <span>問題を解く</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Step 3: Topic Practice & Storyteller Models */}
          <div className={`${RICH_UI.card} p-5 sm:p-6`}>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-pink-600 text-white">
                  <PenLine className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={RICH_UI.pinkPill}>STEP 3：お題実践</span>
                    <span className="font-mono text-xs font-bold text-pink-700">
                      実践 {storageData.writeRecords.length} 件
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-slate-900">
                    お題で書いて、語り手のお手本（目的と効果）と比べる
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    目的と達成基準を選択肢で決めてから自分の文を組み立て、6タイプの語り手の展開例と解説を見比べます。
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('PRACTICE')}
                className={`${RICH_UI.pinkBtn} shrink-0`}
              >
                <span>お題を書く</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
