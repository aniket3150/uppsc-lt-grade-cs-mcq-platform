import React, { createContext, useContext, useEffect, useMemo, useState, useCallback, useRef } from 'react';
import {
  db,
  getOrCreateSettings,
  getOrCreateSyncMeta,
  getTodayKey,
  hydrateDatabaseFromBundle,
  markPendingSync,
  pullCloudProgress,
  pushCloudProgress,
} from '../db/database';
import type {
  AttemptRecord,
  BookManifest,
  CloudSyncStatus,
  ExamSession,
  FontSizeMode,
  LanguageDisplayMode,
  LastPracticeSession,
  Question,
  QuestionState,
  UserSettings,
} from '../types';

export interface ChapterStats {
  chapterId: string;
  total: number;
  attempted: number;
  unattempted: number;
  correct: number;
  incorrect: number;
  bookmarked: number;
  needsRevision: number;
  accuracy: number;
  progressPct: number;
}

export interface SubChapterStats {
  subChapterId: string;
  chapterId: string;
  total: number;
  attempted: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  progressPct: number;
}

export interface DailyActivityPoint {
  dateKey: string;
  label: string;
  attempts: number;
  correct: number;
  incorrect: number;
}

export interface GlobalStats {
  totalQuestions: number;
  totalChapters: number;
  attempted: number;
  unattempted: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  progressPct: number;
  bookmarked: number;
  needsRevision: number;
  dueReviewCount: number;
  notesCount: number;
  weakQuestionsCount: number;
  todayAttempts: number;
  todayPdfAttempts: number;
  todayAdvAttempts: number;
  todayGsAttempts: number;
  currentStreak: number;
  longestStreak: number;
  totalHistoricalAttempts: number;
  avgTimePerQuestion: number;
}

interface AppContextValue {
  loading: boolean;
  loadProgress: { loaded: number; total: number; label: string };
  error: string | null;
  manifest: BookManifest | null;
  questions: Question[];
  questionMap: Map<string, Question>;
  questionStates: Map<string, QuestionState>;
  attempts: AttemptRecord[];
  examSessions: ExamSession[];
  settings: UserSettings;
  globalStats: GlobalStats;
  chapterStats: Map<string, ChapterStats>;
  subChapterStats: Map<string, SubChapterStats>;
  dailyActivity: DailyActivityPoint[];
  weakChapters: Array<ChapterStats & { chapterName: string; shortName: string }>;
  pdfModalPage: number | null;
  openPdfPage: (page: number) => void;
  closePdfPage: () => void;
  cloudSyncStatus: CloudSyncStatus;
  lastSyncedAt: string | null;
  syncNow: () => Promise<void>;
  notifyExternalMutation: () => void;
  onCloudRefreshSubscribe: (cb: () => void) => () => void;
  recordAttempt: (params: {
    question: Question;
    selectedOption: string;
    mode: 'practice' | 'exam' | 'revision';
    timeSpentSec: number;
    isRetry?: boolean;
    examSessionId?: string;
  }) => Promise<{ isCorrect: boolean; updatedState: QuestionState }>;
  toggleBookmark: (question: Question) => Promise<void>;
  toggleNeedsRevision: (question: Question) => Promise<void>;
  saveQuestionNote: (question: Question, note: string) => Promise<void>;
  saveExamSession: (session: ExamSession) => Promise<void>;
  deleteExamSession: (sessionId: string) => Promise<void>;
  updateTheme: (theme: 'light' | 'dark') => Promise<void>;
  updateDailyGoal: (goal: number) => Promise<void>;
  updateLanguageDisplay: (mode: LanguageDisplayMode) => Promise<void>;
  updateFontSize: (size: FontSizeMode) => Promise<void>;
  updateAutoAdvance: (enabled: boolean) => Promise<void>;
  saveLastPracticeSession: (session: LastPracticeSession | null) => Promise<void>;
  reloadAllData: () => Promise<void>;
  resetAllProgress: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

const DEFAULT_SETTINGS: UserSettings = {
  id: 'default',
  theme: 'light',
  dailyGoal: 30,
  languageDisplay: 'both',
  fontSize: 'md',
  autoAdvance: false,
  lastPracticeSession: null,
};

const LEITNER_INTERVAL_DAYS = [0, 1, 3, 7, 14];

function computeStreaks(attempts: Array<{ dateKey: string }>): { currentStreak: number; longestStreak: number } {
  if (attempts.length === 0) return { currentStreak: 0, longestStreak: 0 };
  const dateSet = new Set(attempts.map((a) => a.dateKey));
  const sortedDates = [...dateSet].sort();

  const toDayNum = (key: string) => {
    const [y, m, d] = key.split('-').map(Number);
    return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  };

  let longest = 1;
  let run = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    if (toDayNum(sortedDates[i]) === toDayNum(sortedDates[i - 1]) + 1) {
      run++;
      if (run > longest) longest = run;
    } else {
      run = 1;
    }
  }

