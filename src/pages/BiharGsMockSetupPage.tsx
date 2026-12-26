import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  CheckSquare,
  ClipboardCheck,
  Clock,
  Eye,
  Info,
  Loader2,
  Play,
  Shuffle,
  Sliders,
  Sparkles,
  Square,
  Trash2,
} from 'lucide-react';
import { useBiharGs } from '../context/BiharGsContext';
import type {
  BiharGsQuestion,
  GsMockConfig,
  GsMockMarkingScheme,
  GsMockMode,
  GsMockSession,
  GsQuestionCategory,
} from '../types/biharGs';

const PYQ_TYPES = new Set<GsQuestionCategory>(['ACTUAL_PYQ', 'ADAPTED_PYQ', 'MEMORY_BASED_PYQ']);

const MARKING_PRESETS: GsMockMarkingScheme[] = [
  {
    label: 'BPSC 2026 Revised (+1 / -0.33) · TRE 4.0 & AEDO Ref',
    correctMarks: 1,
    negativeMarks: 0.33,
    isOfficialReference: true,
  },
  {
    label: 'BPSC TRE 3.0 Legacy (+1 / 0) · Zero Negative Ref',
    correctMarks: 1,
    negativeMarks: 0,
    isOfficialReference: true,
  },
  {
    label: 'Quarter Negative (+1 / -0.25) · Custom Practice',
    correctMarks: 1,
    negativeMarks: 0.25,
    isOfficialReference: false,
  },
  {
    label: 'Custom Marking · User Defined',
    correctMarks: 1,
    negativeMarks: 0,
    isOfficialReference: false,
  },
];

const MOCK_MODES: Array<{
  id: GsMockMode;
  title: string;
  subtitle: string;
  tag: string;
  defaultCount: number;
  defaultMinutes: number;
}> = [
  {
    id: 'tre_bihar_gs',
    title: 'TRE 4.0 Bihar Special Mock',
    subtitle: 'Part II GS (40 Qs Ref) — TRE 4.0 + Common Bihar GS',
    tag: 'TRE 4.0',
    defaultCount: 40,
    defaultMinutes: 40,
  },
  {
    id: 'aedo_bihar_gs',
    title: 'AEDO Pre Bihar Special Mock',
    subtitle: 'Advt. 16/2026 Prelims GS (150 Qs / 120 Min Ref, No Math)',
    tag: 'AEDO PRE',
    defaultCount: 150,
    defaultMinutes: 120,
  },
  {
    id: 'combined_tre_aedo',
    title: 'Combined TRE + AEDO Mock',
    subtitle: 'Balanced stratified practice across all 12 Bihar GS subjects',
    tag: 'CUSTOM PRACTICE',
    defaultCount: 100,
    defaultMinutes: 90,
  },
  {
    id: 'chapter_wise',
    title: 'Chapter-wise Test',
    subtitle: 'Select 1 or more of the 12 Bihar GS subjects',
    tag: 'SUBJECT TEST',
    defaultCount: 50,
    defaultMinutes: 45,
  },
  {
    id: 'pyq_only',
    title: 'Verified PYQ-Only Test',
    subtitle: 'Strictly authentic BPSC TRE / CCE / STET / AEDO PYQs',
    tag: 'PYQ ONLY',
    defaultCount: 50,
    defaultMinutes: 45,
  },
  {
    id: 'mixed_revision',
    title: 'Mixed Revision & Mistake Test',
    subtitle: 'Targets your wrong answers, bookmarks & weak topics',
    tag: 'REVISION',
    defaultCount: 30,
    defaultMinutes: 30,
  },
];

