import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Lightbulb,
  Printer,
  RotateCcw,
  Users,
} from 'lucide-react';
import {
  FRAMEWORK_MAP,
  MASTER_FRAMEWORKS,
  WRITE_CHECK_ITEMS,
} from '../constants/frameworks';
import { RICH_UI, TOPIC_CATEGORY_LABELS } from '../constants/theme';
import { getAnnotatedStorytellerModel, TOPICS } from '../constants/topics';
import type { FrameworkId, WriteRecord } from '../types/app';
import {
  evaluateWriteSteps,
  findMatchedConnectors,
} from '../utils/validator';
import { DiagramRenderer } from './diagrams/DiagramRenderer';
import { GlossaryText } from './GlossaryText';

interface ResultSheetProps {
  record: WriteRecord;
  onUpdateAudit: (recordId: string, nextAudit: boolean[]) => void;
  onWriteAgain: () => void;
  onBackDashboard: () => void;
}

export function ResultSheet({
  record,
  onUpdateAudit,
  onWriteAgain,
  onBackDashboard,
}: ResultSheetProps) {
  const [compareFwId, setCompareFwId] = useState<FrameworkId>(record.frameworkId);
  const framework = FRAMEWORK_MAP[record.frameworkId];
  const compareFramework = FRAMEWORK_MAP[compareFwId];
  const topic = TOPICS.find((t) => t.id === record.topicId);
  const summary = evaluateWriteSteps(record.stepResults);

  const annotatedModel = topic
    ? getAnnotatedStorytellerModel(topic, compareFwId)
    : null;

  const handleToggleAudit = (index: number) => {
    const next = [...record.selfCheckPassed];
    next[index] = !next[index];
    onUpdateAudit(record.id, next);
  };

  const formattedDate = new Date(record.playedAt).toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  const auditCheckedCount = record.selfCheckPassed.filter(Boolean).length;
  const fullFlowText = record.stepResults
    .map((s) => s.inputText)
    .filter(Boolean)
    .join(' ');

  return (
    <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900 print:min-h-0 print:bg-white print:pb-0">
      {/* Action Bar (Hidden on Print) */}
      <div className="no-print mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-3 px-4 pt-6 sm:px-6">
        <button
          type="button"
          onClick={onBackDashboard}
          className={RICH_UI.secondaryBtn}
        >
          <ArrowLeft className="h-4 w-4" />
          <span>ダッシュボードへ</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onWriteAgain}
            className={RICH_UI.secondaryBtn}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>別のお題で書く</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className={RICH_UI.primaryBtn}
          >
            <Printer className="h-4 w-4 text-lime-300" />
            <span>PDFで保存 / 印刷</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-3xl space-y-6 px-4 pt-5 sm:px-6 print:max-w-full print:px-0 print:pt-0">
        {/* Printable A4 Sheet */}
        <article className="print-sheet rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 print:rounded-none print:border-0 print:p-0 print:shadow-none">
          {/* Header */}
          <div className="print-section flex flex-wrap items-start justify-between gap-4 border-b-2 border-indigo-950 pb-4 print:border-slate-900 print:pb-2.5">
            <div>
              <div className="font-mono text-[11px] font-semibold text-indigo-800 print:text-slate-600">
                伝え方・構成ワークシート • {formattedDate}
              </div>
              <div className="mt-1.5 flex flex-wrap items-center gap-2">
                <span className="rounded bg-indigo-900 px-2 py-0.5 font-mono text-xs font-bold text-lime-300 print:bg-slate-900 print:text-white">
                  {framework.code}
                </span>
                <h1 className="text-xl font-bold text-slate-900 print:text-lg">
                  {framework.title}
                </h1>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900 print:mt-1 print:text-xs">
                <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                  {topic ? TOPIC_CATEGORY_LABELS[topic.category].label : 'お題'}
                </span>
                <span>{record.topicPrompt}</span>
              </div>
            </div>

            <div className="rounded-xl border border-lime-300 bg-lime-50 px-3 py-2 text-right text-xs print:border-slate-300 print:bg-white">
              <div className="text-lime-900 print:text-slate-500">つなぎ言葉の活用</div>
              <div className="font-mono font-bold text-slate-900">
                {summary.connectorPassCount} / {summary.totalSteps} パート
              </div>
            </div>
          </div>

          {/* Purpose / Criteria / Audience Strip */}
          <section className="print-section print-compact-pad mt-4 grid gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs sm:grid-cols-3 print:mt-2.5 print:grid-cols-3 print:bg-white">
            <div>
              <div className="font-bold text-indigo-900 print:text-slate-700">目的</div>
              <div className="mt-0.5 text-slate-900">{record.purposeLabel}</div>
            </div>
            <div>
              <div className="font-bold text-lime-800 print:text-slate-700">達成基準</div>
              <div className="mt-0.5 text-slate-900">{record.criteriaLabel}</div>
            </div>
            <div>
              <div className="font-bold text-pink-800 print:text-slate-700">伝える相手</div>
              <div className="mt-0.5 text-slate-900">{record.audienceLabel}</div>
            </div>
          </section>

          {/* Continuous Reading Preview */}
          <section className="print-section print-compact-pad mt-4 rounded-xl border border-indigo-200 bg-indigo-50/40 p-4 print:mt-2.5 print:border-slate-300 print:bg-white">
            <div className="text-xs font-bold text-indigo-900 print:text-slate-800">
              通し読みプレビュー（相手の頭の中で映像がつながるか確認）
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-900 print:text-xs">
              {fullFlowText || '（入力がありません）'}
            </p>
          </section>

          {/* Step-by-Step Breakdown */}
          <section className="mt-5 space-y-2.5 print:mt-3 print:space-y-1.5">
            <h2 className="text-sm font-bold text-slate-900 print:text-xs">
              あなたの組み立て（4パート）
            </h2>

            {record.stepResults.map((res, idx) => {
              const stepDef = framework.steps[idx];
              const matched = stepDef
                ? findMatchedConnectors(res.inputText, stepDef.requiredConnectors)
                : [];
              return (
                <div
                  key={res.stepIndex}
                  className="print-section print-compact-pad rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-indigo-900 px-1.5 py-0.5 font-mono text-[11px] font-bold text-lime-300 print:bg-slate-100 print:text-slate-800">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-900">
                        {res.roleName}
                      </span>
                      {matched.length > 0 && (
                        <span className="inline-flex items-center gap-1 rounded bg-lime-100 px-1.5 py-0.5 text-[10px] font-semibold text-lime-900 print:border print:border-slate-300 print:bg-white">
                          <CheckCircle2 className="h-3 w-3" />
                          {matched.join(' / ')}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[11px] text-slate-500">
                      {res.charCount}文字
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-900 print:mt-1 print:text-xs">
                    {res.inputText || '（入力なし）'}
                  </p>
                </div>
              );
            })}
          </section>

          {/* 4-Item Self-Check */}
          <section className="print-section print-compact-pad mt-5 rounded-xl border border-slate-200 bg-slate-50/70 p-4 print:mt-3 print:bg-white">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 print:text-xs">
                本質チェックリスト（4項目）
              </h2>
              <span className="font-mono text-xs font-bold text-pink-700 print:text-slate-700">
                {auditCheckedCount} / 4 確認済
              </span>
            </div>

            <div className="mt-2.5 grid gap-2 sm:grid-cols-2 print:mt-1.5 print:grid-cols-2 print:gap-1.5">
              {WRITE_CHECK_ITEMS.map((label, idx) => {
                const checked = Boolean(record.selfCheckPassed[idx]);
                return (
                  <label
                    key={label}
                    className={`flex cursor-pointer items-start gap-2 rounded-lg border px-3 py-2 text-xs transition print:px-2 print:py-1 ${
                      checked
                        ? 'border-indigo-900 bg-indigo-50/60 text-slate-950 print:border-slate-900 print:bg-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => handleToggleAudit(idx)}
                      className="mt-0.5 h-3.5 w-3.5 rounded border-slate-300 text-indigo-900 focus:ring-indigo-900"
                    />
                    <span className="leading-snug font-medium">{label}</span>
                  </label>
                );
              })}
            </div>
          </section>
        </article>

        {/* Storyteller Annotated Models Comparison (Screen Only) */}
        {annotatedModel && (
          <section className="no-print rounded-2xl border border-pink-200 bg-white p-6 shadow-2xs">
            <div className="flex items-start gap-2.5 border-b border-slate-200 pb-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-pink-600 text-white">
                <Users className="h-4 w-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-indigo-950">
                  こんな語り手ならこう展開する（お手本＋言葉の目的と効果）
                </h2>
                <p className="mt-0.5 text-xs text-slate-600">
                  同じお題でも、語り手の型を切り替えると展開の仕方が変わります。各パートの言葉が「何を目的にしていて、聞き手にどんな効果があるのか」を確認しましょう。
                </p>
              </div>
            </div>

            {/* 6 Storyteller Style Switcher */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {MASTER_FRAMEWORKS.map((fw) => {
                const active = fw.id === compareFwId;
                return (
                  <button
                    key={fw.id}
                    type="button"
                    onClick={() => setCompareFwId(fw.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-indigo-900 bg-indigo-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    {fw.code}：{fw.title}
                  </button>
                );
              })}
            </div>

            {/* Selected Storyteller Note & Diagram */}
            <div className={`${RICH_UI.gunjoBox} mt-4 p-4 text-xs`}>
              <div className="font-bold text-indigo-950">
                {annotatedModel.styleName}
              </div>
              <p className="mt-1 leading-relaxed text-indigo-900/90">
                <GlossaryText text={annotatedModel.styleNote} />
              </p>
            </div>

            <div className="mt-4">
              <DiagramRenderer diagramId={compareFramework.diagramId} compact />
            </div>

            {/* 4 Annotated Steps */}
            <div className="mt-4 space-y-3">
              {annotatedModel.steps.map((step, idx) => (
                <div
                  key={step.roleName}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-4"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-indigo-950">
                    <span className="rounded bg-indigo-900 px-2 py-0.5 font-mono text-[11px] text-lime-300">
                      {idx + 1}
                    </span>
                    <span>{step.roleName}</span>
                  </div>

                  <p className="mt-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold leading-relaxed text-slate-900">
                    「{step.text}」
                  </p>

                  <div className="mt-2.5 grid gap-2 text-xs sm:grid-cols-2">
                    <div className="rounded-lg border border-indigo-100 bg-indigo-50/60 p-2.5">
                      <span className="font-bold text-indigo-900">言葉の目的：</span>
                      <span className="text-slate-800">
                        <GlossaryText text={step.purpose} />
                      </span>
                    </div>
                    <div className="rounded-lg border border-lime-200 bg-lime-50/70 p-2.5">
                      <span className="inline-flex items-center gap-1 font-bold text-lime-900">
                        <Lightbulb className="h-3 w-3" />
                        聞き手への効果：
                      </span>
                      <span className="text-slate-800">
                        <GlossaryText text={step.effect} />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
