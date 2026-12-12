import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  AlertTriangle,
  Clock,
  CheckCircle2,
  TrendingUp,
  Flame,
  Award,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useApp } from '../context/AppContext';

export const AnalyticsPage: React.FC = () => {
  const { manifest, globalStats, chapterStats, subChapterStats, weakChapters, dailyActivity, examSessions, settings } =
    useApp();

  const chapterChartData = useMemo(() => {
    if (!manifest) return [];
    return manifest.chapters.map((ch) => {
      const st = chapterStats.get(ch.id);
      return {
        id: ch.id,
        name: ch.shortName,
        accuracy: st?.accuracy || 0,
        progress: st?.progressPct || 0,
        attempted: st?.attempted || 0,
        correct: st?.correct || 0,
        incorrect: st?.incorrect || 0,
        total: st?.total || ch.extractedCount,
      };
    });
  }, [manifest, chapterStats]);

  const pieData = [
    { name: 'Correct', value: globalStats.correct, color: '#16a34a' },
    { name: 'Incorrect', value: globalStats.incorrect, color: '#dc2626' },
    { name: 'Unattempted', value: globalStats.unattempted, color: '#94a3b8' },
  ];

  const attemptedSubchapters = useMemo(() => {
    if (!manifest) return [];
    const list: Array<{
      id: string;
      chapterId: string;
      chapterShort: string;
      name: string;
      attempted: number;
      total: number;
      correct: number;
      incorrect: number;
      accuracy: number;
    }> = [];
    for (const ch of manifest.chapters) {
      for (const sc of ch.subChapters) {
        const st = subChapterStats.get(sc.id);
        if (st && st.attempted > 0) {
          list.push({
            id: sc.id,
            chapterId: ch.id,
            chapterShort: ch.shortName,
            name: sc.name,
            attempted: st.attempted,
            total: st.total,
            correct: st.correct,
            incorrect: st.incorrect,
            accuracy: st.accuracy,
          });
        }
      }
    }
    return list.sort((a, b) => a.accuracy - b.accuracy);
  }, [manifest, subChapterStats]);

  const completedExams = examSessions.filter((e) => e.status === 'completed');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Performance Analytics & Weak Area Radar
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Every chart and recommendation below is computed live from your saved practice & exam history.
        </p>
      </div>

      {/* Summary KPIs */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        {[
          { label: 'Overall Accuracy', val: `${globalStats.accuracy}%`, icon: TrendingUp, color: 'text-blue-600' },
          {
            label: 'Total Attempts',
            val: globalStats.totalHistoricalAttempts.toLocaleString(),
            icon: BarChart3,
            color: 'text-indigo-600',
          },
          {
            label: 'Avg Time / Q',
            val: `${globalStats.avgTimePerQuestion}s`,
            icon: Clock,
            color: 'text-orange-600',
          },
          {
            label: 'Current Streak',
            val: `${globalStats.currentStreak} days`,
            icon: Flame,
            color: 'text-amber-600',
          },
          {
            label: 'Exams Completed',
            val: String(completedExams.length),
            icon: Award,
            color: 'text-emerald-600',
          },
        ].map((k) => (
          <div
            key={k.label}
            className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs"
          >
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>{k.label}</span>
              <k.icon className={`w-4 h-4 ${k.color}`} />
            </div>
            <p className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-2">{k.val}</p>
          </div>
        ))}
      </section>

      {/* Weak Chapters Recommendations */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Weak Chapter Analysis & Revision Recommendations
            </h2>
          </div>
          <Link to="/revision?tab=incorrect" className="text-xs font-semibold text-blue-600 hover:underline">
            Revise All Weak Questions →
          </Link>
        </div>

        {weakChapters.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
            Attempt questions across chapters to unlock automated weak-chapter diagnostics.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {weakChapters.map((ch) => {
              const level =
                ch.accuracy < 50
                  ? { label: 'Critical — Revise Immediately', cls: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300' }
                  : ch.accuracy < 75
                    ? { label: 'Needs Practice', cls: 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300' }
                    : { label: 'Strong', cls: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' };
              return (
                <div
                  key={ch.chapterId}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold truncate">
                      {ch.chapterId}. {ch.shortName}
                    </p>
                    <span className="text-base font-extrabold">{ch.accuracy}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        ch.accuracy < 50 ? 'bg-red-500' : ch.accuracy < 75 ? 'bg-orange-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${ch.accuracy}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className={`px-2 py-0.5 rounded-full font-semibold ${level.cls}`}>{level.label}</span>
                    <Link
                      to={`/practice/${ch.chapterId}?filter=incorrect`}
                      className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Practice →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Charts Row */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
          <h2 className="text-base font-bold mb-1">Chapter-wise Accuracy & Coverage (%)</h2>
          <p className="text-xs text-slate-500 mb-4">Chapters 01–14</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chapterChartData} margin={{ top: 10, right: 10, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                <XAxis dataKey="id" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip
                  contentStyle={{
                    borderRadius: '12px',
                    backgroundColor: settings.theme === 'dark' ? '#0f172a' : '#fff',
                    borderColor: 'rgba(148,163,184,0.3)',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="accuracy" name="Accuracy %" fill="#16a34a" radius={[4, 4, 0, 0]} />
                <Bar dataKey="progress" name="Coverage %" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col">
          <h2 className="text-base font-bold mb-1">Syllabus Status Distribution</h2>
          <p className="text-xs text-slate-500 mb-3">Across {globalStats.totalQuestions.toLocaleString()} questions</p>
          <div className="h-56 flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={52} outerRadius={80} paddingAngle={3}>
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 text-center text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
            <div>
              <p className="font-extrabold text-emerald-600">{globalStats.correct}</p>
              <p className="text-slate-500">Correct</p>
            </div>
            <div>
              <p className="font-extrabold text-red-600">{globalStats.incorrect}</p>
              <p className="text-slate-500">Incorrect</p>
            </div>
            <div>
              <p className="font-extrabold text-slate-600 dark:text-slate-300">{globalStats.unattempted}</p>
              <p className="text-slate-500">Remaining</p>
            </div>
          </div>
        </div>
      </section>

      {/* Daily Trend */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs">
        <h2 className="text-base font-bold mb-4">14-Day Learning Activity</h2>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyActivity} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748b' }} />
              <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748b' }} />
              <Tooltip />
              <Bar dataKey="correct" name="Correct" stackId="a" fill="#16a34a" />
              <Bar dataKey="incorrect" name="Incorrect" stackId="a" fill="#dc2626" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Subchapter Accuracy Table */}
      <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs overflow-x-auto">
        <h2 className="text-base font-bold mb-3">Subchapter-wise Accuracy (Attempted Topics)</h2>
        {attemptedSubchapters.length === 0 ? (
          <p className="text-sm text-slate-500 py-4 text-center">No subchapters attempted yet.</p>
        ) : (
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500">
                <th className="py-2 pr-3">Subchapter</th>
                <th className="py-2 px-2">Chapter</th>
                <th className="py-2 px-2 text-center">Attempted</th>
                <th className="py-2 px-2 text-center text-emerald-600">✓</th>
                <th className="py-2 px-2 text-center text-red-600">✗</th>
                <th className="py-2 pl-2 text-right">Accuracy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {attemptedSubchapters.map((sc) => (
                <tr key={sc.id}>
                  <td className="py-2.5 pr-3 font-medium">
                    <Link to={`/practice/${sc.chapterId}?sub=${sc.id}`} className="hover:text-blue-600 hover:underline">
                      {sc.name}
                    </Link>
                  </td>
                  <td className="py-2.5 px-2 text-slate-500">{sc.chapterId}. {sc.chapterShort}</td>
                  <td className="py-2.5 px-2 text-center">{sc.attempted}/{sc.total}</td>
                  <td className="py-2.5 px-2 text-center font-semibold text-emerald-600">{sc.correct}</td>
                  <td className="py-2.5 px-2 text-center font-semibold text-red-600">{sc.incorrect}</td>
                  <td className="py-2.5 pl-2 text-right font-bold">{sc.accuracy}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
};
