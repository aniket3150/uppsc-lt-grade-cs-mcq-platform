import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Clock,
  Flag,
  ChevronLeft,
  ChevronRight,
  Send,
  Grid,
  X,
  AlertTriangle,
  Eraser,
} from 'lucide-react';
import { useAdvanced } from '../context/AdvancedContext';
import { RichMathText } from '../components/RichMathText';
import type { AdvancedQuestion, AdvMockSession } from '../types/advanced';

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

function deterministicShuffleOptions(q: AdvancedQuestion, sessionId: string) {
  const seedStr = `${sessionId}:${q.id}`;
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const items = [...q.options];
  for (let i = items.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    const j = (h >>> 0) % (i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  const labels: Array<'A' | 'B' | 'C' | 'D'> = ['A', 'B', 'C', 'D'];
  return items.map((opt, idx) => ({
    displayId: labels[idx],
    canonicalId: opt.id,
    text: opt.text,
  }));
}

export const TreMockRunnerPage: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const navigate = useNavigate();
  const { advMockSessions, advQuestionMap, advManifest, saveAdvMockSession, recordAdvAttempt } =
    useAdvanced();

  const existing = useMemo(
    () => advMockSessions.find((s) => s.id === sessionId) || null,
    [advMockSessions, sessionId]
  );

  const [session, setSession] = useState<AdvMockSession | null>(existing);
  const [remainingSec, setRemainingSec] = useState<number>(existing?.remainingSeconds ?? 0);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [showMobilePalette, setShowMobilePalette] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const qEnteredAtRef = useRef<number>(Date.now());
  const sessionRef = useRef<AdvMockSession | null>(session);
  const remainingRef = useRef<number>(remainingSec);
  const autoSubmittedRef = useRef<boolean>(false);

  useEffect(() => {
    if (existing && !session) {
      setSession(existing);
      setRemainingSec(existing.remainingSeconds);
    }
  }, [existing, session]);

  useEffect(() => {
    sessionRef.current = session;
  }, [session]);

  useEffect(() => {
    remainingRef.current = remainingSec;
  }, [remainingSec]);

  useEffect(() => {
    if (existing?.status === 'completed') {
      navigate(`/tre-mock/result/${existing.id}`, { replace: true });
    }
  }, [existing, navigate]);

  const finalizeAndSubmit = useCallback(async () => {
    const cur = sessionRef.current;
    if (!cur || submitting || cur.status === 'completed') return;
    setSubmitting(true);

    const now = Date.now();
    const curQId = cur.questionIds[cur.currentIndex];
    const delta = Math.max(1, Math.round((now - qEnteredAtRef.current) / 1000));
    const timePerQuestion = {
      ...cur.timePerQuestion,
      [curQId]: (cur.timePerQuestion[curQId] || 0) + delta,
    };

    let attempted = 0;
    let correct = 0;
    let incorrect = 0;

    const chAgg = new Map<
      string,
      { chapterId: string; chapterName: string; total: number; attempted: number; correct: number; incorrect: number }
    >();
    const conceptAgg = new Map<
      string,
      { conceptTag: string; chapterId: string; incorrect: number; total: number }
    >();

    const chNameMap = new Map<string, string>();
    for (const c of advManifest?.chapters || []) chNameMap.set(c.id, c.shortName);

    for (const qId of cur.questionIds) {
      const q = advQuestionMap.get(qId);
      if (!q) continue;
      let ch = chAgg.get(q.chapterId);
      if (!ch) {
        ch = {
          chapterId: q.chapterId,
          chapterName: chNameMap.get(q.chapterId) || q.chapterName,
          total: 0,
          attempted: 0,
          correct: 0,
          incorrect: 0,
        };
        chAgg.set(q.chapterId, ch);
      }
      ch.total++;

      const cKey = `${q.chapterId}::${q.conceptTag}`;
      let cRec = conceptAgg.get(cKey);
      if (!cRec) {
        cRec = { conceptTag: q.conceptTag, chapterId: q.chapterId, incorrect: 0, total: 0 };
        conceptAgg.set(cKey, cRec);
      }
      cRec.total++;

      const picked = cur.answers[qId];
      if (picked) {
        attempted++;
        ch.attempted++;
        if (picked === q.correctAnswer) {
          correct++;
          ch.correct++;
        } else {
          incorrect++;
          ch.incorrect++;
          cRec.incorrect++;
        }
        await recordAdvAttempt({
          question: q,
          selectedOption: picked,
          mode: 'mock',
          timeSpentSec: timePerQuestion[qId] || 15,
          examSessionId: cur.id,
        });
      }
    }

    const totalQuestions = cur.questionIds.length;
    const unattempted = totalQuestions - attempted;
    const { correctMarks, negativeMarks } = cur.config.markingScheme;
    const rawScore = correct * correctMarks - incorrect * negativeMarks;
    const score = Number(rawScore.toFixed(2));
    const maxScore = Number((totalQuestions * correctMarks).toFixed(2));
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const totalDurationSec = cur.config.durationMinutes * 60;
    const timeTakenSeconds = Math.max(1, totalDurationSec - remainingRef.current);

    const completed: AdvMockSession = {
      ...cur,
      timePerQuestion,
      remainingSeconds: remainingRef.current,
      completedAt: now,
      updatedAt: now,
      status: 'completed',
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
        chapterBreakdown: [...chAgg.values()]
          .sort((a, b) => a.chapterId.localeCompare(b.chapterId))
          .map((c) => ({
            ...c,
            accuracy: c.attempted > 0 ? Math.round((c.correct / c.attempted) * 100) : 0,
          })),
        weakConcepts: [...conceptAgg.values()]
          .filter((c) => c.incorrect > 0)
          .sort((a, b) => b.incorrect - a.incorrect)
          .slice(0, 12),
      },
    };

    await saveAdvMockSession(completed);
    navigate(`/tre-mock/result/${completed.id}`, { replace: true });
  }, [advManifest, advQuestionMap, navigate, recordAdvAttempt, saveAdvMockSession, submitting]);

  // Countdown timer + periodic auto-save every 10 seconds
  useEffect(() => {
    if (!session || session.status === 'completed') return;
    let tick = 0;
    const timer = window.setInterval(() => {
      tick++;
      setRemainingSec((prev) => {
        if (prev <= 1) {
          if (!autoSubmittedRef.current) {
            autoSubmittedRef.current = true;
            finalizeAndSubmit();
          }
          return 0;
        }
        return prev - 1;
      });
      if (tick % 10 === 0 && sessionRef.current) {
        saveAdvMockSession({ ...sessionRef.current, remainingSeconds: remainingRef.current });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [session?.id, session?.status, finalizeAndSubmit, saveAdvMockSession]);

  const currentQId = session ? session.questionIds[session.currentIndex] : '';
  const currentQ = currentQId ? advQuestionMap.get(currentQId) || null : null;

  const displayedOptions = useMemo(() => {
    if (!currentQ || !session) return [];
    if (session.config.shuffleOptions) {
      return deterministicShuffleOptions(currentQ, session.id);
    }
    return currentQ.options.map((o) => ({
      displayId: o.id,
      canonicalId: o.id,
      text: o.text,
    }));
  }, [currentQ, session?.id, session?.config.shuffleOptions]);

  const persistUpdate = useCallback(
    (updater: (prev: AdvMockSession) => AdvMockSession) => {
      setSession((prev) => {
        if (!prev) return prev;
        const next = updater(prev);
        const withTimer = { ...next, remainingSeconds: remainingRef.current, updatedAt: Date.now() };
        saveAdvMockSession(withTimer);
        return withTimer;
      });
    },
    [saveAdvMockSession]
  );

  const jumpTo = (targetIdx: number) => {
    if (!session || targetIdx < 0 || targetIdx >= session.questionIds.length) return;
    const now = Date.now();
    const delta = Math.max(1, Math.round((now - qEnteredAtRef.current) / 1000));
    qEnteredAtRef.current = now;
    const oldId = session.questionIds[session.currentIndex];
    const newId = session.questionIds[targetIdx];

    persistUpdate((prev) => ({
      ...prev,
      currentIndex: targetIdx,
      visited: { ...prev.visited, [newId]: true },
      timePerQuestion: { ...prev.timePerQuestion, [oldId]: (prev.timePerQuestion[oldId] || 0) + delta },
    }));
    setShowMobilePalette(false);
  };

  const selectOption = (canonicalId: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQId) return;
    persistUpdate((prev) => ({
      ...prev,
      answers: { ...prev.answers, [currentQId]: canonicalId },
    }));
  };

  const clearResponse = () => {
    if (!currentQId) return;
    persistUpdate((prev) => {
      const nextAns = { ...prev.answers };
      delete nextAns[currentQId];
      return { ...prev, answers: nextAns };
    });
  };

  const toggleReviewAndNext = () => {
    if (!session || !currentQId) return;
    const nextIdx =
      session.currentIndex < session.questionIds.length - 1 ? session.currentIndex + 1 : session.currentIndex;
    const nextQId = session.questionIds[nextIdx];
    persistUpdate((prev) => ({
      ...prev,
      markedForReview: { ...prev.markedForReview, [currentQId]: !prev.markedForReview[currentQId] },
      currentIndex: nextIdx,
      visited: { ...prev.visited, [nextQId]: true },
    }));
  };

  if (!session || !currentQ) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-4">
        <p className="text-slate-600 dark:text-slate-300 font-semibold">Mock test session not found.</p>
        <button
          onClick={() => navigate('/tre-mock')}
          className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold cursor-pointer"
        >
          Back to TRE 4.0 Mock Setup
        </button>
      </div>
    );
  }

  const counts = session.questionIds.reduce(
    (acc, qId) => {
      const ans = Boolean(session.answers[qId]);
      const rev = Boolean(session.markedForReview[qId]);
      const vis = Boolean(session.visited[qId]);
      if (ans && rev) acc.ansAndRev++;
      else if (rev) acc.revOnly++;
      else if (ans) acc.answered++;
      else if (vis) acc.visitedUnans++;
      else acc.notVisited++;
      return acc;
    },
    { answered: 0, visitedUnans: 0, revOnly: 0, ansAndRev: 0, notVisited: 0 }
  );

  const selectedCanonical = session.answers[currentQId];
  const isMarked = Boolean(session.markedForReview[currentQId]);
  const isLowTime = remainingSec <= 300;

  const renderPaletteGrid = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-emerald-500" /> Answered ({counts.answered})
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-blue-500" /> Unanswered ({counts.visitedUnans})
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-orange-500" /> Review ({counts.revOnly})
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-purple-600" /> Ans+Rev ({counts.ansAndRev})
        </span>
        <span className="flex items-center gap-1.5 col-span-2">
          <span className="w-3 h-3 rounded bg-slate-300 dark:bg-slate-700" /> Not Visited ({counts.notVisited})
        </span>
      </div>

      <div className="grid grid-cols-5 gap-2 max-h-[52vh] overflow-y-auto pr-1">
        {session.questionIds.map((qId, idx) => {
          const ans = Boolean(session.answers[qId]);
          const rev = Boolean(session.markedForReview[qId]);
          const vis = Boolean(session.visited[qId]);
          let color = 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300';
          if (ans && rev) color = 'bg-purple-600 text-white';
          else if (rev) color = 'bg-orange-500 text-white';
          else if (ans) color = 'bg-emerald-500 text-white';
          else if (vis) color = 'bg-blue-500 text-white';

          return (
            <button
              key={qId}
              onClick={() => jumpTo(idx)}
              className={`h-9 rounded-lg text-xs font-bold transition cursor-pointer ${color} ${
                idx === session.currentIndex ? 'ring-2 ring-offset-2 ring-[#0F1E3D] dark:ring-white' : ''
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Top CBT Header */}
      <header className="sticky top-0 z-30 bg-[#0F1E3D] text-white px-4 py-3 flex items-center justify-between gap-3 shadow-md">
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-bold truncate">{session.title}</p>
          <p className="text-[11px] text-blue-200">
            Q {session.currentIndex + 1} of {session.questionIds.length} · Marking: +
            {session.config.markingScheme.correctMarks} / -{session.config.markingScheme.negativeMarks}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono font-extrabold text-sm ${
              isLowTime ? 'bg-red-600 animate-pulse' : 'bg-white/15'
            }`}
          >
            <Clock className="w-4 h-4" />
            {formatTimer(remainingSec)}
          </div>
          <button
            onClick={() => setShowMobilePalette(true)}
            className="lg:hidden p-2 rounded-xl bg-white/15 hover:bg-white/25 cursor-pointer"
            title="Question Palette"
          >
            <Grid className="w-4 h-4" />
          </button>
          <button
            onClick={() => setShowSubmitModal(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            Submit
          </button>
        </div>
      </header>

      {/* Main Split Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Question Canvas */}
        <div className="lg:col-span-8 xl:col-span-9 flex flex-col justify-between bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-blue-600 text-white text-xs font-extrabold">
                  Question {session.currentIndex + 1}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold">
                  Ch {currentQ.chapterId}: {currentQ.subChapter}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-600 dark:text-slate-300">
                  {currentQ.difficulty}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {isMarked && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-xs font-bold">
                    <Flag className="w-3.5 h-3.5" /> Marked
                  </span>
                )}
                <div className="inline-flex items-center rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden">
                  <button
                    onClick={() => jumpTo(session.currentIndex - 1)}
                    disabled={session.currentIndex === 0}
                    className="px-2 py-1 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-35 cursor-pointer"
                    title="Previous Question"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  {session.currentIndex < session.questionIds.length - 1 ? (
                    <button
                      onClick={() => jumpTo(session.currentIndex + 1)}
                      className="inline-flex items-center gap-0.5 px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
                      title="Save & Next"
                    >
                      Save &amp; Next <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowSubmitModal(true)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                    >
                      Finish
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="text-base sm:text-lg font-semibold leading-relaxed">
              <RichMathText text={currentQ.questionText} />
            </div>

            {/* Strictly neutral exam option colors (NEVER reveal correctness!) */}
            <div className="space-y-2.5">
              {displayedOptions.map((opt) => {
                const isSelected = selectedCanonical === opt.canonicalId;
                return (
                  <button
                    key={opt.displayId}
                    onClick={() => selectOption(opt.canonicalId)}
                    className={`w-full text-left flex items-start gap-3 p-4 rounded-xl border-2 transition cursor-pointer ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-950 dark:text-blue-100'
                        : 'border-slate-200 dark:border-slate-700 hover:border-blue-400 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {opt.displayId}
                    </span>
                    <span className="text-sm sm:text-base flex-1 pt-0.5">
                      <RichMathText text={opt.text} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-6 mt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={toggleReviewAndNext}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-100 dark:bg-orange-950/50 text-orange-800 dark:text-orange-200 text-xs font-bold hover:bg-orange-200 cursor-pointer"
              >
                <Flag className="w-3.5 h-3.5" />
                {isMarked ? 'Unmark Review' : 'Mark for Review & Next'}
              </button>
              <button
                onClick={clearResponse}
                disabled={!selectedCanonical}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Eraser className="w-3.5 h-3.5" /> Clear
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => jumpTo(session.currentIndex - 1)}
                disabled={session.currentIndex === 0}
                className="inline-flex items-center gap-1 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" /> Prev
              </button>
              {session.currentIndex < session.questionIds.length - 1 ? (
                <button
                  onClick={() => jumpTo(session.currentIndex + 1)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold cursor-pointer"
                >
                  Save &amp; Next <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Finish &amp; Submit
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Desktop Question Palette */}
        <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-xs h-fit sticky top-20">
          <h3 className="text-sm font-bold mb-3">Question Palette</h3>
          {renderPaletteGrid()}
        </aside>
      </div>

      {/* Mobile Palette Drawer */}
      {showMobilePalette && (
        <div className="lg:hidden fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setShowMobilePalette(false)} />
          <div className="relative w-80 max-w-[85vw] bg-white dark:bg-slate-900 h-full p-5 z-10 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm">Question Palette</h3>
              <button onClick={() => setShowMobilePalette(false)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderPaletteGrid()}
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-2.5 text-amber-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Submit Bihar TRE 4.0 Mock?</h3>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40">
                <p className="text-slate-500">Answered</p>
                <p className="text-lg font-extrabold text-emerald-700 dark:text-emerald-400">
                  {counts.answered + counts.ansAndRev}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800">
                <p className="text-slate-500">Unanswered</p>
                <p className="text-lg font-extrabold">
                  {counts.visitedUnans + counts.revOnly + counts.notVisited}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Once submitted, your scorecard, chapter breakdown, concept weakness diagnosis, and teacher-grade
              solutions will be generated immediately.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
              >
                Continue Test
              </button>
              <button
                onClick={finalizeAndSubmit}
                disabled={submitting}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
              >
                {submitting ? 'Evaluating...' : 'Confirm & Submit'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
