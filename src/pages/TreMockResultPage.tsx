import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Clock,
  AlertTriangle,
  Bookmark,
  Lightbulb,
  ArrowLeft,
  Brain,
  ClipboardCheck,
} from 'lucide-react';
import { useAdvanced } from '../context/AdvancedContext';
import { RichMathText } from '../components/RichMathText';

type ReviewFilter = 'all' | 'incorrect' | 'correct' | 'unattempted' | 'marked';

export const TreMockResultPage: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { advMockSessions, advQuestionMap, advStates, toggleAdvBookmark } = useAdvanced();
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const session = useMemo(
    () => advMockSessions.find((s) => s.id === sessionId) || null,
    [advMockSessions, sessionId]
  );

  const reviewItems = useMemo(() => {
    if (!session) return [];
    return session.questionIds
      .map((qId, idx) => {
        const q = advQuestionMap.get(qId);
        if (!q) return null;
        const selected = session.answers[qId] || null;
        const isCorrect = selected !== null && selected === q.correctAnswer;
        const isMarked = Boolean(session.markedForReview[qId]);
        return { idx: idx + 1, q, selected, isCorrect, isMarked };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .filter((item) => {
        if (filter === 'incorrect') return item.selected !== null && !item.isCorrect;
        if (filter === 'correct') return item.isCorrect;
        if (filter === 'unattempted') return item.selected === null;
        if (filter === 'marked') return item.isMarked;
        return true;
      });
  }, [session, advQuestionMap, filter]);

  if (!session || !session.summary) {
    return (
      <div className="py-20 text-center space-y-3">
        <p className="text-slate-600 dark:text-slate-300 font-semibold">Mock test scorecard not found.</p>
        <Link to="/tre-mock" className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold">
          Back to TRE 4.0 Mocks
        </Link>
      </div>
    );
  }

  const s = session.summary;
  const mins = Math.floor(s.timeTakenSeconds / 60);
  const secs = s.timeTakenSeconds % 60;

  return (
    <div className="space-y-6">
      {/* Scorecard Header */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] to-[#1E40AF] text-white p-6 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <Link
            to="/tre-mock"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" /> Back to TRE 4.0 Mocks
          </Link>
          <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-bold">
            {session.config.markingScheme.label}
          </span>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{session.title}</h1>
            <p className="text-xs text-blue-200 mt-1">
              Completed {new Date(session.completedAt || session.startedAt).toLocaleString()}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to="/ai-prep"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#0F1E3D] text-xs font-bold hover:bg-blue-50"
            >
              <Brain className="w-4 h-4" /> View AI Analysis
            </Link>
            <Link
              to="/tre-mock"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold"
            >
              <ClipboardCheck className="w-4 h-4" /> Take Another Mock
            </Link>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-5 pt-5 border-t border-white/15">
          <div className="rounded-xl bg-white/12 p-3.5">
            <p className="text-[11px] text-blue-200 uppercase font-semibold">Total Score</p>
            <p className="text-2xl font-extrabold mt-0.5">
              {s.score}
              <span className="text-xs text-blue-200">/{s.maxScore}</span>
            </p>
          </div>
          <div className="rounded-xl bg-white/12 p-3.5">
            <p className="text-[11px] text-blue-200 uppercase font-semibold">Accuracy</p>
            <p className="text-2xl font-extrabold text-emerald-300 mt-0.5">{s.accuracy}%</p>
          </div>
          <div className="rounded-xl bg-white/12 p-3.5">
            <p className="text-[11px] text-blue-200 uppercase font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" /> Correct
            </p>
            <p className="text-2xl font-extrabold mt-0.5">{s.correct}</p>
          </div>
          <div className="rounded-xl bg-white/12 p-3.5">
            <p className="text-[11px] text-blue-200 uppercase font-semibold flex items-center gap-1">
              <XCircle className="w-3.5 h-3.5 text-red-300" /> Incorrect
            </p>
            <p className="text-2xl font-extrabold text-red-300 mt-0.5">{s.incorrect}</p>
          </div>
          <div className="rounded-xl bg-white/12 p-3.5">
            <p className="text-[11px] text-blue-200 uppercase font-semibold flex items-center gap-1">
              <MinusCircle className="w-3.5 h-3.5 text-slate-300" /> Skipped
            </p>
            <p className="text-2xl font-extrabold mt-0.5">{s.unattempted}</p>
          </div>
          <div className="rounded-xl bg-white/12 p-3.5">
            <p className="text-[11px] text-blue-200 uppercase font-semibold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-amber-300" /> Time Taken
            </p>
            <p className="text-2xl font-extrabold mt-0.5">
              {mins}m {secs}s
            </p>
          </div>
        </div>
      </div>

      {/* Chapter Breakdown & Weak Concepts Detected */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-600" /> Chapter-wise Performance
          </h2>
          <div className="space-y-2.5">
            {s.chapterBreakdown.map((ch) => (
              <div key={ch.chapterId} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    Ch {ch.chapterId}: {ch.chapterName}
                  </span>
                  <span className="font-semibold text-slate-600 dark:text-slate-400">
                    {ch.correct}/{ch.total} ({ch.accuracy}% acc)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      ch.accuracy >= 75 ? 'bg-emerald-500' : ch.accuracy >= 50 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${ch.total > 0 ? Math.round((ch.correct / ch.total) * 100) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-500" /> Weak Concepts Detected in This Test
          </h2>
          {s.weakConcepts.length === 0 ? (
            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold py-4">
              Zero mistakes recorded — outstanding conceptual accuracy!
            </p>
          ) : (
            <div className="space-y-2">
              {s.weakConcepts.map((wc) => (
                <div
                  key={`${wc.chapterId}-${wc.conceptTag}`}
                  className="flex items-center justify-between p-3 rounded-xl bg-red-50/60 dark:bg-red-950/25 border border-red-200/70 dark:border-red-900/50"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{wc.conceptTag}</p>
                    <p className="text-[11px] text-slate-500">
                      Ch {wc.chapterId} · {wc.incorrect} wrong out of {wc.total}
                    </p>
                  </div>
                  <Link
                    to={`/advanced-bank/practice/${wc.chapterId}?filter=incorrect`}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-red-200 dark:border-red-800 text-xs font-bold text-red-700 dark:text-red-300 hover:bg-red-50"
                  >
                    Revise Ch {wc.chapterId}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Detailed Solution Review */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Detailed Solutions &amp; Teacher-Grade Explanations
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `All (${s.totalQuestions})`],
                ['incorrect', `Incorrect (${s.incorrect})`],
                ['correct', `Correct (${s.correct})`],
                ['unattempted', `Skipped (${s.unattempted})`],
                ['marked', 'Marked'],
              ] as Array<[ReviewFilter, string]>
            ).map(([k, label]) => (
              <button
                key={k}
                onClick={() => setFilter(k)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  filter === k
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {reviewItems.map(({ idx, q, selected, isCorrect }) => {
            const st = advStates.get(q.id);
            return (
              <div
                key={q.id}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-1 rounded-lg bg-[#0F1E3D] text-white text-xs font-bold">
                      Q{idx}
                    </span>
                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        selected === null
                          ? 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          : isCorrect
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                            : 'bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300'
                      }`}
                    >
                      {selected === null
                        ? 'Unattempted'
                        : isCorrect
                          ? `Correct (${selected})`
                          : `Incorrect (You: ${selected} · Ans: ${q.correctAnswer})`}
                    </span>
                    <span className="text-xs text-slate-500">
                      Ch {q.chapterId} · {q.conceptTag}
                    </span>
                  </div>

                  <button
                    onClick={() => toggleAdvBookmark(q)}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${
                      st?.isBookmarked
                        ? 'bg-amber-50 border-amber-300 text-amber-700 dark:bg-amber-950/40 dark:border-amber-800 dark:text-amber-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" fill={st?.isBookmarked ? 'currentColor' : 'none'} />
                    {st?.isBookmarked ? 'Bookmarked' : 'Bookmark'}
                  </button>
                </div>

                <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white">
                  <RichMathText text={q.questionText} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((o) => {
                    const isAns = o.id === q.correctAnswer;
                    const isPicked = o.id === selected;
                    return (
                      <div
                        key={o.id}
                        className={`p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-2 ${
                          isAns
                            ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold'
                            : isPicked
                              ? 'border-red-500 bg-red-50 dark:bg-red-950/40 font-semibold'
                              : 'border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <span className="font-extrabold">{o.id}.</span>
                        <span>
                          <RichMathText text={o.text} />
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2.5 pt-1">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-1.5">
                    <p className="font-bold text-emerald-700 dark:text-emerald-400">
                      Explanation (Answer: {q.correctAnswer})
                    </p>
                    <div className="text-slate-700 dark:text-slate-200 leading-relaxed">
                      <RichMathText text={q.explanation} />
                    </div>
                  </div>

                  {selected && !isCorrect && q.wrongOptionNotes?.[selected] && (
                    <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs sm:text-sm">
                      <p className="font-bold text-amber-800 dark:text-amber-300 mb-0.5">
                        Why Option ({selected}) Was Incorrect:
                      </p>
                      <div className="text-slate-800 dark:text-slate-200">
                        <RichMathText text={q.wrongOptionNotes[selected]} />
                      </div>
                    </div>
                  )}

                  <div className="p-3.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/25 border border-blue-200/70 dark:border-blue-900/50 text-xs space-y-1">
                    <p className="font-bold text-blue-800 dark:text-blue-300 flex items-center gap-1">
                      <Lightbulb className="w-3.5 h-3.5" /> Concept Summary &amp; Reference ({q.sourceReference})
                    </p>
                    <div className="text-slate-700 dark:text-slate-200">
                      <RichMathText text={q.conceptSummary} />
                    </div>
                    {q.example && (
                      <div className="text-[11px] bg-white dark:bg-slate-900 p-2 rounded-lg border border-blue-100 dark:border-slate-800">
                        <RichMathText text={q.example} />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
