import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  PlayCircle,
  Bookmark,
  CheckCircle2,
  XCircle,
  Flame,
  AlertTriangle,
  ClipboardCheck,
  Brain,
  ArrowRight,
  Layers,
  Loader2,
} from 'lucide-react';
import { useAdvanced } from '../context/AdvancedContext';
import type { AdvFilterType } from '../types/advanced';

export const AdvancedBankPage: React.FC = () => {
  const { advLoading, advManifest, advGlobalStats, advChapterStats, advSettings } = useAdvanced();
  const navigate = useNavigate();

  const openChapter = (chapterId: string, filter: AdvFilterType = 'all') => {
    const params = new URLSearchParams();
    if (filter !== 'all') params.set('filter', filter);
    const qs = params.toString();
    navigate(`/advanced-bank/practice/${chapterId}${qs ? `?${qs}` : ''}`);
  };

  const handleResume = () => {
    const lp = advSettings.lastPractice;
    if (lp) {
      const params = new URLSearchParams();
      if (lp.filter && lp.filter !== 'all') params.set('filter', lp.filter);
      if (lp.shuffleQuestions) params.set('sq', '1');
      if (lp.shuffleOptions) params.set('so', '1');
      params.set('q', lp.questionId);
      navigate(`/advanced-bank/practice/${lp.chapterId}?${params.toString()}`);
    } else {
      navigate('/advanced-bank/practice/14');
    }
  };

  if (advLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-500">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        <p className="text-sm font-semibold">Loading Bihar TRE 4.0 Advanced Question Bank...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Independent Module Hero */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F1E3D] via-[#172E5C] to-[#1D4ED8] text-white p-6 sm:p-8 shadow-xl shadow-blue-950/15">
        <div className="absolute -right-10 -top-10 w-52 h-52 rounded-full bg-indigo-400/20 blur-2xl pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 border border-white/20 text-xs font-semibold text-blue-100">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Bihar TRE 4.0 Computer Science (Class 11–12 PGT) • Independent Module
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              ADVANCED QUESTION BANK – 200 QUESTIONS PER CHAPTER
            </h1>
            <p className="text-sm text-blue-100/90 leading-relaxed">
              {advGlobalStats.totalQuestions.toLocaleString()} independently authored, textbook-verified questions
              across all {advGlobalStats.totalChapters} chapters with concept tags, teacher-grade explanations,
              distractor breakdowns, and completely separate progress &amp; mock history.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                onClick={handleResume}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0F1E3D] font-bold text-sm hover:bg-blue-50 transition shadow-md cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-blue-600" />
                {advSettings.lastPractice ? 'Resume Where You Left Off' : 'Start Ch 14 (NCERT Python)'}
              </button>
              <Link
                to="/ai-prep"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/20 transition"
              >
                <Brain className="w-4 h-4 text-amber-300" /> AI Prep Assistant
              </Link>
              <Link
                to="/tre-mock"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/90 hover:bg-emerald-500 text-slate-950 font-bold text-sm transition"
              >
                <ClipboardCheck className="w-4 h-4" /> TRE 4.0 Mock Tests
              </Link>
            </div>
          </div>

          {/* Live Completion Ring Summary */}
          <div className="w-full lg:w-72 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 space-y-2.5 shrink-0">
            <div className="flex items-center justify-between text-xs text-blue-200 font-semibold">
              <span>Advanced Bank Progress</span>
              <span className="text-emerald-300 font-bold">{advGlobalStats.completionPct}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300 transition-all duration-500"
                style={{ width: `${advGlobalStats.completionPct}%` }}
              />
            </div>
            <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
              <div className="bg-white/8 rounded-lg p-2">
                <p className="text-blue-200/80 text-[11px]">Attempted</p>
                <p className="font-extrabold text-sm">
                  {advGlobalStats.attempted} / {advGlobalStats.totalQuestions}
                </p>
              </div>
              <div className="bg-white/8 rounded-lg p-2">
                <p className="text-blue-200/80 text-[11px]">Accuracy</p>
                <p className="font-extrabold text-sm text-emerald-300">{advGlobalStats.accuracy}%</p>
              </div>
              <div className="bg-white/8 rounded-lg p-2">
                <p className="text-blue-200/80 text-[11px]">Bookmarked</p>
                <p className="font-extrabold text-sm text-amber-300">{advGlobalStats.bookmarked}</p>
              </div>
              <div className="bg-white/8 rounded-lg p-2">
                <p className="text-blue-200/80 text-[11px]">Due Revision</p>
                <p className="font-extrabold text-sm text-orange-300">{advGlobalStats.dueRevisionCount}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Independent Notice + Quick Global Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: 'Total Advanced Qs', val: advGlobalStats.totalQuestions.toLocaleString(), sub: '200 Qs × 14 Chapters', icon: Layers, cls: 'text-blue-600 bg-blue-50 dark:bg-blue-950/60' },
          { label: 'Correct Answers', val: String(advGlobalStats.correct), sub: `${advGlobalStats.accuracy}% accuracy`, icon: CheckCircle2, cls: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/60' },
          { label: 'Incorrect Answers', val: String(advGlobalStats.incorrect), sub: `${advGlobalStats.repeatedWrongCount} repeated misses`, icon: XCircle, cls: 'text-red-600 bg-red-50 dark:bg-red-950/60' },
          { label: 'Unattempted', val: advGlobalStats.unattempted.toLocaleString(), sub: `${advGlobalStats.todayAttempts} solved today`, icon: Flame, cls: 'text-orange-600 bg-orange-50 dark:bg-orange-950/60' },
        ].map((k) => (
          <div
            key={k.label}
            className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{k.label}</span>
              <div className={`p-1.5 rounded-lg ${k.cls}`}>
                <k.icon className="w-4 h-4" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-2">{k.val}</p>
            <p className="text-xs text-slate-500 mt-0.5">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* All 14 Chapters Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {advManifest?.chapters.map((ch) => {
          const st = advChapterStats.get(ch.id);
          const total = st?.total || ch.questionCount;
          const attempted = st?.attempted || 0;
          const correct = st?.correct || 0;
          const incorrect = st?.incorrect || 0;
          const unattempted = st?.unattempted ?? total;
          const acc = st?.accuracy || 0;
          const pct = st?.completionPct || 0;

          return (
            <div
              key={ch.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 shadow-xs transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#0F1E3D] dark:bg-blue-950 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                      {ch.id}
                    </div>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {ch.name}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {total} Qs • {ch.subChapterCount} topics • {ch.conceptCount} concepts
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-extrabold shrink-0">
                    {pct}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-5 gap-1.5 text-center text-[11px] bg-slate-50 dark:bg-slate-800/50 rounded-xl p-2">
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{attempted}</p>
                    <p className="text-slate-500">Tried</p>
                  </div>
                  <div>
                    <p className="font-bold text-emerald-600 dark:text-emerald-400">{correct}</p>
                    <p className="text-slate-500">Correct</p>
                  </div>
                  <div>
                    <p className="font-bold text-red-600 dark:text-red-400">{incorrect}</p>
                    <p className="text-slate-500">Wrong</p>
                  </div>
                  <div>
                    <p className="font-bold text-slate-600 dark:text-slate-300">{unattempted}</p>
                    <p className="text-slate-500">Left</p>
                  </div>
                  <div>
                    <p className="font-bold text-blue-600 dark:text-blue-400">{acc}%</p>
                    <p className="text-slate-500">Acc</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                <button
                  onClick={() => openChapter(ch.id, 'all')}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
                >
                  Practice All 200 <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => openChapter(ch.id, 'high_priority')}
                  className="min-h-[38px] px-3 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 hover:bg-amber-100 text-xs font-semibold transition cursor-pointer"
                >
                  High Priority ({st?.highPriorityTotal || ch.priorityBreakdown.High})
                </button>
                <button
                  onClick={() => openChapter(ch.id, 'difficult')}
                  className="min-h-[38px] px-3 rounded-xl bg-purple-50 dark:bg-purple-950/50 text-purple-800 dark:text-purple-300 hover:bg-purple-100 text-xs font-semibold transition cursor-pointer"
                >
                  Difficult ({st?.difficultTotal || ch.difficultyBreakdown.Difficult})
                </button>
                {incorrect > 0 && (
                  <button
                    onClick={() => openChapter(ch.id, 'incorrect')}
                    className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 text-xs font-semibold cursor-pointer"
                  >
                    <AlertTriangle className="w-3 h-3" /> Wrong ({incorrect})
                  </button>
                )}
                {st && st.bookmarked > 0 && (
                  <button
                    onClick={() => openChapter(ch.id, 'bookmarked')}
                    className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold cursor-pointer"
                  >
                    <Bookmark className="w-3 h-3 text-amber-500" /> {st.bookmarked}
                  </button>
                )}
                <Link
                  to={`/tre-mock?chapter=${ch.id}`}
                  className="ml-auto inline-flex items-center justify-center min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-500 text-xs font-semibold text-slate-600 dark:text-slate-300 transition"
                >
                  Chapter Mock
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
