import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ClipboardCheck,
  Clock,
  Sliders,
  Play,
  Trash2,
  Eye,
  Info,
  CheckSquare,
  Square,
  Sparkles,
  AlertTriangle,
  Shuffle,
  Award,
} from 'lucide-react';
import { useAdvanced } from '../context/AdvancedContext';
import type { AdvMockConfig, AdvMockMarkingScheme, AdvMockSession } from '../types/advanced';

const MARKING_PRESETS: AdvMockMarkingScheme[] = [
  { label: 'BPSC TRE Standard (+1 / 0)', correctMarks: 1, negativeMarks: 0 },
  { label: 'Strict Competitive (+1 / -0.33)', correctMarks: 1, negativeMarks: 0.33 },
  { label: 'Quarter Negative (+1 / -0.25)', correctMarks: 1, negativeMarks: 0.25 },
  { label: 'Custom Marking', correctMarks: 1, negativeMarks: 0 },
];

const CORE_TRE_CHAPTERS = ['14', '07', '08', '03', '06', '01'];

function fisherYates<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const TreMockSetupPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialMode = (searchParams.get('mode') as AdvMockConfig['mode']) || 'full_syllabus';

  const {
    advLoading,
    advManifest,
    advQuestions,
    advStates,
    advMockSessions,
    weakConcepts,
    saveAdvMockSession,
    deleteAdvMockSession,
  } = useAdvanced();

  const [mode, setMode] = useState<AdvMockConfig['mode']>(
    ['chapter', 'multi_chapter', 'full_syllabus', 'weak_concepts', 'high_priority'].includes(initialMode)
      ? initialMode
      : 'full_syllabus'
  );
  const [singleChapterId, setSingleChapterId] = useState<string>('14');
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>(CORE_TRE_CHAPTERS);
  const [questionCount, setQuestionCount] = useState<number>(80);
  const [durationMinutes, setDurationMinutes] = useState<number>(80);
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [customCorrect, setCustomCorrect] = useState<number>(1);
  const [customNegative, setCustomNegative] = useState<number>(0.25);
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(true);
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const weakConceptSet = useMemo(
    () => new Set(weakConcepts.map((w) => `${w.chapterId}::${w.conceptTag}`)),
    [weakConcepts]
  );

  // Eligible question pool based on chosen mode
  const eligiblePool = useMemo(() => {
    if (mode === 'chapter') {
      return advQuestions.filter((q) => q.chapterId === singleChapterId);
    }
    if (mode === 'multi_chapter') {
      const set = new Set(selectedChapterIds);
      return advQuestions.filter((q) => set.has(q.chapterId));
    }
    if (mode === 'high_priority') {
      return advQuestions.filter((q) => q.priority === 'High');
    }
    if (mode === 'weak_concepts') {
      return advQuestions.filter((q) => {
        const st = advStates.get(q.id);
        return (
          st?.latestCorrect === false ||
          st?.everIncorrect ||
          weakConceptSet.has(`${q.chapterId}::${q.conceptTag}`)
        );
      });
    }
    return advQuestions;
  }, [advQuestions, advStates, mode, singleChapterId, selectedChapterIds, weakConceptSet]);

  const effectiveMaxCount = eligiblePool.length;
  const actualCount = Math.min(questionCount, effectiveMaxCount);

  const toggleChapter = (id: string) => {
    setSelectedChapterIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleModeChange = (nextMode: AdvMockConfig['mode']) => {
    setMode(nextMode);
    setErrorMsg('');
    if (nextMode === 'full_syllabus') {
      setQuestionCount(80);
      setDurationMinutes(80);
    } else if (nextMode === 'chapter') {
      setQuestionCount(50);
      setDurationMinutes(50);
    } else if (nextMode === 'high_priority') {
      setQuestionCount(80);
      setDurationMinutes(80);
    } else if (nextMode === 'weak_concepts') {
      setQuestionCount(30);
      setDurationMinutes(30);
    }
  };

  const handleStartTest = async () => {
    setErrorMsg('');
    if (eligiblePool.length === 0) {
      setErrorMsg(
        mode === 'weak_concepts'
          ? 'No weak concepts or missed questions recorded yet! Practice some questions or take a Full Syllabus mock first.'
          : 'Please select at least one chapter with available questions.'
      );
      return;
    }

    const desiredCount = Math.max(1, Math.min(questionCount, eligiblePool.length));
    let picked = eligiblePool;

    if (mode === 'full_syllabus' && shuffleQuestions) {
      // Stratified balanced selection across all 14 chapters!
      const byChapter = new Map<string, typeof advQuestions>();
      for (const q of eligiblePool) {
        const list = byChapter.get(q.chapterId) || [];
        list.push(q);
        byChapter.set(q.chapterId, list);
      }
      const chKeys = [...byChapter.keys()].sort();
      const basePerCh = Math.floor(desiredCount / Math.max(1, chKeys.length));
      const stratified: typeof advQuestions = [];
      const leftovers: typeof advQuestions = [];

      for (const chId of chKeys) {
        const shuffledCh = fisherYates(byChapter.get(chId) || []);
        stratified.push(...shuffledCh.slice(0, basePerCh));
        leftovers.push(...shuffledCh.slice(basePerCh));
      }
      const rem = desiredCount - stratified.length;
      if (rem > 0) {
        stratified.push(...fisherYates(leftovers).slice(0, rem));
      }
      picked = fisherYates(stratified);
    } else {
      picked = shuffleQuestions ? fisherYates(eligiblePool).slice(0, desiredCount) : eligiblePool.slice(0, desiredCount);
    }

    const activeScheme: AdvMockMarkingScheme =
      presetIdx === 3
        ? {
            label: `Custom (+${customCorrect} / -${customNegative})`,
            correctMarks: Math.max(0.25, customCorrect),
            negativeMarks: Math.max(0, customNegative),
          }
        : MARKING_PRESETS[presetIdx];

    const chName = advManifest?.chapters.find((c) => c.id === singleChapterId)?.shortName || singleChapterId;
    const title =
      mode === 'full_syllabus'
        ? `Bihar TRE 4.0 CS Full Syllabus Mock (${picked.length} Qs)`
        : mode === 'chapter'
          ? `TRE 4.0 Ch ${singleChapterId}: ${chName} Mock (${picked.length} Qs)`
          : mode === 'multi_chapter'
            ? `TRE 4.0 Multi-Chapter Mock (${selectedChapterIds.length} Ch, ${picked.length} Qs)`
            : mode === 'high_priority'
              ? `TRE 4.0 High-Priority Expected Mock (${picked.length} Qs)`
              : `TRE 4.0 Weak-Concept Recovery Mock (${picked.length} Qs)`;

    const now = Date.now();
    const session: AdvMockSession = {
      id: `tre-mock-${now}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      config: {
        title,
        mode,
        chapterIds:
          mode === 'chapter'
            ? [singleChapterId]
            : mode === 'multi_chapter'
              ? selectedChapterIds
              : (advManifest?.chapters || []).map((c) => c.id),
        questionCount: picked.length,
        durationMinutes: Math.max(5, durationMinutes),
        markingScheme: activeScheme,
        shuffleQuestions,
        shuffleOptions,
      },
      questionIds: picked.map((q) => q.id),
      answers: {},
      visited: { [picked[0].id]: true },
      markedForReview: {},
      timePerQuestion: {},
      currentIndex: 0,
      startedAt: now,
      updatedAt: now,
      completedAt: null,
      remainingSeconds: Math.max(5, durationMinutes) * 60,
      status: 'in_progress',
    };

    await saveAdvMockSession(session);
    navigate(`/tre-mock/run/${session.id}`);
  };

  const inProgressSessions = advMockSessions.filter((s) => s.status === 'in_progress');
  const completedSessions = advMockSessions.filter((s) => s.status === 'completed');

  if (advLoading) {
    return (
      <div className="py-20 text-center text-sm text-slate-500">Loading Bihar TRE 4.0 Mock Engine...</div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] to-[#1E3A8A] text-white p-6 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 text-blue-100 text-xs font-semibold">
              <ClipboardCheck className="w-3.5 h-3.5 text-emerald-300" />
              Independent Mock Test Module — Advanced Question Bank
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Bihar TRE 4.0 Computer Science Mock Tests
            </h1>
            <p className="text-sm text-blue-100/90 max-w-2xl">
              Realistic timed examination simulator drawing exclusively from the 2,800-question Advanced Bank.
              Your UPPSC LT Grade book mocks remain completely untouched.
            </p>
          </div>
        </div>

        {/* Official Exam Pattern Transparency Note */}
        <div className="mt-4 p-3.5 rounded-xl bg-white/10 border border-white/15 flex items-start gap-2.5 text-xs text-blue-100">
          <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Official BPSC TRE Class 11–12 Reference:</strong> Recent BPSC TRE PGT exams consist of 150
            questions in 150 minutes — Part I Language (30 Qs, qualifying), Part II General Studies (40 Qs), and{' '}
            <strong>Part III Computer Science Subject Paper (80 Qs)</strong>. Because negative-marking rules can
            change in the official TRE 4.0 notification, marking schemes below are fully configurable.
          </p>
        </div>
      </div>

      {/* Resume Unfinished Mock Banner */}
      {inProgressSessions.length > 0 && (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-amber-950 dark:text-amber-100">
              Unfinished TRE 4.0 Mock in Progress: {inProgressSessions[0].title}
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-200">
              {Object.keys(inProgressSessions[0].answers).length}/{inProgressSessions[0].questionIds.length}{' '}
              answered · {Math.ceil(inProgressSessions[0].remainingSeconds / 60)} min remaining
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/tre-mock/run/${inProgressSessions[0].id}`}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
            >
              Resume Mock
            </Link>
            <button
              onClick={() => deleteAdvMockSession(inProgressSessions[0].id)}
              className="p-2 rounded-xl border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 cursor-pointer"
              title="Discard unfinished mock"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Configurator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 cols: Mode & Chapter Picker */}
        <div className="lg:col-span-2 space-y-5">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-blue-600" />
              1. Choose Mock Test Scope
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {[
                {
                  id: 'full_syllabus' as const,
                  title: 'Full Syllabus (80 Qs)',
                  desc: 'Balanced across all 14 CS chapters (Part III)',
                },
                {
                  id: 'chapter' as const,
                  title: 'Single Chapter',
                  desc: 'Deep test on 1 chapter (up to 200 Qs)',
                },
                {
                  id: 'multi_chapter' as const,
                  title: 'Multi-Chapter',
                  desc: 'Pick any custom set of chapters',
                },
                {
                  id: 'high_priority' as const,
                  title: 'High-Priority Exam',
                  desc: 'Only High-Priority TRE 4.0 questions',
                },
                {
                  id: 'weak_concepts' as const,
                  title: 'Weak Concepts',
                  desc: 'Targets your mistakes & weak topics',
                },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => handleModeChange(m.id)}
                  className={`text-left p-3.5 rounded-xl border-2 transition cursor-pointer ${
                    mode === m.id
                      ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                      : 'border-slate-200 dark:border-slate-800 hover:border-blue-300'
                  }`}
                >
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{m.title}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">{m.desc}</p>
                </button>
              ))}
            </div>

            {/* Single Chapter Selector */}
            {mode === 'chapter' && (
              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Select Chapter
                </label>
                <select
                  value={singleChapterId}
                  onChange={(e) => setSingleChapterId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-medium"
                >
                  {(advManifest?.chapters || []).map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      Ch {ch.id}: {ch.name} ({ch.questionCount} Qs)
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Multi-Chapter Checkboxes */}
            {mode === 'multi_chapter' && (
              <div className="pt-2 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Select Chapters ({selectedChapterIds.length} selected)
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedChapterIds(CORE_TRE_CHAPTERS)}
                      className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      Core TRE Preset (6 Ch)
                    </button>
                    <button
                      onClick={() =>
                        setSelectedChapterIds((advManifest?.chapters || []).map((c) => c.id))
                      }
                      className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:underline cursor-pointer"
                    >
                      Select All
                    </button>
                    <button
                      onClick={() => setSelectedChapterIds([])}
                      className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-60 overflow-y-auto pr-1">
                  {(advManifest?.chapters || []).map((ch) => {
                    const checked = selectedChapterIds.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => toggleChapter(ch.id)}
                        className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-left text-xs font-medium transition cursor-pointer ${
                          checked
                            ? 'border-blue-500 bg-blue-50/60 dark:bg-blue-950/30 text-slate-900 dark:text-white'
                            : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {checked ? (
                          <CheckSquare className="w-4 h-4 text-blue-600 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                        <span className="truncate">
                          Ch {ch.id}: {ch.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Count, Duration & Marking Scheme */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              2. Configure Length, Timer &amp; Marking Scheme
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Number of Questions (Pool: {effectiveMaxCount})
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {[20, 40, 80, 100, 120].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setQuestionCount(n);
                        setDurationMinutes(n);
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                        questionCount === n
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {n} Qs
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={5}
                  max={Math.max(5, effectiveMaxCount)}
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Duration (Minutes)
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {[20, 45, 80, 120, 150].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setDurationMinutes(m)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                        durationMinutes === m
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {m}m
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  min={5}
                  max={300}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Math.max(5, Number(e.target.value) || 5))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold"
                />
              </div>
            </div>

            {/* Marking Scheme */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Marking Scheme (Configurable)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {MARKING_PRESETS.map((p, idx) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setPresetIdx(idx)}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition cursor-pointer ${
                      presetIdx === idx
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
              {presetIdx === 3 && (
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">Correct (+)</label>
                    <input
                      type="number"
                      step="0.25"
                      min="0.25"
                      value={customCorrect}
                      onChange={(e) => setCustomCorrect(Number(e.target.value) || 1)}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">Negative Penalty (-)</label>
                    <input
                      type="number"
                      step="0.05"
                      min="0"
                      value={customNegative}
                      onChange={(e) => setCustomNegative(Math.max(0, Number(e.target.value) || 0))}
                      className="w-full px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Shuffle Toggles */}
            <div className="flex flex-wrap gap-4 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={shuffleQuestions}
                  onChange={(e) => setShuffleQuestions(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600"
                />
                <Shuffle className="w-3.5 h-3.5 text-blue-600" />
                Randomize Question Selection &amp; Order
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={shuffleOptions}
                  onChange={(e) => setShuffleOptions(e.target.checked)}
                  className="rounded border-slate-300 text-blue-600"
                />
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Shuffle Options (A–D)
              </label>
            </div>
          </div>
        </div>

        {/* Right Col: Launch Summary Card */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4 sticky top-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Test Summary</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Available Pool</span>
                <span className="font-bold text-slate-900 dark:text-white">{effectiveMaxCount} Qs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Questions in Test</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">{actualCount} Qs</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Time Limit</span>
                <span className="font-bold text-slate-900 dark:text-white">{durationMinutes} Minutes</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Marking</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  +{presetIdx === 3 ? customCorrect : MARKING_PRESETS[presetIdx].correctMarks} / -
                  {presetIdx === 3 ? customNegative : MARKING_PRESETS[presetIdx].negativeMarks}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
              <p>• Answers &amp; explanations stay hidden until submission.</p>
              <p>• Auto-submits cleanly if countdown reaches 00:00.</p>
              <p>• Generates chapter &amp; concept weakness diagnostics.</p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              onClick={handleStartTest}
              disabled={effectiveMaxCount === 0}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Start Bihar TRE 4.0 Mock Test
            </button>
          </div>
        </div>
      </div>

      {/* Past TRE 4.0 Mock History */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
          <Award className="w-4 h-4 text-blue-600" />
          Bihar TRE 4.0 Mock Test History ({completedSessions.length})
        </h2>
        {completedSessions.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center">
            Your completed Bihar TRE 4.0 mock test scorecards will appear here and sync automatically across devices.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-xs text-slate-500 uppercase">
                  <th className="py-2.5 pr-4">Mock Test</th>
                  <th className="py-2.5 px-3">Date</th>
                  <th className="py-2.5 px-3">Score</th>
                  <th className="py-2.5 px-3">Accuracy</th>
                  <th className="py-2.5 px-3">C / I / U</th>
                  <th className="py-2.5 pl-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {completedSessions.map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="py-3 pr-4 font-semibold text-slate-900 dark:text-white">{s.title}</td>
                    <td className="py-3 px-3 text-xs text-slate-500">
                      {new Date(s.completedAt || s.startedAt).toLocaleString()}
                    </td>
                    <td className="py-3 px-3 font-extrabold text-blue-600 dark:text-blue-400">
                      {s.summary?.score} / {s.summary?.maxScore}
                    </td>
                    <td className="py-3 px-3 font-bold">{s.summary?.accuracy}%</td>
                    <td className="py-3 px-3 text-xs">
                      <span className="text-emerald-600 font-bold">{s.summary?.correct}</span> /{' '}
                      <span className="text-red-600 font-bold">{s.summary?.incorrect}</span> /{' '}
                      <span className="text-slate-500">{s.summary?.unattempted}</span>
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          to={`/tre-mock/result/${s.id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-xs font-bold hover:bg-blue-100"
                        >
                          <Eye className="w-3.5 h-3.5" /> Scorecard
                        </Link>
                        <button
                          onClick={() => deleteAdvMockSession(s.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                          title="Delete Mock"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
