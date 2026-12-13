import { DRILL_QUESTIONS } from '../constants/drills';
import { MASTER_FRAMEWORKS } from '../constants/frameworks';
import { ORDER_PUZZLES } from '../constants/orderPuzzles';
import { TOPICS } from '../constants/topics';
import type {
  AppStorageSchema,
  DrillFormat,
  DrillHistoryEntry,
  DrillQuestion,
  DrillTheme,
  FrameworkId,
  OrderPuzzleItem,
  PuzzleHistoryEntry,
  QuestionProgressEntry,
  TopicCategory,
  TopicItem,
  WriteRecord,
} from '../types/app';

export const STORAGE_KEY = 'structured_talk_studio_v3';
export const STORAGE_VERSION = 3;
export const MAX_WRITE_RECORDS = 100;
export const MAX_ACTIVITY_HISTORY = 50;
export const MAX_RECENT_TOPICS = 12;

const VALID_FRAMEWORK_IDS = new Set<FrameworkId>(MASTER_FRAMEWORKS.map((f) => f.id));

export function createEmptyStorage(): AppStorageSchema {
  return {
    version: STORAGE_VERSION,
    completedSlideIds: [],
    questionProgress: {},
    drillHistory: [],
    puzzleHistory: [],
    writeRecords: [],
    recentTopicIds: [],
  };
}

function getSafeStorage(): Storage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

function isValidWriteRecord(item: unknown): item is WriteRecord {
  if (!item || typeof item !== 'object') return false;
  const r = item as Partial<WriteRecord>;
  return (
    typeof r.id === 'string' &&
    typeof r.playedAt === 'string' &&
    typeof r.frameworkId === 'string' &&
    VALID_FRAMEWORK_IDS.has(r.frameworkId as FrameworkId) &&
    typeof r.topicId === 'string' &&
    typeof r.topicPrompt === 'string' &&
    typeof r.audienceLabel === 'string' &&
    typeof r.purposeLabel === 'string' &&
    typeof r.criteriaLabel === 'string' &&
    Array.isArray(r.stepResults) &&
    Array.isArray(r.selfCheckPassed) &&
    typeof r.allConnectorsUsed === 'boolean'
  );
}

function isValidDrillHistory(item: unknown): item is DrillHistoryEntry {
  if (!item || typeof item !== 'object') return false;
  const d = item as Partial<DrillHistoryEntry>;
  return (
    typeof d.id === 'string' &&
    typeof d.playedAt === 'string' &&
    typeof d.totalQuestions === 'number' &&
    typeof d.directCorrect === 'number' &&
    typeof d.reasonTotal === 'number' &&
    typeof d.reasonCorrect === 'number'
  );
}

function isValidPuzzleHistory(item: unknown): item is PuzzleHistoryEntry {
  if (!item || typeof item !== 'object') return false;
  const p = item as Partial<PuzzleHistoryEntry>;
  return (
    typeof p.id === 'string' &&
    typeof p.playedAt === 'string' &&
    typeof p.totalPuzzles === 'number' &&
    typeof p.perfectCount === 'number'
  );
}

function sanitizeQuestionProgress(
  input: unknown
): Record<string, QuestionProgressEntry> {
  if (!input || typeof input !== 'object') return {};
  const result: Record<string, QuestionProgressEntry> = {};
  for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
    if (
      v &&
      typeof v === 'object' &&
      typeof (v as QuestionProgressEntry).attempts === 'number' &&
      typeof (v as QuestionProgressEntry).correct === 'number' &&
      typeof (v as QuestionProgressEntry).lastAnsweredAt === 'string'
    ) {
      result[k] = v as QuestionProgressEntry;
    }
  }
  return result;
}

export function loadStorage(): AppStorageSchema {
  const storage = getSafeStorage();
  if (!storage) return createEmptyStorage();

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyStorage();
    const parsed = JSON.parse(raw) as Partial<AppStorageSchema>;
    if (!parsed || typeof parsed !== 'object' || parsed.version !== STORAGE_VERSION) {
      return createEmptyStorage();
    }

    return {
      version: STORAGE_VERSION,
      completedSlideIds: Array.isArray(parsed.completedSlideIds)
        ? parsed.completedSlideIds.filter((s): s is string => typeof s === 'string')
        : [],
      questionProgress: sanitizeQuestionProgress(parsed.questionProgress),
      drillHistory: Array.isArray(parsed.drillHistory)
        ? parsed.drillHistory.filter(isValidDrillHistory).slice(0, MAX_ACTIVITY_HISTORY)
        : [],
      puzzleHistory: Array.isArray(parsed.puzzleHistory)
        ? parsed.puzzleHistory.filter(isValidPuzzleHistory).slice(0, MAX_ACTIVITY_HISTORY)
        : [],
      writeRecords: Array.isArray(parsed.writeRecords)
        ? parsed.writeRecords.filter(isValidWriteRecord).slice(0, MAX_WRITE_RECORDS)
        : [],
      recentTopicIds: Array.isArray(parsed.recentTopicIds)
        ? parsed.recentTopicIds
            .filter((s): s is string => typeof s === 'string')
            .slice(0, MAX_RECENT_TOPICS)
        : [],
    };
  } catch {
    return createEmptyStorage();
  }
}

