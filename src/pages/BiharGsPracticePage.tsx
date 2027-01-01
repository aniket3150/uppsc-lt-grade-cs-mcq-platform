import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Flag,
  RefreshCw,
  RotateCcw,
  Save,
  Shuffle,
  SlidersHorizontal,
  StickyNote,
  XCircle,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useBiharGs } from '../context/BiharGsContext';
import { useMission } from '../context/MissionContext';
import { RichMathText } from '../components/RichMathText';
import type { MissionDailyPack } from '../types/mission';
import type {
  BiharGsQuestion,
  GsDifficulty,
  GsExamTag,
  GsQuestionCategory,
} from '../types/biharGs';

type PracticeModeFilter =
  | 'all'
  | 'only_pyq'
  | 'only_new'
  | 'pyq_based'
  | 'research_new'
  | 'conceptual'
  | 'advanced'
  | 'current_affairs'
  | 'expected';

type StatusFilter = 'all' | 'unattempted' | 'attempted' | 'correct' | 'incorrect' | 'bookmarked';

const PYQ_TYPES = new Set<GsQuestionCategory>(['ACTUAL_PYQ', 'ADAPTED_PYQ', 'MEMORY_BASED_PYQ']);

function isBpscTrePyq(q: BiharGsQuestion): boolean {
  if (q.focus_exam === 'TRE_PYQ') return true;
  if (!PYQ_TYPES.has(q.question_type)) return false;
  const all = `${q.exam_name || ''} ${(q.repeated_exams || []).map((r) => r.examName || '').join(' ')}`.toLowerCase();
  return all.includes('tre');
}

function isTreAedoSpecial(q: BiharGsQuestion): boolean {
  return Boolean(q.focus_exam) || isBpscTrePyq(q);
}

function isAedoFocused(q: BiharGsQuestion): boolean {
  if (q.focus_exam === 'AEDO_SPECIAL' || q.focus_exam === 'TRE_AEDO_BOTH') return true;
  const all = `${q.exam_name || ''} ${(q.repeated_exams || []).map((r) => r.examName || '').join(' ')}`.toLowerCase();
  return all.includes('aedo');
}

function shortSectionTitle(sub: string): string {
  const clean = sub.replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return clean.length > 34 ? `${clean.slice(0, 32)}…` : clean;
}

function categoryDisplayLabel(q: BiharGsQuestion): { badge: string; examBadge?: string; style: string } {
  switch (q.question_type) {
    case 'ACTUAL_PYQ': {
      const multi =
        q.repeated_exams && q.repeated_exams.length > 0
          ? q.repeated_exams.map((e) => `${e.examName} – ${e.examYear}`).join(' | ')
          : `${q.exam_name || 'BPSC'} – ${q.exam_year || ''}`;
      return {
        badge: '[ACTUAL PYQ]',
        examBadge: `[${multi}]`,
        style: 'bg-amber-500 text-slate-950 font-extrabold',
      };
    }
    case 'ADAPTED_PYQ':
      return {
        badge: '[ADAPTED PYQ]',
        examBadge: q.exam_name ? `[${q.exam_name}${q.exam_year ? ` – ${q.exam_year}` : ''}]` : undefined,
        style: 'bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-200 font-extrabold',
      };
    case 'MEMORY_BASED_PYQ':
      return {
        badge: '[MEMORY-BASED – YEAR NOT VERIFIED]',
        examBadge: q.exam_name ? `[${q.exam_name}]` : undefined,
        style: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-200 font-bold',
      };
    case 'PYQ_BASED_NEW':
      return {
        badge: '[PYQ-BASED NEW QUESTION]',
        style: 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200 font-bold',
      };
    case 'RESEARCH_BASED_NEW':
      return {
        badge: '[NEW RESEARCH-BASED QUESTION]',
        style: 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200 font-bold',
      };
    case 'CONCEPTUAL':
      return {
        badge: '[CONCEPTUAL QUESTION]',
        style: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200 font-bold',
      };
    case 'ADVANCED':
      return {
        badge: '[ADVANCED QUESTION]',
        style: 'bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-200 font-bold',
      };
    case 'CURRENT_AFFAIRS':
      return {
        badge: '[CURRENT AFFAIRS QUESTION]',
        style: 'bg-cyan-100 text-cyan-900 dark:bg-cyan-950 dark:text-cyan-200 font-bold',
      };
    case 'EXPECTED_PRACTICE':
      return {
        badge: '[EXPECTED PRACTICE QUESTION]',
        style: 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200 font-bold',
      };
  }
}