function fisherYates<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const BiharGsMockSetupPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialModeParam = searchParams.get('mode') as GsMockMode | null;
  const initialSubjectParam = searchParams.get('subject');

  const {
    gsLoading,
    gsManifest,
    gsStates,
    gsMockSessions,
    loadMultipleSubjectsQuestions,
    saveGsMockSession,
    deleteGsMockSession,
  } = useBiharGs();

  const allSubjectIds = useMemo(
    () => (gsManifest?.subjects || []).map((s) => s.subjectId),
    [gsManifest]
  );

  const validInitialMode: GsMockMode =
    initialModeParam && MOCK_MODES.some((m) => m.id === initialModeParam)
      ? initialModeParam
      : initialSubjectParam
        ? 'chapter_wise'
        : 'tre_bihar_gs';

  const initialPreset = MOCK_MODES.find((m) => m.id === validInitialMode) || MOCK_MODES[0];

  const [mode, setMode] = useState<GsMockMode>(validInitialMode);
  const [selectedSubjectIds, setSelectedSubjectIds] = useState<string[]>(
    initialSubjectParam ? [initialSubjectParam] : []
  );
  const [questionCount, setQuestionCount] = useState<number>(initialPreset.defaultCount);
  const [durationMinutes, setDurationMinutes] = useState<number>(initialPreset.defaultMinutes);
  const [presetIdx, setPresetIdx] = useState<number>(0);
  const [customCorrect, setCustomCorrect] = useState<number>(1);
  const [customNegative, setCustomNegative] = useState<number>(0.33);
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(true);
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(true);
  const [loadedPool, setLoadedPool] = useState<BiharGsQuestion[]>([]);
  const [poolLoading, setPoolLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');

  // Initialize selectedSubjectIds once manifest arrives
  useEffect(() => {
    if (allSubjectIds.length > 0 && selectedSubjectIds.length === 0) {
      setSelectedSubjectIds(initialSubjectParam ? [initialSubjectParam] : allSubjectIds);
    }
  }, [allSubjectIds, initialSubjectParam, selectedSubjectIds.length]);

  const activeSubjectIds = useMemo(() => {
    if (mode === 'chapter_wise') {
      return selectedSubjectIds.length > 0 ? selectedSubjectIds : [];
    }
    return allSubjectIds;
  }, [mode, selectedSubjectIds, allSubjectIds]);

  // Load questions for active subjects
  useEffect(() => {
    let active = true;
    if (activeSubjectIds.length === 0) {
      setLoadedPool([]);
      return;
    }
    setPoolLoading(true);
    loadMultipleSubjectsQuestions(activeSubjectIds)
      .then((qs) => {
        if (active) setLoadedPool(qs);
      })
      .finally(() => {
        if (active) setPoolLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeSubjectIds, loadMultipleSubjectsQuestions]);

  const eligiblePool = useMemo(() => {
    if (mode === 'tre_bihar_gs') {
      return loadedPool.filter(
        (q) => q.exam_tags.includes('TRE 4.0') || q.exam_tags.includes('COMMON – BOTH')
      );
    }
    if (mode === 'aedo_bihar_gs') {
      return loadedPool.filter(
        (q) => q.exam_tags.includes('AEDO PRE') || q.exam_tags.includes('COMMON – BOTH')
      );
    }
    if (mode === 'pyq_only') {
      return loadedPool.filter((q) => PYQ_TYPES.has(q.question_type));
    }
    if (mode === 'mixed_revision') {
      return loadedPool.filter((q) => {
        const st = gsStates.get(q.id);
        return Boolean(
          st && (st.latestCorrect === false || st.everIncorrect || st.isBookmarked || st.needsRevision)
        );
      });
    }
    return loadedPool;
  }, [loadedPool, mode, gsStates]);

  const effectiveMaxCount = eligiblePool.length;
  const actualCount = Math.min(questionCount, effectiveMaxCount);

  const handleModeChange = (nextMode: GsMockMode) => {
    setMode(nextMode);
    setErrorMsg('');
    const preset = MOCK_MODES.find((m) => m.id === nextMode);
    if (preset) {
      setQuestionCount(preset.defaultCount);
      setDurationMinutes(preset.defaultMinutes);
    }
    if (nextMode === 'chapter_wise' && selectedSubjectIds.length === allSubjectIds.length && allSubjectIds.length > 0) {
      setSelectedSubjectIds([allSubjectIds[0]]);
    }
  };

  const toggleSubject = (subId: string) => {
    setSelectedSubjectIds((prev) =>
      prev.includes(subId) ? prev.filter((x) => x !== subId) : [...prev, subId]
    );
  };

  const handleStartTest = async () => {
    setErrorMsg('');
    if (eligiblePool.length === 0) {
      setErrorMsg(
        mode === 'mixed_revision'
          ? 'अभी कोई गलत उत्तर या बुकमार्क किया गया प्रश्न नहीं है। पहले Bihar GS अभ्यास या PYQ सेट हल करें।'
          : mode === 'pyq_only'
            ? 'चयनित विषयों में सत्यापित PYQ उपलब्ध नहीं हैं।'
            : 'कृपया कम से कम एक विषय चुनें जिसमें प्रश्न उपलब्ध हों।'
      );
      return;
    }

    const desiredCount = Math.max(1, Math.min(questionCount, eligiblePool.length));
    let picked: BiharGsQuestion[];

    if (
      (mode === 'tre_bihar_gs' || mode === 'aedo_bihar_gs' || mode === 'combined_tre_aedo') &&
      shuffleQuestions
    ) {
      // Stratified balanced draw across all subjects represented in the pool
      const bySub = new Map<string, BiharGsQuestion[]>();
      for (const q of eligiblePool) {
        const list = bySub.get(q.subjectId) || [];
        list.push(q);
        bySub.set(q.subjectId, list);
      }
      const subKeys = [...bySub.keys()].sort();
      const basePerSub = Math.floor(desiredCount / Math.max(1, subKeys.length));
      const stratified: BiharGsQuestion[] = [];
      const leftovers: BiharGsQuestion[] = [];

      for (const key of subKeys) {
        const shuffledSub = fisherYates(bySub.get(key) || []);
        stratified.push(...shuffledSub.slice(0, basePerSub));
        leftovers.push(...shuffledSub.slice(basePerSub));
      }
      const rem = desiredCount - stratified.length;
      if (rem > 0) {
        stratified.push(...fisherYates(leftovers).slice(0, rem));
      }
      picked = fisherYates(stratified);
    } else {
      picked = shuffleQuestions
        ? fisherYates(eligiblePool).slice(0, desiredCount)
        : eligiblePool.slice(0, desiredCount);
    }

    const activeScheme: GsMockMarkingScheme =
      presetIdx === 3
        ? {
            label: `Custom (+${customCorrect} / -${customNegative}) · Practice`,
            correctMarks: Math.max(0.25, customCorrect),
            negativeMarks: Math.max(0, customNegative),
            isOfficialReference: false,
          }
        : MARKING_PRESETS[presetIdx];

    const selectedSubNames = (gsManifest?.subjects || [])
      .filter((s) => selectedSubjectIds.includes(s.subjectId))
      .map((s) => s.shortName);

    const title =
      mode === 'tre_bihar_gs'
        ? `BPSC TRE 4.0 Bihar Special Mock (${picked.length} Qs)`
        : mode === 'aedo_bihar_gs'
          ? `BPSC AEDO Pre Bihar Special Mock (${picked.length} Qs)`
          : mode === 'combined_tre_aedo'
            ? `Combined TRE + AEDO Bihar GS Mock (${picked.length} Qs)`
            : mode === 'pyq_only'
              ? `Verified Bihar GS PYQ-Only Test (${picked.length} Qs)`
              : mode === 'mixed_revision'
                ? `Bihar GS Weak & Revision Test (${picked.length} Qs)`
                : selectedSubNames.length === 1
                  ? `${selectedSubNames[0]} Chapter Test (${picked.length} Qs)`
                  : `Bihar GS Chapter Test (${selectedSubNames.length} Subjects, ${picked.length} Qs)`;

    const usedSubjects = [...new Set(picked.map((q) => q.subjectId))];
    const now = Date.now();
    const config: GsMockConfig = {
      title,
      mode,
      subjectIds: usedSubjects,
      questionCount: picked.length,
      durationMinutes: Math.max(5, durationMinutes),
      markingScheme: activeScheme,
      shuffleQuestions,
      shuffleOptions,
    };

    const session: GsMockSession = {
      id: `gs-mock-${now}-${Math.random().toString(36).slice(2, 7)}`,
      title,
      config,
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

    await saveGsMockSession(session);
    navigate(`/bihar-gs/mock/run/${session.id}`);
  };

  const inProgressSessions = gsMockSessions.filter((s) => s.status === 'in_progress');
  const completedSessions = gsMockSessions.filter((s) => s.status === 'completed');

  if (gsLoading) {
    return (
      <div className="py-20 text-center text-sm text-slate-500 flex items-center justify-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" /> Loading Bihar GS Mock Test Engine...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] via-[#1B3168] to-[#9A3412] text-white p-6 shadow-lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-amber-100 text-xs font-bold">
              <ClipboardCheck className="w-3.5 h-3.5 text-amber-300" />
              Independent Dual-Exam Mock Engine · Bihar Special &amp; GS (No Math)
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              BPSC TRE 4.0 + AEDO Bihar Special Mock Tests
            </h1>
            <p className="text-sm text-blue-100/90 max-w-2xl">
              Separate timed examination simulator strictly for Bihar Special &amp; General Studies. Your Computer
              Science PDF &amp; TRE CS mock records remain 100% isolated.
            </p>
          </div>
          <Link
            to="/bihar-gs"
            className="self-start md:self-center px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold text-white transition"
          >
            ← Bihar GS Hub
          </Link>
        </div>

        {/* Official Pattern Transparency Banner */}
        <div className="mt-4 p-3.5 rounded-xl bg-white/10 border border-white/15 flex items-start gap-2.5 text-xs text-blue-50">
          <Info className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Official Pattern Transparency:</strong>{' '}
            <strong>BPSC TRE 4.0 (Advt. 15/2026)</strong> Part II GS carries 40 questions (total exam 150 Qs / 150
            min) and <strong>BPSC AEDO Prelims (Advt. 16/2026)</strong> carries 150 GS questions in 120 minutes, both
            under the revised 2026 <strong>-1/3 (-0.33) negative marking</strong> norm. Mathematics is intentionally
            excluded from this module; custom practice presets are clearly marked below.
          </p>
        </div>
      </div>

      {/* Unfinished Mock Resume Banner */}
      {inProgressSessions.length > 0 && (
        <div className="rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-sm font-bold text-amber-950 dark:text-amber-100">
              Unfinished Bihar GS Mock: {inProgressSessions[0].title}
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-200">
              {Object.keys(inProgressSessions[0].answers).length}/{inProgressSessions[0].questionIds.length} answered ·{' '}
              {Math.ceil(inProgressSessions[0].remainingSeconds / 60)} min remaining
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={`/bihar-gs/mock/run/${inProgressSessions[0].id}`}
              className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
            >
              Resume Mock
            </Link>
            <button
              onClick={() => deleteGsMockSession(inProgressSessions[0].id)}
              className="p-2 rounded-xl border border-amber-300 dark:border-amber-700 text-amber-700 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/40 cursor-pointer"
              title="Discard unfinished mock"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Main Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          {/* Step 1: Mode Selection */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-blue-600" />
              1. Select Bihar GS Mock Test Mode (6 Modes)
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {MOCK_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleModeChange(m.id)}
                  className={`text-left p-3.5 rounded-xl border-2 transition cursor-pointer ${
                    mode === m.id
                      ? 'border-blue-600 bg-blue-50/70 dark:bg-blue-950/40'
                      : 'border-slate-200 dark:border-slate-800 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                      {m.tag}
                    </span>
                    <span className="text-[10px] font-bold text-slate-500">
                      {m.defaultCount}Q / {m.defaultMinutes}m
                    </span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{m.title}</p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                    {m.subtitle}
                  </p>
                </button>
              ))}
            </div>

            {/* Subject Multi-Select for Chapter-wise Test */}
            {mode === 'chapter_wise' && (
              <div className="pt-2 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Select Bihar GS Subjects ({selectedSubjectIds.length} / {allSubjectIds.length})
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedSubjectIds(allSubjectIds)}
                      className="text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                    >
                      Select All 12
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedSubjectIds([])}
                      className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-64 overflow-y-auto pr-1">
                  {(gsManifest?.subjects || []).map((sub) => {
                    const checked = selectedSubjectIds.includes(sub.subjectId);
                    return (
                      <button
                        key={sub.subjectId}
                        type="button"
                        onClick={() => toggleSubject(sub.subjectId)}
                        className={`flex items-center justify-between gap-2 p-2.5 rounded-xl border text-left text-xs font-medium transition cursor-pointer ${
                          checked
                            ? 'border-blue-500 bg-blue-50/60 dark:bg-blue-950/30 text-slate-900 dark:text-white'
                            : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          {checked ? (
                            <CheckSquare className="w-4 h-4 text-blue-600 shrink-0" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400 shrink-0" />
                          )}
                          <span className="truncate">
                            {String(sub.subjectNumber).padStart(2, '0')}. {sub.titleHi}
                          </span>
                        </span>
                        <span className="text-[10px] font-bold text-slate-500 shrink-0">
                          {sub.totalQuestions} Q
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Step 2: Length, Timer & Marking Scheme */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-5">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-600" />
              2. Configure Length, Timer &amp; Marking Scheme
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                  Number of Questions (Pool: {poolLoading ? '...' : effectiveMaxCount})
                </label>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {[20, 40, 50, 100, 150].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => {
                        setQuestionCount(n);
                        setDurationMinutes(n === 150 ? 120 : n);
                      }}
                      className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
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
                  {[20, 40, 60, 90, 120].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setDurationMinutes(m)}
                      className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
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
                  max={240}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Math.max(5, Number(e.target.value) || 5))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold"
                />
              </div>
            </div>

            {/* Marking Presets */}
            <div className="space-y-2.5">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                Marking Scheme (Official Reference vs Custom Practice clearly labeled)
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

            <div className="flex flex-wrap gap-4 pt-1">
              <label className="inline-flex items-center gap-2 min-h-[38px] text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={shuffleQuestions}
                  onChange={(e) => setShuffleQuestions(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600"
                />
                <Shuffle className="w-3.5 h-3.5 text-blue-600" />
                Stratified Random Question Selection
              </label>
              <label className="inline-flex items-center gap-2 min-h-[38px] text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={shuffleOptions}
                  onChange={(e) => setShuffleOptions(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-blue-600"
                />
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Shuffle Options (A–D)
              </label>
            </div>
          </div>
        </div>

        {/* Right Launch Card */}
        <div className="space-y-4">
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-4 sticky top-6">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Bihar GS Mock Summary</h3>
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Available Pool</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {poolLoading ? 'Loading...' : `${effectiveMaxCount} Qs`}
                </span>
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
              <div className="flex justify-between">
                <span className="text-slate-500">Pattern Label</span>
                <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                  {presetIdx <= 1 ? 'Official Ref' : 'Custom Practice'}
                </span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 text-[11px] text-slate-600 dark:text-slate-300 space-y-1">
              <p>• परीक्षा के दौरान उत्तर और व्याख्या पूरी तरह छिपे रहते हैं।</p>
              <p>• समय समाप्त होते ही टेस्ट अपने आप सबमिट हो जाएगा।</p>
              <p>• परिणाम में विषय-वार कमजोरियाँ और विस्तृत हिंदी व्याख्या मिलेगी।</p>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              onClick={handleStartTest}
              disabled={poolLoading || effectiveMaxCount === 0}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold text-sm shadow-md transition cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Start Bihar GS Mock Test
            </button>
          </div>
        </div>
      </div>

      {/* Completed Bihar GS Mock History */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs">
        <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
          <Award className="w-4 h-4 text-amber-600" />
          Bihar GS Mock Test History ({completedSessions.length})
        </h2>
        {completedSessions.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400 py-4 text-center">
            आपके पूर्ण किए गए TRE / AEDO Bihar Special मॉक टेस्ट यहाँ दिखेंगे और सभी डिवाइस पर सिंक होंगे।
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
                          to={`/bihar-gs/mock/result/${s.id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 text-xs font-bold hover:bg-blue-100"
                        >
                          <Eye className="w-3.5 h-3.5" /> Scorecard
                        </Link>
                        <button
                          onClick={() => deleteGsMockSession(s.id)}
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