export function saveStorage(data: AppStorageSchema): void {
  const storage = getSafeStorage();
  if (!storage) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function toggleSlideCompleted(slideId: string): AppStorageSchema {
  const current = loadStorage();
  const exists = current.completedSlideIds.includes(slideId);
  const nextIds = exists
    ? current.completedSlideIds.filter((id) => id !== slideId)
    : [...current.completedSlideIds, slideId];
  const next: AppStorageSchema = {
    ...current,
    completedSlideIds: nextIds,
  };
  saveStorage(next);
  return next;
}

export function markSlideCompleted(slideId: string): AppStorageSchema {
  const current = loadStorage();
  if (current.completedSlideIds.includes(slideId)) return current;
  const next: AppStorageSchema = {
    ...current,
    completedSlideIds: [...current.completedSlideIds, slideId],
  };
  saveStorage(next);
  return next;
}

export function recordQuestionAnswers(
  results: readonly { questionId: string; isCorrect: boolean }[]
): AppStorageSchema {
  const current = loadStorage();
  const now = new Date().toISOString();
  const nextProgress = { ...current.questionProgress };

  for (const r of results) {
    const prev = nextProgress[r.questionId] ?? {
      attempts: 0,
      correct: 0,
      lastAnsweredAt: now,
    };
    nextProgress[r.questionId] = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (r.isCorrect ? 1 : 0),
      lastAnsweredAt: now,
    };
  }

  const next: AppStorageSchema = {
    ...current,
    questionProgress: nextProgress,
  };
  saveStorage(next);
  return next;
}

export function saveDrillHistory(entry: DrillHistoryEntry): AppStorageSchema {
  const current = loadStorage();
  const next: AppStorageSchema = {
    ...current,
    drillHistory: [entry, ...current.drillHistory].slice(0, MAX_ACTIVITY_HISTORY),
  };
  saveStorage(next);
  return next;
}

export function savePuzzleHistory(entry: PuzzleHistoryEntry): AppStorageSchema {
  const current = loadStorage();
  const next: AppStorageSchema = {
    ...current,
    puzzleHistory: [entry, ...current.puzzleHistory].slice(0, MAX_ACTIVITY_HISTORY),
  };
  saveStorage(next);
  return next;
}

export function saveWriteRecord(record: WriteRecord): AppStorageSchema {
  const current = loadStorage();
  const existingIdx = current.writeRecords.findIndex((r) => r.id === record.id);
  const nextRecords =
    existingIdx >= 0
      ? current.writeRecords.map((r, i) => (i === existingIdx ? record : r))
      : [record, ...current.writeRecords].slice(0, MAX_WRITE_RECORDS);

  const next: AppStorageSchema = {
    ...current,
    writeRecords: nextRecords,
  };
  saveStorage(next);
  return next;
}

export function updateWriteAudit(
  recordId: string,
  selfCheckPassed: boolean[]
): AppStorageSchema {
  const current = loadStorage();
  const next: AppStorageSchema = {
    ...current,
    writeRecords: current.writeRecords.map((r) =>
      r.id === recordId ? { ...r, selfCheckPassed: [...selfCheckPassed] } : r
    ),
  };
  saveStorage(next);
  return next;
}

export function recordRecentTopic(topicId: string): AppStorageSchema {
  const current = loadStorage();
  const next: AppStorageSchema = {
    ...current,
    recentTopicIds: [
      topicId,
      ...current.recentTopicIds.filter((id) => id !== topicId),
    ].slice(0, MAX_RECENT_TOPICS),
  };
  saveStorage(next);
  return next;
}

export function pickRandomTopic(
  category: TopicCategory,
  recentTopicIds: readonly string[],
  excludeTopicId?: string
): TopicItem {
  const pool = TOPICS.filter((t) => t.category === category);
  if (pool.length === 0) return TOPICS[0];

  const recentSet = new Set(recentTopicIds);
  let candidates = pool.filter((t) => !recentSet.has(t.id) && t.id !== excludeTopicId);
  if (candidates.length === 0) {
    candidates = pool.filter((t) => t.id !== excludeTopicId);
  }
  if (candidates.length === 0) {
    candidates = pool;
  }

  return candidates[Math.floor(Math.random() * candidates.length)];
}