  const todayNum = toDayNum(getTodayKey());
  const lastNum = toDayNum(sortedDates[sortedDates.length - 1]);
  let current = 0;
  if (lastNum === todayNum || lastNum === todayNum - 1) {
    current = 1;
    for (let i = sortedDates.length - 2; i >= 0; i--) {
      if (toDayNum(sortedDates[i + 1]) - toDayNum(sortedDates[i]) === 1) {
        current++;
      } else {
        break;
      }
    }
  }
  return { currentStreak: current, longestStreak: longest };
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [loadProgress, setLoadProgress] = useState({ loaded: 0, total: 14, label: 'Initializing database...' });
  const [error, setError] = useState<string | null>(null);
  const [manifest, setManifest] = useState<BookManifest | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [questionStates, setQuestionStates] = useState<Map<string, QuestionState>>(new Map());
  const [attempts, setAttempts] = useState<AttemptRecord[]>([]);
  const [externalAttempts, setExternalAttempts] = useState<
    Array<{ dateKey: string; isCorrect: boolean; timeSpentSec: number; source: 'adv' | 'gs' }>
  >([]);
  const externalCountRef = useRef<number>(-1);
  const [examSessions, setExamSessions] = useState<ExamSession[]>([]);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [pdfModalPage, setPdfModalPage] = useState<number | null>(null);
  const [cloudSyncStatus, setCloudSyncStatus] = useState<CloudSyncStatus>('idle');
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const syncTimerRef = useRef<number | null>(null);
  const retryCountRef = useRef<number>(0);
  const hasPendingPushRef = useRef<boolean>(false);
  const cloudEnabledRef = useRef<boolean>(true);
  const refreshListenersRef = useRef<Set<() => void>>(new Set());

  const onCloudRefreshSubscribe = useCallback((cb: () => void) => {
    refreshListenersRef.current.add(cb);
    return () => {
      refreshListenersRef.current.delete(cb);
    };
  }, []);

  const notifyRefreshListeners = useCallback(() => {
    for (const cb of refreshListenersRef.current) {
      try {
        cb();
      } catch {}
    }
  }, []);

  const fetchExternalAttempts = useCallback(async () => {
    const [advArr, gsArr] = await Promise.all([
      db.advAttempts.toArray(),
      db.gsAttempts.toArray(),
    ]);
    const combined: Array<{ dateKey: string; isCorrect: boolean; timeSpentSec: number; source: 'adv' | 'gs' }> = [
      ...advArr.map((a) => ({
        dateKey: a.dateKey,
        isCorrect: a.isCorrect,
        timeSpentSec: a.timeSpentSec || 0,
        source: 'adv' as const,
      })),
      ...gsArr.map((a) => ({
        dateKey: a.dateKey,
        isCorrect: a.isCorrect,
        timeSpentSec: a.timeSpentSec || 0,
        source: 'gs' as const,
      })),
    ];
    return combined;
  }, []);