function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed >>> 0;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const BiharGsPracticePage: React.FC = () => {
  const { subjectId } = useParams<{ subjectId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    gsLoading,
    gsManifest,
    gsStates,
    gsAttempts,
    prepMode,
    loadSubjectQuestions,
    loadMultipleSubjectsQuestions,
    recordGsAttempt,
    toggleGsBookmark,
    toggleGsNeedsRevision,
    saveGsNote,
  } = useBiharGs();
  const { todayDailyPack, getDailyPackByDate } = useMission();

  const [rawQuestions, setRawQuestions] = useState<BiharGsQuestion[]>([]);
  const [loading, setLoading] = useState(true);

  const dailyPackDate = searchParams.get('dailyPack') || '';
  const dailyPackSlotParam = searchParams.get('slot') || '';
  const isDailyPackMode = Boolean(
    dailyPackDate && (dailyPackSlotParam === 'gk' || dailyPackSlotParam === 'gs')
  );
  const dailySlotKey = dailyPackSlotParam === 'gk' ? 'gk' : 'gs';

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

  const activePackSlot = isDailyPackMode
    ? resolvedPack?.slots[dailySlotKey] || null
    : null;

  const dailyPackAnsweredMap = useMemo(() => {
    const map = new Map<string, { selected: 'A' | 'B' | 'C' | 'D'; isCorrect: boolean }>();
    if (!isDailyPackMode || !dailyPackDate) return map;
    for (const a of gsAttempts) {
      if (a.dateKey === dailyPackDate) {
        map.set(a.questionId, { selected: a.selectedOption, isCorrect: a.isCorrect });
      }
    }
    return map;
  }, [isDailyPackMode, dailyPackDate, gsAttempts]);

  const modeFilter = (searchParams.get('mode') as PracticeModeFilter) || 'all';
  const statusFilter = (searchParams.get('status') as StatusFilter) || 'all';
  const rawTagParam = searchParams.get('tag');
  const examTagFilter: GsExamTag | 'ALL' =
    rawTagParam !== null
      ? (rawTagParam as GsExamTag | 'ALL')
      : prepMode === 'tre'
        ? 'TRE 4.0'
        : prepMode === 'aedo'
          ? 'AEDO PRE'
          : prepMode === 'common'
            ? 'COMMON – BOTH'
            : 'ALL';
  const diffFilter = (searchParams.get('diff') as GsDifficulty | 'ALL') || 'ALL';
  const examPaperFilter = searchParams.get('exam') || 'ALL';
  const subFilter = searchParams.get('sub') || 'ALL';
  const sortMode = searchParams.get('sort') || 'default';
  const shuffleQs = searchParams.get('sq') === '1';
  const shuffleOpts = searchParams.get('so') === '1';

  const [qShuffleSeed, setQShuffleSeed] = useState(42);
  const [optShuffleSeed, setOptShuffleSeed] = useState(137);
  const [queueEpoch, setQueueEpoch] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sessionLocked, setSessionLocked] = useState<
    Record<string, { selected: 'A' | 'B' | 'C' | 'D'; isCorrect: boolean }>
  >({});
  const [retryingIds, setRetryingIds] = useState<Record<string, boolean>>({});
  const [showNoteBox, setShowNoteBox] = useState(false);
  const [noteDraft, setNoteDraft] = useState('');
  const [noteSaved, setNoteSaved] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const startedAtRef = useRef<number>(Date.now());
  const gsStatesRef = useRef(gsStates);
  gsStatesRef.current = gsStates;

  const activeSubjectId = subjectId || 'ALL';
  const allSubjectsReadyKey =
    activeSubjectId === 'ALL'
      ? (gsManifest?.subjects.map((s) => s.subjectId).join(',') || '')
      : 'SINGLE';

  useEffect(() => {
    let mounted = true;
    if (activeSubjectId === 'ALL' && !allSubjectsReadyKey) {
      setLoading(true);
      return;
    }
    setLoading(true);
    (async () => {
      let loaded: BiharGsQuestion[] = [];
      if (activeSubjectId !== 'ALL') {
        loaded = await loadSubjectQuestions(activeSubjectId);
      } else if (allSubjectsReadyKey) {
        loaded = await loadMultipleSubjectsQuestions(allSubjectsReadyKey.split(','));
      }
      if (mounted) {
        setRawQuestions(loaded);
        setCurrentIndex(0);
        setSessionLocked({});
        setRetryingIds({});
        setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [activeSubjectId, allSubjectsReadyKey, loadSubjectQuestions, loadMultipleSubjectsQuestions]);

  const availableSubchapters = useMemo(() => {
    const s = new Set<string>();
    for (const q of rawQuestions) s.add(q.subchapter);
    return [...s];
  }, [rawQuestions]);

  // Immutable Frozen Session Queue Key:
  // Waits for BOTH subject JSON AND IndexedDB gsStates (`!gsLoading`) before freezing the session list.
  // Rebuilds ONLY when subject loads or user explicitly changes a filter / sort / clicks Refresh Queue.
  // NEVER reacts to live `gsStates` updates during answering so a question NEVER vanishes or jumps!
  const queueScopeKey =
    loading || gsLoading || (isDailyPackMode && !activePackSlot)
      ? 'LOADING'
      : isDailyPackMode && activePackSlot
        ? `GS_DAILYPACK|${dailyPackDate}|${dailySlotKey}|${activePackSlot.questionIds.length}|${rawQuestions.length}`
        : `${activeSubjectId}|${rawQuestions.length}|${rawQuestions[0]?.id || ''}|${modeFilter}|${statusFilter}|${examTagFilter}|${diffFilter}|${examPaperFilter}|${subFilter}|${sortMode}|${shuffleQs ? `sq:${qShuffleSeed}` : 'noq'}|${queueEpoch}`;

  const filteredQuestions = useMemo(() => {
    if (loading || gsLoading || rawQuestions.length === 0) return [];

    // Daily 60-Q AI Pack Mode: strictly scope to the exact 15 locked real question IDs!
    if (isDailyPackMode && activePackSlot) {
      const byId = new Map(rawQuestions.map((q) => [q.id, q]));
      return activePackSlot.questionIds
        .map((id) => byId.get(id))
        .filter((q): q is BiharGsQuestion => Boolean(q));
    }

    const snapStates = gsStatesRef.current;

    let list = rawQuestions.filter((q) => {
      const st = snapStates.get(q.id);
      // 9 Practice modes
      if (modeFilter === 'only_pyq' && !PYQ_TYPES.has(q.question_type)) return false;
      if (modeFilter === 'only_new' && PYQ_TYPES.has(q.question_type)) return false;
      if (modeFilter === 'pyq_based' && q.question_type !== 'PYQ_BASED_NEW') return false;
      if (modeFilter === 'research_new' && q.question_type !== 'RESEARCH_BASED_NEW') return false;
      if (modeFilter === 'conceptual' && q.question_type !== 'CONCEPTUAL') return false;
      if (modeFilter === 'advanced' && q.question_type !== 'ADVANCED') return false;
      if (modeFilter === 'current_affairs' && q.question_type !== 'CURRENT_AFFAIRS') return false;
      if (modeFilter === 'expected' && q.question_type !== 'EXPECTED_PRACTICE') return false;

      // PYQ / Target Exam Filter (supports pure TRE + AEDO mode excluding heavy CCE PCS Prelims!)
      if (examPaperFilter !== 'ALL') {
        const ename = `${q.exam_name || ''} ${(q.repeated_exams || []).map((r) => r.examName || '').join(' ')}`.toLowerCase();
        if (examPaperFilter === 'TRE_AEDO' && !isTreAedoSpecial(q)) return false;
        if (examPaperFilter === 'TRE' && !isBpscTrePyq(q)) return false;
        if (examPaperFilter === 'AEDO' && !isAedoFocused(q)) return false;
        if (examPaperFilter === 'TRE_4_ONLY' && q.focus_exam !== 'TRE_4_SPECIAL' && q.focus_exam !== 'TRE_AEDO_BOTH' && !isBpscTrePyq(q)) return false;
        if (examPaperFilter === 'CCE' && !ename.includes('cce') && !ename.includes('prelims') && !/\d+(st|nd|rd|th)\s*bpsc/i.test(ename)) return false;
        if (examPaperFilter === 'STET' && !ename.includes('stet')) return false;
      }

      // Dual-exam tag filter
      if (examTagFilter !== 'ALL') {
        if (examTagFilter === 'TRE 4.0') {
          if (!q.exam_tags.includes('TRE 4.0') && !q.exam_tags.includes('COMMON – BOTH')) return false;
        } else if (examTagFilter === 'AEDO PRE') {
          if (!q.exam_tags.includes('AEDO PRE') && !q.exam_tags.includes('COMMON – BOTH')) return false;
        } else if (!q.exam_tags.includes(examTagFilter)) {
          return false;
        }
      }

      if (diffFilter !== 'ALL' && q.difficulty !== diffFilter) return false;
      if (subFilter !== 'ALL' && q.subchapter !== subFilter) return false;

      if (statusFilter === 'unattempted' && st && st.attemptCount > 0) return false;
      if (statusFilter === 'attempted' && (!st || st.attemptCount === 0)) return false;
      if (statusFilter === 'correct' && st?.latestCorrect !== true) return false;
      if (statusFilter === 'incorrect' && st?.latestCorrect !== false) return false;
      if (statusFilter === 'bookmarked' && !st?.isBookmarked) return false;

      return true;
    });

    if (sortMode === 'weak_first') {
      // Prioritize currently incorrect -> ever incorrect / needs revision -> unattempted -> correct (frozen for session!)
      list = [...list].sort((a, b) => {
        const sa = snapStates.get(a.id);
        const sb = snapStates.get(b.id);
        const rank = (s: typeof sa) => {
          if (s?.latestCorrect === false) return 0;
          if (s?.everIncorrect || s?.needsRevision) return 1;
          if (!s || s.attemptCount === 0) return 2;
          return 3;
        };
        const ra = rank(sa);
        const rb = rank(sb);
        if (ra !== rb) return ra - rb;
        return a.questionNumber - b.questionNumber;
      });
    } else if (shuffleQs) {
      list = deterministicShuffle(list, qShuffleSeed);
    }
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queueScopeKey, rawQuestions]);

  // Reset index and per-queue session tally cleanly whenever the frozen queue scope changes
  useEffect(() => {
    if (isDailyPackMode && filteredQuestions.length > 0) {
      const firstUnsolved = filteredQuestions.findIndex((q) => !dailyPackAnsweredMap.has(q.id));
      setCurrentIndex(firstUnsolved >= 0 ? firstUnsolved : 0);
    } else {
      setCurrentIndex(0);
    }
    setSessionLocked({});
    setRetryingIds({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queueScopeKey]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredQuestions.length - 1));
  const currentQ = filteredQuestions[safeIndex] || null;
  const currentState = currentQ ? gsStates.get(currentQ.id) : undefined;

  useEffect(() => {
    setNoteDraft(currentQ ? gsStatesRef.current.get(currentQ.id)?.note || '' : '');
    setNoteSaved(false);
    startedAtRef.current = Date.now();
  }, [currentQ?.id]);

  const displayedOptions = useMemo(() => {
    if (!currentQ) return [];
    if (!shuffleOpts) return currentQ.options;
    return deterministicShuffle(currentQ.options, optShuffleSeed + currentQ.questionNumber);
  }, [currentQ, shuffleOpts, optShuffleSeed]);

  const lockedEntry = currentQ ? sessionLocked[currentQ.id] : undefined;
  const isRetrying = currentQ ? Boolean(retryingIds[currentQ.id]) : false;
  const packDayEntry = isDailyPackMode && currentQ ? dailyPackAnsweredMap.get(currentQ.id) : undefined;
  const effectiveSelected = lockedEntry
    ? lockedEntry.selected
    : isDailyPackMode
      ? !isRetrying && packDayEntry
        ? packDayEntry.selected
        : null
      : !isRetrying && currentState?.lastSelectedOption
        ? currentState.lastSelectedOption
        : null;
  const isLocked = effectiveSelected !== null;
  const effectiveCorrect = lockedEntry
    ? lockedEntry.isCorrect
    : isDailyPackMode
      ? !isRetrying && packDayEntry
        ? packDayEntry.isCorrect
        : false
      : effectiveSelected !== null && currentQ
        ? effectiveSelected === currentQ.correct_answer
        : false;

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

  const setParam = (key: string, val: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (key === 'tag') {
      // Preserve explicit tag=ALL so Hub prepMode (TRE/AEDO/Common) NEVER overrides user choosing All Exam Tags!
      if (!val || val === 'ALL') {
        if (prepMode !== 'all') next.set('tag', 'ALL');
        else next.delete('tag');
      } else {
        next.set('tag', val);
      }
    } else if (!val || val === 'all' || val === 'ALL' || val === 'default') {
      next.delete(key);
    } else {
      next.set(key, val);
    }
    setSearchParams(next, { replace: true });
    setCurrentIndex(0);
  };

  const resetAllFilters = () => {
    setSearchParams(prepMode !== 'all' ? { tag: 'ALL' } : {}, { replace: true });
    setCurrentIndex(0);
    setSessionLocked({});
    setRetryingIds({});
    setQueueEpoch((e) => e + 1);
  };

  const handleSubjectChange = (nextSubjectId: string) => {
    // Clear subject-specific subchapter & exam paper filters when switching subjects so 0-match ghosts never occur
    const next = new URLSearchParams(searchParams);
    next.delete('sub');
    next.delete('exam');
    const qs = next.toString();
    navigate(
      nextSubjectId === 'ALL'
        ? `/bihar-gs/practice${qs ? `?${qs}` : ''}`
        : `/bihar-gs/practice/${nextSubjectId}${qs ? `?${qs}` : ''}`
    );
  };

  const handleSelectOption = async (optId: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQ || isLocked) return;
    const q = currentQ;
    const isCorrect = optId === q.correct_answer;
    // Lock immediately in local session map BEFORE async DB write so rapid clicks never double-submit or flicker
    setSessionLocked((prev) => ({ ...prev, [q.id]: { selected: optId, isCorrect } }));
    setRetryingIds((prev) => ({ ...prev, [q.id]: false }));
    const sec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
    await recordGsAttempt({
      question: q,
      selectedOption: optId,
      mode: statusFilter === 'incorrect' ? 'revision' : 'practice',
      timeSpentSec: sec,
      isRetry: isRetrying,
    });
  };

  const handleRetry = () => {
    if (!currentQ) return;
    setSessionLocked((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
    setRetryingIds((prev) => ({ ...prev, [currentQ.id]: true }));
    startedAtRef.current = Date.now();
  };

  const refreshFilteredQueue = () => {
    setSessionLocked({});
    setRetryingIds({});
    setCurrentIndex(0);
    setQueueEpoch((e) => e + 1);
  };

  const sessionAnsweredCount = Object.keys(sessionLocked).length;
  const sessionCorrectCount = Object.values(sessionLocked).filter((v) => v.isCorrect).length;
  const hasStatefulFilter =
    statusFilter === 'unattempted' ||
    statusFilter === 'incorrect' ||
    statusFilter === 'correct' ||
    statusFilter === 'bookmarked' ||
    sortMode === 'weak_first';

  const goPrev = () => setCurrentIndex((i) => Math.max(0, i - 1));
  const goNext = () => setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1));

  const examFocusCounts = useMemo(() => {
    let treAedo = 0;
    let trePyq = 0;
    let aedo = 0;
    for (const q of rawQuestions) {
      if (isTreAedoSpecial(q)) treAedo++;
      if (isBpscTrePyq(q)) trePyq++;
      if (isAedoFocused(q)) aedo++;
    }
    return { all: rawQuestions.length, treAedo, trePyq, aedo };
  }, [rawQuestions]);

  // Section-wise counts respecting the active examPaperFilter so user sees exact Qs per subchapter!
  const subchapterQuickCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const sc of availableSubchapters) map.set(sc, 0);
    for (const q of rawQuestions) {
      if (examPaperFilter === 'TRE_AEDO' && !isTreAedoSpecial(q)) continue;
      if (examPaperFilter === 'TRE' && !isBpscTrePyq(q)) continue;
      if (examPaperFilter === 'AEDO' && !isAedoFocused(q)) continue;
      map.set(q.subchapter, (map.get(q.subchapter) || 0) + 1);
    }
    return map;
  }, [rawQuestions, availableSubchapters, examPaperFilter]);

  const catInfo = currentQ ? categoryDisplayLabel(currentQ) : null;

  const activeFilterCount =
    (modeFilter !== 'all' ? 1 : 0) +
    (examTagFilter !== 'ALL' ? 1 : 0) +
    (examPaperFilter !== 'ALL' ? 1 : 0) +
    (diffFilter !== 'ALL' ? 1 : 0) +
    (statusFilter !== 'all' ? 1 : 0) +
    (sortMode !== 'default' ? 1 : 0) +
    (subFilter !== 'ALL' ? 1 : 0) +
    (shuffleQs ? 1 : 0) +
    (shuffleOpts ? 1 : 0);

  return (
    <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto w-full min-w-0">
      {/* Daily 60-Q AI Pack Focused Header & Completion Celebration */}
      {isDailyPackMode && activePackSlot && dailyPackStats && (
        <div className="space-y-3">
          <div className="rounded-2xl p-4 bg-gradient-to-r from-[#0F1E3D] via-[#1E293B] to-amber-700 text-white border border-amber-400/40 shadow-lg space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <Link
                  to="/mission-tre"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold text-white transition shrink-0"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Mission TRE
                </Link>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/25 border border-amber-300/45 text-amber-100 text-[11px] font-extrabold">
                  <Sparkles className="w-3 h-3" /> {activePackSlot.label}
                </span>
              </div>
              <span className="text-xs font-extrabold text-amber-100">
                {dailyPackStats.solved}/{dailyPackStats.total} Done ({dailyPackStats.pct}%)
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-extrabold hindi-text truncate">
                {activePackSlot.subjectTitle} — Exact {dailyPackStats.total} Questions ({dailyPackDate})
              </h2>
              <span className="text-[11px] font-semibold text-amber-100/90">
                ✓ {dailyPackStats.correct} सही • ✗ {dailyPackStats.incorrect} गलत • Auto-Synced with Bihar GS
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-300 via-emerald-300 to-emerald-400 transition-all duration-500"
                style={{ width: `${Math.max(dailyPackStats.solved > 0 ? 4 : 0, dailyPackStats.pct)}%` }}
              />
            </div>
          </div>

          {dailyPackStats.completed && (
            <div className="rounded-2xl p-5 bg-gradient-to-r from-emerald-500/15 via-teal-500/12 to-amber-500/15 border-2 border-emerald-400/60 dark:border-emerald-500/50 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Trophy className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-black text-emerald-800 dark:text-emerald-200">
                    Nice! You have done the right job! ✓
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 hindi-text">
                    आपने आज के सभी <strong>{dailyPackStats.total} {dailySlotKey === 'gk' ? 'Bihar GK' : 'Bihar GS'} प्रश्न</strong> पूरे कर लिए ({dailyPackStats.correct} सही • {dailyPackStats.incorrect} गलत • {dailyPackStats.accuracy}% Accuracy)। ये सभी प्रश्न Bihar GS Hub &amp; Progress में Attempted के रूप में सिंक हो गए हैं!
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

      {/* Contextual Focus Strip when jumped from Progress / Hub Weak or Subchapter Chip */}
      {!isDailyPackMode && (subFilter !== 'ALL' || sortMode === 'weak_first') && (
        <div className="rounded-2xl bg-gradient-to-r from-red-50 via-amber-50 to-orange-50 dark:from-red-950/40 dark:via-amber-950/30 dark:to-slate-900 border border-amber-300 dark:border-amber-800/70 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="min-w-0 flex-1 hindi-text">
            <span className="font-extrabold text-red-800 dark:text-red-300">
              {sortMode === 'weak_first' ? '🎯 कमज़ोर टॉपिक फोकस: ' : '📌 चयनित उप-अध्याय: '}
            </span>
            <span className="font-bold text-slate-900 dark:text-white">
              {subFilter !== 'ALL' ? subFilter : 'कमज़ोर / गलत प्रश्न पहले'}
            </span>
            {sortMode === 'weak_first' && (
              <span className="text-slate-600 dark:text-slate-300">
                {' '}
                — आपके गलत व बाकी प्रश्न सबसे पहले दिखाए जा रहे हैं ({filteredQuestions.length} प्रश्न)
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {statusFilter !== 'incorrect' && (
              <button
                type="button"
                onClick={() => setParam('status', 'incorrect')}
                className="min-h-[32px] px-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold cursor-pointer"
              >
                केवल गलत प्रश्न
              </button>
            )}
            <Link
              to="/bihar-gs/progress"
              className="min-h-[32px] px-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold inline-flex items-center"
            >
              ← Progress
            </Link>
          </div>
        </div>
      )}

      {/* Compact Control Header (hidden in Daily 60-Q Pack mode for distraction-free 15-Q test!) */}
      {!isDailyPackMode && (
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-3 sm:p-4 shadow-xs space-y-2.5 min-w-0 max-w-full overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Link
              to="/bihar-gs"
              className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-600 hover:text-white text-xs font-bold transition shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Hub
            </Link>

            <select
              value={activeSubjectId}
              onChange={(e) => handleSubjectChange(e.target.value)}
              className="flex-1 min-w-0 sm:max-w-xs min-h-[40px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer truncate hindi-text"
            >
              <option value="ALL">All 12 Bihar GS Subjects</option>
              {(gsManifest?.subjects || []).map((s) => (
                <option key={s.subjectId} value={s.subjectId}>
                  {String(s.subjectNumber).padStart(2, '0')}. {s.titleHi} ({s.totalQuestions})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {activeSubjectId !== 'ALL' && (
              <Link
                to={`/bihar-gs/theory/${activeSubjectId}`}
                className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-xs font-bold"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Theory</span>
              </Link>
            )}
            <button
              type="button"
              onClick={() => setFiltersOpen((v) => !v)}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                filtersOpen || activeFilterCount > 0
                  ? 'bg-[#0F1E3D] dark:bg-amber-500 text-white dark:text-slate-950 border-transparent'
                  : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200'
              }`}
              aria-expanded={filtersOpen}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
              {filtersOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Always-Visible TRE + AEDO Exam Focus Bar (lets user exclude heavy CCE PCS Prelims in 1 tap!) */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-100 dark:border-slate-800">
          <span className="text-[11px] font-extrabold text-amber-700 dark:text-amber-400 mr-0.5">
            🎯 Exam Focus:
          </span>
          {(
            [
              ['TRE_AEDO', `★ TRE + AEDO Special (${examFocusCounts.treAedo})`],
              ['TRE', `BPSC TRE PYQ (${examFocusCounts.trePyq})`],
              ['AEDO', `AEDO Focus (${examFocusCounts.aedo})`],
              ['ALL', `All incl. CCE PCS (${examFocusCounts.all})`],
            ] as const
          ).map(([val, lbl]) => (
            <button
              key={val}
              type="button"
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                if (val === 'ALL') next.delete('exam');
                else next.set('exam', val);
                // Clear tag restriction when switching exam focus so user gets full TRE/AEDO count cleanly
                if (val === 'TRE_AEDO' || val === 'TRE' || val === 'AEDO') {
                  next.set('tag', 'ALL');
                }
                setSearchParams(next, { replace: true });
                setCurrentIndex(0);
              }}
              className={`min-h-[34px] px-3 py-1 rounded-full text-[11px] font-extrabold border transition cursor-pointer ${
                examPaperFilter === val
                  ? val === 'TRE_AEDO'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 border-amber-400 shadow-xs'
                    : 'bg-[#0F1E3D] dark:bg-blue-600 text-white border-transparent'
                  : 'bg-slate-50 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-amber-400'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Section-Wise Subchapter Strip (1-tap section switching for fast memorization!) */}
        {activeSubjectId !== 'ALL' && availableSubchapters.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            <button
              type="button"
              onClick={() => setParam('sub', 'ALL')}
              className={`shrink-0 min-h-[32px] px-2.5 py-1 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                subFilter === 'ALL'
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400'
              }`}
            >
              सभी सेक्शन ({availableSubchapters.length})
            </button>
            {availableSubchapters.map((sc, idx) => {
              const cnt = subchapterQuickCounts.get(sc) || 0;
              return (
                <button
                  key={sc}
                  type="button"
                  onClick={() => setParam('sub', sc)}
                  className={`shrink-0 min-h-[32px] px-2.5 py-1 rounded-xl text-[11px] font-bold border transition cursor-pointer hindi-text ${
                    subFilter === sc
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                  }`}
                  title={sc}
                >
                  {idx + 1}. {shortSectionTitle(sc)} ({cnt})
                </button>
              );
            })}
          </div>
        )}

        {/* Ultra-compact summary bar when filters are collapsed on phone/tablet */}
        {!filtersOpen && (
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            <span className="font-semibold truncate">
              {filteredQuestions.length} matching Qs
              {modeFilter !== 'all' ? ` · ${modeFilter.replace('_', ' ').toUpperCase()}` : ''}
              {statusFilter !== 'all' ? ` · ${statusFilter.toUpperCase()}` : ''}
              {examTagFilter !== 'ALL' ? ` · ${examTagFilter}` : ''}
              {sessionAnsweredCount > 0 ? ` · इस सत्र में ${sessionAnsweredCount} हल (${sessionCorrectCount} सही)` : ''}
            </span>
            <div className="flex items-center gap-2">
              {hasStatefulFilter && sessionAnsweredCount > 0 && (
                <button
                  type="button"
                  onClick={refreshFilteredQueue}
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
                  title="हल किए गए प्रश्नों को हटाकर नई फ़िल्टर सूची बनाएँ"
                >
                  <RefreshCw className="w-3 h-3" /> सूची रिफ्रेश
                </button>
              )}
              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>
        )}

        {/* Collapsible Full Filters Drawer */}
        {filtersOpen && (
          <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
            {/* 9 Practice Modes Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
              {(
                [
                  ['all', 'PYQ + New (All)'],
                  ['only_pyq', 'Only PYQs'],
                  ['only_new', 'Only New MCQs'],
                  ['pyq_based', 'PYQ-Based New'],
                  ['research_new', 'Research-Based'],
                  ['conceptual', 'Conceptual'],
                  ['advanced', 'Advanced & Tricky'],
                  ['current_affairs', 'Current Affairs'],
                  ['expected', 'Expected Practice'],
                ] as Array<[PracticeModeFilter, string]>
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  onClick={() => setParam('mode', k)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    modeFilter === k
                      ? 'bg-[#0F1E3D] dark:bg-amber-500 text-white dark:text-slate-950'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>

            {/* Secondary Filters Row: Exam Tag, PYQ Exam Paper, Difficulty, Status, Subchapter, Shuffle */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-wrap items-center gap-2 text-xs min-w-0">
              <select
                value={examTagFilter}
                onChange={(e) => setParam('tag', e.target.value)}
                className="w-full md:w-auto min-h-[38px] max-w-full min-w-0 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold cursor-pointer"
              >
                <option value="ALL">All Exam Tags</option>
                <option value="COMMON – BOTH">[COMMON – BOTH]</option>
                <option value="TRE 4.0">[TRE 4.0]</option>
                <option value="AEDO PRE">[AEDO PRE]</option>
                <option value="SUPPLEMENTARY BIHAR GS">[SUPPLEMENTARY BIHAR GS]</option>
              </select>

              <select
                value={examPaperFilter}
                onChange={(e) => setParam('exam', e.target.value)}
                className="w-full md:w-auto min-h-[38px] max-w-full min-w-0 px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-900 dark:text-amber-200 font-semibold cursor-pointer"
              >
                <option value="ALL">Exam Filter: All (incl. CCE PCS)</option>
                <option value="TRE_AEDO">★ TRE 4.0 + AEDO Special (No PCS)</option>
                <option value="TRE">BPSC TRE PYQ (1.0 / 2.0 / 3.0)</option>
                <option value="AEDO">BPSC AEDO Focus</option>
                <option value="CCE">BPSC CCE Prelims (PCS)</option>
                <option value="STET">Bihar STET</option>
              </select>

              <select
                value={diffFilter}
                onChange={(e) => setParam('diff', e.target.value)}
                className="w-full md:w-auto min-h-[38px] max-w-full min-w-0 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold cursor-pointer"
              >
                <option value="ALL">All Difficulty</option>
                <option value="Basic">Basic (30%)</option>
                <option value="Moderate">Moderate (50%)</option>
                <option value="Advanced">Advanced (20%)</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setParam('status', e.target.value)}
                className="w-full md:w-auto min-h-[38px] max-w-full min-w-0 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold cursor-pointer"
              >
                <option value="all">Status: All (सभी)</option>
                <option value="unattempted">Unattempted (बाकी)</option>
                <option value="attempted">Attempted (हल किए)</option>
                <option value="correct">Correct (सही हुए)</option>
                <option value="incorrect">Wrong (गलत सुधारें)</option>
                <option value="bookmarked">Bookmarked (सेव)</option>
              </select>

              <select
                value={sortMode}
                onChange={(e) => setParam('sort', e.target.value)}
                className="w-full md:w-auto min-h-[38px] max-w-full min-w-0 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold cursor-pointer"
              >
                <option value="default">Order: Default</option>
                <option value="weak_first">Order: Weak / Wrong First</option>
              </select>

              {availableSubchapters.length > 1 && (
                <select
                  value={subFilter}
                  onChange={(e) => setParam('sub', e.target.value)}
                  className="w-full sm:col-span-2 md:w-auto md:max-w-[240px] min-h-[38px] min-w-0 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold cursor-pointer truncate hindi-text"
                >
                  <option value="ALL">All Subchapters ({availableSubchapters.length})</option>
                  {availableSubchapters.map((sc) => (
                    <option key={sc} value={sc}>
                      {sc}
                    </option>
                  ))}
                </select>
              )}

              <div className="flex items-center justify-between sm:col-span-2 md:ml-auto gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => {
                      setQShuffleSeed(Date.now() % 100000);
                      setParam('sq', shuffleQs ? null : '1');
                    }}
                    className={`inline-flex items-center gap-1 min-h-[38px] px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                      shuffleQs ? 'bg-blue-600 text-white border-blue-600' : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <Shuffle className="w-3.5 h-3.5" /> Qs
                  </button>
                  <button
                    onClick={() => {
                      setOptShuffleSeed(Date.now() % 100000);
                      const next = new URLSearchParams(searchParams);
                      if (shuffleOpts) next.delete('so');
                      else next.set('so', '1');
                      setSearchParams(next, { replace: true });
                    }}
                    className={`inline-flex items-center gap-1 min-h-[38px] px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                      shuffleOpts ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <Shuffle className="w-3.5 h-3.5" /> Opts
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  {hasStatefulFilter && sessionAnsweredCount > 0 && (
                    <button
                      type="button"
                      onClick={refreshFilteredQueue}
                      className="inline-flex items-center gap-1 min-h-[36px] px-2.5 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 text-xs font-bold cursor-pointer"
                      title="हल किए गए प्रश्नों को अपडेट करके नई सूची बनाएँ"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> रिफ्रेश
                    </button>
                  )}
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      className="min-h-[36px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                  <span className="font-bold text-slate-500">
                    {filteredQuestions.length} matching Qs
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      )}

      {/* Question Card */}
      {loading || gsLoading ? (
        <div className="py-16 text-center text-sm text-slate-500">प्रश्न लोड हो रहे हैं...</div>
      ) : !currentQ || !catInfo ? (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
          <p className="text-base font-bold">No questions match this filter combination.</p>
          <button
            onClick={resetAllFilters}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          {/* Top Metadata Header + Instant Prev/Next Controls */}
          <div className="px-3.5 sm:px-5 py-3 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="px-2.5 py-1 rounded-lg bg-[#0F1E3D] text-white font-bold">
                Q.{safeIndex + 1}
              </span>
              <span className={`px-2.5 py-1 rounded-lg ${catInfo.style}`}>{catInfo.badge}</span>
              {catInfo.examBadge && (
                <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-amber-300 font-extrabold inline-flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  {catInfo.examBadge}
                </span>
              )}
              {currentQ.focus_exam && (
                <span className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white font-extrabold text-[11px] shadow-xs">
                  {currentQ.focus_exam === 'TRE_PYQ'
                    ? '★ BPSC TRE PYQ'
                    : currentQ.focus_exam === 'TRE_4_SPECIAL'
                      ? '🎯 TRE 4.0 Special'
                      : currentQ.focus_exam === 'AEDO_SPECIAL'
                        ? '🎯 AEDO Special'
                        : '🎯 TRE 4.0 + AEDO Special'}
                </span>
              )}
              <span className="px-2 py-0.5 rounded-md bg-slate-200/80 dark:bg-slate-700 font-semibold text-[11px]">
                {currentQ.difficulty}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-medium">
                {currentQ.question_format}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {/* Instant No-Scroll Prev / Next right beside Question */}
              <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
                <button
                  onClick={goPrev}
                  disabled={safeIndex === 0}
                  className="min-w-[36px] min-h-[38px] flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                  title="Previous Question"
                  aria-label="Previous question"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="px-2 text-[11px] font-bold text-slate-500 border-x border-slate-200 dark:border-slate-700">
                  {safeIndex + 1}/{filteredQuestions.length}
                </span>
                <button
                  onClick={goNext}
                  disabled={safeIndex >= filteredQuestions.length - 1}
                  className="inline-flex items-center gap-0.5 min-h-[38px] px-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold disabled:opacity-35 cursor-pointer"
                  title="Next Question"
                >
                  Next <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => setShowNoteBox((v) => !v)}
                className={`min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg border cursor-pointer ${
                  currentState?.note?.trim()
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-600'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
                title="Note"
                aria-label="Personal note"
              >
                <StickyNote className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleGsNeedsRevision(currentQ)}
                className={`min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg border cursor-pointer ${
                  currentState?.needsRevision
                    ? 'bg-orange-50 border-orange-300 text-orange-600'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
                title="Flag for Revision"
                aria-label="Flag for revision"
              >
                <Flag className="w-4 h-4" />
              </button>
              <button
                onClick={() => toggleGsBookmark(currentQ)}
                className={`min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg border cursor-pointer ${
                  currentState?.isBookmarked
                    ? 'bg-amber-50 border-amber-400 text-amber-600'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                }`}
                title="Bookmark"
                aria-label="Bookmark question"
              >
                {currentState?.isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="p-4 sm:p-6 space-y-4">
            {/* Subchapter, Dual Exam Tags & Current Affairs Date/Status */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-amber-800 dark:text-amber-300 hindi-text">
                {currentQ.chapter} → {currentQ.subchapter}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                {currentQ.event_date && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-cyan-50 dark:bg-cyan-950/60 text-cyan-800 dark:text-cyan-200 font-bold">
                    <Calendar className="w-3 h-3" /> {currentQ.event_date}
                  </span>
                )}
                {currentQ.project_status && (
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-bold text-[11px]">
                    Status: {currentQ.project_status}
                  </span>
                )}
                {currentQ.exam_tags.map((tg) => (
                  <span
                    key={tg}
                    className="px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-[10px] font-bold"
                  >
                    [{tg}]
                  </span>
                ))}
              </div>
            </div>

            {/* Question Stem */}
            <div className="text-base sm:text-[17px] font-bold text-slate-900 dark:text-slate-100 leading-relaxed hindi-text">
              <RichMathText text={currentQ.question} />
            </div>

            {/* 4 Options */}
            <div className="space-y-2.5">
              {displayedOptions.map((opt, idx) => {
                const visualId = ['A', 'B', 'C', 'D'][idx];
                const isSelected = effectiveSelected === opt.id;
                const isAns = opt.id === currentQ.correct_answer;

                let cardCls =
                  'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30';
                let badgeCls = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200';
                if (isLocked) {
                  if (isAns) {
                    cardCls = 'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-500 ring-1 ring-emerald-500/30';
                    badgeCls = 'bg-emerald-600 text-white';
                  } else if (isSelected) {
                    cardCls = 'bg-red-50 dark:bg-red-950/45 border-red-500 ring-1 ring-red-500/30';
                    badgeCls = 'bg-red-600 text-white';
                  } else {
                    cardCls = 'border-slate-200/70 dark:border-slate-800 opacity-70';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    disabled={isLocked}
                    className={`w-full text-left flex items-start gap-3 p-3.5 sm:p-4 rounded-xl border-2 transition ${cardCls} ${
                      isLocked ? 'cursor-default' : 'cursor-pointer'
                    }`}
                  >
                    <span className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${badgeCls}`}>
                      {shuffleOpts ? visualId : opt.id}
                    </span>
                    <span className="flex-1 text-sm sm:text-[15px] hindi-text leading-relaxed">
                      <RichMathText text={opt.text} />
                    </span>
                    {isLocked && isAns && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
                    {isLocked && isSelected && !isAns && <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>

            {/* Instant Verdict Banner with NO-SCROLL Next Question Button + Detailed Hindi Explanation */}
            {isLocked && (
              <div className="space-y-3 pt-2">
                <div
                  className={`flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border ${
                    effectiveCorrect
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                      : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-900 dark:text-red-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {effectiveCorrect ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-6 h-6 text-red-600 shrink-0" />
                    )}
                    <div>
                      <p className="font-bold text-sm sm:text-base">
                        {effectiveCorrect ? 'सही उत्तर! (Correct Answer)' : 'गलत उत्तर (Incorrect Answer)'}
                      </p>
                      {!effectiveCorrect && (
                        <p className="text-xs opacity-90 hindi-text">
                          सही विकल्प:{' '}
                          <strong>
                            {currentQ.options.find((o) => o.id === currentQ.correct_answer)?.text}
                          </strong>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={handleRetry}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Retry
                    </button>
                    <button
                      onClick={goNext}
                      disabled={safeIndex >= filteredQuestions.length - 1}
                      className="inline-flex items-center gap-1 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold disabled:opacity-40 shadow-sm cursor-pointer"
                    >
                      Next Question <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Detailed Hindi Explanation */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2.5 hindi-text">
                  <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                    विस्तृत व्याख्या (Detailed Explanation)
                  </p>
                  <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <RichMathText text={currentQ.explanation} />
                  </div>
                  {currentQ.background_info && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200">
                      <strong>अतिरिक्त संदर्भ (Background):</strong>{' '}
                      <RichMathText text={currentQ.background_info} />
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span>
                      <strong>Source:</strong> {currentQ.source_title}
                    </span>
                    {currentQ.source_url && (
                      <a
                        href={currentQ.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-blue-600 hover:underline font-semibold"
                      >
                        Reference <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Personal Note Box */}
            {showNoteBox && (
              <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-800 dark:text-indigo-300">My Personal Note</span>
                  {noteSaved && <span className="text-emerald-600 font-bold">Saved ✓</span>}
                </div>
                <textarea
                  rows={2}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="अपना शॉर्टकट या याद रखने योग्य तथ्य लिखें..."
                  className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-sm"
                />
                <div className="flex justify-end">
                  <button
                    onClick={async () => {
                      await saveGsNote(currentQ, noteDraft);
                      setNoteSaved(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" /> Save Note
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Prev / Next */}
          <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <button
              onClick={goPrev}
              disabled={safeIndex === 0}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <span className="text-xs font-bold text-slate-500">
              {safeIndex + 1} of {filteredQuestions.length}
            </span>
            <button
              onClick={goNext}
              disabled={safeIndex >= filteredQuestions.length - 1}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