function shuffleArray<T>(items: readonly T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * 未回答 → 未習得（不正解あり） → 習得済みの順に優先して出題セットを選出する
 */
export function pickDrillSet(
  formatFilter: DrillFormat | 'ALL',
  themeFilter: DrillTheme | 'ALL',
  progressMap: Record<string, QuestionProgressEntry>,
  count = 5
): DrillQuestion[] {
  const pool = DRILL_QUESTIONS.filter((q) => {
    const matchFmt = formatFilter === 'ALL' || q.format === formatFilter;
    const matchTheme = themeFilter === 'ALL' || q.theme === themeFilter;
    return matchFmt && matchTheme;
  });

  const unseen = shuffleArray(pool.filter((q) => !progressMap[q.id]));
  const needsReview = shuffleArray(
    pool.filter((q) => {
      const p = progressMap[q.id];
      return p && p.correct === 0;
    })
  );
  const mastered = shuffleArray(
    pool.filter((q) => {
      const p = progressMap[q.id];
      return p && p.correct > 0;
    })
  );

  return [...unseen, ...needsReview, ...mastered].slice(0, Math.min(count, pool.length));
}

export function pickPuzzleSet(
  frameworkFilter: FrameworkId | 'ALL',
  progressMap: Record<string, QuestionProgressEntry>,
  count = 4
): OrderPuzzleItem[] {
  const pool =
    frameworkFilter === 'ALL'
      ? [...ORDER_PUZZLES]
      : ORDER_PUZZLES.filter((p) => p.frameworkId === frameworkFilter);

  const unseen = shuffleArray(pool.filter((p) => !progressMap[p.id]));
  const needsReview = shuffleArray(
    pool.filter((p) => {
      const pr = progressMap[p.id];
      return pr && pr.correct === 0;
    })
  );
  const mastered = shuffleArray(
    pool.filter((p) => {
      const pr = progressMap[p.id];
      return pr && pr.correct > 0;
    })
  );

  return [...unseen, ...needsReview, ...mastered].slice(0, Math.min(count, pool.length));
}

export function exportStorageJson(data: AppStorageSchema): string {
  return JSON.stringify(data, null, 2);
}

export function importStorageJson(
  raw: string
): { ok: true; data: AppStorageSchema } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(raw) as Partial<AppStorageSchema>;
    if (!parsed || typeof parsed !== 'object') {
      return { ok: false, error: 'JSONオブジェクト形式ではありません。' };
    }
    if (parsed.version !== STORAGE_VERSION) {
      return {
        ok: false,
        error: `未対応のバックアップバージョンです (version: ${String(parsed.version)})。`,
      };
    }
    if (!Array.isArray(parsed.writeRecords)) {
      return { ok: false, error: 'writeRecords配列が見つかりません。' };
    }

    const validWrites = parsed.writeRecords
      .filter(isValidWriteRecord)
      .slice(0, MAX_WRITE_RECORDS);
    if (validWrites.length !== Math.min(parsed.writeRecords.length, MAX_WRITE_RECORDS)) {
      return {
        ok: false,
        error: '一部の記述ワーク記録の形式が不正なため読み込みを中止しました。',
      };
    }

    const next: AppStorageSchema = {
      version: STORAGE_VERSION,
      completedSlideIds: Array.isArray(parsed.completedSlideIds)
        ? parsed.completedSlideIds.filter((s): s is string => typeof s === 'string')
        : [],
      questionProgress: sanitizeQuestionProgress(parsed.questionProgress),
      drillHistory: Array.isArray(parsed.drillHistory)
        ? parsed.drillHistory.filter(isValidDrillHistory).slice(0, MAX_ACTIVITY_HISTORY)
        : [],
      puzzleHistory: Array.isArray(parsed.puzzleHistory)
        ? parsed.puzzleHistory.filter(isValidPuzzleHistory).slice(0, MAX_ACTIVITY_HISTORY)
        : [],
      writeRecords: validWrites,
      recentTopicIds: Array.isArray(parsed.recentTopicIds)
        ? parsed.recentTopicIds
            .filter((s): s is string => typeof s === 'string')
            .slice(0, MAX_RECENT_TOPICS)
        : [],
    };

    saveStorage(next);
    return { ok: true, data: next };
  } catch {
    return {
      ok: false,
      error: 'JSONの解析に失敗しました。ファイル内容を確認してください。',
    };
  }
}
