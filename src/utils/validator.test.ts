import { describe, expect, it } from 'vitest';
import { ALL_DIAGRAM_IDS } from '../components/diagrams/DiagramRenderer';
import { DRILL_QUESTIONS } from '../constants/drills';
import { MASTER_FRAMEWORKS } from '../constants/frameworks';
import { GLOSSARY_TERMS } from '../constants/glossary';
import { ORDER_PUZZLES } from '../constants/orderPuzzles';
import { LEARNING_SLIDES } from '../constants/slides';
import { getAnnotatedStorytellerModel, TOPICS } from '../constants/topics';
import type { WriteStepResult } from '../types/app';
import { createEmptyStorage } from './storage';
import {
  computeMasteryStats,
  countChars,
  evaluateOrderPuzzle,
  evaluateWriteSteps,
  findMatchedConnectors,
  hasRequiredConnector,
  normalizeText,
  shufflePuzzleCards,
} from './validator';

describe('validator utilities', () => {
  it('normalizes full-width ASCII digits and letters', () => {
    expect(normalizeText('ポイントは３つです')).toBe('ポイントは3つです');
    expect(normalizeText('パターンＡの場合')).toBe('パターンAの場合');
  });

  it('matches connectors even with full-width digits', () => {
    const connectors = ['3つ', '3点', 'ポイントは'];
    expect(hasRequiredConnector('理由は３つあります', connectors)).toBe(true);
    expect(findMatchedConnectors('ポイントは３つです', connectors)).toEqual([
      '3つ',
      'ポイントは',
    ]);
  });

  it('evaluates order puzzles accurately and avoids pre-solved shuffles', () => {
    const puzzle = ORDER_PUZZLES[0];
    const correctIds = [...puzzle.cards]
      .sort((a, b) => a.correctIndex - b.correctIndex)
      .map((c) => c.id);

    const perfect = evaluateOrderPuzzle(correctIds, puzzle.cards);
    expect(perfect.isAllCorrect).toBe(true);
    expect(perfect.correctCount).toBe(4);

    const shuffled = shufflePuzzleCards(puzzle.cards);
    expect(shuffled).toHaveLength(4);
    expect(shuffled.every((card, idx) => card.correctIndex === idx)).toBe(false);
  });

  it('evaluates write steps and computes mastery dashboard stats', () => {
    const results: WriteStepResult[] = [0, 1, 2, 3].map((i) => ({
      stepIndex: i,
      roleName: `Step ${i}`,
      inputText: 'サンプル入力',
      hasRequiredConnector: i !== 2,
      charCount: 6,
    }));

    const summary = evaluateWriteSteps(results);
    expect(summary.connectorPassCount).toBe(3);
    expect(summary.allConnectorsUsed).toBe(false);

    const storage = createEmptyStorage();
    storage.questionProgress[DRILL_QUESTIONS[0].id] = {
      attempts: 1,
      correct: 1,
      lastAnsweredAt: '2026-12-13T12:00:00.000Z',
    };
    const stats = computeMasteryStats(storage, DRILL_QUESTIONS, ORDER_PUZZLES);
    expect(stats.totalQuestions).toBe(100);
    expect(stats.masteredQuestions).toBe(1);
    expect(stats.overallAccuracyRate).toBe(100);
  });
});

