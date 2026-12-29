import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Bookmark,
  BookmarkCheck,
  Flag,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Shuffle,
  Grid,
  X,
  AlertCircle,
  BookOpen,
  Lightbulb,
  StickyNote,
  Save,
  Hash,
  ArrowLeft,
  Sparkles,
} from 'lucide-react';
import { useAdvanced } from '../context/AdvancedContext';
import { RichMathText } from '../components/RichMathText';
import { useApp } from '../context/AppContext';
import type { AdvancedQuestion, AdvFilterType, AdvQuestionOption } from '../types/advanced';

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr];
  let s = seed >>> 0;
  for (let i = out.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const FILTER_OPTIONS: Array<{ value: AdvFilterType; label: string }> = [
  { value: 'all', label: 'All 200' },
  { value: 'high_priority', label: 'High Priority' },
  { value: 'difficult', label: 'Difficult' },
  { value: 'unattempted', label: 'Unanswered' },
  { value: 'incorrect', label: 'Incorrect' },
  { value: 'bookmarked', label: 'Bookmarked' },
  { value: 'due_review', label: 'Due Revision' },
];

export const AdvancedPracticePage: React.FC = () => {
  const { chapterId: paramCh } = useParams<{ chapterId?: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const { settings } = useApp();
  const {
    advLoading,
    advManifest,
    advQuestions,
    advStates,
    recordAdvAttempt,
    toggleAdvBookmark,
    toggleAdvNeedsRevision,
    saveAdvNote,
    saveAdvLastPractice,
  } = useAdvanced();

  const chapterId = paramCh || '01';
  const filter = (searchParams.get('filter') as AdvFilterType) || 'all';
  const subFilter = searchParams.get('sub') || '';
  const shuffleQuestions = searchParams.get('sq') === '1';
  const shuffleOptions = searchParams.get('so') === '1';
  const targetQId = searchParams.get('q') || '';

  const [qShuffleSeed, setQShuffleSeed] = useState<number>(() => Date.now() % 100000);
  const [optShuffleSeed, setOptShuffleSeed] = useState<number>(() => (Date.now() + 733) % 100000);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [showNavGrid, setShowNavGrid] = useState<boolean>(false);
  const [jumpInput, setJumpInput] = useState<string>('');
  const [showNoteBox, setShowNoteBox] = useState<boolean>(false);
  const [noteDraft, setNoteDraft] = useState<string>('');
  const [noteSaved, setNoteSaved] = useState<boolean>(false);

  const [sessionLocked, setSessionLocked] = useState<
    Record<string, { selected: 'A' | 'B' | 'C' | 'D'; isCorrect: boolean }>
  >({});
  const [retryingIds, setRetryingIds] = useState<Record<string, boolean>>({});
  const enteredAtRef = useRef<number>(Date.now());
  const initializedKeyRef = useRef<string>('');

  // Immutable Frozen Session Queue:
  // Reads advStates from a ref ONLY when scope/filter changes or questions finish loading.
  // Answering, retrying, bookmarking, or background cloud sync can NEVER shift or drop the current question!
  const advStatesRef = useRef(advStates);
  advStatesRef.current = advStates;
  const [queueEpoch, setQueueEpoch] = useState<number>(0);

  const scopeKey =
    advLoading || advQuestions.length === 0
      ? 'LOADING'
      : `${chapterId}|${subFilter}|${filter}|${shuffleQuestions ? `sq:${qShuffleSeed}` : 'noq'}|${advQuestions.length}|${queueEpoch}`;

  const chapterMeta = advManifest?.chapters.find((c) => c.id === chapterId);

  const filteredQuestions: AdvancedQuestion[] = useMemo(() => {
    if (advLoading || advQuestions.length === 0) return [];
    const snapStates = advStatesRef.current;

    let base = advQuestions.filter((q) => {
      if (chapterId !== 'all' && q.chapterId !== chapterId) return false;
      if (subFilter && q.subChapter !== subFilter) return false;
      return true;
    });

    if (filter !== 'all') {
      base = base.filter((q) => {
        const st = snapStates.get(q.id);
        switch (filter) {
          case 'high_priority':
            return q.priority === 'High';
          case 'difficult':
            return q.difficulty === 'Difficult';
          case 'unattempted':
            return !st || st.attemptCount === 0;
          case 'incorrect':
            return !!st && st.latestCorrect === false;
          case 'bookmarked':
            return !!st && st.isBookmarked;
          case 'due_review':
            return (
              !!st &&
              (st.latestCorrect === false ||
                st.needsRevision ||
                (st.nextReviewAt !== null && st.nextReviewAt <= Date.now() && st.everIncorrect))
            );
          default:
            return true;
        }
      });
    }

    return shuffleQuestions ? seededShuffle(base, qShuffleSeed) : base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scopeKey, advQuestions]);

  useEffect(() => {
    if (scopeKey === 'LOADING') return;
    const key = `${scopeKey}|${targetQId}`;
    if (initializedKeyRef.current === key) return;
    initializedKeyRef.current = key;
    if (targetQId && filteredQuestions.length > 0) {
      const idx = filteredQuestions.findIndex((q) => q.id === targetQId);
      setCurrentIndex(idx >= 0 ? idx : 0);
    } else {
      setCurrentIndex(0);
    }
  }, [scopeKey, targetQId, filteredQuestions]);

  const safeIndex = Math.min(currentIndex, Math.max(0, filteredQuestions.length - 1));
  const currentQ = filteredQuestions[safeIndex] || null;
  const currentState = currentQ ? advStates.get(currentQ.id) : undefined;

  // Displayed options (optionally shuffled while preserving original option ID for accurate grading!)
  const displayedOptions: AdvQuestionOption[] = useMemo(() => {
    if (!currentQ) return [];
    if (!shuffleOptions) return currentQ.options;
    const seed = currentQ.questionNumber * 7919 + optShuffleSeed;
    return seededShuffle(currentQ.options, seed);
  }, [currentQ, shuffleOptions, optShuffleSeed]);

  const lockedEntry = currentQ ? sessionLocked[currentQ.id] : undefined;
  const isRetrying = currentQ ? !!retryingIds[currentQ.id] : false;
  const effectiveSelected = lockedEntry
    ? lockedEntry.selected
    : !isRetrying && currentState?.lastSelectedOption
      ? currentState.lastSelectedOption
      : null;
  const isLocked = Boolean(
    lockedEntry || (!isRetrying && currentState && currentState.attemptCount > 0 && currentState.lastSelectedOption)
  );
  const effectiveCorrect = lockedEntry
    ? lockedEntry.isCorrect
    : !isRetrying && currentState
      ? Boolean(currentState.latestCorrect)
      : false;

  // Sync personal note & save resume state
  useEffect(() => {
    enteredAtRef.current = Date.now();
    if (currentQ) {
      const existingNote = advStates.get(currentQ.id)?.note || '';
      setNoteDraft(existingNote);
      setShowNoteBox(Boolean(existingNote.trim()));
      setNoteSaved(false);
      saveAdvLastPractice({
        chapterId,
        filter,
        questionId: currentQ.id,
        questionIndex: safeIndex,
        shuffleQuestions,
        shuffleOptions,
        updatedAt: Date.now(),
      });
    }
  }, [currentQ?.id, chapterId, filter, safeIndex, shuffleQuestions, shuffleOptions, saveAdvLastPractice]);

  const handleSelectOption = useCallback(
    async (optId: 'A' | 'B' | 'C' | 'D') => {
      if (!currentQ || isLocked) return;
      const q = currentQ;
      const expectedCorrect = optId === q.correctAnswer;
      setSessionLocked((prev) => ({ ...prev, [q.id]: { selected: optId, isCorrect: expectedCorrect } }));
      setRetryingIds((prev) => ({ ...prev, [q.id]: false }));
      const elapsed = Math.max(1, Math.round((Date.now() - enteredAtRef.current) / 1000));
      const { isCorrect } = await recordAdvAttempt({
        question: q,
        selectedOption: optId,
        mode: 'practice',
        timeSpentSec: elapsed,
        isRetry: isRetrying,
      });
      setSessionLocked((prev) => ({ ...prev, [q.id]: { selected: optId, isCorrect } }));
    },
    [currentQ, isLocked, isRetrying, recordAdvAttempt]
  );

  const handleRetry = () => {
    if (!currentQ) return;
    setSessionLocked((prev) => {
      const next = { ...prev };
      delete next[currentQ.id];
      return next;
    });
    setRetryingIds((prev) => ({ ...prev, [currentQ.id]: true }));
    enteredAtRef.current = Date.now();
  };

  const handleSaveNote = async () => {
    if (!currentQ) return;
    await saveAdvNote(currentQ, noteDraft.trim());
    setNoteSaved(true);
    window.setTimeout(() => setNoteSaved(false), 1800);
  };

  const updateParam = (key: string, val: string | null) => {
    setQueueEpoch((e) => e + 1);
    const next = new URLSearchParams(searchParams);
    if (!val || val === 'all') next.delete(key);
    else next.set(key, val);
    next.delete('q');
    setSearchParams(next);
  };

  const toggleShuffleQ = () => {
    setQShuffleSeed(Date.now() % 100000);
    updateParam('sq', shuffleQuestions ? null : '1');
  };

  const toggleShuffleO = () => {
    setOptShuffleSeed(Date.now() % 100000);
    const next = new URLSearchParams(searchParams);
    if (shuffleOptions) next.delete('so');
    else next.set('so', '1');
    setSearchParams(next);
  };

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (Number.isNaN(num)) return;
    const idx = filteredQuestions.findIndex((q) => q.questionNumber === num);
    if (idx >= 0) {
      setCurrentIndex(idx);
      setJumpInput('');
    }
  };

  const fontSizeCls =
    settings.fontSize === 'lg'
      ? 'text-lg sm:text-[19px]'
      : settings.fontSize === 'sm'
        ? 'text-sm sm:text-[15px]'
        : 'text-base sm:text-[17px]';

  const diffBadge = (d: string) =>
    d === 'Difficult'
      ? 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300'
      : d === 'Moderate'
        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
        : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';

  const prioBadge = (p: string) =>
    p === 'High'
      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
      : p === 'Medium'
        ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400';

  return (
    <div className="space-y-3 sm:space-y-4 max-w-4xl mx-auto w-full min-w-0">
      {/* Header Control Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-3 sm:p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3 min-w-0 max-w-full overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
            <Link
              to="/advanced-bank"
              className="inline-flex items-center justify-center gap-1 min-h-[40px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-bold transition shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Bank
            </Link>

            <select
              value={chapterId}
              onChange={(e) => {
                setQueueEpoch((x) => x + 1);
                navigate(`/advanced-bank/practice/${e.target.value}`);
              }}
              className="flex-1 min-w-0 sm:flex-none sm:max-w-[260px] min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 cursor-pointer truncate"
            >
              {advManifest?.chapters.map((c) => (
                <option key={c.id} value={c.id}>
                  Ch {c.id}: {c.shortName} ({c.questionCount})
                </option>
              ))}
            </select>

            {chapterMeta && chapterMeta.subChapters.length > 1 && (
              <select
                value={subFilter}
                onChange={(e) => updateParam('sub', e.target.value || null)}
                className="w-full sm:w-auto sm:max-w-[210px] min-h-[40px] px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 cursor-pointer truncate"
              >
                <option value="">All Topics ({chapterMeta.subChapters.length})</option>
                {chapterMeta.subChapters.map((s) => (
                  <option key={s.name} value={s.name}>
                    {s.name} ({s.count})
                  </option>
                ))}
              </select>
            )}

            <form
              onSubmit={handleJump}
              className="hidden md:flex items-center gap-1 px-2.5 min-h-[38px] rounded-xl bg-slate-100 dark:bg-slate-800"
            >
              <Hash className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="number"
                min={1}
                max={200}
                placeholder="1-200"
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                className="w-12 bg-transparent text-xs font-semibold focus:outline-none"
              />
            </form>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={toggleShuffleQ}
              className={`inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                shuffleQuestions
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
              title="Shuffle Questions"
            >
              <Shuffle className="w-3.5 h-3.5" /> Qs
            </button>
            <button
              onClick={toggleShuffleO}
              className={`inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                shuffleOptions
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
              title="Shuffle Options"
            >
              <Shuffle className="w-3.5 h-3.5" /> Opts
            </button>
            <button
              onClick={() => setShowNavGrid((v) => !v)}
              className={`inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                showNavGrid
                  ? 'bg-[#0F1E3D] text-white border-transparent'
                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              {filteredQuestions.length > 0 ? `${safeIndex + 1}/${filteredQuestions.length}` : '0/0'}
            </button>
          </div>
        </div>

        {/* Filter Pills — wraps cleanly on mobile */}
        <div className="flex flex-wrap items-center gap-1.5 pb-0.5">
          {FILTER_OPTIONS.map((f) => (
            <button
              key={f.value}
              onClick={() => updateParam('filter', f.value)}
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
      </div>

      {/* Collapsible Navigator Grid */}
      {showNavGrid && filteredQuestions.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Advanced Bank Navigator ({filteredQuestions.length} Qs)
            </span>
            <button onClick={() => setShowNavGrid(false)} className="text-slate-400 hover:text-slate-700">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-8 sm:grid-cols-12 md:grid-cols-16 gap-1.5 max-h-56 overflow-y-auto">
            {filteredQuestions.map((q, idx) => {
              const st = advStates.get(q.id);
              let cls = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
              if (st?.latestCorrect === true) cls = 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300';
              else if (st?.latestCorrect === false) cls = 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300';
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setShowNavGrid(false);
                  }}
                  className={`relative h-8 rounded-lg text-xs font-bold cursor-pointer ${cls} ${
                    idx === safeIndex ? 'ring-2 ring-blue-600 ring-offset-1 dark:ring-offset-slate-900' : ''
                  }`}
                >
                  {q.questionNumber}
                  {st?.isBookmarked && <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-500" />}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Question Card */}
      {advLoading ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-10 border border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
          Loading Advanced Question Bank...
        </div>
      ) : !currentQ ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-10 border border-slate-200 dark:border-slate-800 text-center space-y-3">
          <AlertCircle className="w-10 h-10 text-slate-400 mx-auto" />
          <h2 className="text-lg font-bold">No questions match this filter</h2>
          <button
            onClick={() => updateParam('filter', 'all')}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold cursor-pointer"
          >
            Show All 200 Questions
          </button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden"
          >
            {/* Metadata Header */}
            <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span className="px-2.5 py-1 rounded-lg bg-[#0F1E3D] text-white font-bold">
                  Adv Q.{currentQ.questionNumber}
                </span>
                <span className={`px-2 py-0.5 rounded-md font-bold ${diffBadge(currentQ.difficulty)}`}>
                  {currentQ.difficulty}
                </span>
                <span className={`px-2 py-0.5 rounded-md font-bold ${prioBadge(currentQ.priority)}`}>
                  {currentQ.priority} Priority
                </span>
                <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold">
                  {currentQ.category}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden mr-1">
                  <button
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    disabled={safeIndex === 0}
                    className="px-2 py-1.5 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 transition cursor-pointer"
                    title="Previous Question"
                    aria-label="Previous question"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-1.5 text-[11px] font-bold text-slate-500 dark:text-slate-400 border-x border-slate-200 dark:border-slate-700 select-none">
                    {safeIndex + 1}/{filteredQuestions.length}
                  </span>
                  <button
                    onClick={() => setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))}
                    disabled={safeIndex >= filteredQuestions.length - 1}
                    className="inline-flex items-center gap-0.5 px-2.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold disabled:opacity-35 transition cursor-pointer"
                    title="Next Question"
                  >
                    Next <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  onClick={() => setShowNoteBox((v) => !v)}
                  className={`p-1.5 rounded-lg border transition cursor-pointer ${
                    currentState?.note?.trim()
                      ? 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-300 text-indigo-600'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                  title="Personal Note"
                >
                  <StickyNote className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleAdvNeedsRevision(currentQ)}
                  className={`p-1.5 rounded-lg border transition cursor-pointer ${
                    currentState?.needsRevision
                      ? 'bg-orange-50 dark:bg-orange-950/60 border-orange-300 text-orange-600'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                  title="Flag for Smart Revision"
                >
                  <Flag className="w-4 h-4" />
                </button>
                <button
                  onClick={() => toggleAdvBookmark(currentQ)}
                  className={`p-1.5 rounded-lg border transition cursor-pointer ${
                    currentState?.isBookmarked
                      ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 text-amber-600'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500'
                  }`}
                  title="Bookmark Question"
                >
                  {currentState?.isBookmarked ? (
                    <BookmarkCheck className="w-4 h-4" />
                  ) : (
                    <Bookmark className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6 space-y-5">
              {/* Topic, Concept & Source Reference */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-blue-700 dark:text-blue-400">
                  {currentQ.subChapter} • <span className="text-slate-600 dark:text-slate-300">{currentQ.conceptTag}</span>
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 font-medium">
                  <BookOpen className="w-3 h-3" /> {currentQ.sourceReference}
                </span>
              </div>

              {/* Question Stem (supports fenced code blocks, inline code, bold, math) */}
              <div className={`${fontSizeCls} font-semibold text-slate-900 dark:text-slate-100 leading-relaxed`}>
                <RichMathText text={currentQ.questionText} />
              </div>

              {/* 4 Options */}
              <div className="space-y-2.5">
                {displayedOptions.map((opt, visualIdx) => {
                  const visualLabel = ['A', 'B', 'C', 'D'][visualIdx];
                  const isSelected = effectiveSelected === opt.id;
                  const isCorrectOpt = currentQ.correctAnswer === opt.id;

                  let cardCls =
                    'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30';
                  let badgeCls = 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200';

                  if (isLocked) {
                    if (isCorrectOpt) {
                      cardCls =
                        'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-500 ring-1 ring-emerald-500/30';
                      badgeCls = 'bg-emerald-600 text-white';
                    } else if (isSelected && !isCorrectOpt) {
                      cardCls = 'bg-red-50 dark:bg-red-950/45 border-red-500 ring-1 ring-red-500/30';
                      badgeCls = 'bg-red-600 text-white';
                    } else {
                      cardCls = 'bg-slate-50/50 dark:bg-slate-900/40 border-slate-200/70 dark:border-slate-800 opacity-70';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.id)}
                      disabled={isLocked}
                      className={`w-full text-left flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl border-2 transition ${cardCls} ${
                        isLocked ? 'cursor-default' : 'cursor-pointer active:scale-[0.995]'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${badgeCls}`}
                      >
                        {shuffleOptions ? visualLabel : opt.id}
                      </span>
                      <span className="flex-1 min-w-0 text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 leading-relaxed [overflow-wrap:anywhere]">
                        <RichMathText text={opt.text} />
                      </span>
                      {isLocked && isCorrectOpt && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                      )}
                      {isLocked && isSelected && !isCorrectOpt && (
                        <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* TEACHER-GRADE EXPLANATION & WRONG-OPTION COACHING */}
              {isLocked && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="space-y-3.5 pt-2">
                  {/* Verdict Banner */}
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
                          {effectiveCorrect ? 'Correct Answer!' : 'Incorrect Answer — Let’s Master This Concept'}
                        </p>
                        {!effectiveCorrect && (
                          <p className="text-xs opacity-90 mt-0.5">
                            Correct Option:{' '}
                            <strong>
                              <RichMathText
                                text={currentQ.options.find((o) => o.id === currentQ.correctAnswer)?.text || ''}
                              />
                            </strong>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={handleRetry}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" /> Retry
                      </button>
                      <button
                        onClick={() => setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))}
                        disabled={safeIndex >= filteredQuestions.length - 1}
                        className="inline-flex items-center gap-1 px-4 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold disabled:opacity-40 transition shadow-sm cursor-pointer"
                      >
                        Next Question <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Specific explanation of WHY the user's wrong option was wrong */}
                  {!effectiveCorrect && effectiveSelected && currentQ.wrongOptionNotes?.[effectiveSelected] && (
                    <div className="p-4 rounded-xl bg-amber-50/90 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-800/70 space-y-1">
                      <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                        Why Your Selected Option Was Incorrect
                      </p>
                      <p className="text-sm text-amber-950 dark:text-amber-100 leading-relaxed">
                        <RichMathText text={currentQ.wrongOptionNotes[effectiveSelected]} />
                      </p>
                    </div>
                  )}

                  {/* Detailed Explanation */}
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-3">
                    <div>
                      <h3 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-400 mb-1.5">
                        Why the Correct Answer Is Right
                      </h3>
                      <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        <RichMathText text={currentQ.explanation} />
                      </div>
                    </div>

                    {/* Underlying Concept in Simple Language */}
                    <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 dark:text-indigo-400 flex items-center gap-1.5 mb-1">
                        <Lightbulb className="w-3.5 h-3.5" /> Underlying Concept (Teacher-Level Summary)
                      </h4>
                      <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                        <RichMathText text={currentQ.conceptSummary} />
                      </div>
                    </div>

                    {/* Concrete Worked Example */}
                    {currentQ.example && (
                      <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 mb-1">
                          <Sparkles className="w-3.5 h-3.5" /> Worked Example / Illustration
                        </h4>
                        <div className="text-xs sm:text-sm bg-white dark:bg-slate-900 p-3 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 leading-relaxed">
                          <RichMathText text={currentQ.example} />
                        </div>
                      </div>
                    )}

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span>Source: {currentQ.sourceReference}</span>
                      <span>Relevance: {currentQ.examRelevance}</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Personal Study Note */}
              {showNoteBox && (
                <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-indigo-800 dark:text-indigo-300 inline-flex items-center gap-1.5">
                      <StickyNote className="w-3.5 h-3.5" /> My Note (Synced Across Devices)
                    </span>
                    {noteSaved && <span className="text-emerald-600 font-semibold">Saved ✓</span>}
                  </div>
                  <textarea
                    rows={2}
                    value={noteDraft}
                    onChange={(e) => setNoteDraft(e.target.value)}
                    placeholder="Add your shortcut formula or teaching point..."
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <div className="flex justify-end">
                    <button
                      onClick={handleSaveNote}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Note
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Prev/Next */}
            <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <button
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                disabled={safeIndex === 0}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm font-semibold disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <span className="text-xs font-semibold text-slate-500">
                {safeIndex + 1} of {filteredQuestions.length}
              </span>
              <button
                onClick={() => setCurrentIndex((i) => Math.min(filteredQuestions.length - 1, i + 1))}
                disabled={safeIndex >= filteredQuestions.length - 1}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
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
