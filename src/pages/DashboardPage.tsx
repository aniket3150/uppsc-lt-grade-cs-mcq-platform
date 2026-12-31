import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  PlayCircle,
  BookOpen,
  ClipboardCheck,
  AlertTriangle,
  Bookmark,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Layers,
  TrendingUp,
  Flame,
  Target,
  ArrowRight,
  Clock,
  Award,
  Edit3,
  Check,
  Sparkles,
  StickyNote,
  Brain,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { computeBiharExamCounts, type ChapterBiharCounts } from '../utils/csExamFilters';

export const DashboardPage: React.FC = () => {
  const {
    manifest,
    questions,
    globalStats,
    chapterStats,
    dailyActivity,
    weakChapters,
    examSessions,
    settings,
    updateDailyGoal,
  } = useApp();
  const navigate = useNavigate();

  const { overallBiharCounts, chapterBiharMap } = useMemo(() => {
    const overall = computeBiharExamCounts(questions);
    const byChapter = new Map<string, ChapterBiharCounts>();
    const grouped = new Map<string, typeof questions>();
    for (const q of questions) {
      const arr = grouped.get(q.chapterId);
      if (arr) arr.push(q);
      else grouped.set(q.chapterId, [q]);
    }
    for (const [chId, list] of grouped.entries()) {
      byChapter.set(chId, computeBiharExamCounts(list));
    }
    return { overallBiharCounts: overall, chapterBiharMap: byChapter };
  }, [questions]);

  const [editingGoal, setEditingGoal] = useState(false);
  const [goalDraft, setGoalDraft] = useState(String(settings.dailyGoal));

  const completedExams = examSessions.filter((s) => s.status === 'completed').slice(0, 5);
  const inProgressExam = examSessions.find((s) => s.status === 'in_progress');
  const lastSession = settings.lastPracticeSession;

  const handleContinuePractice = () => {
    if (lastSession) {
      const params = new URLSearchParams();
      if (lastSession.subChapterId) params.set('sub', lastSession.subChapterId);
      if (lastSession.filter && lastSession.filter !== 'all') params.set('filter', lastSession.filter);
      if (lastSession.randomOrder) params.set('random', '1');
      params.set('q', lastSession.questionId);
      const base = lastSession.chapterId === 'all' ? '/practice' : `/practice/${lastSession.chapterId}`;
      navigate(`${base}?${params.toString()}`);
    } else {
      navigate('/practice/01');
    }
  };

  const saveGoal = () => {
    const val = parseInt(goalDraft, 10);
    if (!Number.isNaN(val) && val >= 5 && val <= 500) {
      updateDailyGoal(val);
    }
    setEditingGoal(false);
  };

  const dailyPct = Math.min(100, Math.round((globalStats.todayAttempts / settings.dailyGoal) * 100));

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0F1E3D] via-[#162B54] to-[#1D4ED8] text-white p-6 sm:p-8 shadow-xl shadow-blue-950/15">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-blue-400/15 blur-2xl pointer-events-none" />
        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-blue-100">
              <Award className="w-3.5 h-3.5 text-amber-300" />
              UPPSC LT Grade Computer Science • Chapterwise Solved Papers
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Master {globalStats.totalQuestions.toLocaleString()} Competitive CS MCQs
            </h1>
            <p className="text-sm sm:text-base text-blue-100/90 leading-relaxed">
              Practice across all {globalStats.totalChapters} syllabus chapters & 113 subchapters with instant bilingual
              explanations, original PDF page verification, realistic timed mock exams, and weak-area analytics.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={handleContinuePractice}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#0F1E3D] font-semibold text-sm hover:bg-blue-50 transition shadow-md cursor-pointer"
              >
                <PlayCircle className="w-4 h-4 text-blue-600" />
                {lastSession ? 'Continue Where You Left' : 'Start Practice'}
              </button>
              <Link
                to="/exam"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600/90 hover:bg-blue-500 text-white font-semibold text-sm border border-white/20 transition"
              >
                <ClipboardCheck className="w-4 h-4" />
                Start Full Mock Test
              </Link>
              <Link
                to="/mission-tre"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-400/25 via-indigo-400/25 to-violet-400/25 hover:from-sky-400/40 hover:to-violet-400/40 text-white font-bold text-sm border border-sky-300/45 backdrop-blur-md shadow-lg shadow-sky-950/20 transition"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                Mission TRE 4.0 AI
              </Link>
              {inProgressExam && (
                <Link
                  to={`/exam/run/${inProgressExam.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold text-sm transition"
                >
                  <Clock className="w-4 h-4" />
                  Resume Unfinished Test
                </Link>
              )}
            </div>
          </div>

          {/* Daily Goal & Streak Card */}
          <div className="w-full lg:w-72 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 space-y-3 shrink-0">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-200">
                <Target className="w-4 h-4 text-emerald-300" /> Daily Target
              </span>
              {editingGoal ? (
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min={5}
                    max={500}
                    value={goalDraft}
                    onChange={(e) => setGoalDraft(e.target.value)}
                    className="w-16 px-2 py-0.5 text-xs rounded bg-white/20 text-white border border-white/30 focus:outline-none"
                  />
                  <button
                    onClick={saveGoal}
                    className="p-1 rounded bg-emerald-500 hover:bg-emerald-400 text-white"
                    title="Save daily goal"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setGoalDraft(String(settings.dailyGoal));
                    setEditingGoal(true);
                  }}
                  className="inline-flex items-center gap-1 text-xs text-blue-200 hover:text-white transition cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" /> Edit
                </button>
              )}
            </div>

            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-2xl font-extrabold">{globalStats.todayAttempts}</span>
                <span className="text-sm text-blue-200"> / {settings.dailyGoal} Qs today</span>
              </div>
              <span className="text-sm font-bold text-emerald-300">{dailyPct}%</span>
            </div>

            <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-300 transition-all duration-500"
                style={{ width: `${dailyPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-[10px] text-blue-100/85 font-medium">
              <span>CS PDF: {globalStats.todayPdfAttempts}</span>
              <span>AI Bank: {globalStats.todayAdvAttempts}</span>
              <span>Bihar GS: {globalStats.todayGsAttempts}</span>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs text-blue-100">
              <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                <Flame className="w-4 h-4" /> {globalStats.currentStreak} Day Streak
              </span>
              <span className="text-blue-200">Best: {globalStats.longestStreak}d</span>
            </div>
          </div>
        </div>
      </section>

      {/* Primary KPI Grid (100% live from IndexedDB) */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        {[
          {
            label: 'Total Questions',
            value: globalStats.totalQuestions.toLocaleString(),
            sub: `${globalStats.totalChapters} Chapters • 113 Topics`,
            icon: Layers,
            accent: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60',
          },
          {
            label: 'Attempted',
            value: globalStats.attempted.toLocaleString(),
            sub: `${globalStats.unattempted.toLocaleString()} Remaining`,
            icon: HelpCircle,
            accent: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60',
          },
          {
            label: 'Correct / Incorrect',
            value: `${globalStats.correct} / ${globalStats.incorrect}`,
            sub: `${globalStats.totalHistoricalAttempts} total attempts`,
            icon: CheckCircle2,
            accent: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60',
          },
          {
            label: 'Accuracy & Progress',
            value: `${globalStats.accuracy}%`,
            sub: `${globalStats.progressPct}% syllabus covered`,
            icon: TrendingUp,
            accent: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60',
          },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{kpi.label}</p>
              <div className={`p-2 rounded-xl ${kpi.accent}`}>
                <kpi.icon className="w-4 h-4" />
              </div>
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
              {kpi.value}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{kpi.sub}</p>
          </div>
        ))}
      </section>

      {/* Quick Action Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Link
          to="/practice?filter=due_review"
          className="group flex items-center justify-between p-4 rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950/40 dark:to-amber-950/30 border border-orange-200 dark:border-orange-800/70 hover:border-orange-400 transition shadow-xs"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-orange-500/15 text-orange-600 dark:text-orange-400">
              <Brain className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm text-slate-900 dark:text-white">Due for Revision</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {globalStats.dueReviewCount} spaced-rep Qs due
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-orange-500 group-hover:translate-x-0.5 transition" />
        </Link>

        <Link
          to="/chapters"
          className="group flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition shadow-xs"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-sm text-slate-900 dark:text-white">Chapter Practice</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">14 Chapters • 114 Topics</p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition" />
        </Link>

        <Link
          to="/revision?tab=bookmarked"
          className="group flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-400 dark:hover:border-amber-600 transition shadow-xs"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400">
              <Bookmark className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-sm text-slate-900 dark:text-white">Bookmarks &amp; Notes</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {globalStats.bookmarked} saved • {globalStats.notesCount} notes
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition" />
        </Link>

        <Link
          to="/exam"
          className="group flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-400 dark:hover:border-emerald-600 transition shadow-xs"
        >
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-semibold text-sm text-slate-900 dark:text-white">Exam Simulator</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {completedExams.length} completed tests
              </p>
            </div>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition" />
        </Link>
      </section>

      {/* High-Yield Previous Exam PYQ Quick-Launchers */}
      {manifest && (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                Practice by Previous Examination (High-Yield PYQs)
              </h2>
            </div>
            <Link to="/search" className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              All Exams &amp; Years →
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {/* Highlighted Bihar TRE + STET Mix, BPSC TRE 1/2/3 & Bihar STET Quick Launchers */}
            <Link
              to="/practice?exam=bihar_tre_stet"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 border border-amber-500/60 text-xs font-extrabold transition shadow-xs"
            >
              <Award className="w-3.5 h-3.5" />
              <span>★ Bihar TRE + STET Mix</span>
              <span className="px-1.5 py-0.5 rounded-md bg-slate-950/15 text-[10px] font-extrabold">
                {overallBiharCounts.biharMix}
              </span>
            </Link>
            <Link
              to="/practice?exam=bpsc_tre"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white border border-blue-600 text-xs font-bold transition shadow-xs"
            >
              <span>BPSC TRE 1.0 / 2.0 / 3.0</span>
              <span className="px-1.5 py-0.5 rounded-md bg-white/20 text-[10px] font-extrabold">
                {overallBiharCounts.treTotal}
              </span>
            </Link>
            <Link
              to="/practice?exam=bihar_stet"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-600 text-xs font-bold transition shadow-xs"
            >
              <span>Bihar STET CS</span>
              <span className="px-1.5 py-0.5 rounded-md bg-white/20 text-[10px] font-extrabold">
                {overallBiharCounts.stetTotal}
              </span>
            </Link>
            {Object.entries(manifest.exams)
              .filter(([examName]) => examName !== 'BPSC' && examName !== 'Bihar STET CS')
              .sort((a, b) => b[1] - a[1])
              .slice(0, 8)
              .map(([examName, count]) => (
                <Link
                  key={examName}
                  to={`/practice?exam=${encodeURIComponent(examName)}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 hover:bg-blue-600 hover:text-white border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 transition"
                >
                  <span>{examName}</span>
                  <span className="px-1.5 py-0.5 rounded-md bg-white/80 dark:bg-slate-900/70 text-[10px] font-bold text-slate-600 dark:text-slate-300">
                    {count}
                  </span>
                </Link>
              ))}
          </div>
        </section>
      )}

      {/* Daily Activity & Weak Chapters Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Daily Activity Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Daily Practice Activity</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Last 14 days — real saved attempts (Correct vs Incorrect)
              </p>
            </div>
            <Link
              to="/analytics"
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Full Analytics →
            </Link>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyActivity} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid rgba(148,163,184,0.25)',
                    backgroundColor: settings.theme === 'dark' ? '#0f172a' : '#ffffff',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="correct" name="Correct" stackId="a" fill="#16a34a" radius={[0, 0, 4, 4]} />
                <Bar dataKey="incorrect" name="Incorrect" stackId="a" fill="#dc2626" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weak Chapters Analysis */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-500" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Weak Chapters</h2>
            </div>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Auto-detected</span>
          </div>

          {weakChapters.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-200 dark:border-slate-700">
              <TrendingUp className="w-8 h-8 text-slate-400 mb-2" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No attempts recorded yet</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Start practicing or take a mock test — your lowest-accuracy chapters will automatically appear here for
                targeted revision.
              </p>
            </div>
          ) : (
            <div className="space-y-3 flex-1">
              {weakChapters.slice(0, 5).map((ch) => (
                <div
                  key={ch.chapterId}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70"
                >
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-slate-800 dark:text-slate-100 truncate">
                      {ch.chapterId}. {ch.shortName}
                    </span>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        ch.accuracy < 50
                          ? 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300'
                          : ch.accuracy < 75
                            ? 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                      }`}
                    >
                      {ch.accuracy}%
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {ch.correct}✓ / {ch.incorrect}✗ ({ch.attempted} tried)
                    </span>
                    <Link
                      to={`/practice/${ch.chapterId}?filter=incorrect`}
                      className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Revise →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Chapter-wise Progress & Recent Tests */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* All 14 Chapters Progress */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Chapter-wise Progress</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">All 14 original UPPSC LT Grade syllabus chapters</p>
            </div>
            <Link to="/chapters" className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              Explore Subchapters →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {manifest?.chapters.map((ch) => {
              const st = chapterStats.get(ch.id);
              const bCounts = chapterBiharMap.get(ch.id);
              return (
                <div
                  key={ch.id}
                  className="p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 bg-slate-50/50 dark:bg-slate-800/30 transition space-y-2.5"
                >
                  <Link to={`/practice/${ch.id}`} className="block group">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 line-clamp-1">
                        {ch.id}. {ch.shortName}
                      </p>
                      <span className="text-xs font-bold text-slate-600 dark:text-slate-300 shrink-0">
                        {st?.attempted || 0}/{st?.total || ch.extractedCount}
                      </span>
                    </div>
                    <div className="mt-2 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-blue-600 transition-all duration-300"
                        style={{ width: `${st?.progressPct || 0}%` }}
                      />
                    </div>
                    <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span>Pages {ch.startPage}–{ch.endPage}</span>
                      <span>
                        {st && st.attempted > 0 ? `${st.accuracy}% acc` : `${ch.subChapters.length} topics`}
                      </span>
                    </div>
                  </Link>

                  {/* 1-Tap Subject-wise Bihar TRE + STET PYQ Launchers */}
                  {bCounts && bCounts.biharMix > 0 && (
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/60 flex flex-wrap items-center gap-1.5 text-[10px]">
                      <Link
                        to={`/practice/${ch.id}?exam=bihar_tre_stet`}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-400 text-amber-950 dark:text-amber-200 hover:text-slate-950 border border-amber-300/80 dark:border-amber-800 font-extrabold transition"
                        title={`${ch.shortName} — सभी Bihar TRE (1/2/3) + Bihar STET प्रश्न`}
                      >
                        ★ TRE+STET ({bCounts.biharMix})
                      </Link>
                      {bCounts.treTotal > 0 && (
                        <Link
                          to={`/practice/${ch.id}?exam=bpsc_tre`}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/50 hover:bg-blue-600 text-blue-800 dark:text-blue-200 hover:text-white border border-blue-200 dark:border-blue-800 font-bold transition"
                          title={`${ch.shortName} — केवल BPSC TRE 1.0/2.0/3.0 प्रश्न`}
                        >
                          TRE 1/2/3 ({bCounts.treTotal})
                        </Link>
                      )}
                      {bCounts.stetTotal > 0 && (
                        <Link
                          to={`/practice/${ch.id}?exam=bihar_stet`}
                          className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 hover:bg-indigo-600 text-indigo-800 dark:text-indigo-200 hover:text-white border border-indigo-200 dark:border-indigo-800 font-bold transition"
                          title={`${ch.shortName} — केवल Bihar STET प्रश्न`}
                        >
                          STET ({bCounts.stetTotal})
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent Test Results */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Recent Test Results</h2>
            <Link to="/exam" className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline">
              New Test →
            </Link>
          </div>

          {completedExams.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-dashed border-slate-200 dark:border-slate-700">
              <ClipboardCheck className="w-8 h-8 text-slate-400 mb-2" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No mock tests taken yet</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-3">
                Take a timed chapter test or full 120-question LT Grade mock exam to benchmark your readiness.
              </p>
              <Link
                to="/exam"
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition"
              >
                Launch Exam Simulator
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {completedExams.map((ex) => (
                <Link
                  key={ex.id}
                  to={`/exam/result/${ex.id}`}
                  className="block p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 hover:border-blue-400 transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">{ex.title}</p>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 shrink-0">
                      {ex.summary?.score.toFixed(2)}/{ex.summary?.maxScore}
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span>
                      {ex.summary?.correct}✓ • {ex.summary?.incorrect}✗ • {ex.summary?.accuracy}% acc
                    </span>
                    <span>{new Date(ex.completedAt || ex.startedAt).toLocaleDateString()}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
