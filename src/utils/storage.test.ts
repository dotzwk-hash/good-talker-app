// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { DRILL_QUESTIONS } from '../constants/drills';
import type { WriteRecord } from '../types/app';
import {
  createEmptyStorage,
  exportStorageJson,
  importStorageJson,
  loadStorage,
  MAX_WRITE_RECORDS,
  pickDrillSet,
  pickPuzzleSet,
  pickRandomTopic,
  recordQuestionAnswers,
  saveDrillHistory,
  savePuzzleHistory,
  saveWriteRecord,
  STORAGE_KEY,
  toggleSlideCompleted,
  updateWriteAudit,
} from './storage';

function makeWriteRecord(overrides: Partial<WriteRecord> = {}): WriteRecord {
  return {
    id: overrides.id ?? 'write-1',
    playedAt: overrides.playedAt ?? '2026-12-13T10:00:00.000Z',
    frameworkId: overrides.frameworkId ?? 'FW_VIDEO_INTRO',
    topicId: overrides.topicId ?? 'DAILY_01',
    topicPrompt: overrides.topicPrompt ?? 'テストお題',
    audienceLabel: overrides.audienceLabel ?? '前提をまったく知らない初見の相手',
    purposeLabel: overrides.purposeLabel ?? 'この問題の原因や構造を解き明かす',
    criteriaLabel: overrides.criteriaLabel ?? '背景と本質が1本の線でつながって見える状態',
    stepResults: [0, 1, 2, 3].map((i) => ({
      stepIndex: i,
      roleName: `Step ${i}`,
      inputText: 'テスト文',
      hasRequiredConnector: true,
      charCount: 4,
    })),
    selfCheckPassed: [false, false, false, false],
    allConnectorsUsed: true,
    ...overrides,
  };
}

describe('storage utilities (v3)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('returns empty v3 schema when localStorage is empty or corrupted', () => {
    expect(loadStorage()).toEqual(createEmptyStorage());
    window.localStorage.setItem(STORAGE_KEY, '{broken json');
    expect(loadStorage()).toEqual(createEmptyStorage());
  });

  it('toggles completed slides cleanly', () => {
    const afterAdd = toggleSlideCompleted('SLIDE_01');
    expect(afterAdd.completedSlideIds).toEqual(['SLIDE_01']);

    const afterRemove = toggleSlideCompleted('SLIDE_01');
    expect(afterRemove.completedSlideIds).toEqual([]);
  });

  it('tracks question mastery and prioritizes unseen/wrong questions', () => {
    const firstId = DRILL_QUESTIONS[0].id;
    const secondId = DRILL_QUESTIONS[1].id;

    recordQuestionAnswers([
      { questionId: firstId, isCorrect: true },
      { questionId: secondId, isCorrect: false },
    ]);

    const latest = loadStorage();
    expect(latest.questionProgress[firstId].correct).toBe(1);
    expect(latest.questionProgress[secondId].correct).toBe(0);

    const set = pickDrillSet('DIRECT', 'IMAGE_ESSENCE', latest.questionProgress, 5);
    expect(set).toHaveLength(5);
    // Unseen questions come before mastered ones; verify mastered firstId is last if included
    const firstPos = set.findIndex((q) => q.id === firstId);
    if (firstPos !== -1) {
      expect(firstPos).toBe(4);
    }
  });

  it('saves write records up to 100 and updates self-check audit in place', () => {
    for (let i = 0; i < MAX_WRITE_RECORDS + 4; i += 1) {
      saveWriteRecord(makeWriteRecord({ id: `write-${i}` }));
    }

    const stored = loadStorage();
    expect(stored.writeRecords).toHaveLength(MAX_WRITE_RECORDS);

    const updated = updateWriteAudit(`write-${MAX_WRITE_RECORDS + 3}`, [
      true,
      true,
      false,
      true,
    ]);
    expect(updated.writeRecords[0].selfCheckPassed).toEqual([
      true,
      true,
      false,
      true,
    ]);
    expect(updated.writeRecords).toHaveLength(MAX_WRITE_RECORDS);
  });

  it('saves drill and puzzle history and picks puzzles', () => {
    const afterDrill = saveDrillHistory({
      id: 'd1',
      playedAt: '2026-12-13T10:00:00.000Z',
      formatFilter: 'ALL',
      themeFilter: 'ALL',
      totalQuestions: 5,
      directCorrect: 4,
      reasonTotal: 2,
      reasonCorrect: 2,
    });
    expect(afterDrill.drillHistory).toHaveLength(1);

    const pSet = pickPuzzleSet('ALL', {}, 4);
    expect(pSet).toHaveLength(4);
    const afterPuzzle = savePuzzleHistory({
      id: 'p1',
      playedAt: '2026-12-13T10:05:00.000Z',
      frameworkFilter: 'ALL',
      totalPuzzles: 4,
      perfectCount: 3,
    });
    expect(afterPuzzle.puzzleHistory).toHaveLength(1);
  });

  it('avoids recently played topics when picking random topics', () => {
    const picked = pickRandomTopic('DAILY', ['DAILY_01', 'DAILY_02']);
    expect(picked.id).toBe('DAILY_03');
  });

  it('exports and imports valid v3 JSON backups and rejects invalid ones', () => {
    toggleSlideCompleted('SLIDE_01');
    saveWriteRecord(makeWriteRecord({ id: 'write-backup' }));
    const saved = loadStorage();
    const json = exportStorageJson(saved);

    window.localStorage.clear();
    const res = importStorageJson(json);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.completedSlideIds).toEqual(['SLIDE_01']);
      expect(res.data.writeRecords).toHaveLength(1);
    }

    const bad = importStorageJson('{"version": 2}');
    expect(bad.ok).toBe(false);
  });
});
