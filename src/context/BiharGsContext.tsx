import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { db, getOrCreateGsSettings, getTodayKey } from '../db/database';
import { useApp } from './AppContext';
import type {
  BiharGsManifest,
  BiharGsQuestion,
  BiharGsTheoryChapter,
  GsAttemptRecord,
  GsExamTag,
  GsMockSession,
  GsPrepMode,
  GsQuestionCategory,
  GsQuestionState,
  GsSyllabusMatrix,
  GsTheoryProgress,
  GsUserSettings,
} from '../types/biharGs';

export interface GsTrackStats {
  attempted: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  pyqSolved: number;
  newMcqSolved: number;
  bookmarked: number;
}

export type GsMasteryLevel = 'weak' | 'moderate' | 'strong' | 'not_started';

export interface GsSubchapterProgress {
  subjectId: string;
  subjectTitleHi: string;
  subjectShortName: string;
  subchapter: string;
  shortLabel: string;
  totalQuestions: number;
  pyqCount: number;
  newMcqCount: number;
  attempted: number;
  remaining: number;
  correct: number;
  incorrect: number;
  everIncorrect: number;
  accuracy: number;
  completionPct: number;
  pyqSolved: number;
  pyqRemaining: number;
  newMcqSolved: number;
  newMcqRemaining: number;
  bookmarked: number;
  status: GsMasteryLevel;
}

export interface GsSubjectProgress {
  subjectId: string;
  subjectNumber: number;
  titleHi: string;
  titleEn: string;
  shortName: string;
  totalQuestions: number;
  pyqCount: number;
  newMcqCount: number;
  attempted: number;
  remaining: number;
  completionPct: number;
  pyqSolved: number;
  pyqRemaining: number;
  pyqCorrect: number;
  pyqIncorrect: number;
  pyqAccuracy: number;
  newMcqSolved: number;
  newMcqRemaining: number;
  newMcqCorrect: number;
  newMcqIncorrect: number;
  newMcqAccuracy: number;
  correct: number;
  incorrect: number;
  everIncorrect: number;
  accuracy: number;
  bookmarked: number;
  theorySections: number;
  theoryCompleted: number;
  theoryRemaining: number;
  theoryPct: number;
  mockTestsTaken: number;
  mockQuestionsAnswered: number;
  status: GsMasteryLevel;
  subchapters: GsSubchapterProgress[];
  weakSubchapters: GsSubchapterProgress[];
  moderateSubchapters: GsSubchapterProgress[];
  strongSubchapters: GsSubchapterProgress[];
  pendingSubchapters: GsSubchapterProgress[];
}

interface BiharGsContextValue {
  gsLoading: boolean;
  gsManifest: BiharGsManifest | null;
  syllabusMatrix: GsSyllabusMatrix | null;
  prepMode: GsPrepMode;
  setPrepMode: (mode: GsPrepMode) => Promise<void>;
  gsStates: Map<string, GsQuestionState>;
  gsAttempts: GsAttemptRecord[];
  gsTheoryProgress: Map<string, GsTheoryProgress>;
  gsMockSessions: GsMockSession[];
  gsSettings: GsUserSettings;
  trackStats: Record<'all' | 'common' | 'tre' | 'aedo', GsTrackStats>;
  subjectProgressMap: Map<string, GsSubjectProgress>;
  weakSubjects: GsSubjectProgress[];
  strongSubjects: GsSubjectProgress[];
  allWeakSubchapters: GsSubchapterProgress[];
  allModerateSubchapters: GsSubchapterProgress[];
  allStrongSubchapters: GsSubchapterProgress[];
  allPendingSubchapters: GsSubchapterProgress[];
  loadSubjectTheory: (subjectId: string) => Promise<BiharGsTheoryChapter | null>;
  loadSubjectQuestions: (subjectId: string) => Promise<BiharGsQuestion[]>;
  loadMultipleSubjectsQuestions: (subjectIds: string[]) => Promise<BiharGsQuestion[]>;
  recordGsAttempt: (params: {
    question: BiharGsQuestion;
    selectedOption: 'A' | 'B' | 'C' | 'D';
    mode: 'practice' | 'mock' | 'revision';
    timeSpentSec: number;
    isRetry?: boolean;
    examSessionId?: string;
  }) => Promise<{ isCorrect: boolean; updatedState: GsQuestionState }>;
  toggleGsBookmark: (question: BiharGsQuestion) => Promise<void>;
  toggleGsNeedsRevision: (question: BiharGsQuestion) => Promise<void>;
  saveGsNote: (question: BiharGsQuestion, note: string) => Promise<void>;
  toggleGsTheoryCompleted: (params: { sectionId: string; subjectId: string; sectionTitle?: string }) => Promise<void>;
  toggleGsTheoryBookmarked: (params: { sectionId: string; subjectId: string }) => Promise<void>;
  saveGsMockSession: (session: GsMockSession) => Promise<void>;
  deleteGsMockSession: (sessionId: string) => Promise<void>;
}

