import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Loader2,
  MinusCircle,
  XCircle,
} from 'lucide-react';
import { useBiharGs } from '../context/BiharGsContext';
import { RichMathText } from '../components/RichMathText';
import type { BiharGsQuestion } from '../types/biharGs';

type ReviewFilter = 'all' | 'incorrect' | 'correct' | 'unattempted' | 'marked';

function getCategoryBadge(q: BiharGsQuestion): { badge: string; examBadge?: string; style: string } {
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
        style: 'bg-orange-100 text-orange-900 dark:bg-orange-950 dark:text-orange-200 font-bold',
      };
    case 'MEMORY_BASED_PYQ':
      return {
        badge: '[MEMORY-BASED – YEAR NOT VERIFIED]',
        examBadge: q.exam_name ? `[${q.exam_name}]` : undefined,
        style: 'bg-yellow-100 text-yellow-900 dark:bg-yellow-950 dark:text-yellow-200 font-bold',
      };
    case 'PYQ_BASED_NEW':
      return { badge: '[PYQ-BASED NEW QUESTION]', style: 'bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200 font-bold' };
    case 'RESEARCH_BASED_NEW':
      return { badge: '[NEW RESEARCH-BASED QUESTION]', style: 'bg-indigo-100 text-indigo-900 dark:bg-indigo-950 dark:text-indigo-200 font-bold' };
    case 'CONCEPTUAL':
      return { badge: '[CONCEPTUAL QUESTION]', style: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200 font-bold' };
    case 'ADVANCED':
      return { badge: '[ADVANCED QUESTION]', style: 'bg-purple-100 text-purple-900 dark:bg-purple-950 dark:text-purple-200 font-bold' };
    case 'CURRENT_AFFAIRS':
      return { badge: '[CURRENT AFFAIRS QUESTION]', style: 'bg-cyan-100 text-cyan-900 dark:bg-cyan-950 dark:text-cyan-200 font-bold' };
    case 'EXPECTED_PRACTICE':
      return { badge: '[EXPECTED PRACTICE QUESTION]', style: 'bg-rose-100 text-rose-900 dark:bg-rose-950 dark:text-rose-200 font-bold' };
  }
}

