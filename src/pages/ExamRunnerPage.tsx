import React, { useEffect, useMemo, useRef, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Send,
  Eraser,
  Grid,
  X,
  AlertTriangle,
  FileText,
  Image as ImageIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QuestionTextDisplay } from '../components/QuestionContent';
import type { ExamSession, PaletteStatus } from '../types';

function formatTimer(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(s / 3600);
  const mins = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (hrs > 0) {
    return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }
  return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

export const ExamRunnerPage: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const {
    examSessions,
    questionMap,
    manifest,
    settings,
    saveExamSession,
    recordAttempt,
    openPdfPage,
  } = useApp();

  const storedSession = examSessions.find((s) => s.id === sessionId) || null;
  const [session, setSession] = useState<ExamSession | null>(storedSession);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const lastTickRef = useRef<number>(Date.now());
  const sessionRef = useRef<ExamSession | null>(session);
  sessionRef.current = session;

  // Hydrate if examSessions arrived asynchronously
  useEffect(() => {
    if (!session && storedSession) {
      setSession(storedSession);
    }
  }, [storedSession, session]);

  // Redirect if already completed
  useEffect(() => {
    if (session && session.status === 'completed') {
      navigate(`/exam/result/${session.id}`, { replace: true });
    }
  }, [session, navigate]);

  const submitExam = useCallback(async () => {
    const active = sessionRef.current;
    if (!active || submitting || active.status === 'completed') return;
    setSubmitting(true);

    const { correctMarks, negativeMarks } = active.config.markingScheme;
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    const chapterAgg = new Map<
      string,
      { chapterId: string; chapterName: string; total: number; attempted: number; correct: number; incorrect: number }
    >();

    for (const qId of active.questionIds) {
      const q = questionMap.get(qId);
      if (!q) continue;

      const chMeta = manifest?.chapters.find((c) => c.id === q.chapterId);
      let chRec = chapterAgg.get(q.chapterId);
      if (!chRec) {
        chRec = {
          chapterId: q.chapterId,
          chapterName: chMeta?.shortName || q.chapterName,
          total: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
        };
        chapterAgg.set(q.chapterId, chRec);
      }
      chRec.total++;

      const ans = active.answers[qId];
      if (ans) {
        attempted++;
        chRec.attempted++;
        const isCorr = q.correctAnswer === '*' || ans.toUpperCase() === q.correctAnswer.toUpperCase();
        if (isCorr) {
          correct++;
          chRec.correct++;
        } else {
          incorrect++;
          chRec.incorrect++;
        }

        // Persist historical attempt to IndexedDB
        await recordAttempt({
          question: q,
          selectedOption: ans,
          mode: 'exam',
          timeSpentSec: active.timePerQuestion[qId] || 15,
          examSessionId: active.id,
        });
      }
    }

    const totalQuestions = active.questionIds.length;
    const unattempted = totalQuestions - attempted;
    const rawScore = correct * correctMarks - incorrect * negativeMarks;
    const score = Number(rawScore.toFixed(2));
    const maxScore = Number((totalQuestions * correctMarks).toFixed(2));
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const totalAllocated = active.config.durationMinutes * 60;
    const timeTakenSeconds = Math.max(1, totalAllocated - active.remainingSeconds);

    const completedSession: ExamSession = {
      ...active,
      status: 'completed',
      completedAt: Date.now(),
      summary: {
        totalQuestions,
        attempted,
        correct,
        incorrect,
        unattempted,
        accuracy,
        score,
        maxScore,
        timeTakenSeconds,
        chapterBreakdown: [...chapterAgg.values()]
          .sort((a, b) => a.chapterId.localeCompare(b.chapterId))
          .map((c) => ({
            ...c,
            accuracy: c.attempted > 0 ? Math.round((c.correct / c.attempted) * 100) : 0,
          })),
      },
    };

    await saveExamSession(completedSession);
    if (document.fullscreenElement) {
      try {
        await document.exitFullscreen();
      } catch {}
    }
    navigate(`/exam/result/${completedSession.id}`, { replace: true });
  }, [submitting, questionMap, manifest, recordAttempt, saveExamSession, navigate]);

  // Countdown timer + periodic auto-save every 5 seconds
  useEffect(() => {
    if (!session || session.status !== 'in_progress') return;
    let tickCount = 0;
    const interval = setInterval(() => {
      tickCount++;
      setSession((prev) => {
        if (!prev || prev.status !== 'in_progress') return prev;
        const currQId = prev.questionIds[prev.currentIndex];
        const nextRem = Math.max(0, prev.remainingSeconds - 1);
        const nextTimeMap = {
          ...prev.timePerQuestion,
          [currQId]: (prev.timePerQuestion[currQId] || 0) + 1,
        };
        const next: ExamSession = {
          ...prev,
          remainingSeconds: nextRem,
          timePerQuestion: nextTimeMap,
        };
        if (tickCount % 5 === 0) {
          saveExamSession(next);
        }
        return next;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [session?.id, session?.status, saveExamSession]);

  // Auto-submit when timer hits 0
  useEffect(() => {
    if (session && session.status === 'in_progress' && session.remainingSeconds === 0 && !submitting) {
      submitExam();
    }
  }, [session?.remainingSeconds, session?.status, submitting, submitExam]);

  const mutateSession = useCallback(
    (updater: (prev: ExamSession) => ExamSession) => {
      setSession((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        saveExamSession(next);
        return next;
      });
    },
    [saveExamSession]
  );

  const currentQId = session ? session.questionIds[session.currentIndex] : '';
  const currentQ = currentQId ? questionMap.get(currentQId) || null : null;

  const goToIndex = useCallback(
    (idx: number) => {
      mutateSession((prev) => {
        const clamped = Math.max(0, Math.min(prev.questionIds.length - 1, idx));
        const targetId = prev.questionIds[clamped];
        return {
          ...prev,
          currentIndex: clamped,
          visited: { ...prev.visited, [targetId]: true },
        };
      });
      lastTickRef.current = Date.now();
    },
    [mutateSession]
  );

  const selectAnswer = useCallback(
    (optId: string) => {
      if (!currentQId) return;
      mutateSession((prev) => ({
        ...prev,
        answers: { ...prev.answers, [currentQId]: optId },
        visited: { ...prev.visited, [currentQId]: true },
      }));
    },
    [currentQId, mutateSession]
  );

  const clearResponse = useCallback(() => {
    if (!currentQId) return;
    mutateSession((prev) => {
      const nextAns = { ...prev.answers };
      delete nextAns[currentQId];
      return { ...prev, answers: nextAns };
    });
  }, [currentQId, mutateSession]);

  const toggleMarkReviewAndNext = useCallback(() => {
    if (!currentQId || !session) return;
    mutateSession((prev) => {
      const nextIdx = Math.min(prev.questionIds.length - 1, prev.currentIndex + 1);
      const nextId = prev.questionIds[nextIdx];
      return {
        ...prev,
        markedForReview: {
          ...prev.markedForReview,
          [currentQId]: !prev.markedForReview[currentQId],
        },
        currentIndex: nextIdx,
        visited: { ...prev.visited, [nextId]: true },
      };
    });
  }, [currentQId, session, mutateSession]);

  const saveAndNext = useCallback(() => {
    if (!session) return;
    if (session.currentIndex < session.questionIds.length - 1) {
      goToIndex(session.currentIndex + 1);
    }
  }, [session, goToIndex]);

  // Keyboard shortcuts during exam
  useEffect(() => {
    if (!session || !currentQ) return;
    const onKey = (e: KeyboardEvent) => {
      if (showSubmitModal) return;
      const k = e.key.toLowerCase();
      const map: Record<string, string> = { '1': 'A', '2': 'B', '3': 'C', '4': 'D', '5': 'E', a: 'A', b: 'B', c: 'C', d: 'D', e: 'E' };
      if (map[k] && currentQ.options.some((o) => o.id === map[k])) {
        selectAnswer(map[k]);
      } else if (k === 'arrowright' || k === 'n') {
        saveAndNext();
      } else if (k === 'arrowleft' || k === 'p') {
        goToIndex(session.currentIndex - 1);
      } else if (k === 'm') {
        toggleMarkReviewAndNext();
      } else if (k === 'c') {
        clearResponse();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [session, currentQ, showSubmitModal, selectAnswer, saveAndNext, goToIndex, toggleMarkReviewAndNext, clearResponse]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {}
  };

  // Compute 5-color palette statuses
  const paletteStats = useMemo(() => {
    if (!session) {
      return {
        not_visited: 0,
        visited_unanswered: 0,
        answered: 0,
        marked_review: 0,
        answered_marked: 0,
        getStatus: (): PaletteStatus => 'not_visited',
      };
    }

    const getStatus = (qId: string): PaletteStatus => {
      const ans = Boolean(session.answers[qId]);
      const marked = Boolean(session.markedForReview[qId]);
      const visited = Boolean(session.visited[qId]);
      if (ans && marked) return 'answered_marked';
      if (marked) return 'marked_review';
      if (ans) return 'answered';
      if (visited) return 'visited_unanswered';
      return 'not_visited';
    };

    const counts = {
      not_visited: 0,
      visited_unanswered: 0,
      answered: 0,
      marked_review: 0,
      answered_marked: 0,
    };
    for (const qId of session.questionIds) {
      counts[getStatus(qId)]++;
    }
    return { ...counts, getStatus };
  }, [session]);

  if (!session || !currentQ) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="text-center space-y-3">
          <p className="text-lg font-bold">Exam session not found</p>
          <button
            onClick={() => navigate('/exam')}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold"
          >
            Back to Exam Setup
          </button>
        </div>
      </div>
    );
  }

  const timerDanger = session.remainingSeconds <= 60;
  const timerWarn = session.remainingSeconds > 60 && session.remainingSeconds <= 300;

  const paletteColorClass = (status: PaletteStatus) => {
    switch (status) {
      case 'not_visited':
        return 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'; // Grey
      case 'visited_unanswered':
        return 'bg-blue-500 text-white'; // Blue
      case 'answered':
        return 'bg-emerald-600 text-white'; // Green
      case 'marked_review':
        return 'bg-orange-500 text-white'; // Orange
      case 'answered_marked':
        return 'bg-purple-600 text-white'; // Purple
    }
  };

  const renderPaletteContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Question Palette
          </h3>
          {showMobilePalette && (
            <button onClick={() => setShowMobilePalette(false)} className="lg:hidden p-1 text-slate-400">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* 5-Color Legend */}
        <div className="grid grid-cols-2 gap-1.5 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-slate-200 dark:bg-slate-700 shrink-0" />
            <span>Not Visited ({paletteStats.not_visited})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-blue-500 shrink-0" />
            <span>Unanswered ({paletteStats.visited_unanswered})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-emerald-600 shrink-0" />
            <span>Answered ({paletteStats.answered})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-orange-500 shrink-0" />
            <span>Marked ({paletteStats.marked_review})</span>
          </div>
          <div className="col-span-2 flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded bg-purple-600 shrink-0" />
            <span>Answered & Marked ({paletteStats.answered_marked})</span>
          </div>
        </div>
      </div>

      {/* Palette Grid */}
      <div className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-5 gap-2">
          {session.questionIds.map((qId, idx) => {
            const st = paletteStats.getStatus(qId);
            const isCurr = idx === session.currentIndex;
            return (
              <button
                key={qId}
                onClick={() => {
                  goToIndex(idx);
                  setShowMobilePalette(false);
                }}
                className={`h-9 rounded-lg text-xs font-bold transition cursor-pointer ${paletteColorClass(st)} ${
                  isCurr ? 'ring-2 ring-slate-900 dark:ring-white ring-offset-2 dark:ring-offset-slate-900 scale-105' : ''
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Submit button in palette footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setShowSubmitModal(true)}
          className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm flex items-center justify-center gap-2 transition shadow-sm cursor-pointer"
        >
          <Send className="w-4 h-4" /> Submit Test
        </button>
      </div>
    </div>
  );

  const selectedOpt = session.answers[currentQ.id] || null;
  const isMarked = !!session.markedForReview[currentQ.id];

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 dark:bg-slate-950">
      {/* Sticky Exam Top Bar */}
      <header className="sticky top-0 z-30 bg-[#0F1E3D] text-white px-4 py-3 shadow-md flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-sm sm:text-base font-bold truncate">{session.title}</h1>
          <p className="text-[11px] text-blue-200 truncate">
            {session.config.markingScheme.label} • Q {session.currentIndex + 1} of {session.questionIds.length}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Countdown Timer */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-bold text-sm sm:text-base border ${
              timerDanger
                ? 'bg-red-600 border-red-400 text-white animate-pulse'
                : timerWarn
                  ? 'bg-orange-500 border-orange-300 text-slate-950'
                  : 'bg-white/10 border-white/20 text-white'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>{formatTimer(session.remainingSeconds)}</span>
          </div>

          <button
            onClick={() => setShowMobilePalette(true)}
            className="lg:hidden inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold"
          >
            <Grid className="w-4 h-4" />
          </button>

          <button
            onClick={toggleFullscreen}
            className="hidden sm:flex p-2 rounded-xl bg-white/10 hover:bg-white/20 transition cursor-pointer"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition cursor-pointer"
          >
            Submit
          </button>
        </div>
      </header>

      {/* Main Exam Split View */}
      <div className="flex-1 flex min-h-0">
        {/* Question Area */}
        <div className="flex-1 flex flex-col min-w-0 px-3 sm:px-6 py-4 sm:py-6 max-w-4xl mx-auto w-full">
          <div className="flex-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col overflow-hidden">
            {/* Question Header */}
            <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-1 rounded-lg bg-[#0F1E3D] text-white font-bold">
                  Question {session.currentIndex + 1} / {session.questionIds.length}
                </span>
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  Ch {currentQ.chapterId}: {currentQ.subChapter}
                </span>
                {isMarked && (
                  <span className="px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300 font-semibold">
                    Marked for Review
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                  +{session.config.markingScheme.correctMarks}
                </span>
                {session.config.markingScheme.negativeMarks > 0 && (
                  <span className="text-red-500 font-semibold">
                    /-{session.config.markingScheme.negativeMarks}
                  </span>
                )}
                <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden ml-1">
                  <button
                    onClick={() => goToIndex(session.currentIndex - 1)}
                    disabled={session.currentIndex === 0}
                    className="px-2 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                    title="Previous Question"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => goToIndex(session.currentIndex + 1)}
                    disabled={session.currentIndex >= session.questionIds.length - 1}
                    className="inline-flex items-center gap-0.5 px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold disabled:opacity-35 cursor-pointer"
                    title="Save & Next"
                  >
                    Next <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Question Content (NO answers/explanations revealed!) */}
            <div className="flex-1 p-5 sm:p-6 space-y-5 overflow-y-auto">
              {currentQ.hasDiagram && (
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-200">
                  <span className="flex items-center gap-1.5 font-medium">
                    <ImageIcon className="w-4 h-4" />
                    Diagram question (Original PDF Page {currentQ.pdfPage})
                  </span>
                  <button
                    onClick={() => openPdfPage(currentQ.pdfPage)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-600 text-white font-semibold cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" /> View Diagram
                  </button>
                </div>
              )}

              <QuestionTextDisplay question={currentQ} languageDisplay={settings.languageDisplay} />

              {/* Neutral Exam Options — NEVER show green/red correctness during exam! */}
              <div className="space-y-2.5 pt-2">
                {currentQ.options.map((opt) => {
                  const isSelected = selectedOpt === opt.id;
                  return (
                    <button
                      key={opt.id}
                      onClick={() => selectAnswer(opt.id)}
                      className={`w-full text-left flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl border-2 transition cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-600 ring-1 ring-blue-600/30'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                      }`}
                    >
                      <span
                        className={`w-7 h-7 rounded-lg font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 ${
                          isSelected
                            ? 'bg-blue-600 text-white'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                        }`}
                      >
                        {opt.id}
                      </span>
                      <span className="flex-1 min-w-0 text-sm sm:text-[15px] text-slate-800 dark:text-slate-100 hindi-text leading-relaxed [overflow-wrap:anywhere]">
                        {opt.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Exam Bottom Controls */}
            <div className="px-4 sm:px-5 py-3.5 bg-slate-50 dark:bg-slate-800/60 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => goToIndex(session.currentIndex - 1)}
                  disabled={session.currentIndex === 0}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Prev
                </button>
                <button
                  onClick={clearResponse}
                  disabled={!selectedOpt}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 disabled:opacity-40 cursor-pointer"
                >
                  <Eraser className="w-4 h-4" /> Clear
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={toggleMarkReviewAndNext}
                  className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                    isMarked
                      ? 'bg-orange-500 text-white border-orange-500'
                      : 'bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border-orange-300 dark:border-orange-700'
                  }`}
                >
                  <Flag className="w-4 h-4" /> {isMarked ? 'Unmark' : 'Mark & Next'}
                </button>

                <button
                  onClick={saveAndNext}
                  disabled={session.currentIndex >= session.questionIds.length - 1}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold disabled:opacity-40 cursor-pointer"
                >
                  Save & Next <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Right Palette Sidebar */}
        <aside className="hidden lg:block w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shrink-0">
          {renderPaletteContent()}
        </aside>
      </div>

      {/* Mobile Palette Drawer */}
      {showMobilePalette && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setShowMobilePalette(false)} />
          <div className="relative w-80 max-w-[88vw] bg-white dark:bg-slate-900 h-full z-10 shadow-2xl">
            {renderPaletteContent()}
          </div>
        </div>
      )}

      {/* Submission Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Submit Examination?</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Time remaining: {formatTimer(session.remainingSeconds)}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200">
                <p className="opacity-75">Answered</p>
                <p className="text-lg font-extrabold">{paletteStats.answered + paletteStats.answered_marked}</p>
              </div>
              <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-200">
                <p className="opacity-75">Unanswered</p>
                <p className="text-lg font-extrabold">
                  {paletteStats.visited_unanswered + paletteStats.not_visited}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-orange-50 dark:bg-orange-950/40 text-orange-800 dark:text-orange-200">
                <p className="opacity-75">Marked for Review</p>
                <p className="text-lg font-extrabold">
                  {paletteStats.marked_review + paletteStats.answered_marked}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <p className="opacity-75">Total Questions</p>
                <p className="text-lg font-extrabold">{session.questionIds.length}</p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                disabled={submitting}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold cursor-pointer"
              >
                Continue Test
              </button>
              <button
                onClick={submitExam}
                disabled={submitting}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold cursor-pointer"
              >
                {submitting ? 'Submitting...' : 'Confirm & Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
