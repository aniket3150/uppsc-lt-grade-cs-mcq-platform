import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ClipboardCheck,
  Play,
  Clock,
  Sliders,
  Trash2,
  CheckCircle2,
  Award,
  AlertCircle,
  Shuffle,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { ExamConfig, ExamMarkingScheme, ExamSession } from '../types';

const MARKING_PRESETS: ExamMarkingScheme[] = [
  { label: 'UPPSC LT Grade (+1 / -0.33)', correctMarks: 1, negativeMarks: 0.33 },
  { label: 'DSSSB / SSC (+1 / -0.25)', correctMarks: 1, negativeMarks: 0.25 },
  { label: 'Standard No Negative (+1 / 0)', correctMarks: 1, negativeMarks: 0 },
  { label: 'UGC NET (+2 / 0)', correctMarks: 2, negativeMarks: 0 },
  { label: 'GATE Pattern (+2 / -0.66)', correctMarks: 2, negativeMarks: 0.66 },
];

function shuffleArray<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const ExamSetupPage: React.FC = () => {
  const { manifest, questions, questionStates, examSessions, saveExamSession, deleteExamSession } = useApp();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initCh = searchParams.get('chapter') || '';
  const initSub = searchParams.get('sub') || '';

  const [mode, setMode] = useState<ExamConfig['mode']>(
    initSub ? 'subchapter' : initCh ? 'chapter' : 'full'
  );
  const [chapterId, setChapterId] = useState<string>(initCh || '01');
  const [subChapterId, setSubChapterId] = useState<string>(initSub || '');
  const [examFilter, setExamFilter] = useState<string>('');
  const [questionCount, setQuestionCount] = useState<number>(initCh || initSub ? 30 : 120);
  const [durationMinutes, setDurationMinutes] = useState<number>(initCh || initSub ? 30 : 120);
  const [markingIdx, setMarkingIdx] = useState<number>(0);
  const [customCorrect, setCustomCorrect] = useState<number>(1);
  const [customNegative, setCustomNegative] = useState<number>(0.33);
  const [useCustomMarking, setUseCustomMarking] = useState<boolean>(false);
  const [shuffle, setShuffle] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const selectedChapterMeta = manifest?.chapters.find((c) => c.id === chapterId);
  const examNames = useMemo(() => {
    if (!manifest) return [];
    return Object.entries(manifest.exams)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count }));
  }, [manifest]);

  const pool = useMemo(() => {
    // Exclude rare questions with missing options or missing correctAnswer from graded mock tests
    const testable = questions.filter((q) => q.options.length >= 2 && q.correctAnswer);
    switch (mode) {
      case 'chapter':
        return testable.filter((q) => q.chapterId === chapterId);
      case 'subchapter':
        return testable.filter(
          (q) => q.chapterId === chapterId && (!subChapterId || q.subChapterId === subChapterId)
        );
      case 'incorrect':
        return testable.filter((q) => {
          const st = questionStates.get(q.id);
          return st && (st.latestCorrect === false || st.everIncorrect);
        });
      case 'exam_filter':
        return testable.filter((q) => !examFilter || q.examName === examFilter);
      case 'full':
      case 'random':
      case 'custom':
      default:
        return testable;
    }
  }, [questions, questionStates, mode, chapterId, subChapterId, examFilter]);

  const handleStartExam = async () => {
    setErrorMsg(null);
    if (pool.length === 0) {
      setErrorMsg('No eligible questions found for this test configuration.');
      return;
    }

    const actualCount = Math.min(Math.max(1, questionCount), pool.length);
    const chosen = (shuffle ? shuffleArray(pool) : pool).slice(0, actualCount);

    const markingScheme: ExamMarkingScheme = useCustomMarking
      ? {
          label: `Custom (+${customCorrect} / -${customNegative})`,
          correctMarks: customCorrect,
          negativeMarks: customNegative,
        }
      : MARKING_PRESETS[markingIdx];

    let title = 'Full Syllabus Mock Test';
    if (mode === 'chapter') title = `Chapter ${chapterId}: ${selectedChapterMeta?.shortName || ''}`;
    else if (mode === 'subchapter') {
      const sc = selectedChapterMeta?.subChapters.find((s) => s.id === subChapterId);
      title = sc ? `Topic Test: ${sc.name}` : `Chapter ${chapterId} Topic Test`;
    } else if (mode === 'incorrect') title = 'Weak & Incorrect Questions Test';
    else if (mode === 'exam_filter') title = `${examFilter || 'Previous Exam'} PYQ Test`;
    else if (mode === 'random') title = `Random CS Mock (${actualCount} Qs)`;
    else if (mode === 'custom') title = `Custom CS Test (${actualCount} Qs)`;

    const config: ExamConfig = {
      title,
      mode,
      chapterId: mode === 'chapter' || mode === 'subchapter' ? chapterId : undefined,
      subChapterId: mode === 'subchapter' ? subChapterId : undefined,
      examFilter: mode === 'exam_filter' ? examFilter : undefined,
      questionCount: actualCount,
      durationMinutes: Math.max(1, durationMinutes),
      markingScheme,
      shuffle,
    };

    const session: ExamSession = {
      id: `exam-${Date.now()}`,
      title,
      config,
      questionIds: chosen.map((q) => q.id),
      answers: {},
      visited: { [chosen[0].id]: true },
      markedForReview: {},
      timePerQuestion: {},
      currentIndex: 0,
      startedAt: Date.now(),
      completedAt: null,
      remainingSeconds: Math.max(60, durationMinutes * 60),
      status: 'in_progress',
    };

    await saveExamSession(session);
    navigate(`/exam/run/${session.id}`);
  };

  const inProgress = examSessions.filter((s) => s.status === 'in_progress');
  const completed = examSessions.filter((s) => s.status === 'completed');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Online Examination Simulator
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Realistic timed CBT exam environment with 5-color question palette, negative marking, auto-save, and detailed
          post-submission analysis. Answers remain strictly hidden until submission.
        </p>
      </div>

      {/* In-progress tests alert */}
      {inProgress.length > 0 && (
        <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
            <Clock className="w-4 h-4" /> Unfinished Exams (Auto-Saved)
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {inProgress.map((s) => (
              <div
                key={s.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-amber-800/60"
              >
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{s.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {Object.keys(s.answers).length}/{s.questionIds.length} answered •{' '}
                    {Math.floor(s.remainingSeconds / 60)}m left
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <Link
                    to={`/exam/run/${s.id}`}
                    className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold transition"
                  >
                    Resume
                  </Link>
                  <button
                    onClick={() => deleteExamSession(s.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 cursor-pointer"
                    title="Discard unfinished test"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Test Configurator */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-xs space-y-5">
          <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <Sliders className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Configure Mock Test</h2>
          </div>

          {/* Mode Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Test Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'full', label: 'Full Syllabus Mock', desc: 'LT Grade 120 Qs' },
                { id: 'chapter', label: 'Chapter-wise', desc: 'Single chapter' },
                { id: 'subchapter', label: 'Subchapter Test', desc: 'Focused topic' },
                { id: 'random', label: 'Random Mix', desc: 'Shuffled all' },
                { id: 'incorrect', label: 'Incorrect Qs Test', desc: 'Weak areas' },
                { id: 'exam_filter', label: 'Exam PYQ Test', desc: 'DSSSB, NET, KVS...' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    const nextMode = m.id as ExamConfig['mode'];
                    setMode(nextMode);
                    if (nextMode === 'full') {
                      setQuestionCount(120);
                      setDurationMinutes(120);
                    } else if (nextMode === 'chapter' || nextMode === 'subchapter' || nextMode === 'random') {
                      setQuestionCount(30);
                      setDurationMinutes(30);
                    }
                  }}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                    mode === m.id
                      ? 'bg-blue-50 dark:bg-blue-950/50 border-blue-600 text-blue-800 dark:text-blue-200 ring-1 ring-blue-600/30'
                      : 'bg-slate-50/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 hover:border-blue-400'
                  }`}
                >
                  <p className="text-xs sm:text-sm font-bold">{m.label}</p>
                  <p className="text-[11px] opacity-75 mt-0.5">{m.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Conditional Selectors */}
          {(mode === 'chapter' || mode === 'subchapter') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                  Select Chapter
                </label>
                <select
                  value={chapterId}
                  onChange={(e) => {
                    setChapterId(e.target.value);
                    setSubChapterId('');
                  }}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {manifest?.chapters.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.id}. {c.name} ({c.extractedCount})
                    </option>
                  ))}
                </select>
              </div>

              {mode === 'subchapter' && selectedChapterMeta && (
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Select Subchapter
                  </label>
                  <select
                    value={subChapterId}
                    onChange={(e) => setSubChapterId(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Subchapters in Chapter {chapterId}</option>
                    {selectedChapterMeta.subChapters.map((sc) => (
                      <option key={sc.id} value={sc.id}>
                        ({sc.roman}) {sc.name} ({sc.questionCount})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          )}

          {mode === 'exam_filter' && (
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Select Previous Examination
              </label>
              <select
                value={examFilter}
                onChange={(e) => setExamFilter(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">All Examinations</option>
                {examNames.map((ex) => (
                  <option key={ex.name} value={ex.name}>
                    {ex.name} ({ex.count} Qs)
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Question Count & Duration */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Number of Questions
                </label>
                <span className="text-xs text-blue-600 dark:text-blue-400 font-semibold">
                  Available: {pool.length}
                </span>
              </div>
              <input
                type="number"
                min={1}
                max={Math.max(1, pool.length)}
                value={questionCount}
                onChange={(e) => setQuestionCount(Math.max(1, parseInt(e.target.value, 10) || 1))}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex gap-1.5 mt-2">
                {[15, 30, 60, 100, 120].map((n) => (
                  <button
                    key={n}
                    onClick={() => {
                      setQuestionCount(Math.min(n, Math.max(1, pool.length)));
                      setDurationMinutes(Math.min(n, Math.max(1, pool.length)));
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-950 text-xs font-semibold transition cursor-pointer"
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                Duration (Minutes)
              </label>
              <input
                type="number"
                min={1}
                max={300}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Math.max(1, parseInt(e.target.value, 10) || 10))}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex gap-1.5 mt-2">
                {[15, 30, 60, 90, 120].map((m) => (
                  <button
                    key={m}
                    onClick={() => setDurationMinutes(m)}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-100 dark:hover:bg-blue-950 text-xs font-semibold transition cursor-pointer"
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Marking Scheme */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Marking Scheme
              </label>
              <button
                onClick={() => setUseCustomMarking((u) => !u)}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                {useCustomMarking ? 'Use Presets' : 'Custom Scheme'}
              </button>
            </div>

            {useCustomMarking ? (
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <div>
                  <label className="block text-xs font-medium mb-1">Marks for Correct (+)</label>
                  <input
                    type="number"
                    step="0.25"
                    min="0.25"
                    value={customCorrect}
                    onChange={(e) => setCustomCorrect(parseFloat(e.target.value) || 1)}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">Negative Deduction (-)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={customNegative}
                    onChange={(e) => setCustomNegative(Math.max(0, parseFloat(e.target.value) || 0))}
                    className="w-full px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-sm"
                  />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {MARKING_PRESETS.map((preset, idx) => (
                  <button
                    key={preset.label}
                    onClick={() => setMarkingIdx(idx)}
                    className={`px-3.5 py-2.5 rounded-xl border text-left text-xs font-semibold transition cursor-pointer ${
                      markingIdx === idx
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-200'
                        : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Shuffle toggle */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={shuffle}
                onChange={(e) => setShuffle(e.target.checked)}
                className="w-4 h-4 rounded accent-blue-600"
              />
              <Shuffle className="w-4 h-4 text-slate-400" />
              Randomize question order
            </label>

            <button
              onClick={handleStartExam}
              disabled={pool.length === 0}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#0F1E3D] to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white font-bold text-sm shadow-md transition disabled:opacity-40 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Start Examination
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-700 dark:text-red-300 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errorMsg}
            </div>
          )}
        </div>

        {/* Past Completed Exams */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Test History</h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">{completed.length}</span>
          </div>

          {completed.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-6 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-dashed border-slate-200 dark:border-slate-700">
              <ClipboardCheck className="w-9 h-9 text-slate-400 mb-2" />
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">No completed tests yet</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Completed tests are permanently stored in IndexedDB with full chapterwise reports and answer reviews.
              </p>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto max-h-[540px] pr-1">
              {completed.map((ex) => (
                <div
                  key={ex.id}
                  className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 hover:border-blue-400 transition"
                >
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/exam/result/${ex.id}`}
                      className="text-sm font-bold text-slate-900 dark:text-white hover:text-blue-600 line-clamp-1"
                    >
                      {ex.title}
                    </Link>
                    <button
                      onClick={() => deleteExamSession(ex.id)}
                      className="text-slate-400 hover:text-red-500 shrink-0 cursor-pointer"
                      title="Delete result"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs">
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      Score: {ex.summary?.score.toFixed(2)} / {ex.summary?.maxScore}
                    </span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {ex.summary?.accuracy}% acc
                    </span>
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                    <span>
                      {ex.summary?.correct}✓ / {ex.summary?.incorrect}✗ / {ex.summary?.unattempted} skipped
                    </span>
                    <Link
                      to={`/exam/result/${ex.id}`}
                      className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                    >
                      Review →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
