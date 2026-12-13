import type { DrillQuestion } from '../types/app';
import { DRILLS_APPLIED } from './drillsApplied';
import { DRILLS_CORE } from './drillsCore';

export const DRILL_QUESTIONS: readonly DrillQuestion[] = [
  ...DRILLS_CORE,
  ...DRILLS_APPLIED,
];
