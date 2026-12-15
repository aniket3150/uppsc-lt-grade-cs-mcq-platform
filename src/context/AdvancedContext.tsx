import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  db,
  getOrCreateAdvSettings,
  getTodayKey,
  hydrateAdvancedBankFromBundle,
} from '../db/database';
import { useApp } from './AppContext';
import type {
  AdvancedBankManifest,
  AdvancedQuestion,
  AdvAttemptRecord,
  AdvLastPractice,
  AdvMockSession,
  AdvQuestionState,
  AdvUserSettings,
} from '../types/advanced';

export interface AdvChapterStats {
  chapterId: string;
  chapterName: string;
  shortName: string;
  total: number;
  attempted: number;
  unattempted: number;
  correct: number;
  incorrect: number;
  bookmarked: number;
  highPriorityTotal: number;
  highPriorityDone: number;
  difficultTotal: number;
  difficultDone: number;
  accuracy: number;
  completionPct: number;
}

export interface ConceptWeakness {
  conceptTag: string;
  chapterId: string;
  chapterShort: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  repeatedWrongCount: number;
  accuracy: number;
  severity: 'critical' | 'needs_work' | 'improving';
}

export interface StudyRecommendation {
  id: string;
  type: 'study_chapter' | 'revise_concept' | 'retry_questions' | 'difficult_topic' | 'take_mock';
  priority: 'high' | 'medium' | 'low';
  title: string;
  reason: string;
  actionLabel: string;
  actionUrl: string;
  metricBadge?: string;
}

export interface AdvGlobalStats {
  totalQuestions: number;
  totalChapters: number;
  attempted: number;
  unattempted: number;
  correct: number;
  incorrect: number;
  bookmarked: number;
  accuracy: number;
  completionPct: number;
  dueRevisionCount: number;
  repeatedWrongCount: number;
  todayAttempts: number;
  completedMocks: number;
}

export interface WeeklyTrendPoint {
  dateKey: string;
  label: string;
  attempts: number;
  correct: number;
  incorrect: number;
  accuracy: number;
}

interface AdvancedContextValue {
  advLoading: boolean;
  advManifest: AdvancedBankManifest | null;
  advQuestions: AdvancedQuestion[];
  advQuestionMap: Map<string, AdvancedQuestion>;
  advStates: Map<string, AdvQuestionState>;
  advAttempts: AdvAttemptRecord[];
  advMockSessions: AdvMockSession[];
  advSettings: AdvUserSettings;
  advGlobalStats: AdvGlobalStats;
  advChapterStats: Map<string, AdvChapterStats>;
  strongestChapters: AdvChapterStats[];
  weakestChapters: AdvChapterStats[];
  weakConcepts: ConceptWeakness[];
  recommendations: StudyRecommendation[];
  prioritizedRevisionQueue: AdvancedQuestion[];
  weeklyTrend: WeeklyTrendPoint[];
  recordAdvAttempt: (params: {
    question: AdvancedQuestion;
    selectedOption: 'A' | 'B' | 'C' | 'D';
    mode: 'practice' | 'mock' | 'revision';
    timeSpentSec: number;
    isRetry?: boolean;
    examSessionId?: string;
  }) => Promise<{ isCorrect: boolean; updatedState: AdvQuestionState }>;
  toggleAdvBookmark: (question: AdvancedQuestion) => Promise<void>;
  toggleAdvNeedsRevision: (question: AdvancedQuestion) => Promise<void>;
  saveAdvNote: (question: AdvancedQuestion, note: string) => Promise<void>;
  saveAdvLastPractice: (lp: AdvLastPractice | null) => Promise<void>;
  saveAdvMockSession: (session: AdvMockSession) => Promise<void>;
  deleteAdvMockSession: (sessionId: string) => Promise<void>;
  reloadAdvData: () => Promise<void>;
}

const AdvancedContext = createContext<AdvancedContextValue | null>(null);

