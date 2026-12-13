import { useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckSquare,
  Download,
  FileText,
  PenLine,
  Play,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { DRILL_QUESTIONS } from '../constants/drills';
import { FRAMEWORK_MAP } from '../constants/frameworks';
import { ORDER_PUZZLES } from '../constants/orderPuzzles';
import { LEARNING_SLIDES } from '../constants/slides';
import {
  DRILL_FORMAT_LABELS,
  DRILL_THEME_LABELS,
  RICH_UI,
} from '../constants/theme';
import type {
  AllQuestionFormat,
  AppStorageSchema,
  DrillTheme,
  WriteRecord,
} from '../types/app';
import { exportStorageJson, importStorageJson } from '../utils/storage';
import { computeMasteryStats } from '../utils/validator';

interface DashboardViewProps {
  storageData: AppStorageSchema;
  onOpenWriteRecord: (record: WriteRecord) => void;
  onImportStorage: (nextData: AppStorageSchema) => void;
  onPracticeFormat: (format: AllQuestionFormat) => void;
  onPracticeTheme: (theme: DrillTheme) => void;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('ja-JP', {
    month: 'numeric',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function DashboardView({
  storageData,
  onOpenWriteRecord,
  onImportStorage,
  onPracticeFormat,
  onPracticeTheme,
}: DashboardViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [tab, setTab] = useState<'WRITE' | 'DRILL' | 'PUZZLE'>('WRITE');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null
  );

  const mastery = computeMasteryStats(storageData, DRILL_QUESTIONS, ORDER_PUZZLES);

  const handleExport = () => {
    const json = exportStorageJson(storageData);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `talk-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', text: '学習履歴をJSONファイルとして保存しました。' });
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const res = importStorageJson(text);
      if (res.ok) {
        onImportStorage(res.data);
        setFeedback({
          type: 'ok',
          text: `バックアップを読み込みました（お題実践 ${res.data.writeRecords.length}件）。`,
        });
      } else {
        setFeedback({ type: 'err', text: res.error });
      }
    } catch {
      setFeedback({ type: 'err', text: 'ファイルの読み込みに失敗しました。' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
      <main className="mx-auto max-w-4xl space-y-6 px-4 pt-6 sm:px-6">
        {/* Header & Backup Actions */}
        <section className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold text-indigo-950 sm:text-2xl">
              学習ダッシュボード
            </h1>
            <p className="mt-0.5 text-xs text-slate-600">
              スライド読了・100問演習の習得度・これまでの学習結果一覧をまとめて確認できます。
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={handleExport} className={RICH_UI.secondaryBtn}>
              <Download className="h-3.5 w-3.5 text-indigo-700" />
              <span>JSON書き出し</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={RICH_UI.secondaryBtn}
            >
              <Upload className="h-3.5 w-3.5 text-pink-600" />
              <span>JSON読み込み</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
        </section>

        {feedback && (
          <div
            className={`p-3.5 text-xs font-medium ${
              feedback.type === 'ok' ? RICH_UI.correctBox : RICH_UI.wrongBox
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* 4 Summary Metrics */}
        <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className={`${RICH_UI.gunjoBox} p-4`}>
            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-900">
              <BookOpen className="h-3.5 w-3.5" />
              <span>スライド読了</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-indigo-950">
              {storageData.completedSlideIds.length}
              <span className="text-xs font-normal text-slate-600">
                {' '}
                / {LEARNING_SLIDES.length}枚
              </span>
            </div>
          </div>

          <div className={`${RICH_UI.peridotBox} p-4`}>
            <div className="flex items-center gap-1.5 text-xs font-bold text-lime-900">
              <CheckSquare className="h-3.5 w-3.5" />
              <span>100問習得</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-lime-950">
              {mastery.masteredQuestions}
              <span className="text-xs font-normal text-slate-600">
                {' '}
                / {mastery.totalQuestions}問
              </span>
            </div>
          </div>

          <div className={`${RICH_UI.card} p-4`}>
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Award className="h-3.5 w-3.5 text-indigo-700" />
              <span>累計正答率</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-slate-900">
              {mastery.overallAccuracyRate}
              <span className="text-xs font-normal text-slate-500">%</span>
            </div>
          </div>

          <div className={`${RICH_UI.pinkBox} p-4`}>
            <div className="flex items-center gap-1.5 text-xs font-bold text-pink-800">
              <PenLine className="h-3.5 w-3.5" />
              <span>お題実践</span>
            </div>
            <div className="mt-1.5 font-mono text-2xl font-bold text-pink-950">
              {storageData.writeRecords.length}
              <span className="text-xs font-normal text-slate-600"> 件</span>
            </div>
          </div>
        </section>

        {/* Format & Theme Mastery Bars */}
        <section className="grid gap-5 md:grid-cols-2">
          {/* By 6 Formats */}
          <div className={`${RICH_UI.card} p-5`}>
            <h2 className="text-sm font-bold text-indigo-950">
              形式別の習得状況（全6形式）
            </h2>
            <div className="mt-4 space-y-3">
              {mastery.byFormat.map((row) => {
                const pct =
                  row.total > 0 ? Math.round((row.mastered / row.total) * 100) : 0;
                return (
                  <div key={row.format}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">
                        {DRILL_FORMAT_LABELS[row.format].label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-500">
                          {row.mastered}/{row.total}
                        </span>
                        <button
                          type="button"
                          onClick={() => onPracticeFormat(row.format)}
                          className="inline-flex items-center gap-0.5 rounded bg-indigo-50 px-2 py-0.5 text-[11px] font-bold text-indigo-800 hover:bg-indigo-900 hover:text-white"
                        >
                          <Play className="h-2.5 w-2.5" />
                          <span>解く</span>
                        </button>
                      </div>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full bg-indigo-800 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* By 5 Themes */}
          <div className={`${RICH_UI.card} p-5`}>
            <h2 className="text-sm font-bold text-indigo-950">
              テーマ別の理解度（5つの柱）
            </h2>
            <div className="mt-4 space-y-3">
              {mastery.byTheme.map((row) => {
                const pct =
                  row.total > 0 ? Math.round((row.mastered / row.total) * 100) : 0;
                return (
                  <div key={row.theme}>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800">
                        {DRILL_THEME_LABELS[row.theme].label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-500">
                          {row.mastered}/{row.total}
                        </span>
                        <button
                          type="button"
                          onClick={() => onPracticeTheme(row.theme)}
                          className="inline-flex items-center gap-0.5 rounded bg-lime-100 px-2 py-0.5 text-[11px] font-bold text-lime-900 hover:bg-lime-600 hover:text-white"
                        >
                          <Play className="h-2.5 w-2.5" />
                          <span>解く</span>
                        </button>
                      </div>
                    </div>
                    <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full bg-lime-600 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Learning Results List */}
        <section className={`${RICH_UI.card} p-6`}>
          <h2 className="text-base font-bold text-indigo-950">学習の結果一覧</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            お題実践シートの振り返り・PDF出力や、ドリル・順番パズルの実施記録を確認できます。
          </p>

          <div className="mt-4 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
            <button
              type="button"
              onClick={() => setTab('WRITE')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                tab === 'WRITE'
                  ? 'bg-indigo-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              お題実践 ({storageData.writeRecords.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('DRILL')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                tab === 'DRILL'
                  ? 'bg-indigo-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              選択・改善ドリル ({storageData.drillHistory.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('PUZZLE')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
                tab === 'PUZZLE'
                  ? 'bg-indigo-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              順番パズル ({storageData.puzzleHistory.length})
            </button>
          </div>

          {tab === 'WRITE' && (
            <div className="mt-4 divide-y divide-slate-100">
              {storageData.writeRecords.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  まだお題実践の記録がありません。「お題実践」から1本書いてみましょう。
                </p>
              ) : (
                storageData.writeRecords.map((rec) => {
                  const fw = FRAMEWORK_MAP[rec.frameworkId];
                  const checked = rec.selfCheckPassed.filter(Boolean).length;
                  return (
                    <div
                      key={rec.id}
                      className="flex flex-col justify-between gap-3 py-3.5 sm:flex-row sm:items-center"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className={RICH_UI.gunjoPill}>
                            {fw?.code} {fw?.title}
                          </span>
                          <span className="font-mono text-[11px] text-slate-400">
                            {formatDate(rec.playedAt)}
                          </span>
                        </div>
                        <div className="mt-1 truncate text-sm font-bold text-slate-900">
                          {rec.topicPrompt}
                        </div>
                        <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500">
                          <span>目的：{rec.purposeLabel}</span>
                          <span>自己点検：{checked}/4</span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenWriteRecord(rec)}
                        className={RICH_UI.secondaryBtn}
                      >
                        <FileText className="h-3.5 w-3.5 text-indigo-800" />
                        <span>シート / お手本比較</span>
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === 'DRILL' && (
            <div className="mt-4 divide-y divide-slate-100">
              {storageData.drillHistory.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  まだ選択・改善ドリルの実施記録がありません。
                </p>
              ) : (
                storageData.drillHistory.map((d) => {
                  const fmtLabel =
                    d.formatFilter === 'ALL'
                      ? '全形式ミックス'
                      : DRILL_FORMAT_LABELS[d.formatFilter]?.label ?? d.formatFilter;
                  const thLabel =
                    d.themeFilter === 'ALL'
                      ? '全テーマ'
                      : DRILL_THEME_LABELS[d.themeFilter]?.label ?? d.themeFilter;
                  return (
                    <div
                      key={d.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={RICH_UI.gunjoPill}>{fmtLabel}</span>
                        <span className={RICH_UI.peridotPill}>{thLabel}</span>
                        <span className="font-mono text-slate-400">
                          {formatDate(d.playedAt)}
                        </span>
                      </div>
                      <div className="font-mono font-semibold text-slate-800">
                        直接 {d.directCorrect}/{d.totalQuestions}
                        {d.reasonTotal > 0 && (
                          <span className="ml-3 text-pink-700">
                            理由 {d.reasonCorrect}/{d.reasonTotal}
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {tab === 'PUZZLE' && (
            <div className="mt-4 divide-y divide-slate-100">
              {storageData.puzzleHistory.length === 0 ? (
                <p className="py-8 text-center text-sm text-slate-500">
                  まだ順番パズルの実施記録がありません。
                </p>
              ) : (
                storageData.puzzleHistory.map((p) => {
                  const fwLabel =
                    p.frameworkFilter === 'ALL'
                      ? 'おまかせ'
                      : FRAMEWORK_MAP[p.frameworkFilter]?.title ?? p.frameworkFilter;
                  return (
                    <div
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-2 py-3 text-xs"
                    >
                      <div className="flex items-center gap-2">
                        <span className={RICH_UI.pinkPill}>{fwLabel}</span>
                        <span className="font-mono text-slate-400">
                          {formatDate(p.playedAt)}
                        </span>
                      </div>
                      <div className="font-mono font-semibold text-slate-800">
                        完全正答 {p.perfectCount} / {p.totalPuzzles}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-lime-600" />
            <span>
              学習データはお使いのブラウザ内のみに保存され、外部サーバーへ送信されることはありません。
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
