import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Lightbulb,
  RefreshCw,
} from 'lucide-react';
import {
  AUDIENCE_PRESETS,
  CRITERIA_PRESETS,
  FRAMEWORK_MAP,
  MASTER_FRAMEWORKS,
  PURPOSE_PRESETS,
} from '../constants/frameworks';
import { RICH_UI, TOPIC_CATEGORY_LABELS } from '../constants/theme';
import type {
  FrameworkId,
  TopicCategory,
  TopicItem,
  WriteRecord,
  WriteStepResult,
} from '../types/app';
import {
  countChars,
  evaluateWriteSteps,
  findMatchedConnectors,
  hasRequiredConnector,
} from '../utils/validator';
import { GlossaryText } from './GlossaryText';

interface WriteWorkoutProps {
  initialFrameworkId: FrameworkId;
  initialCategory: TopicCategory;
  initialTopic: TopicItem;
  onChangeCategory: (category: TopicCategory) => void;
  onRerollTopic: (category: TopicCategory) => void;
  onBackHome: () => void;
  onComplete: (record: WriteRecord) => void;
}

const CATEGORIES: readonly TopicCategory[] = [
  'DAILY',
  'HOBBY',
  'WORK_LEARN',
  'QUICK_Q',
];

export function WriteWorkout({
  initialFrameworkId,
  initialCategory,
  initialTopic,
  onChangeCategory,
  onRerollTopic,
  onBackHome,
  onComplete,
}: WriteWorkoutProps) {
  const [phase, setPhase] = useState<'SETUP' | 'WRITE'>('SETUP');
  const [frameworkId, setFrameworkId] = useState<FrameworkId>(initialFrameworkId);
  const [category, setCategory] = useState<TopicCategory>(initialCategory);
  const [audienceId, setAudienceId] = useState<string>(AUDIENCE_PRESETS[0].id);
  const [purposeId, setPurposeId] = useState<string>(PURPOSE_PRESETS[0].id);
  const [criteriaId, setCriteriaId] = useState<string>(CRITERIA_PRESETS[0].id);

  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [drafts, setDrafts] = useState<[string, string, string, string]>([
    '',
    '',
    '',
    '',
  ]);
  const [showSampleHint, setShowSampleHint] = useState(false);

  const framework = FRAMEWORK_MAP[frameworkId];
  const selectedAudience =
    AUDIENCE_PRESETS.find((a) => a.id === audienceId) ?? AUDIENCE_PRESETS[0];
  const selectedPurpose =
    PURPOSE_PRESETS.find((p) => p.id === purposeId) ?? PURPOSE_PRESETS[0];
  const selectedCriteria =
    CRITERIA_PRESETS.find((c) => c.id === criteriaId) ?? CRITERIA_PRESETS[0];

  const handleCategoryPick = (cat: TopicCategory) => {
    setCategory(cat);
    onChangeCategory(cat);
  };

  const handleBeginWrite = () => {
    setCurrentStepIdx(0);
    setDrafts(['', '', '', '']);
    setShowSampleHint(false);
    setPhase('WRITE');
  };

  const handleUpdateDraft = (value: string) => {
    const next: [string, string, string, string] = [...drafts] as [
      string,
      string,
      string,
      string,
    ];
    next[currentStepIdx] = value;
    setDrafts(next);
  };

  const handleInsertConnector = (phrase: string) => {
    const current = drafts[currentStepIdx];
    if (current.includes(phrase)) return;
    const trimmed = current.trimStart();
    const nextValue = trimmed.length === 0 ? phrase : `${phrase}、${trimmed}`;
    handleUpdateDraft(nextValue);
  };

  const handleFinishWorkout = () => {
    const stepResults: WriteStepResult[] = framework.steps.map((step, idx) => {
      const text = drafts[idx].trim();
      return {
        stepIndex: step.stepIndex,
        roleName: step.roleName,
        inputText: text,
        hasRequiredConnector: hasRequiredConnector(text, step.requiredConnectors),
        charCount: countChars(text),
      };
    });

    const summary = evaluateWriteSteps(stepResults);
    const record: WriteRecord = {
      id:
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `write_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      playedAt: new Date().toISOString(),
      frameworkId,
      topicId: initialTopic.id,
      topicPrompt: initialTopic.prompt,
      audienceLabel: selectedAudience.label,
      purposeLabel: selectedPurpose.label,
      criteriaLabel: selectedCriteria.label,
      stepResults,
      selfCheckPassed: [false, false, false, false],
      allConnectorsUsed: summary.allConnectorsUsed,
    };
    onComplete(record);
  };

  if (phase === 'SETUP') {
    return (
      <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
        <main className="mx-auto max-w-3xl space-y-6 px-4 pt-6 sm:px-6">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>ホームへ戻る</span>
            </button>
            <span className={RICH_UI.pinkPill}>お題実践 — 書く前の準備</span>
          </div>

          {/* 1. Topic */}
          <section className={`${RICH_UI.card} p-6`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h1 className="text-base font-bold text-indigo-950 sm:text-lg">
                1. 書くお題を選ぶ
              </h1>
              <button
                type="button"
                onClick={() => onRerollTopic(category)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-900 hover:bg-indigo-100"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>別のお題にする</span>
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = cat === category;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryPick(cat)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                      active
                        ? 'border-indigo-900 bg-indigo-900 text-white'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-300'
                    }`}
                  >
                    {TOPIC_CATEGORY_LABELS[cat].label}
                  </button>
                );
              })}
            </div>

            <div className={`${RICH_UI.gunjoBox} mt-4 p-4`}>
              <div className="text-xs font-bold text-indigo-800">今回のお題</div>
              <div className="mt-1 text-base font-bold text-indigo-950">
                {initialTopic.prompt}
              </div>
              <div className="mt-1.5 text-xs text-indigo-900/80">
                ヒント：{initialTopic.hint}
              </div>
            </div>
          </section>

          {/* 2. Purpose & Success Criteria & Audience */}
          <section className={`${RICH_UI.card} p-6`}>
            <h2 className="text-base font-bold text-indigo-950 sm:text-lg">
              2. 目的と<GlossaryText text="達成基準" />を先に決める（選択式）
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              <GlossaryText text="討論・対談番組などのトーク中心の場と同じように、書く前に「目的」「達成基準」「伝える相手」をはっきり選びます。文字数の制限はありません。" />
            </p>

            {/* Purpose */}
            <div className="mt-4">
              <div className="mb-2 text-xs font-bold text-indigo-900">
                今回の目的（何のために話す・書くか）
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {PURPOSE_PRESETS.map((preset) => {
                  const selected = preset.id === purposeId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setPurposeId(preset.id)}
                      className={`rounded-xl border p-3 text-left transition ${
                        selected
                          ? 'border-indigo-900 bg-indigo-50/70 text-indigo-950 ring-2 ring-indigo-900/10'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300'
                      }`}
                    >
                      <div className="text-xs font-bold">{preset.label}</div>
                      <div className="mt-1 text-[11px] leading-snug text-slate-500">
                        {preset.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Criteria */}
            <div className="mt-5">
              <div className="mb-2 text-xs font-bold text-lime-900">
                明確な達成基準（相手がどうなれば成功か）
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {CRITERIA_PRESETS.map((preset) => {
                  const selected = preset.id === criteriaId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setCriteriaId(preset.id)}
                      className={`rounded-xl border p-3 text-left transition ${
                        selected
                          ? 'border-lime-600 bg-lime-50/80 text-lime-950 ring-2 ring-lime-600/15'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-lime-400'
                      }`}
                    >
                      <div className="text-xs font-bold">{preset.label}</div>
                      <div className="mt-1 text-[11px] leading-snug text-slate-500">
                        {preset.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Audience */}
            <div className="mt-5">
              <div className="mb-2 text-xs font-bold text-pink-900">誰に伝えるか</div>
              <div className="grid gap-2 sm:grid-cols-2">
                {AUDIENCE_PRESETS.map((preset) => {
                  const selected = preset.id === audienceId;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setAudienceId(preset.id)}
                      className={`rounded-xl border p-3 text-left transition ${
                        selected
                          ? 'border-pink-600 bg-pink-50/70 text-pink-950 ring-2 ring-pink-600/10'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-pink-300'
                      }`}
                    >
                      <div className="text-xs font-bold">{preset.label}</div>
                      <div className="mt-1 text-[11px] leading-snug text-slate-500">
                        {preset.description}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 3. Framework */}
          <section className={`${RICH_UI.card} p-6`}>
            <h2 className="text-base font-bold text-indigo-950 sm:text-lg">
              3. 組み立てる型（語り手スタイル）を選ぶ
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              書き終えたあとは、6つの語り手スタイル全員のお手本と解説（目的・効果）も見比べられます。
            </p>

            <div className="mt-4 space-y-2.5">
              {MASTER_FRAMEWORKS.map((fw) => {
                const selected = fw.id === frameworkId;
                return (
                  <button
                    key={fw.id}
                    type="button"
                    onClick={() => setFrameworkId(fw.id)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      selected
                        ? 'border-indigo-900 bg-indigo-50/50 ring-2 ring-indigo-900/10'
                        : 'border-slate-200 bg-white hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded px-2 py-0.5 font-mono text-xs font-bold ${
                            selected
                              ? 'bg-indigo-900 text-lime-300'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {fw.code}
                        </span>
                        <span className="text-sm font-bold text-slate-900">
                          {fw.title}
                        </span>
                        <span className="text-xs text-pink-700">
                          {fw.storytellerStyle}
                        </span>
                      </div>
                      {selected && <Check className="h-4 w-4 text-indigo-900" />}
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600">{fw.whenToUse}</p>
                    <div className="mt-2 text-[11px] font-medium text-slate-500">
                      順番：{fw.steps.map((s) => s.roleName).join(' → ')}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex justify-end border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={handleBeginWrite}
                className={RICH_UI.primaryBtn}
              >
                <span>この準備で書きはじめる</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  // WRITE PHASE (No timer, No character limit)
  const activeStep = framework.steps[currentStepIdx];
  const currentText = drafts[currentStepIdx];
  const matchedConnectors = findMatchedConnectors(
    currentText,
    activeStep.requiredConnectors
  );
  const currentChars = countChars(currentText);
  const progressPercent = Math.round(
    ((currentStepIdx + 1) / framework.steps.length) * 100
  );
  const isLastStep = currentStepIdx >= framework.steps.length - 1;
  const sampleTextForStep = initialTopic.modelSamples[frameworkId][currentStepIdx];

  return (
    <div className="min-h-screen bg-[#FAFBFD] pb-16 text-slate-900">
      <main className="mx-auto max-w-2xl space-y-5 px-4 pt-6 sm:px-6">
        <div>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setPhase('SETUP')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-indigo-900"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>準備に戻る</span>
            </button>
            <div className="font-mono text-xs font-bold text-indigo-900">
              パート {currentStepIdx + 1} / {framework.steps.length}（時間・文字数制限なし）
            </div>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-indigo-100">
            <div
              className="h-full bg-gradient-to-r from-indigo-900 via-lime-500 to-pink-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Context Pin */}
        <section className={`${RICH_UI.gunjoBox} p-4 text-xs`}>
          <div className="font-bold text-indigo-950">お題：{initialTopic.prompt}</div>
          <div className="mt-1.5 space-y-1 text-indigo-900/90">
            <div>
              <strong>目的：</strong>
              {selectedPurpose.label}
            </div>
            <div>
              <strong>達成基準：</strong>
              {selectedCriteria.label}
            </div>
            <div>
              <strong>相手：</strong>
              {selectedAudience.label}
            </div>
          </div>
        </section>

        {/* Previous Flow */}
        {currentStepIdx > 0 && (
          <section className={`${RICH_UI.card} p-4`}>
            <div className="text-xs font-bold text-slate-500">ここまでの流れ</div>
            <div className="mt-2 space-y-1.5">
              {framework.steps.slice(0, currentStepIdx).map((s, idx) => (
                <div key={s.stepIndex} className="text-xs leading-relaxed text-slate-700">
                  <span className="mr-1.5 font-mono font-bold text-indigo-900">
                    {idx + 1}.{s.roleName}:
                  </span>
                  <span>{drafts[idx] || '（未入力）'}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Active Writing Card */}
        <section className={`${RICH_UI.card} p-6 sm:p-7`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={RICH_UI.gunjoPill}>
              {framework.code} {framework.title} — パート {currentStepIdx + 1}
            </span>
            <button
              type="button"
              onClick={() => setShowSampleHint((prev) => !prev)}
              className="inline-flex items-center gap-1 text-xs font-bold text-pink-700 hover:text-pink-900"
            >
              {showSampleHint ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  <span>お手本ヒントを隠す</span>
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  <span>迷ったらお手本を少し見る</span>
                </>
              )}
            </button>
          </div>

          <h1 className="mt-3 text-lg font-bold text-slate-900">
            {activeStep.roleName}
          </h1>

          <div className={`${RICH_UI.peridotBox} mt-3 p-3.5`}>
            <div className="flex items-start gap-2 text-xs leading-relaxed sm:text-sm">
              <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-lime-700" />
              <div>
                <span className="font-bold">相手の頭に浮かべるイメージ：</span>
                <span>
                  <GlossaryText text={activeStep.imageGoal} />
                </span>
              </div>
            </div>
          </div>

          {showSampleHint && (
            <div className={`${RICH_UI.pinkBox} mt-3 p-3.5 text-xs`}>
              <div className="font-bold text-pink-900">
                お手本例（{framework.storytellerStyle}）：
              </div>
              <p className="mt-1 text-sm text-pink-950">{sampleTextForStep}</p>
            </div>
          )}

          {/* Connectors */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-600">
                <GlossaryText text="つなぎ言葉" />の例（クリックで文頭に入ります）
              </span>
              {matchedConnectors.length > 0 && (
                <span className="inline-flex items-center gap-1 font-bold text-lime-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  使用中
                </span>
              )}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {activeStep.requiredConnectors.map((conn) => {
                const used = matchedConnectors.includes(conn);
                return (
                  <button
                    key={conn}
                    type="button"
                    onClick={() => handleInsertConnector(conn)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                      used
                        ? 'border-lime-600 bg-lime-100 text-lime-950'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-indigo-400 hover:bg-indigo-50/40'
                    }`}
                  >
                    {conn}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Textarea (Completely Free Length) */}
          <div className="mt-4">
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
              <label htmlFor="write-step-input" className="font-semibold text-slate-700">
                このパートの文章を自由に書く
              </label>
              <span className="font-mono text-slate-500">
                現在 {currentChars} 文字（文字数制限はありません）
              </span>
            </div>
            <textarea
              id="write-step-input"
              rows={4}
              value={currentText}
              onChange={(e) => handleUpdateDraft(e.target.value)}
              placeholder={`例：「${activeStep.requiredConnectors[0]}〜」などから始めて、長さを気にせず相手が場面を思い浮かべやすい文を書いてみましょう`}
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-indigo-900 focus:ring-2 focus:ring-indigo-900/15 focus:outline-none sm:text-base"
            />
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentStepIdx === 0}
              onClick={() => {
                setShowSampleHint(false);
                setCurrentStepIdx((prev) => Math.max(0, prev - 1));
              }}
              className={`${RICH_UI.secondaryBtn} disabled:opacity-40`}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>前のパートへ</span>
            </button>

            {isLastStep ? (
              <button
                type="button"
                disabled={!currentText.trim()}
                onClick={handleFinishWorkout}
                className={RICH_UI.primaryBtn}
              >
                <span>完成して解説付きお手本と比べる</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                disabled={!currentText.trim()}
                onClick={() => {
                  setShowSampleHint(false);
                  setCurrentStepIdx((prev) =>
                    Math.min(framework.steps.length - 1, prev + 1)
                  );
                }}
                className={RICH_UI.primaryBtn}
              >
                <span>次のパートへ</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