const BiharGsContext = createContext<BiharGsContextValue | null>(null);

const PYQ_SET = new Set<GsQuestionCategory>(['ACTUAL_PYQ', 'ADAPTED_PYQ', 'MEMORY_BASED_PYQ']);

const DEFAULT_GS_SETTINGS: GsUserSettings = {
  id: 'default',
  preferredPrepMode: 'all',
  lastPractice: null,
  lastTheoryRead: null,
  deletedGsMockIds: [],
  updatedAt: 0,
};

function matchesTrack(tags: GsExamTag[], track: GsPrepMode): boolean {
  if (track === 'all') return true;
  if (track === 'common') return tags.includes('COMMON – BOTH');
  if (track === 'tre') return tags.includes('TRE 4.0') || tags.includes('COMMON – BOTH');
  if (track === 'aedo') return tags.includes('AEDO PRE') || tags.includes('COMMON – BOTH');
  return true;
}

export const BiharGsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { notifyExternalMutation, onCloudRefreshSubscribe } = useApp();

  const [gsLoading, setGsLoading] = useState(true);
  const [gsManifest, setGsManifest] = useState<BiharGsManifest | null>(null);
  const [syllabusMatrix, setSyllabusMatrix] = useState<GsSyllabusMatrix | null>(null);
  const [gsStates, setGsStates] = useState<Map<string, GsQuestionState>>(new Map());
  const [gsAttempts, setGsAttempts] = useState<GsAttemptRecord[]>([]);
  const [gsTheoryProgress, setGsTheoryProgress] = useState<Map<string, GsTheoryProgress>>(new Map());
  const [gsMockSessions, setGsMockSessions] = useState<GsMockSession[]>([]);
  const [gsSettings, setGsSettings] = useState<GsUserSettings>(DEFAULT_GS_SETTINGS);

  const theoryCacheRef = useRef<Map<string, BiharGsTheoryChapter>>(new Map());
  const questionsCacheRef = useRef<Map<string, BiharGsQuestion[]>>(new Map());

  const refreshLocalTables = useCallback(async () => {
    const [allStates, allAttempts, allTheoryProg, allMocks, settings] = await Promise.all([
      db.gsQuestionStates.toArray(),
      db.gsAttempts.toArray(),
      db.gsTheoryProgress.toArray(),
      db.gsExamSessions.orderBy('startedAt').reverse().toArray(),
      getOrCreateGsSettings(),
    ]);
    const stMap = new Map<string, GsQuestionState>();
    for (const s of allStates) stMap.set(s.questionId, s);
    const thMap = new Map<string, GsTheoryProgress>();
    for (const t of allTheoryProg) thMap.set(t.sectionId, t);

    setGsStates(stMap);
    setGsAttempts(allAttempts);
    setGsTheoryProgress(thMap);
    setGsMockSessions(allMocks);
    setGsSettings(settings);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setGsLoading(true);
        const [mRes, sRes] = await Promise.all([
          fetch('/data/bihar-gs/manifest.json').catch(() => null),
          fetch('/data/bihar-gs/syllabus-matrix.json').catch(() => null),
          refreshLocalTables(),
        ]);
        if (mounted && mRes && mRes.ok) {
          setGsManifest((await mRes.json()) as BiharGsManifest);
        }
        if (mounted && sRes && sRes.ok) {
          setSyllabusMatrix((await sRes.json()) as GsSyllabusMatrix);
        }
      } finally {
        if (mounted) setGsLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [refreshLocalTables]);

  useEffect(() => {
    return onCloudRefreshSubscribe(() => {
      refreshLocalTables();
    });
  }, [onCloudRefreshSubscribe, refreshLocalTables]);

  const setPrepMode = useCallback(
    async (mode: GsPrepMode) => {
      const cur = await getOrCreateGsSettings();
      const next: GsUserSettings = { ...cur, preferredPrepMode: mode, updatedAt: Date.now() };
      setGsSettings(next);
      await db.gsSettings.put(next);
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const loadSubjectTheory = useCallback(async (subjectId: string): Promise<BiharGsTheoryChapter | null> => {
    const cached = theoryCacheRef.current.get(subjectId);
    if (cached) return cached;
    try {
      const res = await fetch(`/data/bihar-gs/theory/${subjectId}.json`);
      if (!res.ok) return null;
      const data = (await res.json()) as BiharGsTheoryChapter;
      theoryCacheRef.current.set(subjectId, data);
      return data;
    } catch {
      return null;
    }
  }, []);

  const loadSubjectQuestions = useCallback(async (subjectId: string): Promise<BiharGsQuestion[]> => {
    const cached = questionsCacheRef.current.get(subjectId);
    if (cached) return cached;
    try {
      const res = await fetch(`/data/bihar-gs/questions/${subjectId}.json`);
      if (!res.ok) return [];
      const data = (await res.json()) as BiharGsQuestion[];
      questionsCacheRef.current.set(subjectId, data);
      return data;
    } catch {
      return [];
    }
  }, []);

  const loadMultipleSubjectsQuestions = useCallback(
    async (subjectIds: string[]): Promise<BiharGsQuestion[]> => {
      const arrays = await Promise.all(subjectIds.map((id) => loadSubjectQuestions(id)));
      return arrays.flat();
    },
    [loadSubjectQuestions]
  );

  const recordGsAttempt = useCallback(
    async ({
      question,
      selectedOption,
      mode,
      timeSpentSec,
      isRetry = false,
      examSessionId,
    }: {
      question: BiharGsQuestion;
      selectedOption: 'A' | 'B' | 'C' | 'D';
      mode: 'practice' | 'mock' | 'revision';
      timeSpentSec: number;
      isRetry?: boolean;
      examSessionId?: string;
    }) => {
      const isCorrect = selectedOption === question.correct_answer;
      const now = Date.now();
      const rec: GsAttemptRecord = {
        questionId: question.id,
        subjectId: question.subjectId,
        subchapter: question.subchapter,
        questionType: question.question_type,
        examTags: question.exam_tags,
        selectedOption,
        isCorrect,
        mode,
        prepTrack: gsSettings.preferredPrepMode,
        timeSpentSec: Math.max(1, Math.round(timeSpentSec)),
        timestamp: now,
        dateKey: getTodayKey(),
        examSessionId,
      };

      const existing = await db.gsQuestionStates.get(question.id);
      const updatedState: GsQuestionState = existing
        ? {
            ...existing,
            lastSelectedOption: selectedOption,
            latestCorrect: isCorrect,
            everIncorrect: existing.everIncorrect || !isCorrect,
            attemptCount: existing.attemptCount + 1,
            retryCount: isRetry ? existing.retryCount + 1 : existing.retryCount,
            correctCount: existing.correctCount + (isCorrect ? 1 : 0),
            incorrectCount: existing.incorrectCount + (isCorrect ? 0 : 1),
            lastAttemptedAt: now,
          }
        : {
            questionId: question.id,
            subjectId: question.subjectId,
            subchapter: question.subchapter,
            questionType: question.question_type,
            examTags: question.exam_tags,
            lastSelectedOption: selectedOption,
            latestCorrect: isCorrect,
            everIncorrect: !isCorrect,
            attemptCount: 1,
            retryCount: isRetry ? 1 : 0,
            correctCount: isCorrect ? 1 : 0,
            incorrectCount: isCorrect ? 0 : 1,
            isBookmarked: false,
            bookmarkUpdatedAt: null,
            needsRevision: false,
            revisionUpdatedAt: null,
            lastAttemptedAt: now,
          };

      const id = await db.gsAttempts.add(rec);
      await db.gsQuestionStates.put(updatedState);
      setGsAttempts((prev) => [...prev, { ...rec, id }]);
      setGsStates((prev) => {
        const next = new Map(prev);
        next.set(question.id, updatedState);
        return next;
      });
      notifyExternalMutation();
      return { isCorrect, updatedState };
    },
    [gsSettings.preferredPrepMode, notifyExternalMutation]
  );

  const toggleGsBookmark = useCallback(
    async (question: BiharGsQuestion) => {
      const existing = await db.gsQuestionStates.get(question.id);
      const now = Date.now();
      const updated: GsQuestionState = existing
        ? { ...existing, isBookmarked: !existing.isBookmarked, bookmarkUpdatedAt: now }
        : {
            questionId: question.id,
            subjectId: question.subjectId,
            subchapter: question.subchapter,
            questionType: question.question_type,
            examTags: question.exam_tags,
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
      await db.gsQuestionStates.put(updated);
      setGsStates((prev) => {
        const next = new Map(prev);
        next.set(question.id, updated);
        return next;
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const toggleGsNeedsRevision = useCallback(
    async (question: BiharGsQuestion) => {
      const existing = await db.gsQuestionStates.get(question.id);
      const now = Date.now();
      const updated: GsQuestionState = existing
        ? { ...existing, needsRevision: !existing.needsRevision, revisionUpdatedAt: now }
        : {
            questionId: question.id,
            subjectId: question.subjectId,
            subchapter: question.subchapter,
            questionType: question.question_type,
            examTags: question.exam_tags,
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
      await db.gsQuestionStates.put(updated);
      setGsStates((prev) => {
        const next = new Map(prev);
        next.set(question.id, updated);
        return next;
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const saveGsNote = useCallback(
    async (question: BiharGsQuestion, note: string) => {
      const existing = await db.gsQuestionStates.get(question.id);
      const now = Date.now();
      const updated: GsQuestionState = existing
        ? { ...existing, note, noteUpdatedAt: now }
        : {
            questionId: question.id,
            subjectId: question.subjectId,
            subchapter: question.subchapter,
            questionType: question.question_type,
            examTags: question.exam_tags,
            lastSelectedOption: null,
            latestCorrect: null,
            everIncorrect: false,
            attemptCount: 0,
            retryCount: 0,
            correctCount: 0,
            incorrectCount: 0,
            isBookmarked: false,
            bookmarkUpdatedAt: null,
            needsRevision: false,
            revisionUpdatedAt: null,
            lastAttemptedAt: null,
            note,
            noteUpdatedAt: now,
          };
      await db.gsQuestionStates.put(updated);
      setGsStates((prev) => {
        const next = new Map(prev);
        next.set(question.id, updated);
        return next;
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const toggleGsTheoryCompleted = useCallback(
    async ({ sectionId, subjectId, sectionTitle }: { sectionId: string; subjectId: string; sectionTitle?: string }) => {
      const existing = await db.gsTheoryProgress.get(sectionId);
      const now = Date.now();
      const next: GsTheoryProgress = existing
        ? { ...existing, isCompleted: !existing.isCompleted, completedUpdatedAt: now, lastReadAt: now }
        : {
            sectionId,
            subjectId,
            isCompleted: true,
            completedUpdatedAt: now,
            isBookmarked: false,
            bookmarkUpdatedAt: null,
            lastReadAt: now,
          };
      await db.gsTheoryProgress.put(next);
      setGsTheoryProgress((prev) => {
        const m = new Map(prev);
        m.set(sectionId, next);
        return m;
      });
      if (sectionTitle) {
        const cur = await getOrCreateGsSettings();
        const updSet: GsUserSettings = {
          ...cur,
          lastTheoryRead: { subjectId, sectionId, sectionTitle, updatedAt: now },
          updatedAt: now,
        };
        setGsSettings(updSet);
        await db.gsSettings.put(updSet);
      }
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const toggleGsTheoryBookmarked = useCallback(
    async ({ sectionId, subjectId }: { sectionId: string; subjectId: string }) => {
      const existing = await db.gsTheoryProgress.get(sectionId);
      const now = Date.now();
      const next: GsTheoryProgress = existing
        ? { ...existing, isBookmarked: !existing.isBookmarked, bookmarkUpdatedAt: now }
        : {
            sectionId,
            subjectId,
            isCompleted: false,
            completedUpdatedAt: null,
            isBookmarked: true,
            bookmarkUpdatedAt: now,
            lastReadAt: now,
          };
      await db.gsTheoryProgress.put(next);
      setGsTheoryProgress((prev) => {
        const m = new Map(prev);
        m.set(sectionId, next);
        return m;
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const saveGsMockSession = useCallback(
    async (session: GsMockSession) => {
      const stamped = { ...session, updatedAt: Date.now() };
      await db.gsExamSessions.put(stamped);
      setGsMockSessions((prev) => {
        const filtered = prev.filter((s) => s.id !== stamped.id);
        return [stamped, ...filtered].sort((a, b) => b.startedAt - a.startedAt);
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const deleteGsMockSession = useCallback(
    async (sessionId: string) => {
      await db.gsExamSessions.delete(sessionId);
      const cur = await getOrCreateGsSettings();
      const delSet = new Set(cur.deletedGsMockIds || []);
      delSet.add(sessionId);
      const nextSet: GsUserSettings = { ...cur, deletedGsMockIds: [...delSet], updatedAt: Date.now() };
      await db.gsSettings.put(nextSet);
      setGsSettings(nextSet);
      setGsMockSessions((prev) => prev.filter((s) => s.id !== sessionId));
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

function classifyMastery(attempted: number, accuracy: number, incorrect: number): GsMasteryLevel {
  if (attempted <= 0) return 'not_started';
  if (accuracy < 60 || (incorrect >= 2 && accuracy < 75)) return 'weak';
  if (accuracy >= 80) return 'strong';
  return 'moderate';
}

function makeShortSubchapterLabel(raw: string): string {
  const noParen = raw.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
  const mainPart = noParen.split(':')[0]?.trim() || noParen;
  return mainPart.length > 34 ? `${mainPart.slice(0, 32)}…` : mainPart;
}

  const {
    trackStats,
    subjectProgressMap,
    weakSubjects,
    strongSubjects,
    allWeakSubchapters,
    allModerateSubchapters,
    allStrongSubchapters,
    allPendingSubchapters,
  } = useMemo(() => {
    const initTrack = (): GsTrackStats => ({
      attempted: 0,
      correct: 0,
      incorrect: 0,
      accuracy: 0,
      pyqSolved: 0,
      newMcqSolved: 0,
      bookmarked: 0,
    });
    const tracks: Record<'all' | 'common' | 'tre' | 'aedo', GsTrackStats> = {
      all: initTrack(),
      common: initTrack(),
      tre: initTrack(),
      aedo: initTrack(),
    };

    const subMap = new Map<string, GsSubjectProgress>();
    const scLookup = new Map<string, Map<string, GsSubchapterProgress>>();

    for (const s of gsManifest?.subjects || []) {
      const scInner = new Map<string, GsSubchapterProgress>();
      const breakdown =
        s.subchapterBreakdown && s.subchapterBreakdown.length > 0
          ? s.subchapterBreakdown
          : (s.subchapters || []).map((name) => ({
              subchapter: name,
              totalQuestions: 0,
              pyqCount: 0,
              actualPyqCount: 0,
              newMcqCount: 0,
              basicCount: 0,
              moderateCount: 0,
              advancedCount: 0,
            }));

      for (const b of breakdown) {
        scInner.set(b.subchapter, {
          subjectId: s.subjectId,
          subjectTitleHi: s.titleHi,
          subjectShortName: s.shortName,
          subchapter: b.subchapter,
          shortLabel: makeShortSubchapterLabel(b.subchapter),
          totalQuestions: b.totalQuestions,
          pyqCount: b.pyqCount,
          newMcqCount: b.newMcqCount,
          attempted: 0,
          remaining: b.totalQuestions,
          correct: 0,
          incorrect: 0,
          everIncorrect: 0,
          accuracy: 0,
          completionPct: 0,
          pyqSolved: 0,
          pyqRemaining: b.pyqCount,
          newMcqSolved: 0,
          newMcqRemaining: b.newMcqCount,
          bookmarked: 0,
          status: 'not_started',
        });
      }
      scLookup.set(s.subjectId, scInner);

      subMap.set(s.subjectId, {
        subjectId: s.subjectId,
        subjectNumber: s.subjectNumber,
        titleHi: s.titleHi,
        titleEn: s.titleEn,
        shortName: s.shortName,
        totalQuestions: s.totalQuestions,
        pyqCount: s.pyqCount,
        newMcqCount: s.newMcqCount,
        attempted: 0,
        remaining: s.totalQuestions,
        completionPct: 0,
        pyqSolved: 0,
        pyqRemaining: s.pyqCount,
        pyqCorrect: 0,
        pyqIncorrect: 0,
        pyqAccuracy: 0,
        newMcqSolved: 0,
        newMcqRemaining: s.newMcqCount,
        newMcqCorrect: 0,
        newMcqIncorrect: 0,
        newMcqAccuracy: 0,
        correct: 0,
        incorrect: 0,
        everIncorrect: 0,
        accuracy: 0,
        bookmarked: 0,
        theorySections: s.theorySections,
        theoryCompleted: 0,
        theoryRemaining: s.theorySections,
        theoryPct: 0,
        mockTestsTaken: 0,
        mockQuestionsAnswered: 0,
        status: 'not_started',
        subchapters: [],
        weakSubchapters: [],
        moderateSubchapters: [],
        strongSubchapters: [],
        pendingSubchapters: [],
      });
    }

    for (const st of gsStates.values()) {
      const sub = subMap.get(st.subjectId);
      const isPyq = PYQ_SET.has(st.questionType);
      const tags = st.examTags || ['COMMON – BOTH'];

      for (const trKey of ['all', 'common', 'tre', 'aedo'] as const) {
        if (!matchesTrack(tags, trKey)) continue;
        const t = tracks[trKey];
        if (st.isBookmarked) t.bookmarked++;
        if (st.attemptCount > 0 && st.latestCorrect !== null) {
          t.attempted++;
          if (st.latestCorrect) t.correct++;
          else t.incorrect++;
          if (isPyq) t.pyqSolved++;
          else t.newMcqSolved++;
        }
      }

      if (sub) {
        if (st.isBookmarked) sub.bookmarked++;
        if (st.everIncorrect) sub.everIncorrect++;

        const scInner = scLookup.get(st.subjectId);
        let sc = scInner?.get(st.subchapter);
        if (!sc && scInner && st.subchapter) {
          sc = {
            subjectId: sub.subjectId,
            subjectTitleHi: sub.titleHi,
            subjectShortName: sub.shortName,
            subchapter: st.subchapter,
            shortLabel: makeShortSubchapterLabel(st.subchapter),
            totalQuestions: 0,
            pyqCount: 0,
            newMcqCount: 0,
            attempted: 0,
            remaining: 0,
            correct: 0,
            incorrect: 0,
            everIncorrect: 0,
            accuracy: 0,
            completionPct: 0,
            pyqSolved: 0,
            pyqRemaining: 0,
            newMcqSolved: 0,
            newMcqRemaining: 0,
            bookmarked: 0,
            status: 'not_started',
          };
          scInner.set(st.subchapter, sc);
        }

        if (sc) {
          if (st.isBookmarked) sc.bookmarked++;
          if (st.everIncorrect) sc.everIncorrect++;
        }

        if (st.attemptCount > 0 && st.latestCorrect !== null) {
          sub.attempted++;
          if (st.latestCorrect) sub.correct++;
          else sub.incorrect++;

          if (isPyq) {
            sub.pyqSolved++;
            if (st.latestCorrect) sub.pyqCorrect++;
            else sub.pyqIncorrect++;
          } else {
            sub.newMcqSolved++;
            if (st.latestCorrect) sub.newMcqCorrect++;
            else sub.newMcqIncorrect++;
          }

          if (sc) {
            sc.attempted++;
            if (st.latestCorrect) sc.correct++;
            else sc.incorrect++;
            if (isPyq) sc.pyqSolved++;
            else sc.newMcqSolved++;
          }
        }
      }
    }

    for (const tp of gsTheoryProgress.values()) {
      if (tp.isCompleted) {
        const sub = subMap.get(tp.subjectId);
        if (sub) sub.theoryCompleted++;
      }
    }

    // Track Mock Test participation per subject from completed mock sessions
    for (const sess of gsMockSessions) {
      if (sess.status !== 'completed' || !sess.summary?.subjectBreakdown) continue;
      for (const item of sess.summary.subjectBreakdown) {
        const sub = subMap.get(item.subjectId);
        if (sub && item.attempted > 0) {
          sub.mockTestsTaken++;
          sub.mockQuestionsAnswered += item.attempted;
        }
      }
    }

    for (const t of Object.values(tracks)) {
      t.accuracy = t.attempted > 0 ? Math.round((t.correct / t.attempted) * 100) : 0;
    }

    const allWeakSc: GsSubchapterProgress[] = [];
    const allModSc: GsSubchapterProgress[] = [];
    const allStrongSc: GsSubchapterProgress[] = [];
    const allPendSc: GsSubchapterProgress[] = [];

    for (const sub of subMap.values()) {
      sub.remaining = Math.max(0, sub.totalQuestions - sub.attempted);
      sub.completionPct =
        sub.totalQuestions > 0 ? Math.min(100, Math.round((sub.attempted / sub.totalQuestions) * 100)) : 0;
      sub.pyqRemaining = Math.max(0, sub.pyqCount - sub.pyqSolved);
      sub.newMcqRemaining = Math.max(0, sub.newMcqCount - sub.newMcqSolved);
      sub.accuracy = sub.attempted > 0 ? Math.round((sub.correct / sub.attempted) * 100) : 0;
      sub.pyqAccuracy = sub.pyqSolved > 0 ? Math.round((sub.pyqCorrect / sub.pyqSolved) * 100) : 0;
      sub.newMcqAccuracy = sub.newMcqSolved > 0 ? Math.round((sub.newMcqCorrect / sub.newMcqSolved) * 100) : 0;
      sub.theoryRemaining = Math.max(0, sub.theorySections - sub.theoryCompleted);
      sub.theoryPct =
        sub.theorySections > 0 ? Math.min(100, Math.round((sub.theoryCompleted / sub.theorySections) * 100)) : 0;
      sub.status = classifyMastery(sub.attempted, sub.accuracy, sub.incorrect);

      const scList = [...(scLookup.get(sub.subjectId)?.values() || [])];
      for (const sc of scList) {
        sc.remaining = Math.max(0, sc.totalQuestions - sc.attempted);
        sc.pyqRemaining = Math.max(0, sc.pyqCount - sc.pyqSolved);
        sc.newMcqRemaining = Math.max(0, sc.newMcqCount - sc.newMcqSolved);
        sc.accuracy = sc.attempted > 0 ? Math.round((sc.correct / sc.attempted) * 100) : 0;
        sc.completionPct =
          sc.totalQuestions > 0 ? Math.min(100, Math.round((sc.attempted / sc.totalQuestions) * 100)) : 0;
        sc.status = classifyMastery(sc.attempted, sc.accuracy, sc.incorrect);

        if (sc.status === 'weak') {
          sub.weakSubchapters.push(sc);
          allWeakSc.push(sc);
        } else if (sc.status === 'moderate') {
          sub.moderateSubchapters.push(sc);
          allModSc.push(sc);
        } else if (sc.status === 'strong') {
          sub.strongSubchapters.push(sc);
          allStrongSc.push(sc);
        } else {
          sub.pendingSubchapters.push(sc);
          allPendSc.push(sc);
        }
      }

      sub.weakSubchapters.sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);
      sub.moderateSubchapters.sort((a, b) => a.accuracy - b.accuracy);
      sub.strongSubchapters.sort((a, b) => b.accuracy - a.accuracy || b.attempted - a.attempted);
      sub.pendingSubchapters.sort((a, b) => b.pyqCount - a.pyqCount || b.totalQuestions - a.totalQuestions);
      sub.subchapters = scList;
    }

    const weakSubs = [...subMap.values()]
      .filter((s) => s.status === 'weak' || (s.attempted > 0 && s.weakSubchapters.length > 0 && s.accuracy < 75))
      .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);

    const strongSubs = [...subMap.values()]
      .filter((s) => s.status === 'strong')
      .sort((a, b) => b.accuracy - a.accuracy || b.attempted - a.attempted);

    allWeakSc.sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);
    allModSc.sort((a, b) => a.accuracy - b.accuracy || b.remaining - a.remaining);
    allStrongSc.sort((a, b) => b.accuracy - a.accuracy || b.attempted - a.attempted);
    allPendSc.sort((a, b) => b.pyqCount - a.pyqCount || b.totalQuestions - a.totalQuestions);

    return {
      trackStats: tracks,
      subjectProgressMap: subMap,
      weakSubjects: weakSubs,
      strongSubjects: strongSubs,
      allWeakSubchapters: allWeakSc,
      allModerateSubchapters: allModSc,
      allStrongSubchapters: allStrongSc,
      allPendingSubchapters: allPendSc,
    };
  }, [gsManifest, gsStates, gsTheoryProgress, gsMockSessions]);

  return (
    <BiharGsContext.Provider
      value={{
        gsLoading,
        gsManifest,
        syllabusMatrix,
        prepMode: gsSettings.preferredPrepMode,
        setPrepMode,
        gsStates,
        gsAttempts,
        gsTheoryProgress,
        gsMockSessions,
        gsSettings,
        trackStats,
        subjectProgressMap,
        weakSubjects,
        strongSubjects,
        allWeakSubchapters,
        allModerateSubchapters,
        allStrongSubchapters,
        allPendingSubchapters,
        loadSubjectTheory,
        loadSubjectQuestions,
        loadMultipleSubjectsQuestions,
        recordGsAttempt,
        toggleGsBookmark,
        toggleGsNeedsRevision,
        saveGsNote,
        toggleGsTheoryCompleted,
        toggleGsTheoryBookmarked,
        saveGsMockSession,
        deleteGsMockSession,
      }}
    >
      {children}
    </BiharGsContext.Provider>
  );
};

export function useBiharGs() {
  const ctx = useContext(BiharGsContext);
  if (!ctx) throw new Error('useBiharGs must be used within BiharGsProvider');
  return ctx;
}