  const refreshExternalAttemptsIfChanged = useCallback(async () => {
    try {
      const [advCount, gsCount] = await Promise.all([db.advAttempts.count(), db.gsAttempts.count()]);
      const total = advCount + gsCount;
      if (total !== externalCountRef.current) {
        externalCountRef.current = total;
        const combined = await fetchExternalAttempts();
        setExternalAttempts(combined);
      }
    } catch {
      // ignore transient IDB read error
    }
  }, [fetchExternalAttempts]);

  const refreshStateTables = useCallback(async () => {
    const [allStates, allAttempts, allExams, userSettings, extAttempts] = await Promise.all([
      db.questionStates.toArray(),
      db.attempts.toArray(),
      db.examSessions.orderBy('startedAt').reverse().toArray(),
      getOrCreateSettings(),
      fetchExternalAttempts(),
    ]);
    const stateMap = new Map<string, QuestionState>();
    for (const st of allStates) stateMap.set(st.questionId, st);
    setQuestionStates(stateMap);
    setAttempts(allAttempts);
    externalCountRef.current = extAttempts.length;
    setExternalAttempts(extAttempts);
    setExamSessions(allExams);
    setSettings(userSettings);
    notifyRefreshListeners();
  }, [notifyRefreshListeners, fetchExternalAttempts]);

  const flushCloudPush = useCallback(
    async (keepalive = false) => {
      if (!cloudEnabledRef.current) return;
      if (syncTimerRef.current) {
        window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }
      hasPendingPushRef.current = false;
      setCloudSyncStatus('syncing');
      const res = await pushCloudProgress({ keepalive });
      if (!res.configured) {
        cloudEnabledRef.current = false;
        setCloudSyncStatus('local_only');
      } else if (res.saved) {
        retryCountRef.current = 0;
        setCloudSyncStatus('synced');
        if (res.syncedAt) setLastSyncedAt(res.syncedAt);
        if (res.mergedFromServer && !keepalive) {
          await refreshStateTables();
        }
      } else {
        hasPendingPushRef.current = true;
        setCloudSyncStatus('error');
        // Exponential backoff retry (max 4 retries) if online
        if (!keepalive && navigator.onLine && retryCountRef.current < 4) {
          retryCountRef.current += 1;
          const delay = Math.min(30000, 2000 * Math.pow(2, retryCountRef.current));
          syncTimerRef.current = window.setTimeout(() => {
            flushCloudPush(false);
          }, delay);
        }
      }
    },
    [refreshStateTables]
  );

  const scheduleCloudPush = useCallback(() => {
    hasPendingPushRef.current = true;
    markPendingSync(true).catch(() => {});
    if (!cloudEnabledRef.current) return;
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    // Batch rapid MCQ answers (20s window) to stay well within Vercel Blob free-tier ops;
    // visibilitychange/pagehide keepalive still flushes immediately if the user leaves the tab!
    syncTimerRef.current = window.setTimeout(() => {
      flushCloudPush(false);
    }, 20000);
  }, [flushCloudPush]);

  const syncNow = useCallback(async () => {
    setCloudSyncStatus('syncing');
    const pull = await pullCloudProgress();
    if (!pull.configured) {
      cloudEnabledRef.current = false;
      setCloudSyncStatus('local_only');
      return;
    }
    cloudEnabledRef.current = true;
    if (pull.merged) {
      await refreshStateTables();
    }
    const push = await pushCloudProgress();
    if (push.saved) {
      retryCountRef.current = 0;
      hasPendingPushRef.current = false;
      setCloudSyncStatus('synced');
      setLastSyncedAt(push.syncedAt || pull.syncedAt || new Date().toISOString());
      if (push.mergedFromServer) {
        await refreshStateTables();
      }
    } else {
      setCloudSyncStatus('error');
    }
  }, [refreshStateTables]);

