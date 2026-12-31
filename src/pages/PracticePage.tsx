import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  BookmarkCheck,
  Flag,
  FileText,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Shuffle,
  Grid,
  X,
  AlertCircle,
  Image as ImageIcon,
  Languages,
  Keyboard,
  StickyNote,
  Save,
  Maximize2,
  Minimize2,
  Hash,
  Award,
  Sparkles,
  ArrowLeft,
  Trophy,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useMission } from '../context/MissionContext';
import { QuestionTextDisplay, ExplanationDisplay } from '../components/QuestionContent';
import type { MissionDailyPack } from '../types/mission';
import {
  BIHAR_PRESET_LABELS,
  computeBiharExamCounts,
  getBiharExamBadge,
  matchesCsExamFilter,
  type CsExamPreset,
} from '../utils/csExamFilters';
import type { FontSizeMode, LanguageDisplayMode, Question, QuestionFilterType } from '../types';

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  let s = seed;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) % 4294967296;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const FILTER_LABELS: Array<{ value: QuestionFilterType; label: string }> = [
  { value: 'all', label: 'All' },
  { value: 'unattempted', label: 'Unattempted' },
  { value: 'due_review', label: 'Due Review' },
  { value: 'incorrect', label: 'Incorrect' },
  { value: 'correct', label: 'Correct' },
  { value: 'bookmarked', label: 'Bookmarked' },
  { value: 'with_notes', label: 'With Notes' },
  { value: 'needs_revision', label: 'Needs Revision' },
  { value: 'needs_review', label: 'PDF Review' },
];

