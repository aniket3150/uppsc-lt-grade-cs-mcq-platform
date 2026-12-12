import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Award,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Clock,
  FileText,
  ArrowLeft,
  Target,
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
import { QuestionTextDisplay, ExplanationDisplay } from '../components/QuestionContent';

function formatDuration(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}m ${s}s`;
}

export const ExamResultPage: React.FC = () => {
  const { sessionId } = useParams<{ sessionId: string }>();
  const { examSessions, questionMap, settings, openPdfPage } = useApp();
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'incorrect' | 'unattempted'>('all');

  const session = examSessions.find((s) => s.id === sessionId);

  if (!session || !session.summary) {
    return (
      <div className="p-10 text-center space-y-3">
        <p className="text-lg font-bold">Test result not found</p>
        <Link to="/exam" className="text-blue-600 font-semibold hover:underline">
          ← Back to Exam Center
        </Link>
      </div>
    );
  }

  const { summary } = session;

  const reviewItems = session.questionIds
    .map((qId, idx) => {
      const q = questionMap.get(qId);
      if (!q) return null;
      const userAns = session.answers[qId] || null;
      const status: 'correct' | 'incorrect' | 'unattempted' = !userAns
        ? 'unattempted'
        : q.correctAnswer === '*' || userAns === q.correctAnswer
          ? 'correct'
          : 'incorrect';
      return { idx: idx + 1, q, userAns, status, timeSec: session.timePerQuestion[qId] || 0 };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .filter((item) => reviewFilter === 'all' || item.status === reviewFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            to="/exam"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Exam Simulator
          </Link>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">{session.title}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Completed on {new Date(session.completedAt || session.startedAt).toLocaleString()} •{' '}
            {session.config.markingScheme.label}
          </p>
        </div>

        <Link
          to="/exam"
          className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition"
        >
          Take Another Test
        </Link>
      </div>

      {/* Scorecard Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0F1E3D] to-blue-700 text-white shadow-md">
          <div className="flex items-center justify-between text-blue-200 text-xs font-semibold">
            <span>Total Score</span>
            <Award className="w-4 h-4 text-amber-300" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold mt-2">
            {summary.score.toFixed(2)} <span className="text-sm font-medium opacity-75">/ {summary.maxScore}</span>
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Accuracy</span>
            <Target className="w-4 h-4 text-blue-500" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            {summary.accuracy}%
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {summary.attempted} of {summary.totalQuestions} attempted
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Correct / Incorrect</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold mt-2">
            <span className="text-emerald-600">{summary.correct}</span>
            <span className="text-slate-400 mx-1">/</span>
            <span className="text-red-600">{summary.incorrect}</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">{summary.unattempted} unattempted</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Time Taken</span>
            <Clock className="w-4 h-4 text-orange-500" />
          </div>
          <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
            {formatDuration(summary.timeTakenSeconds)}
          </p>
          <p className="text-xs text-slate-500 mt-1">Allowed: {session.config.durationMinutes}m</p>
        </div>
      </section>

      {/* Chapter-wise Performance */}
      {summary.chapterBreakdown.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
            <h2 className="text-base font-bold mb-4">Chapter-wise Accuracy (%)</h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={summary.chapterBreakdown} margin={{ top: 5, right: 10, left: -20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
                  <XAxis dataKey="chapterId" tick={{ fontSize: 11, fill: '#64748b' }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748b' }} />
                  <Tooltip />
                  <Bar dataKey="accuracy" name="Accuracy %" fill="#2563eb" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 overflow-x-auto">
            <h2 className="text-base font-bold mb-4">Chapter Breakdown</h2>
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500">
                  <th className="py-2 pr-2">Chapter</th>
                  <th className="py-2 px-2 text-center">Qs</th>
                  <th className="py-2 px-2 text-center text-emerald-600">✓</th>
                  <th className="py-2 px-2 text-center text-red-600">✗</th>
                  <th className="py-2 pl-2 text-right">Acc</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {summary.chapterBreakdown.map((c) => (
                  <tr key={c.chapterId}>
                    <td className="py-2.5 pr-2 font-medium">
                      {c.chapterId}. {c.chapterName}
                    </td>
                    <td className="py-2.5 px-2 text-center">{c.total}</td>
                    <td className="py-2.5 px-2 text-center font-semibold text-emerald-600">{c.correct}</td>
                    <td className="py-2.5 px-2 text-center font-semibold text-red-600">{c.incorrect}</td>
                    <td className="py-2.5 pl-2 text-right font-bold">{c.accuracy}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Detailed Answer Review */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">Detailed Answer Review</h2>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `All (${summary.totalQuestions})`],
                ['correct', `Correct (${summary.correct})`],
                ['incorrect', `Incorrect (${summary.incorrect})`],
                ['unattempted', `Skipped (${summary.unattempted})`],
              ] as const
            ).map(([val, label]) => (
              <button
                key={val}
                onClick={() => setReviewFilter(val)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                  reviewFilter === val
                    ? 'bg-[#0F1E3D] dark:bg-blue-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {reviewItems.map(({ idx, q, userAns, status, timeSec }) => (
            <div
              key={q.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 text-white font-bold">
                    #{idx} (Book Q.{q.questionNumber})
                  </span>
                  {status === 'correct' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                    </span>
                  )}
                  {status === 'incorrect' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-bold">
                      <XCircle className="w-3.5 h-3.5" /> Incorrect (You chose {userAns})
                    </span>
                  )}
                  {status === 'unattempted' && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold">
                      <MinusCircle className="w-3.5 h-3.5" /> Unattempted
                    </span>
                  )}
                  <span className="text-slate-500">Ch {q.chapterId} • {timeSec}s</span>
                </div>

                <button
                  onClick={() => openPdfPage(q.pdfPage)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-600 hover:text-white transition cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" /> PDF Page {q.pdfPage}
                </button>
              </div>

              <QuestionTextDisplay question={q} languageDisplay={settings.languageDisplay} />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt) => {
                  const isCorr = q.correctAnswer === opt.id || q.correctAnswer === '*';
                  const isUser = userAns === opt.id;
                  let cls = 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30';
                  if (isCorr) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold';
                  else if (isUser && !isCorr) cls = 'border-red-500 bg-red-50 dark:bg-red-950/40';
                  return (
                    <div key={opt.id} className={`flex items-start gap-2.5 p-3 rounded-xl border text-sm ${cls}`}>
                      <span className="font-bold">{opt.id}.</span>
                      <span className="hindi-text flex-1 min-w-0 [overflow-wrap:anywhere]">{opt.text}</span>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  Explanation (Correct Answer: {q.correctAnswer})
                </p>
                <ExplanationDisplay text={q.explanation} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
