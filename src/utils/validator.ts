import type {
  AllQuestionFormat,
  AppStorageSchema,
  DrillQuestion,
  DrillTheme,
  OrderPuzzleCard,
  OrderPuzzleItem,
  WriteStepResult,
} from '../types/app';

/**
 * 全角英数字を半角へ正規化し、つなぎ言葉判定の表記揺れを防ぐ
 */
export function normalizeText(text: string): string {
  return text.replace(/[Ａ-Ｚａ-ｚ０-９]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
  );
}

/**
 * サロゲートペアを考慮した正確な文字数カウント
 */
export function countChars(text: string): number {
  return Array.from(text).length;
}

/**
 * 入力文に含まれるつなぎ言葉・手がかりフレーズを一覧で返す
 */
export function findMatchedConnectors(
  text: string,
  requiredConnectors: readonly string[]
): string[] {
  const normalizedInput = normalizeText(text);
  if (!normalizedInput.trim()) return [];
  return requiredConnectors.filter((connector) =>
    normalizedInput.includes(normalizeText(connector))
  );
}

/**
 * つなぎ言葉・手がかりフレーズが1つ以上含まれているか判定する
 */
export function hasRequiredConnector(
  text: string,
  requiredConnectors: readonly string[]
): boolean {
  return findMatchedConnectors(text, requiredConnectors).length > 0;
}

/**
 * 並び替えパズルの回答を評価する
 */
export function evaluateOrderPuzzle(
  placedCardIds: readonly string[],
  cards: readonly OrderPuzzleCard[]
): {
  isAllCorrect: boolean;
  correctSlots: boolean[];
  correctCount: number;
} {
  const cardById = new Map(cards.map((c) => [c.id, c]));
  const correctSlots = cards.map((_, slotIndex) => {
    const cardId = placedCardIds[slotIndex];
    if (!cardId) return false;
    const card = cardById.get(cardId);
    return card?.correctIndex === slotIndex;
  });
  const correctCount = correctSlots.filter(Boolean).length;
  return {
    isAllCorrect: correctCount === cards.length && cards.length > 0,
    correctSlots,
    correctCount,
  };
}

/**
 * 並び替え問題のカードをシャッフルする（最初から正解順 [0,1,2,3] にならないよう保証）
 */
export function shufflePuzzleCards(
  cards: readonly OrderPuzzleCard[]
): OrderPuzzleCard[] {
  const copy = [...cards];
  if (copy.length <= 1) return copy;

  for (let attempt = 0; attempt < 8; attempt += 1) {
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    const alreadySolved = copy.every((card, idx) => card.correctIndex === idx);
    if (!alreadySolved) return copy;
  }

  [copy[0], copy[1]] = [copy[1], copy[0]];
  return copy;
}

/**
 * 記述ワークの4ステップ結果をまとめる
 */
export function evaluateWriteSteps(stepResults: readonly WriteStepResult[]): {
  connectorPassCount: number;
  totalSteps: number;
  connectorPassRate: number;
  allConnectorsUsed: boolean;
} {
  const totalSteps = stepResults.length;
  if (totalSteps === 0) {
    return {
      connectorPassCount: 0,
      totalSteps: 0,
      connectorPassRate: 0,
      allConnectorsUsed: false,
    };
  }
  const connectorPassCount = stepResults.filter((s) => s.hasRequiredConnector).length;
  const connectorPassRate = Math.round((connectorPassCount / totalSteps) * 100);
  return {
    connectorPassCount,
    totalSteps,
    connectorPassRate,
    allConnectorsUsed: connectorPassCount === totalSteps,
  };
}

export interface FormatMasteryStat {
  format: AllQuestionFormat;
  total: number;
  attempted: number;
  mastered: number;
}

export interface ThemeMasteryStat {
  theme: DrillTheme;
  total: number;
  attempted: number;
  mastered: number;
}

export interface MasteryDashboardStats {
  totalQuestions: number;
  attemptedQuestions: number;
  masteredQuestions: number;
  overallAccuracyRate: number;
  byFormat: FormatMasteryStat[];
  byTheme: ThemeMasteryStat[];
}

const ALL_FORMATS: readonly AllQuestionFormat[] = [
  'DIRECT',
  'DIRECT_WITH_REASON',
  'FILL_CONNECTOR',
  'REWRITE_FIX',
  'AGENDA_DESIGN',
  'ORDER_PUZZLE',
];

const ALL_THEMES: readonly DrillTheme[] = [
  'IMAGE_ESSENCE',
  'OVERVIEW_FIRST',
  'NO_INSIDER',
  'AGENDA_CRITERIA',
  'FLOW_ORDER',
];

/**
 * ダッシュボード表示用の100問習得状況・正答率サマリーを計算する
 */
export function computeMasteryStats(
  storageData: AppStorageSchema,
  drillQuestions: readonly DrillQuestion[],
  orderPuzzles: readonly OrderPuzzleItem[]
): MasteryDashboardStats {
  const progress = storageData.questionProgress;
  const allIds = [
    ...drillQuestions.map((q) => q.id),
    ...orderPuzzles.map((p) => p.id),
  ];

  let attemptedQuestions = 0;
  let masteredQuestions = 0;
  let totalAttemptsSum = 0;
  let totalCorrectSum = 0;

  for (const id of allIds) {
    const entry = progress[id];
    if (entry && entry.attempts > 0) {
      attemptedQuestions += 1;
      totalAttemptsSum += entry.attempts;
      totalCorrectSum += entry.correct;
      if (entry.correct > 0) {
        masteredQuestions += 1;
      }
    }
  }

  const byFormat: FormatMasteryStat[] = ALL_FORMATS.map((fmt) => {
    const ids =
      fmt === 'ORDER_PUZZLE'
        ? orderPuzzles.map((p) => p.id)
        : drillQuestions.filter((q) => q.format === fmt).map((q) => q.id);
    const attempted = ids.filter((id) => (progress[id]?.attempts ?? 0) > 0).length;
    const mastered = ids.filter((id) => (progress[id]?.correct ?? 0) > 0).length;
    return { format: fmt, total: ids.length, attempted, mastered };
  });

  const byTheme: ThemeMasteryStat[] = ALL_THEMES.map((theme) => {
    const ids = drillQuestions.filter((q) => q.theme === theme).map((q) => q.id);
    const attempted = ids.filter((id) => (progress[id]?.attempts ?? 0) > 0).length;
    const mastered = ids.filter((id) => (progress[id]?.correct ?? 0) > 0).length;
    return { theme, total: ids.length, attempted, mastered };
  });

  const overallAccuracyRate =
    totalAttemptsSum > 0 ? Math.round((totalCorrectSum / totalAttemptsSum) * 100) : 0;

  return {
    totalQuestions: allIds.length,
    attemptedQuestions,
    masteredQuestions,
    overallAccuracyRate,
    byFormat,
    byTheme,
  };
}