export const BiharGsMockResultPage: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const {
    gsManifest,
    gsMockSessions,
    gsStates,
    loadMultipleSubjectsQuestions,
    toggleGsBookmark,
  } = useBiharGs();
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [questionMap, setQuestionMap] = useState<Map<string, BiharGsQuestion>>(new Map());
  const [loadingQs, setLoadingQs] = useState(true);

  const session = useMemo(
    () => gsMockSessions.find((s) => s.id === sessionId) || null,
    [gsMockSessions, sessionId]
  );

  useEffect(() => {
    let active = true;
    const subIds =
      session?.config.subjectIds && session.config.subjectIds.length > 0
        ? session.config.subjectIds
        : (gsManifest?.subjects || []).map((s) => s.subjectId);
    if (!session || subIds.length === 0) {
      setLoadingQs(false);
      return;
    }
    setLoadingQs(true);
    loadMultipleSubjectsQuestions(subIds)
      .then((qs) => {
        if (!active) return;
        const m = new Map<string, BiharGsQuestion>();
        for (const q of qs) m.set(q.id, q);
        setQuestionMap(m);
      })
      .finally(() => {
        if (active) setLoadingQs(false);
      });
    return () => {
      active = false;
    };
  }, [session, gsManifest, loadMultipleSubjectsQuestions]);

  const reviewItems = useMemo(() => {
    if (!session) return [];
    return session.questionIds
      .map((qId, idx) => {
        const q = questionMap.get(qId);
        if (!q) return null;
        const selected = session.answers[qId] || null;
        const isCorrect = selected !== null && selected === q.correct_answer;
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
  }, [session, questionMap, filter]);

  if (!session || !session.summary) {
    return (
      <div className="py-20 text-center space-y-3">
        <p className="text-slate-600 dark:text-slate-300 font-semibold">Bihar GS Mock Scorecard not found.</p>
        <Link
          to="/bihar-gs/mock"
          className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold"
        >
          Back to Bihar GS Mocks
        </Link>
      </div>
    );
  }

  const s = session.summary;
  const mins = Math.floor(s.timeTakenSeconds / 60);
  const secs = s.timeTakenSeconds % 60;
  const weakSubList = s.subjectBreakdown
    .filter((b) => b.incorrect > 0 || (b.attempted > 0 && b.accuracy < 75))
    .sort((a, b) => a.accuracy - b.accuracy);

  return (
    <div className="space-y-6">
      {/* Scorecard Header */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] via-[#1B3168] to-[#9A3412] text-white p-6 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <Link
            to="/bihar-gs/mock"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Bihar GS Mocks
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
              to="/bihar-gs"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-[#0F1E3D] text-xs font-bold hover:bg-blue-50"
            >
              Bihar GS Hub
            </Link>
            <Link
              to="/bihar-gs/mock"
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

      {/* Subject-wise Breakdown & Weak Subject Diagnosis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Award className="w-4 h-4 text-blue-600" /> Subject-wise Performance
          </h2>
          <div className="space-y-2.5">
            {s.subjectBreakdown.map((sub) => (
              <div key={sub.subjectId} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 dark:text-slate-200 truncate pr-2">
                    {sub.subjectName}
                  </span>
                  <span className="font-semibold text-slate-600 dark:text-slate-400 shrink-0">
                    {sub.correct}/{sub.total} ({sub.accuracy}% acc)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      sub.accuracy >= 75 ? 'bg-emerald-500' : sub.accuracy >= 50 ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${sub.total > 0 ? Math.round((sub.correct / sub.total) * 100) : 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-500" /> Weak Subjects &amp; Revision Action
          </h2>
          {weakSubList.length === 0 ? (
            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-semibold py-4">
              शानदार प्रदर्शन! इस मॉक टेस्ट में कोई कमजोर विषय नहीं मिला।
            </p>
          ) : (
            <div className="space-y-2">
              {weakSubList.map((w) => (
                <div
                  key={w.subjectId}
                  className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-red-50/60 dark:bg-red-950/25 border border-red-200/70 dark:border-red-900/50"
                >
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{w.subjectName}</p>
                    <p className="text-[11px] text-slate-500">
                      {w.incorrect} गलत · {w.correct}/{w.total} सही ({w.accuracy}% सटीकता)
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Link
                      to={`/bihar-gs/theory/${w.subjectId}`}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Theory
                    </Link>
                    <Link
                      to={`/bihar-gs/practice/${w.subjectId}?status=incorrect`}
                      className="px-2.5 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                    >
                      Revise Wrong
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Solution Review */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            विस्तृत उत्तर एवं हिंदी व्याख्या (Detailed Solutions)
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

        {loadingQs ? (
          <div className="py-12 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Loading detailed Hindi solutions...
          </div>
        ) : (
          <div className="space-y-4">
            {reviewItems.map(({ idx, q, selected, isCorrect }) => {
              const st = gsStates.get(q.id);
              const cat = getCategoryBadge(q);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2.5 py-1 rounded-lg bg-[#0F1E3D] text-white text-xs font-bold">
                        Q{idx}
                      </span>
                      <span className={`px-2 py-0.5 rounded-md text-[11px] ${cat.style}`}>
                        {cat.badge}
                      </span>
                      {cat.examBadge && (
                        <span className="px-2 py-0.5 rounded-md text-[11px] bg-slate-900 text-amber-300 font-extrabold">
                          {cat.examBadge}
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-xs font-bold ${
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
                            : `Incorrect (You: ${selected} · Ans: ${q.correct_answer})`}
                      </span>
                    </div>

                    <button
                      onClick={() => toggleGsBookmark(q)}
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

                  <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-white whitespace-pre-line">
                    <RichMathText text={q.question} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((o) => {
                      const isAns = o.id === q.correct_answer;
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

                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm space-y-2">
                    <p className="font-bold text-emerald-700 dark:text-emerald-400">
                      सही उत्तर: ({q.correct_answer}) — विस्तृत व्याख्या
                    </p>
                    <div className="text-slate-700 dark:text-slate-200 leading-relaxed whitespace-pre-line">
                      <RichMathText text={q.explanation} />
                    </div>
                    {q.background_info && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 pt-1 border-t border-slate-200/70 dark:border-slate-700/70">
                        <strong>पृष्ठभूमि (Background):</strong> {q.background_info}
                      </p>
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-slate-500 dark:text-slate-400">
                      <span>
                        <strong>स्रोत (Source):</strong> {q.source_title}
                      </span>
                      {q.source_url && (
                        <a
                          href={q.source_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                        >
                          Verify Source <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