  // Cross-device zero-loss lifecycle listeners:
  // 1) Tab hidden / browser closing -> flush immediately with keepalive!
  // 2) Tab focused / visible again -> pull latest updates from other devices!
  // 3) Internet reconnected (`online`) -> flush any queued offline edits!
  useEffect(() => {
    const handleVisibility = async () => {
      if (document.visibilityState === 'hidden') {
        if (hasPendingPushRef.current) {
          flushCloudPush(true);
        }
      } else if (document.visibilityState === 'visible' && cloudEnabledRef.current) {
        const pull = await pullCloudProgress();
        if (pull.configured) {
          if (pull.merged) await refreshStateTables();
          if (pull.syncedAt) setLastSyncedAt(pull.syncedAt);
          const sm = await getOrCreateSyncMeta();
          if (sm.pendingSync || hasPendingPushRef.current) {
            flushCloudPush(false);
          }
        }
      }
    };

    const handlePageHide = () => {
      if (hasPendingPushRef.current) {
        flushCloudPush(true);
      }
    };

    const handleOnline = async () => {
      cloudEnabledRef.current = true;
      await syncNow();
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('online', handleOnline);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('online', handleOnline);
    };
  }, [flushCloudPush, refreshStateTables, syncNow]);

  const loadFromDb = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const loadedManifest = await hydrateDatabaseFromBundle((loaded, total, label) => {
        setLoadProgress({ loaded, total, label });
      });

      // Pull & merge cloud progress BEFORE displaying dashboard so new browsers/phones get full history immediately!
      setLoadProgress({ loaded: loadedManifest.chapters.length, total: loadedManifest.chapters.length, label: 'Syncing saved progress...' });
      const pull = await pullCloudProgress();
      if (pull.configured) {
        cloudEnabledRef.current = true;
        setCloudSyncStatus('synced');
        if (pull.syncedAt) setLastSyncedAt(pull.syncedAt);
      } else {
        cloudEnabledRef.current = false;
        setCloudSyncStatus('local_only');
      }

      const [allQs, allStates, allAttempts, allExams, userSettings, extAttempts] = await Promise.all([
        db.questions.toArray(),
        db.questionStates.toArray(),
        db.attempts.toArray(),
        db.examSessions.orderBy('startedAt').reverse().toArray(),
        getOrCreateSettings(),
        fetchExternalAttempts(),
      ]);

      // Sort strictly in original PDF order (chapterId, pdfPage, questionNumber)
      allQs.sort((a, b) => {
        if (a.chapterId !== b.chapterId) return a.chapterId.localeCompare(b.chapterId);
        if (a.pdfPage !== b.pdfPage) return a.pdfPage - b.pdfPage;
        return a.questionNumber - b.questionNumber;
      });

      const stateMap = new Map<string, QuestionState>();
      for (const st of allStates) stateMap.set(st.questionId, st);

      setManifest(loadedManifest);
      setQuestions(allQs);
      setQuestionStates(stateMap);
      setAttempts(allAttempts);
      externalCountRef.current = extAttempts.length;
      setExternalAttempts(extAttempts);
      setExamSessions(allExams);
      setSettings(userSettings);

