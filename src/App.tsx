import { useCallback, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { DrillView } from './components/DrillView';
import { HomeView } from './components/HomeView';
import { OrderPuzzle } from './components/OrderPuzzle';
import { ResultSheet } from './components/ResultSheet';
import { SlidesView } from './components/SlidesView';
import { TopNav } from './components/TopNav';
import { WriteWorkout } from './components/WriteWorkout';
import { TOPICS } from './constants/topics';
import type {
  AllQuestionFormat,
  AppScreen,
  AppStorageSchema,
  DrillFormat,
  DrillQuestion,
  DrillTheme,
  FrameworkId,
  OrderPuzzleItem,
  TopicCategory,
  TopicItem,
  WriteRecord,
} from './types/app';
import {
  loadStorage,
  markSlideCompleted,
  pickDrillSet,
  pickPuzzleSet,
  pickRandomTopic,
  recordQuestionAnswers,
  recordRecentTopic,
  saveDrillHistory,
  savePuzzleHistory,
  saveWriteRecord,
  toggleSlideCompleted,
  updateWriteAudit,
} from './utils/storage';

function makeId(prefix: string): string {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function App() {
  const [screen, setScreen] = useState<AppScreen>('HOME');
  const [storageData, setStorageData] = useState<AppStorageSchema>(() => loadStorage());

  // Slides state
  const [initialSlideIndex, setInitialSlideIndex] = useState<number | null>(null);

  // Drill state
  const [drillFormatFilter, setDrillFormatFilter] = useState<DrillFormat | 'ALL'>('ALL');
  const [drillThemeFilter, setDrillThemeFilter] = useState<DrillTheme | 'ALL'>('ALL');
  const [activeDrillQuestions, setActiveDrillQuestions] = useState<DrillQuestion[] | null>(
    null
  );

  // Puzzle state
  const [puzzleFwFilter, setPuzzleFwFilter] = useState<FrameworkId | 'ALL'>('ALL');
  const [activePuzzles, setActivePuzzles] = useState<OrderPuzzleItem[]>([]);

  // Write workout state
  const [selectedCategory, setSelectedCategory] = useState<TopicCategory>('DAILY');
  const [selectedFrameworkId, setSelectedFrameworkId] = useState<FrameworkId>('FW_VIDEO_INTRO');
  const [currentTopic, setCurrentTopic] = useState<TopicItem>(TOPICS[0]);
  const [activeWriteRecord, setActiveWriteRecord] = useState<WriteRecord | null>(null);

  const handleOpenSlides = useCallback((startIndex?: number) => {
    setInitialSlideIndex(typeof startIndex === 'number' ? startIndex : null);
    setScreen('SLIDES');
  }, []);

  const handleToggleSlide = useCallback((slideId: string) => {
    setStorageData(toggleSlideCompleted(slideId));
  }, []);

  const handleMarkSlide = useCallback((slideId: string) => {
    setStorageData(markSlideCompleted(slideId));
  }, []);

  const handleLaunchDrill = useCallback(
    (format: DrillFormat | 'ALL', theme: DrillTheme | 'ALL', count = 5) => {
      const latest = loadStorage();
      const picked = pickDrillSet(format, theme, latest.questionProgress, count);
      setDrillFormatFilter(format);
      setDrillThemeFilter(theme);
      setActiveDrillQuestions(picked);
      setScreen('DRILL');
    },
    []
  );

  const handleRecordAnswer = useCallback((questionId: string, isCorrect: boolean) => {
    setStorageData(recordQuestionAnswers([{ questionId, isCorrect }]));
  }, []);

  const handleFinishDrillSet = useCallback(
    (result: {
      directCorrect: number;
      reasonTotal: number;
      reasonCorrect: number;
      totalQuestions: number;
    }) => {
      const next = saveDrillHistory({
        id: makeId('drill'),
        playedAt: new Date().toISOString(),
        formatFilter: drillFormatFilter,
        themeFilter: drillThemeFilter,
        totalQuestions: result.totalQuestions,
        directCorrect: result.directCorrect,
        reasonTotal: result.reasonTotal,
        reasonCorrect: result.reasonCorrect,
      });
      setStorageData(next);
    },
    [drillFormatFilter, drillThemeFilter]
  );

  const handleLaunchPuzzle = useCallback((fwFilter: FrameworkId | 'ALL' = 'ALL') => {
    const latest = loadStorage();
    const picked = pickPuzzleSet(fwFilter, latest.questionProgress, 4);
    setPuzzleFwFilter(fwFilter);
    setActivePuzzles(picked);
    setScreen('PUZZLE');
  }, []);

  const handleFinishPuzzleSet = useCallback(
    (result: { perfectCount: number; totalPuzzles: number }) => {
      const next = savePuzzleHistory({
        id: makeId('puzzle'),
        playedAt: new Date().toISOString(),
        frameworkFilter: puzzleFwFilter,
        totalPuzzles: result.totalPuzzles,
        perfectCount: result.perfectCount,
      });
      setStorageData(next);
    },
    [puzzleFwFilter]
  );

  const drawTopicForWrite = useCallback(
    (cat: TopicCategory, excludeId?: string) => {
      const picked = pickRandomTopic(cat, storageData.recentTopicIds, excludeId);
      const next = recordRecentTopic(picked.id);
      setStorageData(next);
      setCurrentTopic(picked);
    },
    [storageData.recentTopicIds]
  );

  const handleStartPractice = useCallback(() => {
    drawTopicForWrite(selectedCategory);
    setScreen('PRACTICE');
  }, [drawTopicForWrite, selectedCategory]);

  const handleChangeWriteCategory = useCallback(
    (cat: TopicCategory) => {
      setSelectedCategory(cat);
      drawTopicForWrite(cat);
    },
    [drawTopicForWrite]
  );

  const handleRerollWriteTopic = useCallback(
    (cat: TopicCategory) => {
      drawTopicForWrite(cat, currentTopic.id);
    },
    [drawTopicForWrite, currentTopic.id]
  );

  const handleCompleteWrite = useCallback((record: WriteRecord) => {
    const next = saveWriteRecord(record);
    setStorageData(next);
    setSelectedFrameworkId(record.frameworkId);
    setActiveWriteRecord(record);
    setScreen('RESULT');
  }, []);

  const handleUpdateAudit = useCallback((recordId: string, nextAudit: boolean[]) => {
    const next = updateWriteAudit(recordId, nextAudit);
    setStorageData(next);
    setActiveWriteRecord((prev) =>
      prev && prev.id === recordId ? { ...prev, selfCheckPassed: nextAudit } : prev
    );
  }, []);

  const handleOpenRecord = useCallback((record: WriteRecord) => {
    setActiveWriteRecord(record);
    setScreen('RESULT');
  }, []);

  const handleNavigate = useCallback(
    (target: AppScreen) => {
      if (target === 'SLIDES') {
        handleOpenSlides();
        return;
      }
      if (target === 'DRILL') {
        setActiveDrillQuestions(null);
        setScreen('DRILL');
        return;
      }
      if (target === 'PRACTICE') {
        handleStartPractice();
        return;
      }
      setScreen(target);
    },
    [handleOpenSlides, handleStartPractice]
  );

  const handlePracticeFormat = useCallback(
    (fmt: AllQuestionFormat) => {
      if (fmt === 'ORDER_PUZZLE') {
        handleLaunchPuzzle('ALL');
      } else {
        handleLaunchDrill(fmt, 'ALL', 5);
      }
    },
    [handleLaunchDrill, handleLaunchPuzzle]
  );

  const handlePracticeTheme = useCallback(
    (theme: DrillTheme) => {
      handleLaunchDrill('ALL', theme, 5);
    },
    [handleLaunchDrill]
  );

  return (
    <>
      <TopNav currentScreen={screen} onNavigate={handleNavigate} />

      {screen === 'HOME' && (
        <HomeView
          storageData={storageData}
          onOpenSlides={handleOpenSlides}
          onNavigate={handleNavigate}
        />
      )}

      {screen === 'SLIDES' && (
        <SlidesView
          completedSlideIds={storageData.completedSlideIds}
          initialSlideIndex={initialSlideIndex}
          onToggleSlideCompleted={handleToggleSlide}
          onMarkSlideCompleted={handleMarkSlide}
          onStartThemeDrill={handlePracticeTheme}
        />
      )}

      {screen === 'DRILL' && (
        <DrillView
          storageData={storageData}
          activeQuestions={activeDrillQuestions}
          formatFilter={drillFormatFilter}
          themeFilter={drillThemeFilter}
          onLaunchDrill={handleLaunchDrill}
          onLaunchPuzzle={() => handleLaunchPuzzle('ALL')}
          onRecordAnswer={handleRecordAnswer}
          onFinishSet={handleFinishDrillSet}
          onExitSession={() => setActiveDrillQuestions(null)}
        />
      )}

      {screen === 'PUZZLE' && (
        <OrderPuzzle
          puzzles={activePuzzles}
          onRecordPuzzleAnswer={handleRecordAnswer}
          onFinishSet={handleFinishPuzzleSet}
          onRestartSet={() => handleLaunchPuzzle(puzzleFwFilter)}
          onBackDrillMenu={() => {
            setActiveDrillQuestions(null);
            setScreen('DRILL');
          }}
        />
      )}

      {screen === 'PRACTICE' && (
        <WriteWorkout
          initialFrameworkId={selectedFrameworkId}
          initialCategory={selectedCategory}
          initialTopic={currentTopic}
          onChangeCategory={handleChangeWriteCategory}
          onRerollTopic={handleRerollWriteTopic}
          onBackHome={() => setScreen('HOME')}
          onComplete={handleCompleteWrite}
        />
      )}

      {screen === 'RESULT' && activeWriteRecord && (
        <ResultSheet
          record={activeWriteRecord}
          onUpdateAudit={handleUpdateAudit}
          onWriteAgain={handleStartPractice}
          onBackDashboard={() => setScreen('DASHBOARD')}
        />
      )}

      {screen === 'DASHBOARD' && (
        <DashboardView
          storageData={storageData}
          onOpenWriteRecord={handleOpenRecord}
          onImportStorage={setStorageData}
          onPracticeFormat={handlePracticeFormat}
          onPracticeTheme={handlePracticeTheme}
        />
      )}
    </>
  );
}

export default App;