const LEITNER_DAYS = [0, 1, 3, 7, 14];

const DEFAULT_ADV_SETTINGS: AdvUserSettings = {
  id: 'default',
  lastPractice: null,
  updatedAt: 0,
};

export const AdvancedProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { notifyExternalMutation, onCloudRefreshSubscribe } = useApp();

  const [advLoading, setAdvLoading] = useState(true);
  const [advManifest, setAdvManifest] = useState<AdvancedBankManifest | null>(null);
  const [advQuestions, setAdvQuestions] = useState<AdvancedQuestion[]>([]);
  const [advStates, setAdvStates] = useState<Map<string, AdvQuestionState>>(new Map());
  const [advAttempts, setAdvAttempts] = useState<AdvAttemptRecord[]>([]);
  const [advMockSessions, setAdvMockSessions] = useState<AdvMockSession[]>([]);
  const [advSettings, setAdvSettings] = useState<AdvUserSettings>(DEFAULT_ADV_SETTINGS);

  const refreshAdvProgressTables = useCallback(async () => {
    const [allStates, allAttempts, allMocks, userAdvSettings] = await Promise.all([
      db.advQuestionStates.toArray(),
      db.advAttempts.toArray(),
      db.advExamSessions.orderBy('startedAt').reverse().toArray(),
      getOrCreateAdvSettings(),
    ]);
    const stMap = new Map<string, AdvQuestionState>();
    for (const st of allStates) stMap.set(st.questionId, st);
    setAdvStates(stMap);
    setAdvAttempts(allAttempts);
    setAdvMockSessions(allMocks);
    setAdvSettings(userAdvSettings);
  }, []);

  const loadAdvFromDb = useCallback(async () => {
    try {
      setAdvLoading(true);
      const manifest = await hydrateAdvancedBankFromBundle();
      const [allQs] = await Promise.all([db.advQuestions.toArray(), refreshAdvProgressTables()]);
      allQs.sort((a, b) => {
        if (a.chapterId !== b.chapterId) return a.chapterId.localeCompare(b.chapterId);
        return a.questionNumber - b.questionNumber;
      });
      setAdvManifest(manifest);
      setAdvQuestions(allQs);
    } finally {
      setAdvLoading(false);
    }
  }, [refreshAdvProgressTables]);

  useEffect(() => {
    loadAdvFromDb();
  }, [loadAdvFromDb]);

  // Re-read Advanced Bank progress tables automatically whenever cloud sync pulls edits from another device!
  useEffect(() => {
    return onCloudRefreshSubscribe(() => {
      refreshAdvProgressTables();
    });
  }, [onCloudRefreshSubscribe, refreshAdvProgressTables]);

  const advQuestionMap = useMemo(() => {
    const m = new Map<string, AdvancedQuestion>();
    for (const q of advQuestions) m.set(q.id, q);
    return m;
  }, [advQuestions]);

  const {
    advGlobalStats,
    advChapterStats,
    strongestChapters,
    weakestChapters,
    weakConcepts,
    recommendations,
    prioritizedRevisionQueue,
    weeklyTrend,
  } = useMemo(() => {
    const chMap = new Map<string, AdvChapterStats>();
    const chShortMap = new Map<string, string>();
    if (advManifest) {
      for (const ch of advManifest.chapters) {
        chShortMap.set(ch.id, ch.shortName);
        chMap.set(ch.id, {
          chapterId: ch.id,
          chapterName: ch.name,
          shortName: ch.shortName,
          total: 0,
          attempted: 0,
          unattempted: 0,
          correct: 0,
          incorrect: 0,
          bookmarked: 0,
          highPriorityTotal: 0,
          highPriorityDone: 0,
          difficultTotal: 0,
          difficultDone: 0,
          accuracy: 0,
          completionPct: 0,
        });
      }
    }

    const conceptAgg = new Map<
      string,
      {
        conceptTag: string;
        chapterId: string;
        totalQuestions: number;
        attempted: number;
        correct: number;
        incorrect: number;
        repeatedWrongCount: number;
      }
    >();

    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    let bookmarked = 0;
    let dueRevisionCount = 0;
    let repeatedWrongCount = 0;
    const nowTs = Date.now();

    for (const q of advQuestions) {
      const ch = chMap.get(q.chapterId);
      if (ch) {
        ch.total++;
        if (q.priority === 'High') ch.highPriorityTotal++;
        if (q.difficulty === 'Difficult') ch.difficultTotal++;
      }

      const cKey = `${q.chapterId}::${q.conceptTag}`;
      let cRec = conceptAgg.get(cKey);
      if (!cRec) {
        cRec = {
          conceptTag: q.conceptTag,
          chapterId: q.chapterId,
          totalQuestions: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
          repeatedWrongCount: 0,
        };
        conceptAgg.set(cKey, cRec);
      }
      cRec.totalQuestions++;

      const st = advStates.get(q.id);
      if (st) {
        if (st.isBookmarked) {
          bookmarked++;
          if (ch) ch.bookmarked++;
        }
        if (st.incorrectCount >= 2) {
          repeatedWrongCount++;
          cRec.repeatedWrongCount++;
        }
        const isDue =
          st.latestCorrect === false ||
          st.needsRevision ||
          (st.nextReviewAt !== null && st.nextReviewAt <= nowTs && st.everIncorrect);
        if (isDue) dueRevisionCount++;

        if (st.attemptCount > 0 && st.latestCorrect !== null) {
          attempted++;
          cRec.attempted++;
          if (ch) {
            ch.attempted++;
            if (q.priority === 'High') ch.highPriorityDone++;
            if (q.difficulty === 'Difficult') ch.difficultDone++;
          }
          if (st.latestCorrect) {
            correct++;
            cRec.correct++;
            if (ch) ch.correct++;
          } else {
            incorrect++;
            cRec.incorrect++;
            if (ch) ch.incorrect++;
          }
        }
      }
    }

    for (const ch of chMap.values()) {
      ch.unattempted = ch.total - ch.attempted;
      ch.accuracy = ch.attempted > 0 ? Math.round((ch.correct / ch.attempted) * 100) : 0;
      ch.completionPct = ch.total > 0 ? Math.round((ch.attempted / ch.total) * 100) : 0;
    }

    const attemptedChapters = [...chMap.values()].filter((c) => c.attempted > 0);
    const strongest = [...attemptedChapters].sort((a, b) => b.accuracy - a.accuracy || b.attempted - a.attempted);
    const weakest = [...attemptedChapters].sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);

    // Concept weakness detection
    const weakConceptList: ConceptWeakness[] = [];
    for (const c of conceptAgg.values()) {
      if (c.attempted === 0) continue;
      const acc = Math.round((c.correct / c.attempted) * 100);
      if (acc < 75 || c.incorrect >= 1) {
        weakConceptList.push({
          ...c,
          chapterShort: chShortMap.get(c.chapterId) || `Ch ${c.chapterId}`,
          accuracy: acc,
          severity: acc < 50 || c.repeatedWrongCount >= 2 ? 'critical' : acc < 75 ? 'needs_work' : 'improving',
        });
      }
    }
    weakConceptList.sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);

    // Weekly trend (last 7 days)
    const todayKey = getTodayKey();
    const byDate = new Map<string, { attempts: number; correct: number; incorrect: number }>();
    for (const a of advAttempts) {
      const rec = byDate.get(a.dateKey) || { attempts: 0, correct: 0, incorrect: 0 };
      rec.attempts++;
      if (a.isCorrect) rec.correct++;
      else rec.incorrect++;
      byDate.set(a.dateKey, rec);
    }
    const weekly: WeeklyTrendPoint[] = [];
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const dt = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
      const rec = byDate.get(key) || { attempts: 0, correct: 0, incorrect: 0 };
      weekly.push({
        dateKey: key,
        label: dt.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric' }),
        attempts: rec.attempts,
        correct: rec.correct,
        incorrect: rec.incorrect,
        accuracy: rec.attempts > 0 ? Math.round((rec.correct / rec.attempts) * 100) : 0,
      });
    }

    // Prioritized Spaced-Repetition Queue:
    // Priority 1: Repeatedly incorrect (>=2 misses)
    // Priority 2: Weak concept / currently incorrect
    // Priority 3: Bookmarked / flagged for revision
    // Priority 4: High-priority exam topics due for review
    const weakConceptSet = new Set(weakConceptList.filter((w) => w.severity !== 'improving').map((w) => w.conceptTag));
    const scoredRevision: Array<{ q: AdvancedQuestion; score: number }> = [];
    for (const q of advQuestions) {
      const st = advStates.get(q.id);
      if (!st) continue;
      let score = 0;
      if (st.incorrectCount >= 2) score += 100 + st.incorrectCount * 15;
      if (st.latestCorrect === false) score += 60;
      if (weakConceptSet.has(q.conceptTag)) score += 35;
      if (st.isBookmarked) score += 25;
      if (st.needsRevision) score += 30;
      if (st.nextReviewAt !== null && st.nextReviewAt <= nowTs && st.everIncorrect) score += 20;
      if (score > 0 && q.priority === 'High') score += 10;
      if (score > 0) scoredRevision.push({ q, score });
    }
    scoredRevision.sort((a, b) => b.score - a.score);
    const revQueue = scoredRevision.map((x) => x.q);

    // Personalized AI Study Recommendation Engine (100% data-driven from actual performance!)
    const recs: StudyRecommendation[] = [];
    const completedMocks = advMockSessions.filter((s) => s.status === 'completed');

    // 1. Weakest chapter recommendation
    const criticalCh = weakest.find((c) => c.accuracy < 70 && c.attempted >= 3);
    if (criticalCh) {
      recs.push({
        id: 'rec-weak-ch',
        type: 'study_chapter',
        priority: 'high',
        title: `Focus Today: Ch ${criticalCh.chapterId} — ${criticalCh.shortName}`,
        reason: `Your accuracy in ${criticalCh.shortName} is ${criticalCh.accuracy}% (${criticalCh.incorrect} mistakes out of ${criticalCh.attempted} tried). Reviewing missed concepts here gives the highest immediate score gain for Bihar TRE 4.0.`,
        actionLabel: 'Revise Incorrect Qs',
        actionUrl: `/advanced-bank/practice/${criticalCh.chapterId}?filter=incorrect`,
        metricBadge: `${criticalCh.accuracy}% Accuracy`,
      });
    } else {
      // Pick highest-weightage Bihar TRE 4.0 unstarted or least-completed chapter (Ch 14 Python, Ch 07 DBMS, Ch 08 Networks, Ch 03 DSA, Ch 06 OS)
      const treOrder = ['14', '07', '08', '03', '06', '01', '02', '04', '05', '09', '10', '12', '11', '13'];
      const nextChId =
        treOrder.find((id) => (chMap.get(id)?.completionPct || 0) < 100) || '14';
      const nextCh = chMap.get(nextChId);
      if (nextCh) {
        recs.push({
          id: 'rec-next-ch',
          type: 'study_chapter',
          priority: 'high',
          title: `Study Today: Ch ${nextCh.chapterId} — ${nextCh.shortName}`,
          reason:
            nextCh.attempted === 0
              ? `High-weightage Bihar TRE 4.0 Class 11–12 chapter with ${nextCh.highPriorityTotal} high-priority questions waiting. Starting with High-Priority questions builds exam readiness fastest.`
              : `You've completed ${nextCh.completionPct}% (${nextCh.attempted}/${nextCh.total}) with ${nextCh.accuracy}% accuracy. Keep momentum on the remaining ${nextCh.unattempted} questions.`,
          actionLabel: 'Practice High Priority',
          actionUrl: `/advanced-bank/practice/${nextCh.chapterId}?filter=high_priority`,
          metricBadge: `${nextCh.completionPct}% Done`,
        });
      }
    }

    // 2. Weak concept recommendation
    const topWeakConcept = weakConceptList[0];
    if (topWeakConcept) {
      recs.push({
        id: 'rec-weak-concept',
        type: 'revise_concept',
        priority: 'high',
        title: `Concept Gap: ${topWeakConcept.conceptTag}`,
        reason: `You answered ${topWeakConcept.incorrect} of ${topWeakConcept.attempted} questions incorrectly on "${topWeakConcept.conceptTag}" in ${topWeakConcept.chapterShort}. Review the concept summaries & worked examples to lock it in.`,
        actionLabel: 'Practice This Chapter',
        actionUrl: `/advanced-bank/practice/${topWeakConcept.chapterId}?filter=incorrect`,
        metricBadge: `${topWeakConcept.accuracy}% Acc`,
      });
    }

    // 3. Repeatedly wrong / Spaced Repetition queue recommendation
    if (revQueue.length > 0) {
      recs.push({
        id: 'rec-srs-queue',
        type: 'retry_questions',
        priority: repeatedWrongCount > 0 ? 'high' : 'medium',
        title: `Smart Revision Due: ${revQueue.length} Prioritized Questions`,
        reason:
          repeatedWrongCount > 0
            ? `${repeatedWrongCount} questions have been missed multiple times. Revising them in Smart Revision strengthens retention without altering past mock scores.`
            : `Your spaced-repetition queue has ${revQueue.length} bookmarked or missed questions ready for quick recall.`,
        actionLabel: 'Start Smart Revision',
        actionUrl: '/ai-prep?view=revision',
        metricBadge: `${revQueue.length} Due`,
      });
    }

    // 4. Difficult questions drill recommendation
    const diffTarget =
      [...chMap.values()]
        .filter((c) => c.attempted >= 5 && c.difficultDone < c.difficultTotal)
        .sort((a, b) => a.difficultDone - b.difficultDone)[0] || chMap.get('03');
    if (diffTarget) {
      recs.push({
        id: 'rec-diff-topic',
        type: 'difficult_topic',
        priority: 'medium',
        title: `Master Difficult Questions: ${diffTarget.shortName}`,
        reason: `PGT Class 11–12 merit ranks are decided by Difficult conceptual & numerical questions (${diffTarget.difficultDone}/${diffTarget.difficultTotal} solved in ${diffTarget.shortName}).`,
        actionLabel: 'Drill Difficult Qs',
        actionUrl: `/advanced-bank/practice/${diffTarget.chapterId}?filter=difficult`,
        metricBadge: `${diffTarget.difficultTotal - diffTarget.difficultDone} Left`,
      });
    }

    // 5. Mock Test readiness recommendation
    const lastMockTs = completedMocks[0]?.completedAt || 0;
    const daysSinceMock = lastMockTs ? Math.floor((nowTs - lastMockTs) / 86400000) : 999;
    recs.push({
      id: 'rec-mock-test',
      type: 'take_mock',
      priority: attempted >= 40 && daysSinceMock >= 3 ? 'high' : 'medium',
      title:
        completedMocks.length === 0
          ? 'Take Your First Bihar TRE 4.0 CS Mock Test (80 Qs)'
          : daysSinceMock >= 3
            ? 'Time for a Timed Bihar TRE 4.0 Mock Test'
            : 'Benchmark Weak Chapters with a Multi-Chapter Test',
      reason:
        completedMocks.length === 0
          ? 'Simulate the official Part III Computer Science paper (80 questions, configurable negative marking) to establish your baseline score and discover weak concepts fast.'
          : `Last mock completed ${daysSinceMock === 0 ? 'today' : `${daysSinceMock} days ago`} (latest accuracy: ${completedMocks[0]?.summary?.accuracy || 0}%). Regular timed tests improve speed under OMR exam pressure.`,
      actionLabel: 'Launch TRE 4.0 Mock',
      actionUrl: '/tre-mock',
      metricBadge: `${completedMocks.length} Taken`,
    });

    const gStats: AdvGlobalStats = {
      totalQuestions: advQuestions.length,
      totalChapters: advManifest?.chapters.length || 14,
      attempted,
      unattempted: advQuestions.length - attempted,
      correct,
      incorrect,
      bookmarked,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
      completionPct: advQuestions.length > 0 ? Number(((attempted / advQuestions.length) * 100).toFixed(1)) : 0,
      dueRevisionCount,
      repeatedWrongCount,
      todayAttempts: byDate.get(todayKey)?.attempts || 0,
      completedMocks: completedMocks.length,
    };

    return {
      advGlobalStats: gStats,
      advChapterStats: chMap,
      strongestChapters: strongest,
      weakestChapters: weakest,
      weakConcepts: weakConceptList,
      recommendations: recs,
      prioritizedRevisionQueue: revQueue,
      weeklyTrend: weekly,
    };
  }, [advManifest, advQuestions, advStates, advAttempts, advMockSessions]);

  const recordAdvAttempt = useCallback(
    async ({
      question,
      selectedOption,
      mode,
      timeSpentSec,
      isRetry = false,
      examSessionId,
    }: {
      question: AdvancedQuestion;
      selectedOption: 'A' | 'B' | 'C' | 'D';
      mode: 'practice' | 'mock' | 'revision';
      timeSpentSec: number;
      isRetry?: boolean;
      examSessionId?: string;
    }) => {
      const isCorrect = selectedOption === question.correctAnswer;
      const now = Date.now();
      const rec: AdvAttemptRecord = {
        questionId: question.id,
        chapterId: question.chapterId,
        subChapter: question.subChapter,
        conceptTag: question.conceptTag,
        selectedOption,
        isCorrect,
        mode,
        timeSpentSec: Math.max(1, Math.round(timeSpentSec)),
        timestamp: now,
        dateKey: getTodayKey(),
        examSessionId,
      };

      const existing = await db.advQuestionStates.get(question.id);
      const prevBox = existing?.masteryBox ?? 0;
      const nextBox = isCorrect ? Math.min(4, prevBox + 1) : 0;
      const nextReviewAt = isCorrect ? now + LEITNER_DAYS[nextBox] * 86400000 : now;

      const updatedState: AdvQuestionState = existing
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
            masteryBox: nextBox,
            nextReviewAt,
          }
        : {
            questionId: question.id,
            chapterId: question.chapterId,
            subChapter: question.subChapter,
            conceptTag: question.conceptTag,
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
            masteryBox: nextBox,
            nextReviewAt,
          };

      const id = await db.advAttempts.add(rec);
      await db.advQuestionStates.put(updatedState);

      setAdvAttempts((prev) => [...prev, { ...rec, id }]);
      setAdvStates((prev) => {
        const next = new Map(prev);
        next.set(question.id, updatedState);
        return next;
      });
      notifyExternalMutation();

      return { isCorrect, updatedState };
    },
    [notifyExternalMutation]
  );

  const toggleAdvBookmark = useCallback(
    async (question: AdvancedQuestion) => {
      const existing = await db.advQuestionStates.get(question.id);
      const now = Date.now();
      const updated: AdvQuestionState = existing
        ? { ...existing, isBookmarked: !existing.isBookmarked, bookmarkUpdatedAt: now }
        : {
            questionId: question.id,
            chapterId: question.chapterId,
            subChapter: question.subChapter,
            conceptTag: question.conceptTag,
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
            masteryBox: 0,
            nextReviewAt: null,
          };
      await db.advQuestionStates.put(updated);
      setAdvStates((prev) => {
        const next = new Map(prev);
        next.set(question.id, updated);
        return next;
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const toggleAdvNeedsRevision = useCallback(
    async (question: AdvancedQuestion) => {
      const existing = await db.advQuestionStates.get(question.id);
      const now = Date.now();
      const updated: AdvQuestionState = existing
        ? { ...existing, needsRevision: !existing.needsRevision, revisionUpdatedAt: now }
        : {
            questionId: question.id,
            chapterId: question.chapterId,
            subChapter: question.subChapter,
            conceptTag: question.conceptTag,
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
            masteryBox: 0,
            nextReviewAt: null,
          };
      await db.advQuestionStates.put(updated);
      setAdvStates((prev) => {
        const next = new Map(prev);
        next.set(question.id, updated);
        return next;
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const saveAdvNote = useCallback(
    async (question: AdvancedQuestion, note: string) => {
      const existing = await db.advQuestionStates.get(question.id);
      const now = Date.now();
      const updated: AdvQuestionState = existing
        ? { ...existing, note, noteUpdatedAt: now }
        : {
            questionId: question.id,
            chapterId: question.chapterId,
            subChapter: question.subChapter,
            conceptTag: question.conceptTag,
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
            masteryBox: 0,
            nextReviewAt: null,
          };
      await db.advQuestionStates.put(updated);
      setAdvStates((prev) => {
        const next = new Map(prev);
        next.set(question.id, updated);
        return next;
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const saveAdvLastPractice = useCallback(
    async (lastPractice: AdvLastPractice | null) => {
      const next: AdvUserSettings = { id: 'default', lastPractice, updatedAt: Date.now() };
      setAdvSettings(next);
      await db.advSettings.put(next);
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const saveAdvMockSession = useCallback(
    async (session: AdvMockSession) => {
      const stamped = { ...session, updatedAt: Date.now() };
      await db.advExamSessions.put(stamped);
      setAdvMockSessions((prev) => {
        const filtered = prev.filter((s) => s.id !== stamped.id);
        return [stamped, ...filtered].sort((a, b) => b.startedAt - a.startedAt);
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const deleteAdvMockSession = useCallback(
    async (sessionId: string) => {
      await db.advExamSessions.delete(sessionId);
      const curSettings = await getOrCreateAdvSettings();
      const deletedSet = new Set(curSettings.deletedMockIds || []);
      deletedSet.add(sessionId);
      const nextSettings: AdvUserSettings = {
        ...curSettings,
        deletedMockIds: [...deletedSet],
        updatedAt: Date.now(),
      };
      await db.advSettings.put(nextSettings);
      setAdvSettings(nextSettings);
      setAdvMockSessions((prev) => prev.filter((s) => s.id !== sessionId));
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  return (
    <AdvancedContext.Provider
      value={{
        advLoading,
        advManifest,
        advQuestions,
        advQuestionMap,
        advStates,
        advAttempts,
        advMockSessions,
        advSettings,
        advGlobalStats,
        advChapterStats,
        strongestChapters,
        weakestChapters,
        weakConcepts,
        recommendations,
        prioritizedRevisionQueue,
        weeklyTrend,
        recordAdvAttempt,
        toggleAdvBookmark,
        toggleAdvNeedsRevision,
        saveAdvNote,
        saveAdvLastPractice,
        saveAdvMockSession,
        deleteAdvMockSession,
        reloadAdvData: loadAdvFromDb,
      }}
    >
      {children}
    </AdvancedContext.Provider>
  );
};

export function useAdvanced() {
  const ctx = useContext(AdvancedContext);
  if (!ctx) throw new Error('useAdvanced must be used within AdvancedProvider');
  return ctx;
}