describe('master content integrity (slides, 100 questions, diagrams, topics)', () => {
  it('defines 28 diagram IDs, valid glossary terms, and 22 enriched slides', () => {
    expect(ALL_DIAGRAM_IDS).toHaveLength(28);
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(10);
    const seenTerms = new Set<string>();
    for (const g of GLOSSARY_TERMS) {
      expect(g.term.trim().length).toBeGreaterThan(0);
      expect(g.meaning.trim().length).toBeGreaterThan(0);
      expect(seenTerms.has(g.term)).toBe(false);
      seenTerms.add(g.term);
    }

    expect(LEARNING_SLIDES).toHaveLength(22);
    const diagramSet = new Set(ALL_DIAGRAM_IDS);
    const slideIds = new Set<string>();
    LEARNING_SLIDES.forEach((slide, idx) => {
      expect(slide.slideNumber).toBe(idx + 1);
      expect(slideIds.has(slide.id)).toBe(false);
      slideIds.add(slide.id);
      expect(diagramSet.has(slide.diagramId)).toBe(true);
      expect(slide.keyPoints.length).toBeGreaterThanOrEqual(3);
      expect(slide.takeaway.length).toBeGreaterThan(0);

      expect(slide.concreteExample.topic.trim().length).toBeGreaterThan(0);
      expect(slide.concreteExample.speakerName.trim().length).toBeGreaterThan(0);
      expect(slide.concreteExample.goodSegments.length).toBeGreaterThanOrEqual(2);
      for (const seg of slide.concreteExample.goodSegments) {
        expect(seg.phrase.trim().length).toBeGreaterThan(0);
        expect(seg.annotation.trim().length).toBeGreaterThan(0);
      }
      expect(slide.concreteExample.badText.trim().length).toBeGreaterThan(0);
      expect(slide.concreteExample.whyBad.trim().length).toBeGreaterThan(0);
    });
  });

  it('defines exactly 100 unique graded questions across 6 formats (88 drills + 12 order puzzles)', () => {
    expect(DRILL_QUESTIONS).toHaveLength(88);
    expect(ORDER_PUZZLES).toHaveLength(12);
    expect(DRILL_QUESTIONS.length + ORDER_PUZZLES.length).toBe(100);

    expect(DRILL_QUESTIONS.filter((q) => q.format === 'DIRECT')).toHaveLength(24);
    expect(
      DRILL_QUESTIONS.filter((q) => q.format === 'DIRECT_WITH_REASON')
    ).toHaveLength(20);
    expect(DRILL_QUESTIONS.filter((q) => q.format === 'FILL_CONNECTOR')).toHaveLength(
      16
    );
    expect(DRILL_QUESTIONS.filter((q) => q.format === 'REWRITE_FIX')).toHaveLength(16);
    expect(DRILL_QUESTIONS.filter((q) => q.format === 'AGENDA_DESIGN')).toHaveLength(
      12
    );

    const allIds = new Set<string>();
    const diagramSet = new Set(ALL_DIAGRAM_IDS);

    for (const q of DRILL_QUESTIONS) {
      expect(allIds.has(q.id), `Duplicate ID: ${q.id}`).toBe(false);
      allIds.add(q.id);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.choices.length);
      if (q.diagramId) {
        expect(diagramSet.has(q.diagramId)).toBe(true);
      }
      if (q.format === 'DIRECT_WITH_REASON') {
        expect(q.reasonStep).toBeDefined();
        expect(q.reasonStep!.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.reasonStep!.correctIndex).toBeLessThan(q.reasonStep!.choices.length);
      }
    }

    for (const p of ORDER_PUZZLES) {
      expect(allIds.has(p.id), `Duplicate ID: ${p.id}`).toBe(false);
      allIds.add(p.id);
      expect(diagramSet.has(p.diagramId)).toBe(true);
      expect(p.cards).toHaveLength(4);
      expect(p.cards.map((c) => c.correctIndex).sort()).toEqual([0, 1, 2, 3]);
    }

    expect(allIds.size).toBe(100);
  });

  it('ensures every topic x framework annotated model (12 x 6) satisfies constraints', () => {
    expect(TOPICS).toHaveLength(12);
    expect(MASTER_FRAMEWORKS).toHaveLength(6);

    for (const topic of TOPICS) {
      for (const fw of MASTER_FRAMEWORKS) {
        const annotated = getAnnotatedStorytellerModel(topic, fw.id);
        expect(annotated.steps).toHaveLength(4);
        fw.steps.forEach((step, idx) => {
          const item = annotated.steps[idx];
          expect(countChars(item.text)).toBeLessThanOrEqual(step.recommendedMaxChars);
          expect(hasRequiredConnector(item.text, step.requiredConnectors)).toBe(true);
          expect(item.purpose.length).toBeGreaterThan(0);
          expect(item.effect.length).toBeGreaterThan(0);
        });
      }
    }
  });
});
