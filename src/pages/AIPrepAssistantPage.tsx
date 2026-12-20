import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Brain,
  Target,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  RotateCcw,
  Bookmark,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ClipboardCheck,
  Award,
  Flame,
  Lightbulb,
  BookOpen,
  Layers,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { useAdvanced } from '../context/AdvancedContext';
import { RichMathText } from '../components/RichMathText';

type TabKey = 'overview' | 'weakness' | 'revision';

export const AIPrepAssistantPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = (searchParams.get('view') as TabKey) || 'overview';
  const [activeTab, setActiveTab] = useState<TabKey>(
    initialTab === 'weakness' || initialTab === 'revision' ? initialTab : 'overview'
  );

  const { manifest, globalStats, chapterStats: legacyChapterStats } = useApp();
  const {
    advLoading,
    advManifest,
    advGlobalStats,
    advChapterStats,
    advStates,
    advMockSessions,
    strongestChapters,
    weakestChapters,
    weakConcepts,
    recommendations,
    prioritizedRevisionQueue,
    weeklyTrend,
    recordAdvAttempt,
    toggleAdvBookmark,
    toggleAdvNeedsRevision,
  } = useAdvanced();

  useEffect(() => {
    const view = searchParams.get('view');
    if (view === 'revision' || view === 'weakness' || view === 'overview') {
      setActiveTab(view);
    }
  }, [searchParams]);

  const switchTab = (tab: TabKey) => {
    setActiveTab(tab);
    setSearchParams(tab === 'overview' ? {} : { view: tab }, { replace: true });
  };

  // Smart Revision inline practice state
  const [revChapterFilter, setRevChapterFilter] = useState<string>('ALL');
  const [revIndex, setRevIndex] = useState<number>(0);
  const [revSelected, setRevSelected] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [revStartTime, setRevStartTime] = useState<number>(Date.now());

  const filteredRevisionQueue = useMemo(() => {
    if (revChapterFilter === 'ALL') return prioritizedRevisionQueue;
    return prioritizedRevisionQueue.filter((q) => q.chapterId === revChapterFilter);
  }, [prioritizedRevisionQueue, revChapterFilter]);

  const currentRevQ = filteredRevisionQueue[revIndex] || null;
  const currentRevState = currentRevQ ? advStates.get(currentRevQ.id) : undefined;

  useEffect(() => {
    setRevIndex(0);
    setRevSelected(null);
    setRevStartTime(Date.now());
  }, [revChapterFilter]);

  const handleRevAnswer = async (optId: 'A' | 'B' | 'C' | 'D') => {
    if (!currentRevQ || revSelected) return;
    setRevSelected(optId);
    const elapsed = Math.max(1, Math.round((Date.now() - revStartTime) / 1000));
    await recordAdvAttempt({
      question: currentRevQ,
      selectedOption: optId,
      mode: 'revision',
      timeSpentSec: elapsed,
      isRetry: true,
    });
  };

  const goRevQuestion = (nextIdx: number) => {
    if (nextIdx < 0 || nextIdx >= filteredRevisionQueue.length) return;
    setRevIndex(nextIdx);
    setRevSelected(null);
    setRevStartTime(Date.now());
  };

  // Combined cross-bank totals (read-only aggregation — never mixes storage!)
  const combinedTotal = globalStats.totalQuestions + advGlobalStats.totalQuestions;
  const combinedAttempted = globalStats.attempted + advGlobalStats.attempted;
  const combinedCorrect = globalStats.correct + advGlobalStats.correct;
  const combinedAccuracy =
    combinedAttempted > 0 ? Math.round((combinedCorrect / combinedAttempted) * 100) : 0;

  const completedTreMocks = useMemo(
    () => advMockSessions.filter((s) => s.status === 'completed').slice(0, 5),
    [advMockSessions]
  );

  // Legacy weak chapters for holistic view
  const legacyWeakChapters = useMemo(() => {
    return [...legacyChapterStats.values()]
      .filter((c) => c.attempted >= 3 && c.accuracy < 70)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 4);
  }, [legacyChapterStats]);

  if (advLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-slate-500 dark:text-slate-400">
        <Brain className="w-8 h-8 text-blue-600 animate-pulse" />
        <p className="text-sm font-medium">Analyzing your Bihar TRE 4.0 preparation metrics...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] via-[#173066] to-[#1E40AF] text-white p-6 shadow-lg border border-blue-900/40">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 text-blue-100 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Personal AI Preparation Assistant — Bihar TRE 4.0 CS (Class 11–12)
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Intelligent Exam Strategy &amp; Weakness Coach
            </h1>
            <p className="text-sm text-blue-100/90 max-w-2xl">
              Continuously analyzes your accuracy, concept gaps, mistake frequency, and mock scores to tell you
              exactly what to study, revise, and test next.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to="/advanced-bank"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#0F1E3D] font-bold text-sm hover:bg-blue-50 transition shadow-sm"
            >
              <Layers className="w-4 h-4" />
              Advanced Bank
            </Link>
            <Link
              to="/tre-mock"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm transition shadow-sm"
            >
              <ClipboardCheck className="w-4 h-4" />
              TRE 4.0 Mock Test
            </Link>
          </div>
        </div>

        {/* Unified KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/15">
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
              Advanced Bank Progress
            </p>
            <p className="text-2xl font-extrabold mt-0.5">
              {advGlobalStats.attempted}
              <span className="text-sm font-medium text-blue-200">/{advGlobalStats.totalQuestions}</span>
            </p>
            <p className="text-xs text-emerald-300 mt-0.5">
              {advGlobalStats.accuracy}% accuracy · {advGlobalStats.completionPct}% done
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
              Combined Total Solved
            </p>
            <p className="text-2xl font-extrabold mt-0.5">
              {combinedAttempted}
              <span className="text-sm font-medium text-blue-200">/{combinedTotal}</span>
            </p>
            <p className="text-xs text-blue-200 mt-0.5">
              {combinedAccuracy}% combined accuracy (Both Banks)
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
              Weak Concepts Detected
            </p>
            <p className="text-2xl font-extrabold mt-0.5 text-amber-300">
              {weakConcepts.filter((c) => c.severity !== 'improving').length}
            </p>
            <p className="text-xs text-blue-200 mt-0.5">
              {advGlobalStats.repeatedWrongCount} repeated mistakes flagged
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
              Smart Revision Due
            </p>
            <p className="text-2xl font-extrabold mt-0.5 text-emerald-300">
              {prioritizedRevisionQueue.length}
            </p>
            <p className="text-xs text-blue-200 mt-0.5">
              {advGlobalStats.bookmarked} bookmarked · {advGlobalStats.completedMocks} TRE mocks
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
        <button
          onClick={() => switchTab('overview')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
            activeTab === 'overview'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          AI Recommendations &amp; Dashboard
        </button>
        <button
          onClick={() => switchTab('weakness')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
            activeTab === 'weakness'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          Weakness Radar ({weakConcepts.length})
        </button>
        <button
          onClick={() => switchTab('revision')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
            activeTab === 'revision'
              ? 'bg-blue-600 text-white shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          Smart Spaced Revision ({prioritizedRevisionQueue.length})
        </button>
      </div>

      {/* TAB 1: OVERVIEW & RECOMMENDATIONS */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Personalized Study Recommendations */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-600" />
                  Today&apos;s Personalized Study Plan
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Generated strictly from your real practice history, concept accuracy, and mock test gaps.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {recommendations.map((rec) => {
                const badgeClass =
                  rec.priority === 'high'
                    ? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300 border-red-200 dark:border-red-900'
                    : rec.priority === 'medium'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border-amber-200 dark:border-amber-900'
                      : 'bg-blue-100 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border-blue-200 dark:border-blue-900';

                return (
                  <div
                    key={rec.id}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs flex flex-col justify-between gap-4 hover:border-blue-400 dark:hover:border-blue-600 transition"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badgeClass}`}
                        >
                          {rec.priority} Priority
                        </span>
                        {rec.metricBadge && (
                          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                            {rec.metricBadge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white">{rec.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {rec.reason}
                      </p>
                    </div>
                    <div>
                      <Link
                        to={rec.actionUrl}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
                      >
                        {rec.actionLabel}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Weekly Trend Chart + Strongest/Weakest Chapters */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Weekly Trend */}
            <div className="lg:col-span-2 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-blue-600" />
                    7-Day Advanced Bank Activity Trend
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Daily questions practiced and accuracy trajectory
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300">
                  Today: {advGlobalStats.todayAttempts} Qs
                </span>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyTrend} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                    <defs>
                      <linearGradient id="advAttemptsGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
                      </linearGradient>
                      <linearGradient id="advCorrectGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#10B981" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" opacity={0.4} />
                    <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                    <YAxis allowDecimals={false} tick={{ fontSize: 11 }} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: '12px',
                        border: '1px solid #cbd5e1',
                        fontSize: '12px',
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="attempts"
                      name="Attempted"
                      stroke="#2563EB"
                      strokeWidth={2}
                      fill="url(#advAttemptsGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="correct"
                      name="Correct"
                      stroke="#10B981"
                      strokeWidth={2}
                      fill="url(#advCorrectGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Strongest & Weakest Chapters */}
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-5">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2.5">
                  <Award className="w-4 h-4 text-emerald-500" />
                  Strongest Chapters
                </h3>
                {strongestChapters.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Practice questions in any Advanced Bank chapter to rank your strengths.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {strongestChapters.slice(0, 3).map((ch) => (
                      <Link
                        key={ch.chapterId}
                        to={`/advanced-bank/practice/${ch.chapterId}`}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-900/50 hover:border-emerald-400 transition"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            Ch {ch.chapterId}: {ch.shortName}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {ch.correct}/{ch.attempted} correct
                          </p>
                        </div>
                        <span className="text-xs font-extrabold text-emerald-700 dark:text-emerald-400 shrink-0">
                          {ch.accuracy}%
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-slate-200 dark:border-slate-800">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2.5">
                  <Flame className="w-4 h-4 text-red-500" />
                  Weakest Chapters (Needs Attention)
                </h3>
                {weakestChapters.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    No weak chapters detected yet. Take a chapter practice or TRE 4.0 mock!
                  </p>
                ) : (
                  <div className="space-y-2">
                    {weakestChapters.slice(0, 3).map((ch) => (
                      <Link
                        key={ch.chapterId}
                        to={`/advanced-bank/practice/${ch.chapterId}?filter=incorrect`}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-red-50/70 dark:bg-red-950/30 border border-red-200/70 dark:border-red-900/50 hover:border-red-400 transition"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            Ch {ch.chapterId}: {ch.shortName}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {ch.incorrect} incorrect of {ch.attempted} tried
                          </p>
                        </div>
                        <span className="text-xs font-extrabold text-red-600 dark:text-red-400 shrink-0">
                          {ch.accuracy}%
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Recent TRE 4.0 Mock Results + Legacy Bank Weak Chapters Cross-Reference */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-blue-600" />
                  Recent Bihar TRE 4.0 Mock Tests
                </h3>
                <Link to="/tre-mock" className="text-xs font-semibold text-blue-600 hover:underline">
                  New Mock →
                </Link>
              </div>
              {completedTreMocks.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No Bihar TRE 4.0 mock tests completed yet.
                  </p>
                  <Link
                    to="/tre-mock"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700"
                  >
                    Launch First TRE 4.0 Mock
                  </Link>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {completedTreMocks.map((m) => (
                    <Link
                      key={m.id}
                      to={`/tre-mock/result/${m.id}`}
                      className="flex items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 transition"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          {m.title}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {m.summary?.correct || 0}✓ · {m.summary?.incorrect || 0}✗ ·{' '}
                          {m.summary?.unattempted || 0} skipped ·{' '}
                          {new Date(m.completedAt || m.startedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right shrink-0 ml-3">
                        <p className="text-sm font-extrabold text-blue-600 dark:text-blue-400">
                          {m.summary?.score}/{m.summary?.maxScore}
                        </p>
                        <p className="text-[11px] font-semibold text-slate-500">
                          {m.summary?.accuracy}% acc
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  Original UPPSC Book Bank Status (Preserved)
                </h3>
                <Link to="/chapters" className="text-xs font-semibold text-blue-600 hover:underline">
                  Open Book Bank →
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-2.5 mb-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-center">
                  <p className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {globalStats.attempted}
                  </p>
                  <p className="text-[11px] text-slate-500">Attempted</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-center">
                  <p className="text-lg font-extrabold text-emerald-600">{globalStats.accuracy}%</p>
                  <p className="text-[11px] text-slate-500">Accuracy</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-center">
                  <p className="text-lg font-extrabold text-amber-600">{globalStats.bookmarked}</p>
                  <p className="text-[11px] text-slate-500">Bookmarks</p>
                </div>
              </div>
              {legacyWeakChapters.length > 0 ? (
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Book Bank Chapters Below 70% Accuracy:
                  </p>
                  {legacyWeakChapters.map((ch) => (
                    <Link
                      key={ch.chapterId}
                      to={`/practice/${ch.chapterId}?filter=incorrect`}
                      className="flex items-center justify-between px-3 py-2 rounded-lg bg-amber-50/70 dark:bg-amber-950/30 text-xs hover:bg-amber-100/70 transition"
                    >
                      <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">
                        Ch {ch.chapterId}:{' '}
                        {manifest?.chapters.find((c) => c.id === ch.chapterId)?.shortName || ch.chapterId}
                      </span>
                      <span className="font-bold text-amber-700 dark:text-amber-400 shrink-0">
                        {ch.accuracy}% ({ch.incorrect} wrong)
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  Your original UPPSC LT Grade book progress ({globalStats.totalQuestions} questions) is
                  100% isolated and synced separately from the Bihar TRE 4.0 Advanced Question Bank.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: WEAKNESS RADAR */}
      {activeTab === 'weakness' && (
        <div className="space-y-6">
          {/* Concept-Level Weaknesses */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-red-500" />
                  Concept-Level Weakness Detection
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Pinpoints exact syllabus concepts where you lose marks or repeat mistakes.
                </p>
              </div>
              {weakConcepts.length > 0 && (
                <Link
                  to="/tre-mock?mode=weak_concepts"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shrink-0"
                >
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  Take Weak-Concept Recovery Mock
                </Link>
              )}
            </div>

            {weakConcepts.length === 0 ? (
              <div className="py-12 text-center space-y-2">
                <ShieldCheck className="w-10 h-10 text-emerald-500 mx-auto" />
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  No Weak Concepts Recorded Yet
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                  Start practicing in the Advanced Question Bank or take a Bihar TRE 4.0 Mock Test — any
                  concept where you make a mistake will automatically appear here with targeted remediation.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {weakConcepts.slice(0, 18).map((wc) => {
                  const sevStyle =
                    wc.severity === 'critical'
                      ? 'border-red-300 dark:border-red-900 bg-red-50/50 dark:bg-red-950/25'
                      : wc.severity === 'needs_work'
                        ? 'border-amber-300 dark:border-amber-900 bg-amber-50/50 dark:bg-amber-950/25'
                        : 'border-blue-200 dark:border-blue-900 bg-blue-50/40 dark:bg-blue-950/20';

                  return (
                    <div key={`${wc.chapterId}-${wc.conceptTag}`} className={`rounded-xl border p-4 space-y-2 ${sevStyle}`}>
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold text-slate-900 dark:text-white leading-snug">
                          {wc.conceptTag}
                        </span>
                        <span
                          className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full shrink-0 ${
                            wc.severity === 'critical'
                              ? 'bg-red-600 text-white'
                              : wc.severity === 'needs_work'
                                ? 'bg-amber-500 text-white'
                                : 'bg-blue-600 text-white'
                          }`}
                        >
                          {wc.accuracy}%
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        Ch {wc.chapterId}: {wc.chapterShort} · {wc.incorrect} wrong / {wc.attempted} tried
                        {wc.repeatedWrongCount > 0 ? ` · ${wc.repeatedWrongCount} repeated` : ''}
                      </p>
                      <Link
                        to={`/advanced-bank/practice/${wc.chapterId}?filter=incorrect`}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 dark:text-blue-400 hover:underline pt-1"
                      >
                        Practice missed questions <ChevronRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Chapter-wise Mastery Matrix */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-4">
              All 14 Chapters — Bihar TRE 4.0 Mastery Matrix
            </h2>
            <div className="space-y-3">
              {(advManifest?.chapters || []).map((ch) => {
                const st = advChapterStats.get(ch.id);
                if (!st) return null;
                return (
                  <div
                    key={ch.id}
                    className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
                          Ch {ch.id}: {ch.name}
                        </p>
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0">
                          {st.attempted}/{st.total} ({st.completionPct}%)
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            st.attempted === 0
                              ? 'bg-slate-300'
                              : st.accuracy >= 75
                                ? 'bg-emerald-500'
                                : st.accuracy >= 50
                                  ? 'bg-amber-500'
                                  : 'bg-red-500'
                          }`}
                          style={{ width: `${Math.max(st.completionPct, st.attempted > 0 ? 3 : 0)}%` }}
                        />
                      </div>
                      <div className="flex flex-wrap gap-3 mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <span>Accuracy: <strong className="text-slate-800 dark:text-slate-200">{st.accuracy}%</strong></span>
                        <span>High Priority: {st.highPriorityDone}/{st.highPriorityTotal}</span>
                        <span>Difficult: {st.difficultDone}/{st.difficultTotal}</span>
                        <span>Incorrect: <strong className="text-red-600 dark:text-red-400">{st.incorrect}</strong></span>
                      </div>
                    </div>
                    <Link
                      to={`/advanced-bank/practice/${ch.id}${st.incorrect > 0 ? '?filter=incorrect' : ''}`}
                      className="px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-bold text-slate-700 dark:text-slate-200 transition text-center shrink-0"
                    >
                      {st.incorrect > 0 ? `Fix ${st.incorrect} Wrong` : 'Practice'}
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SMART SPACED-REPETITION REVISION */}
      {activeTab === 'revision' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-sm font-bold text-blue-950 dark:text-blue-100 flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-blue-600" />
                Leitner Spaced-Repetition Revision Queue (Safe Mode)
              </p>
              <p className="text-xs text-blue-800 dark:text-blue-200">
                Prioritizes: (1) Repeatedly Incorrect → (2) Weak Concepts &amp; Missed → (3) Bookmarked → (4)
                High-Priority Due. Revising here updates mastery boxes without modifying historical completed mock scores.
              </p>
            </div>
            <select
              value={revChapterFilter}
              onChange={(e) => setRevChapterFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-blue-300 dark:border-blue-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-100 shrink-0"
            >
              <option value="ALL">All Chapters ({prioritizedRevisionQueue.length} due)</option>
              {(advManifest?.chapters || []).map((ch) => {
                const cnt = prioritizedRevisionQueue.filter((q) => q.chapterId === ch.id).length;
                if (cnt === 0) return null;
                return (
                  <option key={ch.id} value={ch.id}>
                    Ch {ch.id}: {ch.shortName} ({cnt})
                  </option>
                );
              })}
            </select>
          </div>

          {filteredRevisionQueue.length === 0 || !currentRevQ ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Revision Queue Clear!
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Any question you answer incorrectly or bookmark in the Advanced Question Bank or Bihar TRE 4.0
                Mock Tests will automatically appear here for spaced-repetition mastery.
              </p>
              <Link
                to="/advanced-bank"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold"
              >
                Practice Advanced Question Bank
              </Link>
            </div>
          ) : (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-5">
              {/* Top Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-lg bg-[#0F1E3D] text-white text-xs font-bold">
                    Revision {revIndex + 1} / {filteredRevisionQueue.length}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                    Ch {currentRevQ.chapterId}: {currentRevQ.subChapter}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium">
                    Concept: {currentRevQ.conceptTag}
                  </span>
                  {currentRevState && currentRevState.incorrectCount >= 2 && (
                    <span className="px-2.5 py-1 rounded-lg bg-red-100 dark:bg-red-950/60 text-red-700 dark:text-red-300 text-xs font-bold">
                      Missed {currentRevState.incorrectCount}x
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-xs font-semibold">
                    SRS Box {currentRevState?.masteryBox ?? 0}/4
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleAdvBookmark(currentRevQ)}
                    className={`p-2 rounded-lg border transition cursor-pointer ${
                      currentRevState?.isBookmarked
                        ? 'bg-amber-50 border-amber-300 text-amber-600 dark:bg-amber-950/40 dark:border-amber-800'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                    title="Toggle Bookmark"
                  >
                    <Bookmark className="w-4 h-4" fill={currentRevState?.isBookmarked ? 'currentColor' : 'none'} />
                  </button>
                  <button
                    onClick={() => toggleAdvNeedsRevision(currentRevQ)}
                    className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                      currentRevState?.needsRevision
                        ? 'bg-purple-50 border-purple-300 text-purple-700 dark:bg-purple-950/40 dark:border-purple-800 dark:text-purple-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500'
                    }`}
                  >
                    {currentRevState?.needsRevision ? 'Pinned for Revision' : 'Pin Revision'}
                  </button>
                </div>
              </div>

              {/* Question Text */}
              <div className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white leading-relaxed">
                <RichMathText text={currentRevQ.questionText} />
              </div>

              {/* Options */}
              <div className="space-y-2.5">
                {currentRevQ.options.map((opt) => {
                  const isPicked = revSelected === opt.id;
                  const isCorrect = opt.id === currentRevQ.correctAnswer;
                  let style =
                    'border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 bg-white dark:bg-slate-900';
                  if (revSelected) {
                    if (isCorrect) {
                      style =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-950 dark:text-emerald-100';
                    } else if (isPicked) {
                      style = 'border-red-500 bg-red-50 dark:bg-red-950/40 text-red-950 dark:text-red-100';
                    } else {
                      style = 'border-slate-200 dark:border-slate-800 opacity-70';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      disabled={!!revSelected}
                      onClick={() => handleRevAnswer(opt.id)}
                      className={`w-full text-left flex items-start gap-3 p-3.5 rounded-xl border-2 transition cursor-pointer disabled:cursor-default ${style}`}
                    >
                      <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-extrabold shrink-0">
                        {opt.id}
                      </span>
                      <span className="text-sm sm:text-base flex-1 pt-0.5">
                        <RichMathText text={opt.text} />
                      </span>
                      {revSelected && isCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      )}
                      {revSelected && isPicked && !isCorrect && (
                        <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Instant Teacher-Grade Explanation */}
              {revSelected && (
                <div className="space-y-3 pt-2">
                  <div
                    className={`p-4 rounded-xl border ${
                      revSelected === currentRevQ.correctAnswer
                        ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                        : 'bg-red-50 dark:bg-red-950/30 border-red-200 dark:border-red-800'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <p className="text-sm font-bold">
                        {revSelected === currentRevQ.correctAnswer
                          ? 'Correct! Mastery Box Upgraded.'
                          : `Incorrect — Correct Option is (${currentRevQ.correctAnswer})`}
                      </p>
                      <button
                        onClick={() => goRevQuestion(revIndex + 1)}
                        disabled={revIndex >= filteredRevisionQueue.length - 1}
                        className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold disabled:opacity-40 transition cursor-pointer shrink-0"
                      >
                        Next Due <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                      <RichMathText text={currentRevQ.explanation} />
                    </div>
                  </div>

                  {revSelected !== currentRevQ.correctAnswer &&
                    currentRevQ.wrongOptionNotes?.[revSelected] && (
                      <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800">
                        <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
                          Why Your Selected Option ({revSelected}) Was Incorrect
                        </p>
                        <div className="text-sm text-slate-800 dark:text-slate-200">
                          <RichMathText text={currentRevQ.wrongOptionNotes[revSelected]} />
                        </div>
                      </div>
                    )}

                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 space-y-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5" /> Underlying Concept &amp; Example
                    </p>
                    <div className="text-sm text-slate-700 dark:text-slate-200">
                      <RichMathText text={currentRevQ.conceptSummary} />
                    </div>
                    {currentRevQ.example && (
                      <div className="text-xs bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                        <RichMathText text={currentRevQ.example} />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => goRevQuestion(revIndex - 1)}
                  disabled={revIndex === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold disabled:opacity-40 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </button>
                <button
                  onClick={() => goRevQuestion(revIndex + 1)}
                  disabled={revIndex >= filteredRevisionQueue.length - 1}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Next Due <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
