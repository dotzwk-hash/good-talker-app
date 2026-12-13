export type AppScreen =
  | 'HOME'
  | 'SLIDES'
  | 'DRILL'
  | 'PUZZLE'
  | 'PRACTICE'
  | 'RESULT'
  | 'DASHBOARD';

export type FrameworkId =
  | 'FW_3POINT'
  | 'FW_LABELING'
  | 'FW_EPISODE'
  | 'FW_CAUSAL'
  | 'FW_LAYER'
  | 'FW_VIDEO_INTRO';

export type TopicCategory = 'DAILY' | 'HOBBY' | 'WORK_LEARN' | 'QUICK_Q';

export type DiagramId =
  // Concepts (10)
  | 'IMG_VS_INFO'
  | 'ABSTRACT_VS_SCENE'
  | 'METAPHOR_BRIDGE'
  | 'FOUR_PART_BLUEPRINT'
  | 'MAP_BEFORE_DETAIL'
  | 'THREE_SHELVES'
  | 'INSIDER_BLACKOUT'
  | 'INSIDER_TRANSLATION'
  | 'CONNECTOR_SIGNPOST'
  | 'SUBTRACTION_PATH'
  // Agenda & Talk-Show Design (8)
  | 'TALK_SHOW_ICEBERG'
  | 'REHACQ_AGENDA_FUNNEL'
  | 'PURPOSE_TYPES'
  | 'CRITERIA_TARGET'
  | 'DETOUR_RETURN_ANCHOR'
  | 'GOOD_VS_BAD_LANDING'
  | 'BEGINNER_ROADMAP'
  | 'LISTENER_LOAD_METER'
  // Frameworks & Practice (10)
  | 'FW_3POINT_FLOW'
  | 'FW_LABELING_FLOW'
  | 'FW_EPISODE_FLOW'
  | 'FW_CAUSAL_FLOW'
  | 'FW_LAYER_FLOW'
  | 'FW_INTRO_FLOW'
  | 'STORYTELLER_IMPACT_MAP'
  | 'FILL_BRIDGE_VISUAL'
  | 'REWRITE_BEFORE_AFTER'
  | 'ORDER_FLOW_CHECK';

export type SlideChapterId =
  | 'ESSENCE'
  | 'ENTRANCE'
  | 'AGENDA'
  | 'FRAMEWORKS'
  | 'TECHNIQUES';

export type DrillFormat =
  | 'DIRECT'
  | 'DIRECT_WITH_REASON'
  | 'FILL_CONNECTOR'
  | 'REWRITE_FIX'
  | 'AGENDA_DESIGN';

export type AllQuestionFormat = DrillFormat | 'ORDER_PUZZLE';

export type DrillTheme =
  | 'IMAGE_ESSENCE'
  | 'OVERVIEW_FIRST'
  | 'NO_INSIDER'
  | 'AGENDA_CRITERIA'
  | 'FLOW_ORDER';

export interface SlideAnnotatedSegment {
  phrase: string;
  annotation: string;
}

export interface SlideConcreteExample {
  topic: string;
  speakerName: string;
  goodSegments: SlideAnnotatedSegment[];
  badText: string;
  whyBad: string;
}

export interface LearningSlide {
  id: string;
  slideNumber: number;
  chapter: SlideChapterId;
  title: string;
  subtitle: string;
  diagramId: DiagramId;
  keyPoints: string[];
  takeaway: string;
  concreteExample: SlideConcreteExample;
  relatedTheme?: DrillTheme;
  relatedFrameworkId?: FrameworkId;
}

export interface FixedStep {
  stepIndex: number; // 0〜3
  roleName: string;
  imageGoal: string;
  recommendedMaxChars: number;
  requiredConnectors: string[];
  defaultPurpose: string;
  defaultEffect: string;
}

export interface MasterFramework {
  id: FrameworkId;
  code: string;
  title: string;
  storytellerStyle: string;
  storytellerNote: string;
  whenToUse: string;
  description: string;
  diagramId: DiagramId;
  steps: FixedStep[];
}

export interface DrillReasonStep {
  prompt: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface DrillQuestion {
  id: string;
  format: DrillFormat;
  theme: DrillTheme;
  prompt: string;
  context?: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
  reasonStep?: DrillReasonStep;
  coreTakeaway: string;
  diagramId?: DiagramId;
}

export interface OrderPuzzleCard {
  id: string;
  text: string;
  roleName: string;
  correctIndex: number; // 0〜3
}

export interface OrderPuzzleItem {
  id: string;
  frameworkId: FrameworkId;
  topicTitle: string;
  situation: string;
  diagramId: DiagramId;
  cards: OrderPuzzleCard[];
  explanation: string;
}

export interface SelectPreset {
  id: string;
  label: string;
  description: string;
}

export interface AnnotatedStepSample {
  text: string;
  purpose: string;
  effect: string;
}

export interface TopicItem {
  id: string;
  category: TopicCategory;
  prompt: string;
  hint: string;
  modelSamples: Record<FrameworkId, [string, string, string, string]>;
  customStepAnnotations?: Partial<
    Record<
      FrameworkId,
      [AnnotatedStepSample, AnnotatedStepSample, AnnotatedStepSample, AnnotatedStepSample]
    >
  >;
}

export interface WriteStepResult {
  stepIndex: number;
  roleName: string;
  inputText: string;
  hasRequiredConnector: boolean;
  charCount: number;
}

export interface WriteRecord {
  id: string;
  playedAt: string;
  frameworkId: FrameworkId;
  topicId: string;
  topicPrompt: string;
  audienceLabel: string;
  purposeLabel: string;
  criteriaLabel: string;
  stepResults: WriteStepResult[];
  selfCheckPassed: boolean[];
  allConnectorsUsed: boolean;
}

export interface QuestionProgressEntry {
  attempts: number;
  correct: number;
  lastAnsweredAt: string;
}

export interface DrillHistoryEntry {
  id: string;
  playedAt: string;
  formatFilter: DrillFormat | 'ALL';
  themeFilter: DrillTheme | 'ALL';
  totalQuestions: number;
  directCorrect: number;
  reasonTotal: number;
  reasonCorrect: number;
}

export interface PuzzleHistoryEntry {
  id: string;
  playedAt: string;
  frameworkFilter: FrameworkId | 'ALL';
  totalPuzzles: number;
  perfectCount: number;
}

export interface AppStorageSchema {
  version: number;
  completedSlideIds: string[];
  questionProgress: Record<string, QuestionProgressEntry>;
  drillHistory: DrillHistoryEntry[];
  puzzleHistory: PuzzleHistoryEntry[];
  writeRecords: WriteRecord[];
  recentTopicIds: string[];
}
