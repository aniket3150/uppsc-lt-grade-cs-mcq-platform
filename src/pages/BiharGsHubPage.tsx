import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Landmark,
  BookOpen,
  PlayCircle,
  Trophy,
  CheckCircle2,
  Bookmark,
  AlertTriangle,
  Award,
  Sparkles,
  Scale,
  ArrowRight,
  Layers,
  Info,
  ChevronDown,
  ChevronUp,
  Headphones,
  BarChart3,
  Target,
} from 'lucide-react';
import { useBiharGs } from '../context/BiharGsContext';
import { BiharGsSubjectProgressPanel } from '../components/BiharGsSubjectProgressPanel';
import type { GsPrepMode } from '../types/biharGs';

type SyllabusTab = 'pattern' | 'common' | 'tre' | 'aedo' | 'supplementary';

export const BiharGsHubPage: React.FC = () => {
  const {
    gsLoading,
    gsManifest,
    syllabusMatrix,
    prepMode,
    setPrepMode,
    trackStats,
    subjectProgressMap,
    weakSubjects,
    gsMockSessions,
    gsSettings,
  } = useBiharGs();

  const [showSyllabus, setShowSyllabus] = useState(false);
  const [syllabusTab, setSyllabusTab] = useState<SyllabusTab>('pattern');
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});

  const activeStats = trackStats[prepMode];
  const completedMocks = useMemo(
    () => gsMockSessions.filter((s) => s.status === 'completed'),
    [gsMockSessions]
  );

  const visibleSubjects = useMemo(() => {
    const subs = gsManifest?.subjects || [];
    if (prepMode === 'all') return subs;
    if (prepMode === 'common') return subs.filter((s) => s.examTags.includes('COMMON – BOTH'));
    if (prepMode === 'tre') {
      return subs.filter((s) => s.examTags.includes('TRE 4.0') || s.examTags.includes('COMMON – BOTH'));
    }
    return subs.filter((s) => s.examTags.includes('AEDO PRE') || s.examTags.includes('COMMON – BOTH'));
  }, [gsManifest, prepMode]);

  const totalTheorySections = gsManifest?.totalTheorySections || 0;
  const totalTheoryDone = useMemo(() => {
    let done = 0;
    for (const p of subjectProgressMap.values()) done += p.theoryCompleted;
    return done;
  }, [subjectProgressMap]);

  if (gsLoading) {
    return (
      <div className="py-20 text-center space-y-3 text-slate-500">
        <Landmark className="w-8 h-8 text-amber-600 mx-auto animate-pulse" />
        <p className="text-sm font-medium">बिहार स्पेशल एवं सामान्य अध्ययन मॉड्यूल लोड हो रहा है...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] via-[#1B2A52] to-[#92400E] text-white p-6 shadow-lg border border-amber-700/30">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 text-amber-200 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Dual-Exam Module • BPSC TRE 4.0 (Class 11–12 GS) + BPSC AEDO Preliminary
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              BIHAR SPECIAL &amp; GENERAL STUDIES
            </h1>
            <p className="text-sm text-amber-50/90 max-w-2xl leading-relaxed hindi-text">
              बिहार का इतिहास, भूगोल, अर्थव्यवस्था, राजव्यवस्था, कला-संस्कृति, पर्यावरण, समसामयिकी (2025–26) — विस्तृत हिंदी थ्योरी, प्रमाणित PYQs (परीक्षा नाम व वर्ष सहित) एवं हजारों नए शोध-आधारित MCQs।{' '}
              <span className="text-amber-200 font-semibold">(गणित / Math इस चरण में शामिल नहीं है)</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to="/bihar-gs/practice?exam=TRE_AEDO&tag=ALL"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-slate-950 font-black text-xs sm:text-sm shadow-md transition"
            >
              <Target className="w-4 h-4" />
              TRE + AEDO Special ({gsManifest?.totalTreAedoSpecial || 0})
            </Link>
            <Link
              to="/bihar-gs/practice?mode=only_pyq&exam=TRE&tag=ALL"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-[#0F1E3D] hover:bg-amber-50 font-bold text-xs sm:text-sm shadow-sm transition"
            >
              <Award className="w-4 h-4 text-amber-600" />
              BPSC TRE PYQs ({gsManifest?.totalTrePyqs || 0})
            </Link>
            <Link
              to="/bihar-gs/mock"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-xs sm:text-sm shadow-sm transition"
            >
              <Trophy className="w-4 h-4" />
              TRE / AEDO Mock Tests
            </Link>
            <Link
              to="/bihar-gs/progress"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs sm:text-sm shadow-sm transition"
            >
              <BarChart3 className="w-4 h-4" />
              प्रोग्रेस व विश्लेषण
            </Link>
          </div>
        </div>

        {/* Dual-Exam Mode Switcher */}
        <div className="mt-5 pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-bold text-amber-200 mr-1">Preparation Mode:</span>
            {(
              [
                ['all', 'All Bihar GS'],
                ['common', 'Common (Both Exams)'],
                ['tre', 'BPSC TRE 4.0 GS'],
                ['aedo', 'BPSC AEDO Prelims'],
              ] as Array<[GsPrepMode, string]>
            ).map(([m, lbl]) => (
              <button
                key={m}
                onClick={() => setPrepMode(m)}
                className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                  prepMode === m
                    ? 'bg-amber-400 text-slate-950 shadow-sm'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowSyllabus((v) => !v)}
            className="inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-xl bg-white/12 hover:bg-white/20 text-xs font-bold text-amber-100 transition cursor-pointer"
          >
            <Scale className="w-3.5 h-3.5" />
            Official TRE 4.0 vs AEDO Syllabus
            {showSyllabus ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Track KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-semibold">
              Total Question Bank
            </p>
            <p className="text-2xl font-extrabold mt-0.5">
              {(gsManifest?.totalQuestions || 0).toLocaleString()}
            </p>
            <p className="text-xs text-amber-100/80 mt-0.5">
              {gsManifest?.totalPyqs || 0} PYQs · {(gsManifest?.totalNewMcqs || 0).toLocaleString()} New MCQs
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-semibold">
              {prepMode === 'tre' ? 'TRE 4.0' : prepMode === 'aedo' ? 'AEDO Pre' : prepMode === 'common' ? 'Common' : 'Overall'} Progress
            </p>
            <p className="text-2xl font-extrabold text-emerald-300 mt-0.5">
              {activeStats.attempted}
              <span className="text-sm font-medium text-amber-100"> solved</span>
            </p>
            <p className="text-xs text-amber-100/80 mt-0.5">
              {activeStats.accuracy}% accuracy ({activeStats.pyqSolved} PYQs · {activeStats.newMcqSolved} New)
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-semibold">
              Hindi Theory Notes
            </p>
            <p className="text-2xl font-extrabold mt-0.5">
              {totalTheoryDone}/{totalTheorySections}
            </p>
            <p className="text-xs text-amber-100/80 mt-0.5">
              {((gsManifest?.totalTheoryWords || 0) / 1000).toFixed(1)}k Hindi words across 12 subjects
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-semibold">
              Mocks &amp; Bookmarks
            </p>
            <p className="text-2xl font-extrabold mt-0.5">
              {completedMocks.length}
              <span className="text-sm font-medium text-amber-100"> mocks</span>
            </p>
            <p className="text-xs text-amber-100/80 mt-0.5">
              {activeStats.bookmarked} bookmarked · {activeStats.incorrect} to revise
            </p>
          </div>
        </div>
      </div>

      {/* Expandable Official Syllabus Comparison Matrix */}
      {showSyllabus && syllabusMatrix && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-900/60 p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Scale className="w-5 h-5 text-amber-600" />
                Official Syllabus Matrix: BPSC TRE 4.0 (Class 11–12 GS) vs BPSC AEDO Preliminary
              </h2>
              <p className="text-xs text-slate-500">
                Distinguishes verified official patterns from supplementary Bihar Special GS preparation. Mathematics excluded.
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['pattern', 'Official Patterns'],
                  ['common', 'Common (Both)'],
                  ['tre', 'TRE 4.0 Focus'],
                  ['aedo', 'AEDO Pre Focus'],
                  ['supplementary', 'Supplementary GS'],
                ] as Array<[SyllabusTab, string]>
              ).map(([k, lbl]) => (
                <button
                  key={k}
                  onClick={() => setSyllabusTab(k)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                    syllabusTab === k
                      ? 'bg-[#0F1E3D] text-white'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          {syllabusTab === 'pattern' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[syllabusMatrix.exams.tre4, syllabusMatrix.exams.aedoPre].map((ex) => (
                <div
                  key={ex.examKey}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs"
                >
                  <p className="text-sm font-extrabold text-[#0F1E3D] dark:text-amber-300">{ex.title}</p>
                  <p className="text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                    {ex.advertisementRef}
                  </p>
                  <p><strong>Structure:</strong> {ex.paperStructure}</p>
                  <p><strong>Duration:</strong> {ex.durationMinutes} minutes</p>
                  <p><strong>Negative Marking:</strong> {ex.negativeMarkingRule}</p>
                  <p><strong>OMR Rule:</strong> {ex.omrOptionRule}</p>
                  <p className="text-slate-600 dark:text-slate-300">{ex.officialNote}</p>
                  <p className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 font-semibold flex items-start gap-1.5">
                    <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" /> {ex.mathExclusionNote}
                  </p>
                </div>
              ))}
            </div>
          )}

          {syllabusTab !== 'pattern' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(syllabusTab === 'common'
                ? syllabusMatrix.commonTopics
                : syllabusTab === 'tre'
                  ? syllabusMatrix.treSpecificTopics
                  : syllabusTab === 'aedo'
                    ? syllabusMatrix.aedoSpecificTopics
                    : syllabusMatrix.supplementaryBiharTopics
              ).map((item, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{item.subject}</p>
                    <Link
                      to={`/bihar-gs/theory/${item.subjectId}`}
                      className="text-xs font-bold text-blue-600 hover:underline shrink-0"
                    >
                      Open →
                    </Link>
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-xs text-slate-700 dark:text-slate-300">
                    {item.topics.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                  <p className="text-[11px] text-slate-500">
                    {'officialBasis' in item ? item.officialBasis : item.relevanceNote}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Quick Action Bar (Continue Reading + Wrong Revision + Bookmarks + Cross-Subject Practice) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Link
          to={
            gsSettings.lastTheoryRead
              ? `/bihar-gs/theory/${gsSettings.lastTheoryRead.subjectId}`
              : '/bihar-gs/theory/gs-01'
          }
          className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition flex items-center justify-between gap-2"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase text-blue-600">Continue Theory</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white truncate">
              {gsSettings.lastTheoryRead?.sectionTitle || 'Start Subject 1: प्राचीन बिहार'}
            </p>
          </div>
          <BookOpen className="w-5 h-5 text-blue-600 shrink-0" />
        </Link>

        <Link
          to="/bihar-gs/practice?mode=only_pyq"
          className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-500 transition flex items-center justify-between gap-2"
        >
          <div>
            <p className="text-[11px] font-bold uppercase text-amber-600">Authentic PYQ Practice</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {gsManifest?.totalPyqs || 0} BPSC / TRE / STET PYQs
            </p>
          </div>
          <Award className="w-5 h-5 text-amber-600 shrink-0" />
        </Link>

        <Link
          to="/bihar-gs/practice?status=incorrect"
          className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-red-500 transition flex items-center justify-between gap-2"
        >
          <div>
            <p className="text-[11px] font-bold uppercase text-red-600">Wrong Answer Revision</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {trackStats.all.incorrect} Incorrect Questions
            </p>
          </div>
          <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
        </Link>

        <Link
          to="/bihar-gs/practice?status=bookmarked"
          className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition flex items-center justify-between gap-2"
        >
          <div>
            <p className="text-[11px] font-bold uppercase text-emerald-600">Bookmarked Questions</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {trackStats.all.bookmarked} Saved Questions
            </p>
          </div>
          <Bookmark className="w-5 h-5 text-emerald-600 shrink-0" />
        </Link>
      </div>

      {/* Weak Subjects Banner if detected */}
      {weakSubjects.length > 0 && (
        <div className="rounded-2xl bg-red-50 dark:bg-red-950/25 border border-red-200 dark:border-red-900/60 p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-red-900 dark:text-red-200">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            <span>
              <strong>Weak Bihar GS Subjects:</strong>{' '}
              {weakSubjects
                .slice(0, 3)
                .map((w) => {
                  const m = gsManifest?.subjects.find((x) => x.subjectId === w.subjectId);
                  return `${m?.shortName || w.subjectId} (${w.accuracy}%)`;
                })
                .join(' · ')}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/bihar-gs/progress"
              className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 text-xs font-bold hover:bg-red-50 transition"
            >
              पूरा एनालिसिस देखें →
            </Link>
            <Link
              to="/bihar-gs/mock?mode=mixed_revision"
              className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
            >
              Take Weak-Area Revision Test
            </Link>
          </div>
        </div>
      )}

      {/* All 12 Subjects Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-5 h-5 text-amber-600" />
            All 12 Bihar Special &amp; General Studies Subjects
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            Showing {visibleSubjects.length} subjects
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {visibleSubjects.map((sub) => {
            const prog = subjectProgressMap.get(sub.subjectId);
            const attempted = prog?.attempted || 0;
            const acc = prog?.accuracy || 0;
            const theoryPct = prog?.theoryPct || 0;

            return (
              <div
                key={sub.subjectId}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:border-amber-400 dark:hover:border-amber-600 transition flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F1E3D] to-amber-700 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                        {String(sub.subjectNumber).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug hindi-text">
                          {sub.titleHi}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{sub.titleEn}</p>
                      </div>
                    </div>
                    <div className="flex flex-wrap justify-end gap-1 shrink-0">
                      {sub.examTags.slice(0, 2).map((tg) => (
                        <span
                          key={tg}
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            tg === 'COMMON – BOTH'
                              ? 'bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300'
                              : tg === 'AEDO PRE'
                                ? 'bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300'
                                : tg === 'TRE 4.0'
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                          }`}
                        >
                          {tg}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Stats Strip */}
                  <div className="grid grid-cols-4 gap-2 text-center text-xs">
                    <div className="p-2 rounded-xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/50 dark:to-orange-950/30 border border-amber-200/80 dark:border-amber-800/50">
                      <p className="font-extrabold text-amber-800 dark:text-amber-300">{sub.treAedoCount || 0}</p>
                      <p className="text-[10px] font-bold text-amber-700/80 dark:text-amber-300/80">TRE+AEDO</p>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                      <p className="font-extrabold text-slate-900 dark:text-white">{sub.totalQuestions}</p>
                      <p className="text-[10px] text-slate-500">Total Qs</p>
                    </div>
                    <div className="p-2 rounded-xl bg-blue-50/70 dark:bg-blue-950/30">
                      <p className="font-extrabold text-blue-700 dark:text-blue-300">{sub.trePyqCount || 0}</p>
                      <p className="text-[10px] text-slate-500">TRE PYQs</p>
                    </div>
                    <div className="p-2 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30">
                      <p className="font-extrabold text-emerald-700 dark:text-emerald-300">
                        {attempted > 0 ? `${acc}%` : '—'}
                      </p>
                      <p className="text-[10px] text-slate-500">Accuracy</p>
                    </div>
                  </div>

                  {/* Theory & MCQ Progress */}
                  <div className="space-y-1 text-[11px]">
                    <div className="flex justify-between text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        Theory: {prog?.theoryCompleted || 0}/{sub.theorySections} ({theoryPct}%) ·{' '}
                        {sub.theoryWordCount.toLocaleString()} words
                      </span>
                      <span className="font-bold text-slate-700 dark:text-slate-200">
                        MCQs: {attempted}/{sub.totalQuestions}
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500"
                        style={{
                          width: `${sub.totalQuestions > 0 ? Math.round((attempted / sub.totalQuestions) * 100) : 0}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <Link
                    to={`/bihar-gs/practice/${sub.subjectId}?exam=TRE_AEDO&tag=ALL`}
                    className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 text-xs font-extrabold transition shadow-xs"
                  >
                    <Target className="w-3.5 h-3.5" /> TRE + AEDO ({sub.treAedoCount || 0})
                  </Link>
                  <Link
                    to={`/bihar-gs/theory/${sub.subjectId}`}
                    className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-[#0F1E3D] hover:bg-blue-700 text-white text-xs font-bold transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" /> Theory
                  </Link>
                  <Link
                    to={`/bihar-gs/theory/${sub.subjectId}?audio=1`}
                    className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 text-xs font-extrabold transition shadow-xs"
                    title="शिक्षक की आवाज़ में थ्योरी सुनें (Audio Teacher)"
                  >
                    <Headphones className="w-3.5 h-3.5" /> Audio
                  </Link>
                  <Link
                    to={`/bihar-gs/practice/${sub.subjectId}`}
                    className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
                  >
                    <PlayCircle className="w-3.5 h-3.5" /> All ({sub.totalQuestions})
                  </Link>
                  <Link
                    to={`/bihar-gs/mock?subject=${sub.subjectId}`}
                    className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-xs font-semibold text-slate-700 dark:text-slate-200 ml-auto transition"
                  >
                    Mock <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>

                {/* Section-Wise TRE + AEDO Drill Launcher (Expandable 1-Tap Subchapter Chips) */}
                {sub.subchapterBreakdown && sub.subchapterBreakdown.length > 0 && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedSections((prev) => ({ ...prev, [sub.subjectId]: !prev[sub.subjectId] }))
                      }
                      className="w-full flex items-center justify-between text-xs font-bold text-amber-800 dark:text-amber-300 hover:underline cursor-pointer"
                    >
                      <span className="hindi-text">
                        📚 सेक्शन-वाइज TRE + AEDO प्रैक्टिस ({sub.subchapterBreakdown.length} Sections)
                      </span>
                      {expandedSections[sub.subjectId] ? (
                        <ChevronUp className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" />
                      )}
                    </button>
                    {expandedSections[sub.subjectId] && (
                      <div className="flex flex-wrap gap-1.5">
                        {sub.subchapterBreakdown.map((sc, idx) => {
                          const shortLbl = sc.subchapter.replace(/\s*\([^)]*\)\s*/g, '').trim();
                          return (
                            <Link
                              key={sc.subchapter}
                              to={`/bihar-gs/practice/${sub.subjectId}?exam=TRE_AEDO&tag=ALL&sub=${encodeURIComponent(sc.subchapter)}`}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-500 hover:text-slate-950 text-amber-950 dark:text-amber-200 border border-amber-200 dark:border-amber-800/60 text-[11px] font-bold transition hindi-text"
                            >
                              <span>
                                {idx + 1}. {shortLbl.length > 36 ? `${shortLbl.slice(0, 34)}…` : shortLbl}
                              </span>
                              <span className="px-1.5 py-0.5 rounded-md bg-white/80 dark:bg-slate-900/70 text-[10px] font-extrabold text-amber-700 dark:text-amber-300">
                                {sc.treAedoCount || sc.totalQuestions}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {/* Inline Subject Progress, PYQ/New Breakdown & 1-Tap Weak/Strong Analysis right below Theory & Mock */}
                <BiharGsSubjectProgressPanel subject={sub} progress={prog} />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
