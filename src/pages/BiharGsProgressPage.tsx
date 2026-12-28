import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Compass,
  Flame,
  Layers,
  PlayCircle,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  useBiharGs,
  type GsMasteryLevel,
  type GsSubjectProgress,
} from '../context/BiharGsContext';
import { buildSubchapterLink } from '../components/BiharGsSubjectProgressPanel';

type SubjectFilterTab = 'all' | 'weak' | 'strong' | 'moderate' | 'pending';

function masteryMeta(status: GsMasteryLevel) {
  switch (status) {
    case 'weak':
      return {
        label: 'कमज़ोर (Weak)',
        pill: 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300 border-red-200 dark:border-red-800',
        bar: '#ef4444',
      };
    case 'moderate':
      return {
        label: 'मध्यम (Moderate)',
        pill: 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800',
        bar: '#f59e0b',
      };
    case 'strong':
      return {
        label: 'मज़बूत / आसान (Strong)',
        pill: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
        bar: '#10b981',
      };
    default:
      return {
        label: 'अभी बाकी (Pending)',
        pill: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700',
        bar: '#94a3b8',
      };
  }
}

export const BiharGsProgressPage: React.FC = () => {
  const {
    gsLoading,
    gsManifest,
    trackStats,
    subjectProgressMap,
    weakSubjects,
    strongSubjects,
    allWeakSubchapters,
    allModerateSubchapters,
    allStrongSubchapters,
    allPendingSubchapters,
    gsMockSessions,
  } = useBiharGs();

  const [subjectFilter, setSubjectFilter] = useState<SubjectFilterTab>('all');
  const [expandedSubjects, setExpandedSubjects] = useState<Set<string>>(() => new Set(['gs-01']));

  const toggleExpand = (subjectId: string) => {
    setExpandedSubjects((prev) => {
      const next = new Set(prev);
      if (next.has(subjectId)) next.delete(subjectId);
      else next.add(subjectId);
      return next;
    });
  };

  const allSubjectProgress = useMemo(() => {
    const out: GsSubjectProgress[] = [];
    for (const s of gsManifest?.subjects || []) {
      const p = subjectProgressMap.get(s.subjectId);
      if (p) out.push(p);
    }
    return out;
  }, [gsManifest, subjectProgressMap]);

  const completedMocks = useMemo(
    () => gsMockSessions.filter((s) => s.status === 'completed'),
    [gsMockSessions]
  );

  const avgMockAccuracy = useMemo(() => {
    if (completedMocks.length === 0) return 0;
    const sum = completedMocks.reduce((acc, m) => acc + (m.summary?.accuracy || 0), 0);
    return Math.round(sum / completedMocks.length);
  }, [completedMocks]);

  const totals = useMemo(() => {
    const totalQuestions = gsManifest?.totalQuestions || 0;
    const totalPyqs = gsManifest?.totalPyqs || 0;
    const totalNewMcqs = gsManifest?.totalNewMcqs || 0;
    const totalTheorySections = gsManifest?.totalTheorySections || 0;

    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    let pyqSolved = 0;
    let newMcqSolved = 0;
    let theoryDone = 0;
    let bookmarked = 0;

    for (const p of allSubjectProgress) {
      attempted += p.attempted;
      correct += p.correct;
      incorrect += p.incorrect;
      pyqSolved += p.pyqSolved;
      newMcqSolved += p.newMcqSolved;
      theoryDone += p.theoryCompleted;
      bookmarked += p.bookmarked;
    }

    const remaining = Math.max(0, totalQuestions - attempted);
    const pyqRemaining = Math.max(0, totalPyqs - pyqSolved);
    const newRemaining = Math.max(0, totalNewMcqs - newMcqSolved);
    const theoryRemaining = Math.max(0, totalTheorySections - theoryDone);
    const overallPct = totalQuestions > 0 ? Math.round((attempted / totalQuestions) * 100) : 0;
    const pyqPct = totalPyqs > 0 ? Math.round((pyqSolved / totalPyqs) * 100) : 0;
    const newPct = totalNewMcqs > 0 ? Math.round((newMcqSolved / totalNewMcqs) * 100) : 0;
    const theoryPct = totalTheorySections > 0 ? Math.round((theoryDone / totalTheorySections) * 100) : 0;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return {
      totalQuestions,
      totalPyqs,
      totalNewMcqs,
      totalTheorySections,
      attempted,
      remaining,
      correct,
      incorrect,
      accuracy,
      pyqSolved,
      pyqRemaining,
      newMcqSolved,
      newRemaining,
      theoryDone,
      theoryRemaining,
      bookmarked,
      overallPct,
      pyqPct,
      newPct,
      theoryPct,
    };
  }, [gsManifest, allSubjectProgress]);

  const filteredSubjects = useMemo(() => {
    if (subjectFilter === 'all') return allSubjectProgress;
    if (subjectFilter === 'weak') {
      return allSubjectProgress.filter((s) => s.status === 'weak' || s.weakSubchapters.length > 0);
    }
    if (subjectFilter === 'strong') {
      return allSubjectProgress.filter((s) => s.status === 'strong' || s.strongSubchapters.length > 0);
    }
    if (subjectFilter === 'moderate') {
      return allSubjectProgress.filter((s) => s.status === 'moderate' || s.moderateSubchapters.length > 0);
    }
    return allSubjectProgress.filter((s) => s.remaining > 0);
  }, [allSubjectProgress, subjectFilter]);

  const coverageChartData = useMemo(
    () =>
      allSubjectProgress.map((s) => ({
        name: `${String(s.subjectNumber).padStart(2, '0')}. ${s.shortName}`,
        PYQ_Done: s.pyqSolved,
        New_Done: s.newMcqSolved,
        Remaining: s.remaining,
        Accuracy: s.accuracy,
        status: s.status,
      })),
    [allSubjectProgress]
  );

  if (gsLoading) {
    return (
      <div className="py-20 text-center space-y-3 text-slate-500">
        <BarChart3 className="w-8 h-8 text-amber-600 mx-auto animate-pulse" />
        <p className="text-sm font-medium hindi-text">बिहार स्पेशल एवं जीएस प्रोग्रेस एनालिसिस लोड हो रहा है...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-full min-w-0">
      {/* Executive Progress Hero */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] via-[#1B2E58] to-[#92400E] text-white p-5 sm:p-6 shadow-lg border border-amber-600/30 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 text-amber-200 text-xs font-bold">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-300" />
              Live Practice + Mock Test Unified Progress · TRE 4.0 + AEDO Prelims
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight hindi-text">
              बिहार स्पेशल &amp; GS — संपूर्ण प्रोग्रेस एवं कमज़ोर टॉपिक विश्लेषण
            </h1>
            <p className="text-xs sm:text-sm text-amber-50/90 max-w-2xl leading-relaxed hindi-text">
              आपने प्रैक्टिस और मॉक टेस्ट मिलाकर कुल कितने प्रश्न, कितने PYQ और कितनी थ्योरी कवर की है, कितना बचा है, और कौन-सा हिस्सा कमज़ोर या मज़बूत/आसान है — किसी भी टॉपिक पर टैप करके सीधे उसी के प्रश्न खोलें।
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <Link
              to="/bihar-gs"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs sm:text-sm font-bold transition"
            >
              ← Bihar GS Hub
            </Link>
            {totals.incorrect > 0 && (
              <Link
                to="/bihar-gs/practice?status=incorrect&tag=ALL"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-red-500 hover:bg-red-600 text-white text-xs sm:text-sm font-extrabold shadow-sm transition"
              >
                <XCircle className="w-4 h-4" />
                गलत प्रश्न सुधारें ({totals.incorrect})
              </Link>
            )}
            <Link
              to="/bihar-gs/mock?mode=mixed_revision"
              className="inline-flex items-center gap-1.5 min-h-[40px] px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs sm:text-sm font-extrabold shadow-sm transition"
            >
              <Trophy className="w-4 h-4" />
              कमज़ोर टॉपिक Mock दें
            </Link>
          </div>
        </div>

        {/* 5 Primary KPI Progress Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <Link
            to="/bihar-gs/practice?status=unattempted&tag=ALL"
            className="rounded-xl bg-white/10 hover:bg-white/16 p-3.5 transition space-y-1.5"
          >
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-bold">कुल प्रश्न (Total)</p>
            <p className="text-xl sm:text-2xl font-extrabold">
              {totals.attempted.toLocaleString()}
              <span className="text-xs font-semibold text-amber-100/80">/{totals.totalQuestions.toLocaleString()}</span>
            </p>
            <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${totals.overallPct}%` }} />
            </div>
            <p className="text-[11px] text-amber-100/90 font-semibold">
              {totals.overallPct}% पूर्ण · <strong>{totals.remaining.toLocaleString()} बाकी →</strong>
            </p>
          </Link>

          <Link
            to="/bihar-gs/practice?mode=only_pyq&status=unattempted&tag=ALL"
            className="rounded-xl bg-white/10 hover:bg-white/16 p-3.5 transition space-y-1.5"
          >
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-bold flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-yellow-300" /> Verified PYQs
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-yellow-300">
              {totals.pyqSolved}
              <span className="text-xs font-semibold text-amber-100/80">/{totals.totalPyqs}</span>
            </p>
            <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${totals.pyqPct}%` }} />
            </div>
            <p className="text-[11px] text-amber-100/90 font-semibold">
              {totals.pyqPct}% पूर्ण · <strong>{totals.pyqRemaining} PYQ बाकी →</strong>
            </p>
          </Link>

          <Link
            to="/bihar-gs/practice?mode=only_new&status=unattempted&tag=ALL"
            className="rounded-xl bg-white/10 hover:bg-white/16 p-3.5 transition space-y-1.5"
          >
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-bold">नए शोध प्रश्न (New)</p>
            <p className="text-xl sm:text-2xl font-extrabold text-sky-300">
              {totals.newMcqSolved.toLocaleString()}
              <span className="text-xs font-semibold text-amber-100/80">/{totals.totalNewMcqs.toLocaleString()}</span>
            </p>
            <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full bg-sky-400 rounded-full" style={{ width: `${totals.newPct}%` }} />
            </div>
            <p className="text-[11px] text-amber-100/90 font-semibold">
              {totals.newPct}% पूर्ण · <strong>{totals.newRemaining.toLocaleString()} बाकी →</strong>
            </p>
          </Link>

          <Link
            to="/bihar-gs/theory/gs-01"
            className="rounded-xl bg-white/10 hover:bg-white/16 p-3.5 transition space-y-1.5"
          >
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-bold flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5 text-emerald-300" /> हिंदी थ्योरी
            </p>
            <p className="text-xl sm:text-2xl font-extrabold text-emerald-300">
              {totals.theoryDone}
              <span className="text-xs font-semibold text-amber-100/80">/{totals.totalTheorySections} खंड</span>
            </p>
            <div className="h-1.5 rounded-full bg-white/15 overflow-hidden">
              <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${totals.theoryPct}%` }} />
            </div>
            <p className="text-[11px] text-amber-100/90 font-semibold">
              {totals.theoryPct}% कवर · <strong>{totals.theoryRemaining} खंड बाकी</strong>
            </p>
          </Link>

          <div className="col-span-2 lg:col-span-1 rounded-xl bg-white/10 p-3.5 space-y-1.5">
            <p className="text-[11px] uppercase tracking-wider text-amber-200 font-bold flex items-center gap-1">
              <ClipboardCheck className="w-3.5 h-3.5 text-purple-300" /> सटीकता &amp; Mocks
            </p>
            <p className="text-xl sm:text-2xl font-extrabold">
              {totals.attempted > 0 ? `${totals.accuracy}%` : '—'}
              <span className="text-xs font-semibold text-amber-100/80"> ({completedMocks.length} mocks)</span>
            </p>
            <p className="text-[11px] text-emerald-200 font-semibold">
              ✓ {totals.correct} सही · ✗ {totals.incorrect} गलत
            </p>
            <p className="text-[11px] text-amber-100/85">
              {completedMocks.length > 0 ? `Mock Avg: ${avgMockAccuracy}%` : 'पहला Mock Test दें'}
            </p>
          </div>
        </div>

        {/* Dual-Exam Track Breakdown Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-3 border-t border-white/15 text-xs">
          {(
            [
              ['common', 'COMMON – दोनों परीक्षाएँ (TRE + AEDO)', trackStats.common],
              ['tre', 'BPSC TRE 4.0 GS (Class 11–12)', trackStats.tre],
              ['aedo', 'BPSC AEDO Prelims GS', trackStats.aedo],
            ] as const
          ).map(([key, title, st]) => (
            <div key={key} className="rounded-xl bg-white/8 px-3.5 py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] font-bold text-amber-200 truncate">{title}</p>
                <p className="text-xs text-white/95 font-semibold mt-0.5">
                  {st.attempted} हल ({st.pyqSolved} PYQ · {st.newMcqSolved} New)
                </p>
              </div>
              <span className="px-2 py-1 rounded-lg bg-white/15 font-mono font-extrabold text-xs shrink-0">
                {st.attempted > 0 ? `${st.accuracy}%` : '0%'}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* SMART DIAGNOSIS GRID: Weak Topics (1-Tap Fix) vs Strong/Easy Topics vs Priority Untouched */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* RED CARD: Weak Parts (1-Tap Direct Question Jump!) */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-red-200 dark:border-red-900/60 p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-red-800 dark:text-red-300 flex items-center gap-2 hindi-text">
                <AlertTriangle className="w-5 h-5 text-red-600 shrink-0" />
                आपके कमज़ोर हिस्से (Weak Areas — टैप करके तुरंत अभ्यास करें)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 hindi-text mt-0.5">
                जिन टॉपिक्स में सटीकता 60% से कम है या बार-बार गलत हुए हैं — टैप करते ही उसी टॉपिक के प्रश्न खुलेंगे।
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-red-100 dark:bg-red-950/70 text-red-800 dark:text-red-300 text-xs font-extrabold">
              {allWeakSubchapters.length} कमज़ोर टॉपिक
            </span>
          </div>

          {allWeakSubchapters.length === 0 ? (
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs hindi-text">
              <p className="font-bold text-slate-800 dark:text-slate-100">
                {totals.attempted === 0
                  ? 'अभी तक कोई कमज़ोर टॉपिक चिन्हित नहीं हुआ है क्योंकि आपने बिहार जीएस के प्रश्न शुरू नहीं किए हैं।'
                  : 'शाबाश! अभी आपका कोई भी प्रयास किया गया उप-अध्याय कमज़ोर श्रेणी (Weak) में नहीं है।'}
              </p>
              <p className="text-slate-600 dark:text-slate-300">
                जैसे ही आप किसी अध्याय की प्रैक्टिस या मॉक टेस्ट देंगे, जहाँ भी गलतियाँ होंगी वे टॉपिक्स अपने आप यहाँ लाल रंग में दिखेंगे और 1 टैप में उनके प्रश्न खुल जाएँगे।
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <Link
                  to="/bihar-gs/practice/gs-01?mode=only_pyq&tag=ALL"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold"
                >
                  <Award className="w-3.5 h-3.5" /> प्राचीन बिहार के 63 PYQ से शुरू करें →
                </Link>
                <Link
                  to="/bihar-gs/mock"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F1E3D] text-white font-bold"
                >
                  पहला Diagnostic Mock दें →
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {allWeakSubchapters.map((sc) => (
                <div
                  key={`${sc.subjectId}::${sc.subchapter}`}
                  className="p-3 rounded-xl bg-red-50/70 dark:bg-red-950/25 border border-red-200 dark:border-red-900/50 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 text-[10px] font-extrabold text-slate-700 dark:text-slate-200 border border-red-200 dark:border-red-800">
                        {sc.subjectShortName}
                      </span>
                      <span className="text-xs font-extrabold text-red-950 dark:text-red-100 hindi-text">
                        {sc.shortLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-red-900/80 dark:text-red-200/85">
                      सटीकता: <strong>{sc.accuracy}%</strong> · <strong>{sc.incorrect} गलत</strong> / {sc.attempted} हल ·{' '}
                      <strong>{sc.remaining} बाकी</strong> (PYQ {sc.pyqSolved}/{sc.pyqCount})
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <Link
                      to={`/bihar-gs/theory/${sc.subjectId}`}
                      className="min-h-[34px] px-2.5 rounded-lg bg-white dark:bg-slate-900 border border-red-200 dark:border-red-800 text-slate-700 dark:text-slate-200 text-[11px] font-bold inline-flex items-center"
                    >
                      थ्योरी
                    </Link>
                    <Link
                      to={buildSubchapterLink(sc, false)}
                      className="min-h-[34px] px-3 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-extrabold inline-flex items-center gap-1 shadow-xs transition"
                    >
                      प्रश्न खोलें <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* GREEN CARD: Strong & Easy Parts + Moderate Push */}
        <section className="rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-200 dark:border-emerald-900/60 p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-2 hindi-text">
                <Sparkles className="w-5 h-5 text-emerald-600 shrink-0" />
                आपके मज़बूत / आसान हिस्से (Strong &amp; Easy Areas)
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 hindi-text mt-0.5">
                80%+ सटीकता वाले टॉपिक्स जिन पर आपकी पकड़ मज़बूत है — क्विक रिवीजन के लिए टैप करें।
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold">
              {allStrongSubchapters.length} मज़बूत · {allModerateSubchapters.length} मध्यम
            </span>
          </div>

          {allStrongSubchapters.length === 0 && allModerateSubchapters.length === 0 ? (
            <div className="p-4 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/50 space-y-2 text-xs hindi-text">
              <p className="font-bold text-emerald-900 dark:text-emerald-200">
                अभी मज़बूत / आसान टॉपिक्स की सूची खाली है।
              </p>
              <p className="text-slate-600 dark:text-slate-300">
                जैसे ही आप किसी उप-अध्याय में 80% या अधिक सटीकता के साथ प्रश्न हल करेंगे, वह यहाँ <strong>मज़बूत / आसान (Strong &amp; Easy)</strong> के रूप में दिखेगा।
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {allStrongSubchapters.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[11px] font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
                    🟢 मज़बूत एवं आसान टॉपिक्स (80%+ सटीकता)
                  </p>
                  {allStrongSubchapters.map((sc) => (
                    <Link
                      key={`${sc.subjectId}::${sc.subchapter}`}
                      to={buildSubchapterLink(sc, false)}
                      className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/25 hover:bg-emerald-100/80 dark:hover:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900/50 flex items-center justify-between gap-2 transition"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate hindi-text">
                            {sc.shortLabel}
                          </span>
                          <span className="text-[10px] text-slate-500 shrink-0">({sc.subjectShortName})</span>
                        </div>
                        <p className="text-[11px] text-emerald-800 dark:text-emerald-300 pl-5">
                          {sc.attempted}/{sc.totalQuestions} हल · PYQ {sc.pyqSolved}/{sc.pyqCount} · {sc.remaining} बाकी
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded-lg bg-emerald-600 text-white font-mono text-xs font-extrabold shrink-0">
                        {sc.accuracy}%
                      </span>
                    </Link>
                  ))}
                </div>
              )}

              {allModerateSubchapters.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-[11px] font-extrabold uppercase text-amber-700 dark:text-amber-400">
                    🟡 मध्यम टॉपिक्स (60%–79% — थोड़ा और अभ्यास करें)
                  </p>
                  {allModerateSubchapters.map((sc) => (
                    <Link
                      key={`${sc.subjectId}::${sc.subchapter}`}
                      to={buildSubchapterLink(sc, false)}
                      className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 hover:bg-amber-100/80 dark:hover:bg-amber-950/50 border border-amber-200 dark:border-amber-900/50 flex items-center justify-between gap-2 transition"
                    >
                      <div className="min-w-0">
                        <span className="text-xs font-bold text-slate-900 dark:text-white block truncate hindi-text">
                          {sc.shortLabel} <span className="text-[10px] text-slate-500">({sc.subjectShortName})</span>
                        </span>
                        <p className="text-[11px] text-amber-900/80 dark:text-amber-300">
                          {sc.attempted}/{sc.totalQuestions} हल · {sc.incorrect} गलत · {sc.remaining} बाकी
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded-lg bg-amber-500 text-slate-950 font-mono text-xs font-extrabold shrink-0">
                        {sc.accuracy}%
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </div>

      {/* HIGH-PRIORITY UNTOUCHED TOPICS (Smart Next Study Recommendations) */}
      {allPendingSubchapters.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2 hindi-text">
                <Compass className="w-5 h-5 text-blue-600" />
                अगला सबसे ज़रूरी कदम — सर्वाधिक PYQ वाले बाकी टॉपिक्स (Untouched Priority)
              </h2>
              <p className="text-xs text-slate-500 hindi-text">
                इन टॉपिक्स से BPSC में सबसे ज़्यादा सवाल पूछे गए हैं और आपने अभी इन्हें शुरू नहीं किया है — टैप करके तुरंत शुरू करें।
              </p>
            </div>
            <span className="text-xs font-bold text-slate-500">
              {allPendingSubchapters.length} बाकी उप-अध्याय
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {allPendingSubchapters.slice(0, 6).map((sc) => (
              <Link
                key={`${sc.subjectId}::${sc.subchapter}`}
                to={buildSubchapterLink(sc, false)}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 hover:bg-amber-50 dark:hover:bg-amber-950/30 border border-slate-200 dark:border-slate-700 hover:border-amber-400 transition flex flex-col justify-between gap-2"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-extrabold uppercase text-amber-700 dark:text-amber-400">
                      {sc.subjectShortName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-900 dark:text-amber-300 text-[10px] font-extrabold">
                      {sc.pyqCount} PYQs
                    </span>
                  </div>
                  <p className="text-xs font-bold text-slate-900 dark:text-white hindi-text leading-snug">
                    {sc.shortLabel}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/70 dark:border-slate-700/60">
                  <span>{sc.totalQuestions} प्रश्न ({sc.newMcqCount} New)</span>
                  <span className="font-bold text-blue-600 dark:text-blue-400">शुरू करें →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* INTERACTIVE CHARTS: 12-Subject Coverage & Accuracy */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3 min-w-0">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-600" />
              विषयवार कवरेज (PYQ Solved vs New Solved vs Remaining)
            </h3>
            <p className="text-xs text-slate-500">All 12 Bihar GS subjects — Practice + Mock Test combined</p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coverageChartData} margin={{ top: 8, right: 12, left: -16, bottom: 32 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b825" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-28} textAnchor="end" interval={0} height={60} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="PYQ_Done" name="PYQs किए" stackId="a" fill="#f59e0b" />
                <Bar dataKey="New_Done" name="New MCQs किए" stackId="a" fill="#2563eb" />
                <Bar dataKey="Remaining" name="बाकी (Remaining)" stackId="a" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3 min-w-0">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-600" />
              विषयवार सटीकता (Subject-wise Accuracy %)
            </h3>
            <p className="text-xs text-slate-500">
              Red &lt; 60% (कमज़ोर) · Amber 60–79% (मध्यम) · Green ≥ 80% (मज़बूत / आसान)
            </p>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={coverageChartData} margin={{ top: 8, right: 12, left: -16, bottom: 32 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#94a3b825" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-28} textAnchor="end" interval={0} height={60} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} unit="%" />
                <Tooltip formatter={(val: number) => [`${val}%`, 'Accuracy']} />
                <Bar dataKey="Accuracy" name="सटीकता (%)" radius={[6, 6, 0, 0]}>
                  {coverageChartData.map((entry, idx) => (
                    <Cell key={idx} fill={masteryMeta(entry.status).bar} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* COMPLETE 12-SUBJECT + 65-SUBCHAPTER DEEP-DIVE PROGRESS TABLE */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 hindi-text">
            <BarChart3 className="w-5 h-5 text-amber-600" />
            सभी 12 विषयों का संपूर्ण प्रोग्रेस व उप-अध्याय विश्लेषण
          </h2>
          <div className="flex flex-wrap gap-1.5 text-xs">
            {(
              [
                ['all', `सभी (${allSubjectProgress.length})`],
                ['weak', `🔴 कमज़ोर (${weakSubjects.length})`],
                ['strong', `🟢 मज़बूत (${strongSubjects.length})`],
                ['moderate', '🟡 मध्यम'],
                ['pending', '⏳ बाकी'],
              ] as Array<[SubjectFilterTab, string]>
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setSubjectFilter(k)}
                className={`min-h-[34px] px-3 rounded-xl font-bold cursor-pointer transition ${
                  subjectFilter === k
                    ? 'bg-[#0F1E3D] text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {filteredSubjects.map((sub) => {
            const isOpen = expandedSubjects.has(sub.subjectId);
            const meta = masteryMeta(sub.status);
            const pyqAllDone = sub.pyqCount > 0 && sub.pyqSolved >= sub.pyqCount;

            return (
              <div
                key={sub.subjectId}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden"
              >
                <div className="p-4 sm:p-5 space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => toggleExpand(sub.subjectId)}
                      className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F1E3D] to-amber-700 text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                        {String(sub.subjectNumber).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white hindi-text">
                            {sub.titleHi}
                          </h3>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${meta.pill}`}>
                            {sub.attempted > 0 ? `${meta.label} · ${sub.accuracy}%` : 'अभी बाकी (0%)'}
                          </span>
                          {pyqAllDone && (
                            <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-white text-[10px] font-extrabold">
                              ✓ {sub.pyqCount}/{sub.pyqCount} PYQ पूर्ण!
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          कुल: <strong>{sub.attempted}/{sub.totalQuestions}</strong> ({sub.remaining} बाकी) · PYQ:{' '}
                          <strong>
                            {sub.pyqSolved}/{sub.pyqCount}
                          </strong>{' '}
                          ({sub.pyqRemaining} बाकी) · New:{' '}
                          <strong>
                            {sub.newMcqSolved}/{sub.newMcqCount}
                          </strong>{' '}
                          ({sub.newMcqRemaining} बाकी) · Theory:{' '}
                          <strong>
                            {sub.theoryCompleted}/{sub.theorySections}
                          </strong>{' '}
                          ({sub.theoryPct}%)
                        </p>
                      </div>
                    </button>

                    <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                      <Link
                        to={`/bihar-gs/theory/${sub.subjectId}`}
                        className="min-h-[36px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#0F1E3D] hover:text-white text-xs font-bold inline-flex items-center gap-1 transition"
                      >
                        <BookOpen className="w-3.5 h-3.5" /> Theory
                      </Link>
                      <Link
                        to={`/bihar-gs/practice/${sub.subjectId}?mode=only_pyq&${sub.pyqRemaining > 0 ? 'status=unattempted&' : ''}tag=ALL`}
                        className="min-h-[36px] px-3 rounded-xl bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 text-amber-900 dark:text-amber-200 text-xs font-bold inline-flex items-center gap-1 transition"
                      >
                        <Award className="w-3.5 h-3.5" /> PYQ ({sub.pyqSolved}/{sub.pyqCount})
                      </Link>
                      <Link
                        to={`/bihar-gs/practice/${sub.subjectId}?tag=ALL`}
                        className="min-h-[36px] px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1 transition"
                      >
                        <PlayCircle className="w-3.5 h-3.5" /> Practice
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleExpand(sub.subjectId)}
                        className="min-h-[36px] px-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                        aria-expanded={isOpen}
                      >
                        {sub.subchapters.length} Topics
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Progress Bars: Questions + PYQ + Theory */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>कुल प्रश्न ({sub.completionPct}%)</span>
                        <span className="font-bold">{sub.attempted}/{sub.totalQuestions}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className="h-full bg-blue-600 rounded-full" style={{ width: `${sub.completionPct}%` }} />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>PYQ प्रगति ({sub.pyqCount > 0 ? Math.round((sub.pyqSolved / sub.pyqCount) * 100) : 0}%)</span>
                        <span className="font-bold text-amber-700 dark:text-amber-400">{sub.pyqSolved}/{sub.pyqCount}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full"
                          style={{ width: `${sub.pyqCount > 0 ? Math.round((sub.pyqSolved / sub.pyqCount) * 100) : 0}%` }}
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-600 dark:text-slate-300">
                        <span>थ्योरी प्रगति ({sub.theoryPct}%)</span>
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">
                          {sub.theoryCompleted}/{sub.theorySections} खंड
                        </span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${sub.theoryPct}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Expanded Subchapters Table (1-Tap Deep Link to EVERY Subchapter!) */}
                {isOpen && (
                  <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 space-y-2">
                    <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                      उप-अध्याय वार विश्लेषण (Subchapter Mastery — किसी भी टॉपिक पर टैप करके तुरंत प्रश्न खोलें)
                    </p>
                    <div className="space-y-2">
                      {sub.subchapters.map((sc, idx) => {
                        const sMeta = masteryMeta(sc.status);
                        return (
                          <div
                            key={sc.subchapter}
                            className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-2.5"
                          >
                            <div className="min-w-0 flex-1 space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hindi-text">
                                  {idx + 1}. {sc.subchapter}
                                </span>
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${sMeta.pill}`}>
                                  {sc.attempted > 0 ? `${sMeta.label} · ${sc.accuracy}%` : 'बाकी (0%)'}
                                </span>
                              </div>
                              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-600 dark:text-slate-300">
                                <span>
                                  कुल हल: <strong>{sc.attempted}/{sc.totalQuestions}</strong> ({sc.remaining} बाकी)
                                </span>
                                <span className="text-amber-700 dark:text-amber-400">
                                  PYQ: <strong>{sc.pyqSolved}/{sc.pyqCount}</strong>
                                </span>
                                <span className="text-blue-700 dark:text-blue-400">
                                  New: <strong>{sc.newMcqSolved}/{sc.newMcqCount}</strong>
                                </span>
                                {sc.attempted > 0 && (
                                  <span>
                                    सही: <strong className="text-emerald-600">{sc.correct}</strong> · गलत:{' '}
                                    <strong className="text-red-600">{sc.incorrect}</strong>
                                  </span>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                              {sc.incorrect > 0 && (
                                <Link
                                  to={buildSubchapterLink(sc, true)}
                                  className="min-h-[34px] px-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold inline-flex items-center"
                                >
                                  गलत ({sc.incorrect}) →
                                </Link>
                              )}
                              {sc.pyqRemaining > 0 && (
                                <Link
                                  to={`/bihar-gs/practice/${sc.subjectId}?sub=${encodeURIComponent(sc.subchapter)}&mode=only_pyq&status=unattempted&tag=ALL`}
                                  className="min-h-[34px] px-2.5 rounded-lg bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-200 text-amber-900 dark:text-amber-200 text-xs font-bold inline-flex items-center"
                                >
                                  PYQ बाकी ({sc.pyqRemaining})
                                </Link>
                              )}
                              <Link
                                to={buildSubchapterLink(sc, false)}
                                className="min-h-[34px] px-3 rounded-lg bg-[#0F1E3D] hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1"
                              >
                                {sc.status === 'weak'
                                  ? 'कमज़ोर अभ्यास →'
                                  : sc.remaining > 0
                                    ? 'प्रश्न खोलें →'
                                    : 'रिवीजन →'}
                              </Link>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* COMPLETED BIHAR GS MOCK TEST HISTORY */}
      <section className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2 hindi-text">
              <Flame className="w-5 h-5 text-orange-500" />
              बिहार GS मॉक टेस्ट इतिहास (Completed Mock Tests — Auto-Synced with Progress)
            </h2>
            <p className="text-xs text-slate-500 hindi-text">
              आपके हर मॉक टेस्ट के उत्तर ऊपर दिए गए प्रोग्रेस, PYQ काउंट और कमज़ोर टॉपिक एनालिसिस में अपने आप जुड़ते हैं।
            </p>
          </div>
          <Link
            to="/bihar-gs/mock"
            className="min-h-[36px] px-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold inline-flex items-center gap-1"
          >
            नया Mock Test दें →
          </Link>
        </div>

        {completedMocks.length === 0 ? (
          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 text-xs text-slate-600 dark:text-slate-300 hindi-text">
            अभी तक कोई बिहार GS मॉक टेस्ट पूरा नहीं हुआ है। मॉक टेस्ट देते ही उसका स्कोर, सटीकता और कमज़ोर विषयों का विश्लेषण यहाँ दिखेगा।
          </div>
        ) : (
          <div className="space-y-2">
            {completedMocks.slice(0, 10).map((m) => (
              <div
                key={m.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="font-extrabold text-slate-900 dark:text-white truncate">{m.config.title}</p>
                  <p className="text-slate-500 dark:text-slate-400">
                    Score: <strong className="text-slate-900 dark:text-white">{m.summary?.score}/{m.summary?.maxScore}</strong> ·
                    Accuracy: <strong className="text-emerald-600 dark:text-emerald-400">{m.summary?.accuracy}%</strong> ·
                    Attempted: {m.summary?.attempted}/{m.summary?.totalQuestions} ({m.summary?.correct} ✓ / {m.summary?.incorrect} ✗) ·{' '}
                    {m.completedAt ? new Date(m.completedAt).toLocaleDateString('hi-IN') : ''}
                  </p>
                </div>
                <Link
                  to={`/bihar-gs/mock/result/${m.id}`}
                  className="min-h-[34px] px-3 rounded-lg bg-[#0F1E3D] hover:bg-blue-700 text-white font-bold inline-flex items-center gap-1 shrink-0"
                >
                  Result व Analysis देखें →
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