      // If local had progress that cloud didn't have yet, push it once in background
      if (pull.configured && (allAttempts.length > 0 || allStates.length > 0 || allExams.length > 0) && !pull.syncedAt) {
        scheduleCloudPush();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to initialize database');
    } finally {
      setLoading(false);
    }
  }, [scheduleCloudPush]);

  useEffect(() => {
    loadFromDb();
  }, [loadFromDb]);

  // Apply light/dark theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  const questionMap = useMemo(() => {
    const m = new Map<string, Question>();
    for (const q of questions) m.set(q.id, q);
    return m;
  }, [questions]);

  const { globalStats, chapterStats, subChapterStats, dailyActivity, weakChapters } = useMemo(() => {
    const chMap = new Map<string, ChapterStats>();
    const subMap = new Map<string, SubChapterStats>();

    if (manifest) {
      for (const ch of manifest.chapters) {
        chMap.set(ch.id, {
          chapterId: ch.id,
          total: 0,
          attempted: 0,
          unattempted: 0,
          correct: 0,
          incorrect: 0,
          bookmarked: 0,
          needsRevision: 0,
          accuracy: 0,
          progressPct: 0,
        });
        for (const sc of ch.subChapters) {
          subMap.set(sc.id, {
            subChapterId: sc.id,
            chapterId: ch.id,
            total: 0,
            attempted: 0,
            correct: 0,
            incorrect: 0,
            accuracy: 0,
            progressPct: 0,
          });
        }
      }
    }

    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    let bookmarked = 0;
    let needsRevision = 0;
    let dueReviewCount = 0;
    let notesCount = 0;
    let weakQuestionsCount = 0;
    const nowTs = Date.now();

    for (const q of questions) {
      const chStat = chMap.get(q.chapterId);
      const subStat = subMap.get(q.subChapterId);
      if (chStat) chStat.total++;
      if (subStat) subStat.total++;

      const st = questionStates.get(q.id);
      if (st) {
        if (st.isBookmarked) {
          bookmarked++;
          if (chStat) chStat.bookmarked++;
        }
        if (st.needsRevision) {
          needsRevision++;
          if (chStat) chStat.needsRevision++;
        }
        if (st.note && st.note.trim().length > 0) {
          notesCount++;
        }
        if (
          (st.nextReviewAt && st.nextReviewAt <= nowTs) ||
          st.latestCorrect === false ||
          st.needsRevision
        ) {
          dueReviewCount++;
        }
        if (st.everIncorrect && st.latestCorrect === false) {
          weakQuestionsCount++;
        }
        if (st.attemptCount > 0 && st.latestCorrect !== null) {
          attempted++;
          if (chStat) chStat.attempted++;
          if (subStat) subStat.attempted++;
          if (st.latestCorrect) {
            correct++;
            if (chStat) chStat.correct++;
            if (subStat) subStat.correct++;
          } else {
            incorrect++;
            if (chStat) chStat.incorrect++;
            if (subStat) subStat.incorrect++;
          }
        }
      }
    }

    for (const chStat of chMap.values()) {
      chStat.unattempted = chStat.total - chStat.attempted;
      chStat.accuracy = chStat.attempted > 0 ? Math.round((chStat.correct / chStat.attempted) * 100) : 0;
      chStat.progressPct = chStat.total > 0 ? Math.round((chStat.attempted / chStat.total) * 100) : 0;
    }

    for (const subStat of subMap.values()) {
      subStat.accuracy = subStat.attempted > 0 ? Math.round((subStat.correct / subStat.attempted) * 100) : 0;
      subStat.progressPct = subStat.total > 0 ? Math.round((subStat.attempted / subStat.total) * 100) : 0;
    }

    // Unified Daily Activity & Streak across ALL 3 banks (Original PDF CS + AI Advanced Bank + Bihar GK/GS)
    const todayKey = getTodayKey();
    const byDate = new Map<string, { attempts: number; correct: number; incorrect: number }>();
    let totalTime = 0;
    let todayPdfAttempts = 0;
    let todayAdvAttempts = 0;
    let todayGsAttempts = 0;

    for (const a of attempts) {
      totalTime += a.timeSpentSec || 0;
      if (a.dateKey === todayKey) todayPdfAttempts++;
      const cur = byDate.get(a.dateKey) || { attempts: 0, correct: 0, incorrect: 0 };
      cur.attempts++;
      if (a.isCorrect) cur.correct++;
      else cur.incorrect++;
      byDate.set(a.dateKey, cur);
    }
    for (const ea of externalAttempts) {
      totalTime += ea.timeSpentSec || 0;
      if (ea.dateKey === todayKey) {
        if (ea.source === 'adv') todayAdvAttempts++;
        else todayGsAttempts++;
      }
      const cur = byDate.get(ea.dateKey) || { attempts: 0, correct: 0, incorrect: 0 };
      cur.attempts++;
      if (ea.isCorrect) cur.correct++;
      else cur.incorrect++;
      byDate.set(ea.dateKey, cur);
    }

    const daily: DailyActivityPoint[] = [];
    const now = new Date();
    for (let i = 13; i >= 0; i--) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const rec = byDate.get(key) || { attempts: 0, correct: 0, incorrect: 0 };
      daily.push({
        dateKey: key,
        label: dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        attempts: rec.attempts,
        correct: rec.correct,
        incorrect: rec.incorrect,
      });
    }

    const allAttemptDates = [
      ...attempts.map((a) => ({ dateKey: a.dateKey })),
      ...externalAttempts.map((a) => ({ dateKey: a.dateKey })),
    ];
    const { currentStreak, longestStreak } = computeStreaks(allAttemptDates);
    const todayAttempts = byDate.get(todayKey)?.attempts || 0;
    const totalAllHistoricalAttempts = attempts.length + externalAttempts.length;

    // Weak chapters: attempted >= 1, sorted ascending by accuracy (prefer < 75%)
    const weakList: Array<ChapterStats & { chapterName: string; shortName: string }> = [];
    if (manifest) {
      for (const ch of manifest.chapters) {
        const st = chMap.get(ch.id);
        if (st && st.attempted > 0) {
          weakList.push({
            ...st,
            chapterName: ch.name,
            shortName: ch.shortName,
          });
        }
      }
      weakList.sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);
    }

    const gStats: GlobalStats = {
      totalQuestions: questions.length,
      totalChapters: manifest?.chapters.length || 14,
      attempted,
      unattempted: questions.length - attempted,
      correct,
      incorrect,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
      progressPct: questions.length > 0 ? Number(((attempted / questions.length) * 100).toFixed(1)) : 0,
      bookmarked,
      needsRevision,
      dueReviewCount,
      notesCount,
      weakQuestionsCount,
      todayAttempts,
      todayPdfAttempts,
      todayAdvAttempts,
      todayGsAttempts,
      currentStreak,
      longestStreak,
      totalHistoricalAttempts: totalAllHistoricalAttempts,
      avgTimePerQuestion: totalAllHistoricalAttempts > 0 ? Math.round(totalTime / totalAllHistoricalAttempts) : 0,
    };

    return {
      globalStats: gStats,
      chapterStats: chMap,
      subChapterStats: subMap,
      dailyActivity: daily,
      weakChapters: weakList,
    };
  }, [manifest, questions, questionStates, attempts, externalAttempts]);

  const recordAttempt = useCallback(
    async ({
      question,
      selectedOption,
      mode,
      timeSpentSec,
      isRetry = false,
      examSessionId,
    }: {
      question: Question;
      selectedOption: string;
      mode: 'practice' | 'exam' | 'revision';
      timeSpentSec: number;
      isRetry?: boolean;
      examSessionId?: string;
    }) => {
      const isCorrect =
        question.correctAnswer === '*'
          ? true
          : selectedOption.toUpperCase() === question.correctAnswer.toUpperCase();

      const now = Date.now();
      const attemptRecord: AttemptRecord = {
        questionId: question.id,
        chapterId: question.chapterId,
        subChapterId: question.subChapterId,
        selectedOption: selectedOption.toUpperCase(),
        isCorrect,
        mode,
        timeSpentSec: Math.max(1, Math.round(timeSpentSec)),
        timestamp: now,
        dateKey: getTodayKey(),
        examSessionId,
      };

      const existing = await db.questionStates.get(question.id);
      const prevBox = existing?.masteryBox ?? 0;
      const nextBox = isCorrect ? Math.min(4, prevBox + 1) : 0;
      const nextReviewAt = isCorrect
        ? now + LEITNER_INTERVAL_DAYS[nextBox] * 86400000
        : now; // Incorrect questions are due for immediate spaced revision!

      const updatedState: QuestionState = existing
        ? {
            ...existing,
            lastSelectedOption: selectedOption.toUpperCase(),
            latestCorrect: isCorrect,
            everIncorrect: existing.everIncorrect || !isCorrect,
            attemptCount: existing.attemptCount + 1,
            retryCount: isRetry ? existing.retryCount + 1 : existing.retryCount,
            correctCount: existing.correctCount + (isCorrect ? 1 : 0),
            incorrectCount: existing.incorrectCount + (isCorrect ? 0 : 1),
            lastAttemptedAt: now,
            masteryBox: nextBox,
            nextReviewAt,
          }
        : {
            questionId: question.id,
            chapterId: question.chapterId,
            subChapterId: question.subChapterId,
            lastSelectedOption: selectedOption.toUpperCase(),
            latestCorrect: isCorrect,
            everIncorrect: !isCorrect,
            attemptCount: 1,
            retryCount: isRetry ? 1 : 0,
            correctCount: isCorrect ? 1 : 0,
            incorrectCount: isCorrect ? 0 : 1,
            isBookmarked: false,
            needsRevision: false,
            lastAttemptedAt: now,
            masteryBox: nextBox,
            nextReviewAt,
          };

      const id = await db.attempts.add(attemptRecord);
      await db.questionStates.put(updatedState);

      setAttempts((prev) => [...prev, { ...attemptRecord, id }]);
      setQuestionStates((prev) => {
        const next = new Map(prev);
        next.set(question.id, updatedState);
        return next;
      });

      scheduleCloudPush();
      return { isCorrect, updatedState };
    },
    [scheduleCloudPush]
  );

  const toggleBookmark = useCallback(async (question: Question) => {
    const existing = await db.questionStates.get(question.id);
    const now = Date.now();
    const updated: QuestionState = existing
      ? { ...existing, isBookmarked: !existing.isBookmarked, bookmarkUpdatedAt: now }
      : {
          questionId: question.id,
          chapterId: question.chapterId,
          subChapterId: question.subChapterId,
          lastSelectedOption: null,
          latestCorrect: null,
          everIncorrect: false,
          attemptCount: 0,
          retryCount: 0,
          correctCount: 0,
          incorrectCount: 0,
          isBookmarked: true,
          bookmarkUpdatedAt: now,
          needsRevision: false,
          revisionUpdatedAt: null,
          lastAttemptedAt: null,
        };
    await db.questionStates.put(updated);
    setQuestionStates((prev) => {
      const next = new Map(prev);
      next.set(question.id, updated);
      return next;
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const toggleNeedsRevision = useCallback(async (question: Question) => {
    const existing = await db.questionStates.get(question.id);
    const now = Date.now();
    const updated: QuestionState = existing
      ? { ...existing, needsRevision: !existing.needsRevision, revisionUpdatedAt: now }
      : {
          questionId: question.id,
          chapterId: question.chapterId,
          subChapterId: question.subChapterId,
          lastSelectedOption: null,
          latestCorrect: null,
          everIncorrect: false,
          attemptCount: 0,
          retryCount: 0,
          correctCount: 0,
          incorrectCount: 0,
          isBookmarked: false,
          bookmarkUpdatedAt: null,
          needsRevision: true,
          revisionUpdatedAt: now,
          lastAttemptedAt: null,
        };
    await db.questionStates.put(updated);
    setQuestionStates((prev) => {
      const next = new Map(prev);
      next.set(question.id, updated);
      return next;
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const saveQuestionNote = useCallback(async (question: Question, note: string) => {
    const existing = await db.questionStates.get(question.id);
    const now = Date.now();
    const updated: QuestionState = existing
      ? { ...existing, note, noteUpdatedAt: now }
      : {
          questionId: question.id,
          chapterId: question.chapterId,
          subChapterId: question.subChapterId,
          lastSelectedOption: null,
          latestCorrect: null,
          everIncorrect: false,
          attemptCount: 0,
          retryCount: 0,
          correctCount: 0,
          incorrectCount: 0,
          isBookmarked: false,
          needsRevision: false,
          lastAttemptedAt: null,
          note,
          noteUpdatedAt: now,
        };
    await db.questionStates.put(updated);
    setQuestionStates((prev) => {
      const next = new Map(prev);
      next.set(question.id, updated);
      return next;
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const saveExamSession = useCallback(async (session: ExamSession) => {
    await db.examSessions.put(session);
    setExamSessions((prev) => {
      const filtered = prev.filter((s) => s.id !== session.id);
      return [session, ...filtered].sort((a, b) => b.startedAt - a.startedAt);
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const deleteExamSession = useCallback(async (sessionId: string) => {
    await db.examSessions.delete(sessionId);
    setExamSessions((prev) => prev.filter((s) => s.id !== sessionId));
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const updateTheme = useCallback(async (theme: 'light' | 'dark') => {
    setSettings((prev) => {
      const next = { ...prev, theme };
      db.settings.put(next);
      return next;
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const updateDailyGoal = useCallback(async (dailyGoal: number) => {
    const clamped = Math.max(5, Math.min(500, dailyGoal));
    setSettings((prev) => {
      const next = { ...prev, dailyGoal: clamped };
      db.settings.put(next);
      return next;
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const updateLanguageDisplay = useCallback(async (languageDisplay: LanguageDisplayMode) => {
    setSettings((prev) => {
      const next = { ...prev, languageDisplay };
      db.settings.put(next);
      return next;
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const updateFontSize = useCallback(async (fontSize: FontSizeMode) => {
    setSettings((prev) => {
      const next = { ...prev, fontSize };
      db.settings.put(next);
      return next;
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const updateAutoAdvance = useCallback(async (autoAdvance: boolean) => {
    setSettings((prev) => {
      const next = { ...prev, autoAdvance };
      db.settings.put(next);
      return next;
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const saveLastPracticeSession = useCallback(async (lastPracticeSession: LastPracticeSession | null) => {
    setSettings((prev) => {
      const next = { ...prev, lastPracticeSession };
      db.settings.put(next);
      return next;
    });
    scheduleCloudPush();
  }, [scheduleCloudPush]);

  const resetAllProgress = useCallback(async () => {
    await db.transaction('rw', [db.attempts, db.questionStates, db.examSessions, db.settings], async () => {
      await db.attempts.clear();
      await db.questionStates.clear();
      await db.examSessions.clear();
      await db.settings.put({ ...settings, lastPracticeSession: null });
    });
    setAttempts([]);
    setQuestionStates(new Map());
    setExamSessions([]);
    setSettings((prev) => ({ ...prev, lastPracticeSession: null }));
    scheduleCloudPush();
  }, [settings, scheduleCloudPush]);

  const handleExternalMutation = useCallback(() => {
    refreshExternalAttemptsIfChanged();
    scheduleCloudPush();
  }, [refreshExternalAttemptsIfChanged, scheduleCloudPush]);

  const value: AppContextValue = {
    loading,
    loadProgress,
    error,
    manifest,
    questions,
    questionMap,
    questionStates,
    attempts,
    examSessions,
    settings,
    globalStats,
    chapterStats,
    subChapterStats,
    dailyActivity,
    weakChapters,
    pdfModalPage,
    openPdfPage: (p) => setPdfModalPage(p),
    closePdfPage: () => setPdfModalPage(null),
    cloudSyncStatus,
    lastSyncedAt,
    syncNow,
    notifyExternalMutation: handleExternalMutation,
    onCloudRefreshSubscribe,
    recordAttempt,
    toggleBookmark,
    toggleNeedsRevision,
    saveQuestionNote,
    saveExamSession,
    deleteExamSession,
    updateTheme,
    updateDailyGoal,
    updateLanguageDisplay,
    updateFontSize,
    updateAutoAdvance,
    saveLastPracticeSession,
    reloadAllData: loadFromDb,
    resetAllProgress,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