export const PracticePage: React.FC = () => {
  const { chapterId: paramChapterId } = useParams<{ chapterId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    manifest,
    questions,
    questionStates,
    attempts,
    settings,
    recordAttempt,
    toggleBookmark,
    toggleNeedsRevision,
    saveQuestionNote,
    updateLanguageDisplay,
    updateFontSize,
    saveLastPracticeSession,
    openPdfPage,
  } = useApp();
  const { todayDailyPack, getDailyPackByDate } = useMission();

  const chapterId = paramChapterId || searchParams.get('chapter') || 'all';
  const subChapterId = searchParams.get('sub') || '';
  const filter = (searchParams.get('filter') as QuestionFilterType) || 'all';
  const randomOrder = searchParams.get('random') === '1';
  const targetQId = searchParams.get('q') || '';
  const examFilter = searchParams.get('exam') || '';
  const yearFilter = searchParams.get('year') || '';
  const dailyPackDate = searchParams.get('dailyPack') || '';
  const dailyPackSlotParam = searchParams.get('slot') || '';
  const isDailyPackMode = Boolean(dailyPackDate && dailyPackSlotParam === 'cs');

  const [resolvedPack, setResolvedPack] = useState<MissionDailyPack | null>(() =>
    isDailyPackMode && todayDailyPack?.dateKey === dailyPackDate ? todayDailyPack : null
  );

  useEffect(() => {
    if (!isDailyPackMode) {
      setResolvedPack(null);
      return;
    }
    if (todayDailyPack && todayDailyPack.dateKey === dailyPackDate) {
      setResolvedPack(todayDailyPack);
      return;
    }
    let mounted = true;
    getDailyPackByDate(dailyPackDate).then((p) => {
      if (mounted && p) setResolvedPack(p);
    });
    return () => {
      mounted = false;
    };
  }, [isDailyPackMode, dailyPackDate, todayDailyPack, getDailyPackByDate]);

  const activePackSlot = isDailyPackMode ? resolvedPack?.slots.cs || null : null;

  // Track which pack questions have been answered ON dailyPackDate (or in current session)
  const dailyPackAnsweredMap = useMemo(() => {
    const map = new Map<string, { selected: string; isCorrect: boolean }>();
    if (!isDailyPackMode || !dailyPackDate) return map;
    for (const a of attempts) {
      if (a.dateKey === dailyPackDate) {
        map.set(a.questionId, { selected: a.selectedOption, isCorrect: a.isCorrect });
      }
    }
    return map;
  }, [isDailyPackMode, dailyPackDate, attempts]);

  const [shuffleSeed, setShuffleSeed] = useState<number>(() => Date.now() % 100000);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showNavGrid, setShowNavGrid] = useState<boolean>(false);
  const [showShortcuts, setShowShortcuts] = useState<boolean>(false);
  const [focusMode, setFocusMode] = useState<boolean>(false);
  const [jumpQInput, setJumpQInput] = useState<string>('');
  const [showNoteBox, setShowNoteBox] = useState<boolean>(false);
  const [noteDraft, setNoteDraft] = useState<string>('');
  const [noteSavedToast, setNoteSavedToast] = useState<boolean>(false);

  // Per-viewing session lock map so clicking an answered option NEVER re-scores until Retry is clicked
  const [sessionLocked, setSessionLocked] = useState<
    Record<string, { selected: string; isCorrect: boolean; isRetryRound: boolean }>
  >({});
  const [retryingIds, setRetryingIds] = useState<Record<string, boolean>>({});
  const questionEnteredAtRef = useRef<number>(Date.now());
  const initializedRef = useRef<string>('');

  // Immutable Frozen Session Queue:
  // Reads questionStates from a ref ONLY when scope/filter changes or questions finish loading.
  // Answering, retrying, bookmarking, or background cloud sync can NEVER shift or drop the current question!
  const questionStatesRef = useRef(questionStates);
  questionStatesRef.current = questionStates;
  const [queueEpoch, setQueueEpoch] = useState<number>(0);

  const scopeKey =
    questions.length === 0 || (isDailyPackMode && !activePackSlot)
      ? 'LOADING'
      : isDailyPackMode && activePackSlot
        ? `DAILYPACK|${dailyPackDate}|cs|${activePackSlot.questionIds.length}|${questions.length}`
        : `${chapterId}|${subChapterId}|${filter}|${randomOrder ? `r:${shuffleSeed}` : 'ord'}|${examFilter}|${yearFilter}|${questions.length}|${queueEpoch}`;

  const filteredQuestions: Question[] = useMemo(() => {
    if (questions.length === 0) return [];

    // Daily 60-Q AI Pack Mode: strictly scope to the exact 30 locked real question IDs!
    if (isDailyPackMode && activePackSlot) {
      const byId = new Map(questions.map((q) => [q.id, q]));
      return activePackSlot.questionIds
        .map((id) => byId.get(id))
        .filter((q): q is Question => Boolean(q));
    }

    const snapStates = questionStatesRef.current;

    let base = questions.filter((q) => {
      if (chapterId !== 'all' && q.chapterId !== chapterId) return false;
      if (subChapterId && q.subChapterId !== subChapterId) return false;
      if (examFilter && !matchesCsExamFilter(q, examFilter)) return false;
      if (yearFilter && q.examYear !== yearFilter) return false;
      return true;
    });

    if (filter !== 'all') {
      base = base.filter((q) => {
        const st = snapStates.get(q.id);
        switch (filter) {
          case 'unattempted':
            return !st || st.attemptCount === 0;
          case 'attempted':
            return !!st && st.attemptCount > 0;
          case 'correct':
            return !!st && st.latestCorrect === true;
          case 'incorrect':
            return !!st && st.latestCorrect === false;
          case 'bookmarked':
            return !!st && st.isBookmarked;
          case 'needs_revision':
            return !!st && st.needsRevision;
          case 'due_review':
            return (
              !!st &&
              ((st.nextReviewAt && st.nextReviewAt <= Date.now()) ||
                st.latestCorrect === false ||
                st.needsRevision)
            );
          case 'with_notes':
            return !!st && Boolean(st.note && st.note.trim().length > 0);
          case 'needs_review':
            return q.verificationStatus === 'needs_review';
          default:
            return true;
        }
      });
    }

    if (randomOrder) {
      return seededShuffle(base, shuffleSeed);
    }
    return base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeKey, questions]);

  // Set starting question index when scope changes or ?q= is provided
  useEffect(() => {
    if (scopeKey === 'LOADING') return;
    const initKey = `${scopeKey}|${targetQId}`;
    if (initializedRef.current === initKey) return;
    initializedRef.current = initKey;

    if (targetQId && filteredQuestions.length > 0) {
      const idx = filteredQuestions.findIndex((q) => q.id === targetQId);
      setCurrentIndex(idx >= 0 ? idx : 0);
    } else if (isDailyPackMode && filteredQuestions.length > 0) {
      // Jump directly to first unsolved question in today's 30-Q pack
      const firstUnsolved = filteredQuestions.findIndex((q) => !dailyPackAnsweredMap.has(q.id));
      setCurrentIndex(firstUnsolved >= 0 ? firstUnsolved : 0);
    } else {
      setCurrentIndex(0);
    }
  }, [scopeKey, targetQId, filteredQuestions, isDailyPackMode]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredQuestions.length - 1));
  const currentQ = filteredQuestions[safeIndex] || null;
  const currentQState = currentQ ? questionStates.get(currentQ.id) : undefined;

  // Determine whether current question is locked & answered
  const lockedEntry = currentQ ? sessionLocked[currentQ.id] : undefined;
  const isRetrying = currentQ ? !!retryingIds[currentQ.id] : false;
  const packDayEntry = isDailyPackMode && currentQ ? dailyPackAnsweredMap.get(currentQ.id) : undefined;
  const effectiveSelected = lockedEntry
    ? lockedEntry.selected
    : isDailyPackMode
      ? !isRetrying && packDayEntry
        ? packDayEntry.selected
        : null
      : !isRetrying && currentQState?.lastSelectedOption
        ? currentQState.lastSelectedOption
        : null;
  const isAnsweredLocked = Boolean(
    lockedEntry ||
      (isDailyPackMode
        ? !isRetrying && Boolean(packDayEntry)
        : !isRetrying && currentQState && currentQState.attemptCount > 0 && currentQState.lastSelectedOption)
  );
  const effectiveCorrect = lockedEntry
    ? lockedEntry.isCorrect
    : isDailyPackMode
      ? !isRetrying && packDayEntry
        ? packDayEntry.isCorrect
        : false
      : !isRetrying && currentQState
        ? Boolean(currentQState.latestCorrect)
        : false;

  // Live Daily Pack progress tally (syncs instantly with real DB attempts!)
  const dailyPackStats = useMemo(() => {
    if (!isDailyPackMode || !activePackSlot) return null;
    let solved = 0;
    let correct = 0;
    let incorrect = 0;
    for (const qId of activePackSlot.questionIds) {
      const sess = sessionLocked[qId];
      const dbDay = dailyPackAnsweredMap.get(qId);
      if (sess) {
        solved += 1;
        if (sess.isCorrect) correct += 1;
        else incorrect += 1;
      } else if (dbDay) {
        solved += 1;
        if (dbDay.isCorrect) correct += 1;
        else incorrect += 1;
      }
    }
    const total = activePackSlot.questionIds.length;
    const accuracy = solved > 0 ? Math.round((correct / solved) * 100) : 0;
    return {
      solved,
      correct,
      incorrect,
      total,
      accuracy,
      pct: total > 0 ? Math.min(100, Math.round((solved / total) * 100)) : 0,
      completed: total > 0 && solved >= total,
    };
  }, [isDailyPackMode, activePackSlot, sessionLocked, dailyPackAnsweredMap]);

  // Sync note editor draft whenever question changes
  useEffect(() => {
    const existingNote = currentQ ? questionStates.get(currentQ.id)?.note || '' : '';
    setNoteDraft(existingNote);
    setShowNoteBox(Boolean(existingNote.trim()));
    setNoteSavedToast(false);
  }, [currentQ?.id]);

  const handleSaveNote = async () => {
    if (!currentQ) return;
    await saveQuestionNote(currentQ, noteDraft.trim());
    setNoteSavedToast(true);
    window.setTimeout(() => setNoteSavedToast(false), 1800);
  };

  const handleJumpToBookQ = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpQInput, 10);
    if (Number.isNaN(num)) return;
    const idx = filteredQuestions.findIndex((q) => q.questionNumber === num);
    if (idx >= 0) {
      setCurrentIndex(idx);
      setJumpQInput('');
    }
  };

  // Track time spent & persist "Continue Where You Left"
  useEffect(() => {
    questionEnteredAtRef.current = Date.now();
    if (currentQ) {
      saveLastPracticeSession({
        chapterId,
        subChapterId: subChapterId || undefined,
        filter,
        questionId: currentQ.id,
        questionIndex: safeIndex,
        randomOrder,
        updatedAt: Date.now(),
      });
    }
  }, [currentQ?.id, chapterId, subChapterId, filter, safeIndex, randomOrder, saveLastPracticeSession]);

  const handleSelectOption = useCallback(
    async (optionId: string) => {
      if (!currentQ || isAnsweredLocked) return; // STRICT ANSWER LOCKING!
      const q = currentQ;
      const expectedCorrect =
        q.correctAnswer === '*' ||
        (Boolean(q.correctAnswer) && optionId.toUpperCase() === q.correctAnswer.toUpperCase());
      setSessionLocked((prev) => ({
        ...prev,
        [q.id]: { selected: optionId, isCorrect: expectedCorrect, isRetryRound: isRetrying },
      }));
      setRetryingIds((prev) => ({ ...prev, [q.id]: false }));
      const elapsedSec = Math.max(1, Math.round((Date.now() - questionEnteredAtRef.current) / 1000));
      const { isCorrect } = await recordAttempt({
        question: q,
        selectedOption: optionId,
        mode: 'practice',
        timeSpentSec: elapsedSec,
        isRetry: isRetrying,
      });
      setSessionLocked((prev) => ({
        ...prev,
        [q.id]: { selected: optionId, isCorrect, isRetryRound: isRetrying },
      }));
    },
    [currentQ, isAnsweredLocked, isRetrying, recordAttempt]
  );

  const handleRetry = useCallback(() => {
    if (!currentQ) return;
    setSessionLocked((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
    setRetryingIds((prev) => ({ ...prev, [currentQ.id]: true }));
    questionEnteredAtRef.current = Date.now();
  }, [currentQ]);

  const goPrev = useCallback(() => {
    setCurrentIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1));
  }, [filteredQuestions.length]);

  // Keyboard shortcuts for desktop practice speed
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (!currentQ) return;
      const key = e.key.toLowerCase();
      if (key === 'arrowleft') {
        e.preventDefault();
        goPrev();
      } else if (key === 'arrowright') {
        e.preventDefault();
        goNext();
      } else if (key === 'b') {
        toggleBookmark(currentQ);
      } else if (key === 'p') {
        openPdfPage(currentQ.pdfPage);
      } else if (key === 'r' && isAnsweredLocked) {
        handleRetry();
      } else if (!isAnsweredLocked) {
        const map: Record<string, string> = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', '5': 'E', a: 'A', b: 'B', c: 'C', d: 'D', e: 'E' };
        const oid = map[key];
        if (oid && currentQ.options.some((o) => o.id === oid)) {
          handleSelectOption(oid);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQ, isAnsweredLocked, goPrev, goNext, toggleBookmark, openPdfPage, handleRetry, handleSelectOption]);

  const currentChapterMeta = manifest?.chapters.find((c) => c.id === chapterId);

  // Live Bihar TRE (1.0/2.0/3.0) + Bihar STET + other exam counts for the active chapter/subchapter
  const { biharCounts, otherExamCounts } = useMemo(() => {
    const scoped = questions.filter((q) => {
      if (chapterId !== 'all' && q.chapterId !== chapterId) return false;
      if (subChapterId && q.subChapterId !== subChapterId) return false;
      return true;
    });
    const bCounts = computeBiharExamCounts(scoped);
    const others = new Map<string, number>();
    for (const q of scoped) {
      if (!q.examName || q.examName === 'BPSC' || q.examName === 'Bihar STET CS') continue;
      others.set(q.examName, (others.get(q.examName) || 0) + 1);
    }
    const sortedOthers = [...others.entries()].sort((a, b) => b[1] - a[1]);
    return { biharCounts: bCounts, otherExamCounts: sortedOthers };
  }, [questions, chapterId, subChapterId]);

  const isBiharPresetActive =
    examFilter === 'bihar_tre_stet' ||
    examFilter === 'bpsc_tre' ||
    examFilter === 'bpsc_tre_1' ||
    examFilter === 'bpsc_tre_2' ||
    examFilter === 'bpsc_tre_3' ||
    examFilter === 'bihar_stet';

  const updateExamParam = (nextExam: string) => {
    setQueueEpoch((e) => e + 1);
    const next = new URLSearchParams(searchParams);
    if (!nextExam || nextExam === 'all') next.delete('exam');
    else next.set('exam', nextExam);
    next.delete('q');
    setSearchParams(next);
  };

  const resetAllPracticeFilters = () => {
    setQueueEpoch((e) => e + 1);
    const next = new URLSearchParams();
    if (subChapterId) next.set('sub', subChapterId);
    setSearchParams(next);
  };

  const updateFilterParam = (nextFilter: QuestionFilterType) => {
    setQueueEpoch((e) => e + 1);
    const next = new URLSearchParams(searchParams);
    if (nextFilter === 'all') next.delete('filter');
    else next.set('filter', nextFilter);
    next.delete('q');
    setSearchParams(next);
  };

  const toggleRandomParam = () => {
    setQueueEpoch((e) => e + 1);
    setShuffleSeed(Date.now() % 100000);
    const next = new URLSearchParams(searchParams);
    if (randomOrder) next.delete('random');
    else next.set('random', '1');
    next.delete('q');
    setSearchParams(next);
  };

  return (
    <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto w-full min-w-0">
      {/* Daily 60-Q AI Pack Focused Header & Completion Celebration */}
      {isDailyPackMode && activePackSlot && dailyPackStats && (
        <div className="space-y-3">
          <div className="rounded-2xl p-4 bg-gradient-to-r from-[#0F1E3D] via-[#162B54] to-[#1D4ED8] text-white border border-sky-400/35 shadow-lg space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Link
                  to="/mission-tre"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold text-white transition shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Mission TRE
                </Link>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-extrabold">
                  <Sparkles className="w-3 h-3" /> Today&apos;s AI Pack • CS
                </span>
              </div>
              <span className="text-xs font-extrabold text-sky-100">
                {dailyPackStats.solved}/{dailyPackStats.total} Done ({dailyPackStats.pct}%)
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-extrabold truncate">
                {activePackSlot.subjectShortName} — Exact {dailyPackStats.total} Questions ({dailyPackDate})
              </h2>
              <span className="text-[11px] font-semibold text-sky-200">
                ✓ {dailyPackStats.correct} सही • ✗ {dailyPackStats.incorrect} गलत • Auto-Synced with Chapters
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-300 via-emerald-300 to-emerald-400 transition-all duration-500"
                style={{ width: `${Math.max(dailyPackStats.solved > 0 ? 4 : 0, dailyPackStats.pct)}%` }}
              />
            </div>
          </div>

          {dailyPackStats.completed && (
            <div className="rounded-2xl p-5 bg-gradient-to-r from-emerald-500/15 via-teal-500/12 to-sky-500/15 border-2 border-emerald-400/60 dark:border-emerald-500/50 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Trophy className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-black text-emerald-800 dark:text-emerald-200">
                    Nice! You have done the right job! ✓
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 hindi-text">
                    आपने आज के सभी <strong>{dailyPackStats.total} CS प्रश्न</strong> पूरे कर लिए ({dailyPackStats.correct} सही • {dailyPackStats.incorrect} गलत • {dailyPackStats.accuracy}% Accuracy)। ये सभी प्रश्न आपके Chapters &amp; Dashboard में Attempted के रूप में सिंक हो गए हैं!
                  </p>
                </div>
              </div>
              <Link
                to="/mission-tre"
                className="shrink-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-extrabold shadow-md transition"
              >
                <CheckCircle2 className="w-4 h-4" />
                Back to Mission (Ticked ✓)
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Top Control Bar (hidden in Focus Mode or Daily Pack focused mode) */}
      {!focusMode && !isDailyPackMode && (
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-3 sm:p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 min-w-0 max-w-full overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2">
          {/* Chapter & Subchapter selectors — full width on narrow phones so text never crushes to 50px */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 flex-1 min-w-0">
            <select
              value={chapterId}
              onChange={(e) => {
                setQueueEpoch((x) => x + 1);
                const nextCh = e.target.value;
                const keepParams = new URLSearchParams();
                if (examFilter) keepParams.set('exam', examFilter);
                if (filter !== 'all') keepParams.set('filter', filter);
                if (randomOrder) keepParams.set('random', '1');
                const qs = keepParams.toString();
                navigate(
                  nextCh === 'all'
                    ? `/practice${qs ? `?${qs}` : ''}`
                    : `/practice/${nextCh}${qs ? `?${qs}` : ''}`
                );
              }}
              className="w-full sm:w-auto sm:max-w-[260px] min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 border border-transparent focus:border-blue-500 focus:outline-none truncate cursor-pointer"
            >
              <option value="all">All 14 Chapters</option>
              {manifest?.chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.id}. {c.shortName} ({c.extractedCount})
                </option>
              ))}
            </select>

            {currentChapterMeta && currentChapterMeta.subChapters.length > 1 && (
              <select
                value={subChapterId}
                onChange={(e) => {
                  setQueueEpoch((x) => x + 1);
                  const next = new URLSearchParams(searchParams);
                  if (e.target.value) next.set('sub', e.target.value);
                  else next.delete('sub');
                  next.delete('q');
                  setSearchParams(next);
                }}
                className="w-full sm:w-auto sm:max-w-[230px] min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 border border-transparent focus:border-blue-500 focus:outline-none truncate cursor-pointer"
              >
                <option value="">All Subchapters</option>
                {currentChapterMeta.subChapters.map((sc) => (
                  <option key={sc.id} value={sc.id}>
                    ({sc.roman}) {sc.name} ({sc.questionCount})
                  </option>
                ))}
              </select>
            )}

            {/* Quick Book Q# Jump */}
            <form onSubmit={handleJumpToBookQ} className="hidden md:flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl px-2.5 min-h-[38px]">
              <Hash className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="number"
                min={1}
                placeholder="Q#"
                value={jumpQInput}
                onChange={(e) => setJumpQInput(e.target.value)}
                className="w-12 bg-transparent text-xs font-semibold focus:outline-none"
                title="Jump directly to book question number"
              />
            </form>
          </div>

          {/* Right tools */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {/* Font Size Toggle */}
            <div className="hidden sm:inline-flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-bold">
              {(['sm', 'md', 'lg'] as FontSizeMode[]).map((sz) => (
                <button
                  key={sz}
                  onClick={() => updateFontSize(sz)}
                  className={`min-h-[34px] px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    (settings.fontSize || 'md') === sz
                      ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                  title={`Font size: ${sz.toUpperCase()}`}
                >
                  {sz === 'sm' ? 'A-' : sz === 'md' ? 'A' : 'A+'}
                </button>
              ))}
            </div>

            {/* Bilingual Language Toggle */}
            <div className="inline-flex items-center rounded-xl bg-slate-100 dark:bg-slate-800 p-0.5 text-[11px] font-semibold">
              {(['both', 'en', 'hi'] as LanguageDisplayMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => updateLanguageDisplay(mode)}
                  className={`min-h-[36px] px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    settings.languageDisplay === mode
                      ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-blue-300 shadow-xs'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
                  }`}
                  title="Display language"
                >
                  {mode === 'both' ? 'EN+HI' : mode.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              onClick={toggleRandomParam}
              className={`min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl border text-xs transition cursor-pointer ${
                randomOrder
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
              title={randomOrder ? 'Random Order Active' : 'Switch to Random Practice'}
            >
              <Shuffle className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowNavGrid((v) => !v)}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                showNavGrid
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>
                {filteredQuestions.length > 0 ? `${safeIndex + 1}/${filteredQuestions.length}` : '0/0'}
              </span>
            </button>

            <button
              onClick={() => setFocusMode(true)}
              className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-blue-600 transition cursor-pointer"
              title="Distraction-free Focus Mode"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            <button
              onClick={() => setShowShortcuts((s) => !s)}
              className="hidden sm:flex min-w-[38px] min-h-[38px] items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-white transition cursor-pointer"
              title="Keyboard shortcuts"
            >
              <Keyboard className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dedicated Bihar TRE (1.0/2.0/3.0) + Bihar STET PYQ Filter Section */}
        <div className="rounded-xl bg-amber-50/75 dark:bg-amber-950/25 border border-amber-200/90 dark:border-amber-800/60 p-2.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-900 dark:text-amber-300 mr-1">
                <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                Bihar Exam PYQ:
              </span>
              <button
                type="button"
                onClick={() => updateExamParam('')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  !examFilter
                    ? 'bg-[#0F1E3D] dark:bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-blue-400'
                }`}
              >
                All Exams ({biharCounts.total})
              </button>
              <button
                type="button"
                onClick={() => updateExamParam('bihar_tre_stet')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-extrabold whitespace-nowrap transition cursor-pointer ${
                  examFilter === 'bihar_tre_stet'
                    ? 'bg-amber-500 text-slate-950 shadow-xs ring-2 ring-amber-400/60'
                    : 'bg-white dark:bg-slate-900 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 hover:bg-amber-100 dark:hover:bg-amber-950/60'
                }`}
                title="BPSC TRE 1.0, 2.0, 3.0 + Bihar STET (सभी बिहार प्रश्न एक साथ)"
              >
                ★ Bihar TRE + STET ({biharCounts.biharMix})
              </button>
              <button
                type="button"
                onClick={() => updateExamParam('bpsc_tre')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  examFilter === 'bpsc_tre'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-blue-800 dark:text-blue-200 border border-blue-200 dark:border-blue-800 hover:bg-blue-50 dark:hover:bg-blue-950/60'
                }`}
                title="केवल BPSC TRE 1.0, 2.0 और 3.0 के प्रश्न"
              >
                BPSC TRE 1/2/3 ({biharCounts.treTotal})
              </button>
              <button
                type="button"
                onClick={() => updateExamParam('bihar_stet')}
                className={`min-h-[32px] px-2.5 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                  examFilter === 'bihar_stet'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 text-indigo-800 dark:text-indigo-200 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/60'
                }`}
                title="केवल Bihar STET CS के प्रश्न"
              >
                Bihar STET ({biharCounts.stetTotal})
              </button>
            </div>

            {otherExamCounts.length > 0 && (
              <select
                value={!isBiharPresetActive && examFilter ? examFilter : ''}
                onChange={(e) => updateExamParam(e.target.value)}
                className="min-h-[32px] max-w-[190px] px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer truncate"
                aria-label="Filter by other competitive exam"
              >
                <option value="">Other Exams...</option>
                {otherExamCounts.map(([exName, cnt]) => (
                  <option key={exName} value={exName}>
                    {exName} ({cnt})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* TRE 1.0 / 2.0 / 3.0 Sub-filter pills + 1-Tap Book Q# List toggle when any Bihar PYQ filter is active */}
          {isBiharPresetActive && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-amber-200/70 dark:border-amber-800/50 text-[11px]">
              {examFilter !== 'bihar_stet' && biharCounts.treTotal > 0 && (
                <>
                  <span className="font-bold text-amber-800 dark:text-amber-300">TRE Phase:</span>
                  {(
                    [
                      ['bpsc_tre_1', 'TRE 1.0', biharCounts.tre1],
                      ['bpsc_tre_2', 'TRE 2.0', biharCounts.tre2],
                      ['bpsc_tre_3', 'TRE 3.0', biharCounts.tre3],
                    ] as Array<[CsExamPreset, string, number]>
                  )
                    .filter(([, , cnt]) => cnt > 0)
                    .map(([key, lbl, cnt]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => updateExamParam(examFilter === key ? 'bpsc_tre' : key)}
                        className={`px-2 py-0.5 rounded-md font-bold transition cursor-pointer ${
                          examFilter === key
                            ? 'bg-blue-700 text-white'
                            : 'bg-white/90 dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-amber-200 dark:border-amber-800 hover:border-blue-500'
                        }`}
                      >
                        {lbl} ({cnt})
                      </button>
                    ))}
                </>
              )}
              <button
                type="button"
                onClick={() => setShowNavGrid((v) => !v)}
                className="ml-auto inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-200/80 dark:bg-amber-900/60 hover:bg-amber-300 text-amber-950 dark:text-amber-100 font-extrabold cursor-pointer transition"
                title="इस विषय के सभी Bihar TRE / STET प्रश्नों की बुक Question Number सूची देखें"
              >
                <Grid className="w-3 h-3" />
                {showNavGrid ? 'Hide Q# List' : `View All Q# (${filteredQuestions.length})`}
              </button>
            </div>
          )}
        </div>

        {/* Filter Pills — wraps cleanly so zero horizontal clipping */}
        <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
          {FILTER_LABELS.map((f) => (
            <button
              key={f.value}
              onClick={() => updateFilterParam(f.value)}
              className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                filter === f.value
                  ? 'bg-[#0F1E3D] dark:bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {showShortcuts && (
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 flex flex-wrap gap-x-4 gap-y-1">
            <span><kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border font-mono">1-4</kbd> / <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border font-mono">A-D</kbd> Answer</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border font-mono">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border font-mono">→</kbd> Prev / Next</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border font-mono">R</kbd> Retry</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border font-mono">B</kbd> Bookmark</span>
            <span><kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border font-mono">P</kbd> View PDF Page</span>
          </div>
        )}
      </div>
      )}

      {focusMode && (
        <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
          <span className="font-semibold text-slate-600 dark:text-slate-300">
            Focus Mode • {safeIndex + 1} / {filteredQuestions.length}
          </span>
          <button
            onClick={() => setFocusMode(false)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold hover:text-blue-600 cursor-pointer"
          >
            <Minimize2 className="w-3.5 h-3.5" /> Exit Focus Mode
          </button>
        </div>
      )}

      {/* Collapsible Question Navigator Grid */}
      {showNavGrid && filteredQuestions.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Question Navigator ({filteredQuestions.length} Questions
              {examFilter
                ? ` · ${BIHAR_PRESET_LABELS[examFilter as Exclude<CsExamPreset, ''>] || examFilter}`
                : ''}
              )
            </h3>
            <button onClick={() => setShowNavGrid(false)} className="p-1 text-slate-400 hover:text-slate-700">
              <X className="w-4 h-4" />
            </button>
          </div>
          {isBiharPresetActive ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5 max-h-64 overflow-y-auto pr-1">
              {filteredQuestions.map((q, idx) => {
                const st = questionStates.get(q.id);
                const isCurr = idx === safeIndex;
                const badge = getBiharExamBadge(q);
                let color = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
                if (st?.latestCorrect === true) color = 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300';
                else if (st?.latestCorrect === false) color = 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300';

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowNavGrid(false);
                    }}
                    className={`relative px-2.5 py-2 rounded-lg text-left text-xs font-bold transition cursor-pointer flex items-center justify-between gap-1.5 ${color} ${
                      isCurr ? 'ring-2 ring-blue-600 ring-offset-1 dark:ring-offset-slate-900' : ''
                    }`}
                    title={q.examRaw || q.examName}
                  >
                    <span className="shrink-0">Q.{q.questionNumber}</span>
                    {badge && (
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold truncate ${
                          badge.kind === 'tre'
                            ? 'bg-amber-400/90 text-slate-950'
                            : 'bg-indigo-600 text-white'
                        }`}
                      >
                        {badge.shortLabel}
                      </span>
                    )}
                    {st?.isBookmarked && (
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-16 gap-1.5 max-h-56 overflow-y-auto pr-1">
              {filteredQuestions.map((q, idx) => {
                const st = questionStates.get(q.id);
                const isCurr = idx === safeIndex;
                let color = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
                if (st?.latestCorrect === true) color = 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300';
                else if (st?.latestCorrect === false) color = 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300';

                return (
                  <button
                    key={q.id}
                    onClick={() => {
                      setCurrentIndex(idx);
                      setShowNavGrid(false);
                    }}
                    className={`relative h-8 rounded-lg text-xs font-bold transition cursor-pointer ${color} ${
                      isCurr ? 'ring-2 ring-blue-600 ring-offset-1 dark:ring-offset-slate-900' : ''
                    }`}
                  >
                    {q.questionNumber}
                    {st?.isBookmarked && (
                      <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Main Question Card */}
      {!currentQ ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-10 border border-slate-200 dark:border-slate-800 text-center space-y-3">
          <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">No questions match this filter</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Try switching the status filter back to "All" or clearing the exam filter.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filter !== 'all' && (
              <button
                onClick={() => updateFilterParam('all')}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-bold transition cursor-pointer"
              >
                Show All in This Exam
              </button>
            )}
            <button
              onClick={resetAllPracticeFilters}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition cursor-pointer"
            >
              Show All Chapter Questions
            </button>
          </div>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
          >
            {/* Question Metadata Header */}
            <div className="px-3.5 sm:px-5 py-3 bg-slate-50/90 dark:bg-slate-800/60 border-b border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-[#0F1E3D] text-white font-bold">
                  Question {currentQ.questionNumber}
                </span>
                {(() => {
                  const bBadge = getBiharExamBadge(currentQ);
                  if (!bBadge) return null;
                  return (
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg font-extrabold ${
                        bBadge.kind === 'tre'
                          ? 'bg-amber-400 text-slate-950 shadow-xs'
                          : 'bg-indigo-600 text-white shadow-xs'
                      }`}
                    >
                      <Award className="w-3.5 h-3.5" />
                      {bBadge.fullLabel}
                    </span>
                  );
                })()}
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  | PDF p.{currentQ.pdfPage}
                </span>
                <span className="hidden sm:inline px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold">
                  Ch {currentQ.chapterId}: {currentQ.subChapter}
                </span>
                {currentQ.verificationStatus === 'needs_review' && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 font-semibold">
                    <AlertCircle className="w-3 h-3" /> Needs PDF Review
                  </span>
                )}
              </div>

              {/* Action buttons: Quick Prev/Next, PDF Page, Flag Revision, Bookmark — wraps cleanly on 360px phones */}
              <div className="flex flex-wrap items-center gap-1.5">
                <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
                  <button
                    onClick={goPrev}
                    disabled={safeIndex === 0}
                    className="min-w-[34px] min-h-[36px] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 transition cursor-pointer"
                    title="Previous Question (←)"
                    aria-label="Previous question"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-2 text-[11px] font-bold text-slate-500 dark:text-slate-400 border-x border-slate-200 dark:border-slate-700 select-none">
                    {safeIndex + 1}/{filteredQuestions.length}
                  </span>
                  <button
                    onClick={goNext}
                    disabled={safeIndex >= filteredQuestions.length - 1}
                    className="inline-flex items-center gap-0.5 min-h-[36px] px-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold disabled:opacity-35 transition cursor-pointer"
                    title="Next Question (→)"
                  >
                    Next <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  onClick={() => openPdfPage(currentQ.pdfPage)}
                  className="inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/70 hover:bg-blue-600 text-blue-700 dark:text-blue-300 hover:text-white text-xs font-semibold transition cursor-pointer"
                  title="Open Original PDF Page"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>PDF p.{currentQ.pdfPage}</span>
                </button>

                <button
                  onClick={() => setShowNoteBox((v) => !v)}
                  className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border transition cursor-pointer ${
                    currentQState?.note?.trim()
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-indigo-600'
                  }`}
                  title="Add / Edit Personal Study Note"
                >
                  <StickyNote className="w-4 h-4" />
                </button>

                <button
                  onClick={() => toggleNeedsRevision(currentQ)}
                  className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border transition cursor-pointer ${
                    currentQState?.needsRevision
                      ? 'bg-orange-50 dark:bg-orange-950/60 border-orange-300 dark:border-orange-700 text-orange-600 dark:text-orange-400'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-orange-600'
                  }`}
                  title={currentQState?.needsRevision ? 'Remove Revision Flag' : 'Mark for Revision'}
                  aria-label="Mark for revision"
                >
                  <Flag className="w-4 h-4" />
                </button>

                <button
                  onClick={() => toggleBookmark(currentQ)}
                  className={`min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg border transition cursor-pointer ${
                    currentQState?.isBookmarked
                      ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-700 text-amber-600 dark:text-amber-400'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 hover:text-amber-600'
                  }`}
                  title={currentQState?.isBookmarked ? 'Remove Bookmark' : 'Bookmark Question'}
                  aria-label="Bookmark question"
                >
                  {currentQState?.isBookmarked ? (
                    <BookmarkCheck className="w-4 h-4" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 sm:p-6 space-y-4 sm:space-y-5">
              {/* Exam Name & Year + Subchapter (mobile) */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="sm:hidden font-semibold text-blue-600 dark:text-blue-400">
                  Ch {currentQ.chapterId} • {currentQ.subChapter}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {currentQ.examRaw && (
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold">
                      {currentQ.examRaw}
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <Languages className="w-3 h-3" /> {currentQ.language}
                  </span>
                  {currentQState && currentQState.attemptCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      Attempts: {currentQState.attemptCount}
                      {currentQState.retryCount > 0 ? ` (${currentQState.retryCount} retries)` : ''}
                    </span>
                  )}
                </div>
              </div>

              {/* Diagram notice banner if question has embedded diagram in source PDF */}
              {currentQ.hasDiagram && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 text-xs text-amber-800 dark:text-amber-200">
                  <span className="flex items-center gap-2 font-medium">
                    <ImageIcon className="w-4 h-4 shrink-0" />
                    This question references a diagram/figure on Original PDF Page {currentQ.pdfPage}.
                  </span>
                  <button
                    onClick={() => openPdfPage(currentQ.pdfPage)}
                    className="px-3 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold transition cursor-pointer"
                  >
                    View Diagram on PDF Page {currentQ.pdfPage}
                  </button>
                </div>
              )}

              {/* Question Stem */}
              <QuestionTextDisplay
                question={currentQ}
                languageDisplay={settings.languageDisplay}
                fontSize={settings.fontSize || 'md'}
              />

              {/* Options List */}
              <div className="space-y-2.5 pt-1">
                {currentQ.options.map((opt) => {
                  const isSelected = effectiveSelected === opt.id;
                  const isCorrectOpt = currentQ.correctAnswer === opt.id || currentQ.correctAnswer === '*';

                  let cardStyle =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30';
                  let badgeStyle = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200';

                  if (isAnsweredLocked) {
                    if (isCorrectOpt) {
                      cardStyle =
                        'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-500 dark:border-emerald-500 ring-1 ring-emerald-500/30';
                      badgeStyle = 'bg-emerald-600 text-white';
                    } else if (isSelected && !isCorrectOpt) {
                      cardStyle =
                        'bg-red-50 dark:bg-red-950/45 border-red-500 dark:border-red-500 ring-1 ring-red-500/30';
                      badgeStyle = 'bg-red-600 text-white';
                    } else {
                      cardStyle = 'bg-slate-50/50 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-800 opacity-70';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.id)}
                      disabled={isAnsweredLocked}
                      className={`w-full text-left flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl border-2 transition-all ${cardStyle} ${
                        isAnsweredLocked ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${badgeStyle}`}
                      >
                        {opt.id}
                      </span>
                      <span className="flex-1 min-w-0 text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 hindi-text leading-relaxed [overflow-wrap:anywhere]">
                        {opt.text}
                      </span>
                      {isAnsweredLocked && isCorrectOpt && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      {isAnsweredLocked && isSelected && !isCorrectOpt && (
                        <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* IMMEDIATE EVALUATION BANNER & COMPLETE ORIGINAL EXPLANATION */}
              {isAnsweredLocked && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 pt-2"
                >
                  {/* Result Banner */}
                  <div
                    className={`flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border ${
                      effectiveCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                        : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      {effectiveCorrect ? (
                        <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 shrink-0" />
                      ) : (
                        <XCircle className="w-6 h-6 text-red-600 dark:text-red-400 shrink-0" />
                      )}
                      <div>
                        <p className="font-bold text-sm sm:text-base">
                          {effectiveCorrect ? 'Correct Answer!' : 'Incorrect Answer'}
                        </p>
                        {!effectiveCorrect && currentQ.correctAnswer && (
                          <p className="text-xs sm:text-sm opacity-90">
                            Correct Option: <strong>({currentQ.correctAnswer})</strong> • Your Choice:{' '}
                            <strong>({effectiveSelected})</strong>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleRetry}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-500 text-xs font-semibold transition shadow-2xs cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Retry
                      </button>
                      <button
                        onClick={goNext}
                        disabled={safeIndex >= filteredQuestions.length - 1}
                        className="inline-flex items-center gap-1 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold disabled:opacity-40 transition shadow-sm cursor-pointer"
                      >
                        Next Question <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Original Book Explanation */}
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                        Detailed Explanation (Original Source)
                      </h3>
                      <button
                        onClick={() => openPdfPage(currentQ.pdfPage)}
                        className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        Verify on PDF Page {currentQ.pdfPage} →
                      </button>
                    </div>
                    <ExplanationDisplay text={currentQ.explanation} fontSize={settings.fontSize || 'md'} />
                  </div>
                </motion.div>
              )}

              {/* Personal Study Note / Formula / Trick Box (Cloud Synced) */}
              {showNoteBox && (
                <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/80 dark:border-indigo-800/70 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-indigo-800 dark:text-indigo-300">
                      <StickyNote className="w-3.5 h-3.5" /> Personal Study Note / Shortcut Formula
                    </span>
                    {noteSavedToast && (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">Saved &amp; Synced ✓</span>
                    )}
                  </div>
                  <textarea
                    rows={2}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Write your own trick, formula, or key concept to remember for this question..."
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={handleSaveNote}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Note
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Prev / Next Bar */}
            <div className="px-5 py-3.5 bg-slate-50/90 dark:bg-slate-800/50 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
              <button
                onClick={goPrev}
                disabled={safeIndex === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-sm font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>

              <span className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400">
                {safeIndex + 1} of {filteredQuestions.length}
              </span>

              <button
                onClick={goNext}
                disabled={safeIndex >= filteredQuestions.length - 1}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-40 transition shadow-xs cursor-pointer"
              >
                Next <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
};
