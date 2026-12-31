import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Flame,
  Target,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Calendar,
  ChevronDown,
  ChevronUp,
  Clock,
  SlidersHorizontal,
  Send,
  Brain,
  Radar,
  ShieldCheck,
  BookOpen,
  PlayCircle,
  Award,
  TrendingUp,
  Search,
  RefreshCw,
  Check,
  Plus,
  Compass,
  Zap,
  ArrowUpRight,
  Cpu,
  Landmark,
  Timer,
  Smartphone,
  Hourglass,
  RotateCcw,
  Trophy,
  Loader2,
} from 'lucide-react';
import { useMission } from '../context/MissionContext';
import {
  formatStudyDurationLive,
  formatStudyDurationShort,
} from '../utils/missionEngine';
import {
  OFFICIAL_TRE4_EXAM_DATE,
  type AiCoachResponse,
  type AiSatisfactionStatus,
  type MissionSubjectAssessment,
} from '../types/mission';

const QUICK_AI_PROMPTS = [
  { label: 'कितने घंटे पढ़ूं?', query: 'आज कितने घंटे और क्या पढ़ूं?' },
  { label: 'Bihar Special क्या छूटा?', query: 'बिहार स्पेशल में क्या छूट रहा है जो TRE 4.0 में आ सकता है?' },
  { label: 'मेरे Weak Chapters', query: 'मेरे सबसे कमजोर chapters और गलत सवाल कौन से हैं?' },
  { label: 'DBMS Status', query: 'DBMS' },
  { label: 'DSA Status', query: 'DSA' },
];

function satisfactionBadgeClasses(status: AiSatisfactionStatus): string {
  switch (status) {
    case 'satisfied':
      return 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/40';
    case 'not_satisfied':
      return 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-400/40';
    case 'verify_test':
      return 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-400/40';
    case 'improving':
      return 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-400/40';
    case 'untouched_hot':
      return 'bg-amber-500/20 text-amber-800 dark:text-amber-300 border-amber-400/50';
    default:
      return 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-400/30';
  }
}

function tierLabel(tier: MissionSubjectAssessment['treTier']): { text: string; cls: string } {
  switch (tier) {
    case 'must_do':
      return {
        text: 'TRE Must-Do',
        cls: 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-800 dark:text-amber-200 border-amber-400/40',
      };
    case 'high_yield':
      return {
        text: 'High Yield',
        cls: 'bg-blue-500/15 text-blue-700 dark:text-blue-200 border-blue-400/35',
      };
    case 'core':
      return {
        text: 'Core',
        cls: 'bg-violet-500/15 text-violet-700 dark:text-violet-200 border-violet-400/30',
      };
    default:
      return {
        text: 'Standard',
        cls: 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-400/25',
      };
  }
}

export const MissionTrePage: React.FC = () => {
  const {
    config,
    missionState,
    todayKey,
    todayFocusKeys,
    isTimerActive,
    todayStudySeconds,
    totalStudySeconds,
    todayDeviceBreakdown,
    dailyPackLoading,
    dailyPackProgress,
    toggleChecklistItem,
    toggleTodayFocusSubject,
    applyAiAutoPlanToday,
    updateMissionConfig,
    askAiCoach,
  } = useMission();

  const {
    overview,
    dailyLogsMap,
    sortedActiveDates,
    recent14Days,
    hundredDayGrid,
    subjects,
    csSubjects,
    gsSubjects,
    blindSpots,
    studyCoachBrief,
  } = missionState;

  // Settings drawer state
  const [showConfigPanel, setShowConfigPanel] = useState(false);
  const [draftExamDate, setDraftExamDate] = useState(config.examDateKey || OFFICIAL_TRE4_EXAM_DATE);
  const [draftHoursTarget, setDraftHoursTarget] = useState(config.dailyStudyHoursTarget || 5);
  const [draftCsTarget, setDraftCsTarget] = useState(config.dailyCsTarget);
  const [draftGsTarget, setDraftGsTarget] = useState(config.dailyGsTarget);
  const [configSavedBanner, setConfigSavedBanner] = useState(false);

  useEffect(() => {
    setDraftExamDate(config.examDateKey || OFFICIAL_TRE4_EXAM_DATE);
    setDraftHoursTarget(config.dailyStudyHoursTarget || 5);
    setDraftCsTarget(config.dailyCsTarget);
    setDraftGsTarget(config.dailyGsTarget);
  }, [config]);

  // Date-wise inspector state
  const [activityTab, setActivityTab] = useState<'inspector' | 'heatmap' | 'trend'>('inspector');
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);

  // Interactive Ask AI Mentor state (collapsed cleanly until user asks or taps a chip)
  const [coachInput, setCoachInput] = useState('');
  const [activeCoachQuery, setActiveCoachQuery] = useState<string | null>(null);
  const coachReply: AiCoachResponse | null = useMemo(
    () => (activeCoachQuery ? askAiCoach(activeCoachQuery) : null),
    [askAiCoach, activeCoachQuery]
  );

  // Clean Tabbed Workspace (Checklist | Blind-Spot Radar | Today's Focus)
  const [workspaceTab, setWorkspaceTab] = useState<'checklist' | 'radar' | 'focus'>('checklist');
  const [radarFilter, setRadarFilter] = useState<'all' | 'cs' | 'gs'>('all');
  const [checklistTab, setChecklistTab] = useState<'all' | 'cs' | 'gs' | 'attention' | 'satisfied'>('all');
  const [checklistSearch, setChecklistSearch] = useState('');
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});
  const [showFocusPicker, setShowFocusPicker] = useState(false);

  const datePillKeys = useMemo(() => {
    const set = new Set<string>([todayKey]);
    for (const dk of sortedActiveDates.slice(0, 12)) set.add(dk);
    for (let i = 1; i <= 6 && set.size < 7; i++) {
      const idx = recent14Days.length - 1 - i;
      if (idx >= 0) set.add(recent14Days[idx].dateKey);
    }
    return [...set].sort((a, b) => (a < b ? 1 : -1));
  }, [todayKey, sortedActiveDates, recent14Days]);

  const selectedLog = useMemo(() => {
    const base = dailyLogsMap.get(selectedDateKey) || dailyLogsMap.get(todayKey)!;
    if (selectedDateKey === todayKey) {
      return { ...base, studySeconds: todayStudySeconds };
    }
    return base;
  }, [dailyLogsMap, selectedDateKey, todayKey, todayStudySeconds]);

  const todayLog = useMemo(() => dailyLogsMap.get(todayKey)!, [dailyLogsMap, todayKey]);

  const todayFocusAssessments = useMemo(() => {
    const map = new Map(subjects.map((s) => [s.key, s]));
    return todayFocusKeys
      .map((k) => map.get(k))
      .filter((s): s is MissionSubjectAssessment => Boolean(s));
  }, [subjects, todayFocusKeys]);

  const filteredBlindSpots = useMemo(() => {
    if (radarFilter === 'all') return blindSpots;
    return blindSpots.filter((b) => b.domain === radarFilter);
  }, [blindSpots, radarFilter]);

  const filteredChecklist = useMemo(() => {
    const q = checklistSearch.trim().toLowerCase();
    return subjects.filter((s) => {
      if (checklistTab === 'cs' && s.domain !== 'cs') return false;
      if (checklistTab === 'gs' && s.domain !== 'gs') return false;
      if (
        checklistTab === 'attention' &&
        s.satisfaction !== 'not_satisfied' &&
        s.satisfaction !== 'untouched_hot' &&
        s.satisfaction !== 'verify_test'
      ) {
        return false;
      }
      if (checklistTab === 'satisfied' && s.satisfaction !== 'satisfied') return false;
      if (!q) return true;
      const hay = `${s.code} ${s.title} ${s.titleHi} ${s.shortName} ${s.keyTopicsPreview.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [subjects, checklistTab, checklistSearch]);

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    const csT = Math.max(5, Math.min(200, Number(draftCsTarget) || 40));
    const gsT = Math.max(5, Math.min(200, Number(draftGsTarget) || 20));
    const hrT = Math.max(1, Math.min(16, Number(draftHoursTarget) || 5));
    await updateMissionConfig({
      examDateKey: draftExamDate || OFFICIAL_TRE4_EXAM_DATE,
      dailyStudyHoursTarget: hrT,
      dailyCsTarget: csT,
      dailyGsTarget: gsT,
      dailyMcqTarget: csT + gsT,
    });
    setConfigSavedBanner(true);
    setShowConfigPanel(false);
    window.setTimeout(() => setConfigSavedBanner(false), 3000);
  };

  const handleCoachSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!coachInput.trim()) return;
    setActiveCoachQuery(coachInput.trim());
    setCoachInput('');
  };

  const liveTodayHoursPct = Math.min(
    100,
    Math.round((todayStudySeconds / (overview.dailyStudyHoursTarget * 3600)) * 100)
  );

  return (
    <div className="liquid-stage p-3 sm:p-5 lg:p-6 space-y-5 sm:space-y-6">
      {/* ===================================================================
          SECTION 1: GIANT OFFICIAL EXAM COUNTDOWN + LIVE STUDY HOURS HERO
      =================================================================== */}
      <section className="liquid-hero p-5 sm:p-7 text-white">
        <div className="relative z-10 space-y-6">
          {/* Top Utility Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-[11px] font-extrabold tracking-wide backdrop-blur-md">
                <Award className="w-3.5 h-3.5 text-amber-300" />
                {overview.examSourceNote}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/35 text-emerald-200 text-[11px] font-bold backdrop-blur-md">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isTimerActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-400'
                  }`}
                />
                {isTimerActive ? 'LIVE STUDY TIMER ON' : 'TIMER PAUSED'}
              </span>
            </div>

            <button
              onClick={() => setShowConfigPanel((p) => !p)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/14 hover:bg-white/22 border border-white/25 text-xs font-bold text-white transition cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Mission Settings</span>
            </button>
          </div>

          {configSavedBanner && (
            <div className="px-4 py-2 rounded-2xl bg-emerald-500/25 border border-emerald-300/40 text-emerald-100 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              Exam Date और Daily Target अपडेट हो गए (सभी डिवाइस पर सिंक)!
            </div>
          )}

          {/* Collapsible Mission Settings */}
          {showConfigPanel && (
            <form
              onSubmit={handleSaveConfig}
              className="p-4 rounded-2xl bg-slate-950/65 border border-white/20 backdrop-blur-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-semibold text-sky-200">
                    Exam Date
                  </label>
                  {draftExamDate !== OFFICIAL_TRE4_EXAM_DATE && (
                    <button
                      type="button"
                      onClick={() => setDraftExamDate(OFFICIAL_TRE4_EXAM_DATE)}
                      className="text-[10px] text-amber-300 hover:underline inline-flex items-center gap-0.5 cursor-pointer"
                    >
                      <RotateCcw className="w-2.5 h-2.5" /> Official
                    </button>
                  )}
                </div>
                <input
                  type="date"
                  value={draftExamDate}
                  onChange={(e) => setDraftExamDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-semibold focus:outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-sky-200 mb-1">
                  Daily Study Hours Goal
                </label>
                <input
                  type="number"
                  min={1}
                  max={16}
                  step={0.5}
                  value={draftHoursTarget}
                  onChange={(e) => setDraftHoursTarget(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-sky-200 mb-1">
                  Daily CS Target (Qs)
                </label>
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={draftCsTarget}
                  onChange={(e) => setDraftCsTarget(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-semibold"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-sky-200 mb-1">
                  Daily Bihar GS Target (Qs)
                </label>
                <input
                  type="number"
                  min={5}
                  max={200}
                  value={draftGsTarget}
                  onChange={(e) => setDraftGsTarget(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-semibold"
                />
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 hover:from-sky-300 hover:to-blue-400 text-slate-950 font-extrabold text-xs transition cursor-pointer"
                >
                  Save Plan
                </button>
                <button
                  type="button"
                  onClick={() => setShowConfigPanel(false)}
                  className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </form>
          )}

          {/* GIANT OFFICIAL EXAM DATE & DAYS REMAINING HEADLINE */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-2 border-b border-white/15">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-widest text-sky-300">
                Bihar TRE 4.0 • Computer Science (Class 11–12)
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight bg-gradient-to-r from-white via-sky-100 to-amber-200 bg-clip-text text-transparent">
                Exam Date: {overview.examDateDisplay}
              </h1>
              <p className="text-xs sm:text-sm text-sky-100/85 hindi-text">
                BPSC आधिकारिक कैलेंडर के अनुसार लिखित परीक्षा{' '}
                <strong className="text-amber-200">{overview.examDateDisplay}</strong> को निर्धारित है — CS (80 Marks) + Bihar GS (40 Marks) को हर हाल में क्रैक करना है।
              </p>
            </div>

            {/* MASSIVE DAYS REMAINING GLASS PILL */}
            <div className="shrink-0 rounded-3xl px-6 py-4 bg-gradient-to-br from-amber-400/20 via-orange-500/15 to-sky-500/15 border border-amber-300/45 backdrop-blur-xl shadow-xl shadow-amber-950/30 flex items-center gap-4 self-start md:self-center">
              <div className="w-12 h-12 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center shrink-0">
                <Hourglass className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-amber-200 via-yellow-100 to-white bg-clip-text text-transparent">
                    {overview.daysRemaining}
                  </span>
                  <span className="text-base sm:text-lg font-extrabold text-amber-200">
                    दिन शेष
                  </span>
                </div>
                <p className="text-[11px] font-semibold text-sky-100/80">
                  Days Left • Target: {overview.examDateKey}
                </p>
              </div>
            </div>
          </div>

          {/* LIVE AUTO-COUNTING STUDY HOURS STRIP (TODAY + CUMULATIVE TOTAL + MCQs) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
            {/* Card 1: TODAY'S LIVE AUTO-COUNTING STUDY HOURS */}
            <div className="rounded-2xl p-4 bg-gradient-to-br from-emerald-500/18 via-teal-500/12 to-white/5 border border-emerald-300/35 backdrop-blur-md space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-200">
                  <Timer className="w-4 h-4 text-emerald-300" />
                  आज की पढ़ाई (Today)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-400/25 text-emerald-100 text-[10px] font-extrabold">
                  {liveTodayHoursPct}% of {overview.dailyStudyHoursTarget}h
                </span>
              </div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono tracking-tight text-white whitespace-nowrap">
                {formatStudyDurationLive(todayStudySeconds)}
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-300 transition-all duration-500"
                  style={{ width: `${Math.max(todayStudySeconds > 0 ? 4 : 0, liveTodayHoursPct)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-emerald-100/80">
                <span className="inline-flex items-center gap-1">
                  <Smartphone className="w-3 h-3" />
                  {todayDeviceBreakdown.length > 1
                    ? `${todayDeviceBreakdown.length} Devices Synced`
                    : `${todayDeviceBreakdown[0]?.deviceLabel || 'Active'} • Auto-Counting`}
                </span>
                <span>लक्ष्य: {overview.dailyStudyHoursTarget}h</span>
              </div>
            </div>

            {/* Card 2: CUMULATIVE TOTAL STUDY HOURS (ALL DAYS + ALL DEVICES) */}
            <div className="rounded-2xl p-4 bg-gradient-to-br from-sky-500/18 via-indigo-500/12 to-white/5 border border-sky-300/35 backdrop-blur-md space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-200">
                  <Clock className="w-4 h-4 text-sky-300" />
                  कुल पढ़ाई (Total Hours)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-sky-400/20 text-sky-100 text-[10px] font-extrabold">
                  All Devices
                </span>
              </div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-black font-mono tracking-tight text-white whitespace-nowrap">
                {totalStudySeconds >= 3600
                  ? formatStudyDurationShort(totalStudySeconds)
                  : formatStudyDurationLive(totalStudySeconds)}
              </div>
              <p className="text-[11px] text-sky-100/80 hindi-text">
                आज + पिछले सभी दिनों का कुल समय (Phone, Tablet और Laptop सबका जोड़)
              </p>
              <div className="flex items-center justify-between text-[11px] font-semibold text-sky-200 pt-0.5 border-t border-white/10">
                <span>औसत: {formatStudyDurationShort(overview.avgDailyStudySeconds)}/दिन</span>
                <span>Streak: {overview.currentStreak} दिन 🔥</span>
              </div>
            </div>

            {/* Card 3: TODAY'S MCQs & ACCURACY SNAPSHOT */}
            <div className="rounded-2xl p-4 bg-gradient-to-br from-violet-500/18 via-fuchsia-500/10 to-white/5 border border-violet-300/35 backdrop-blur-md space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-200">
                  <Target className="w-4 h-4 text-violet-300" />
                  आज के MCQs (Synced)
                </span>
                <span className="px-2 py-0.5 rounded-full bg-violet-400/20 text-violet-100 text-[10px] font-extrabold">
                  {overview.todayAccuracy}% Acc
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {overview.todayTotalAttempts}
                </span>
                <span className="text-sm font-bold text-violet-200">
                  / {overview.dailyMcqTarget} Qs
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-400 to-sky-400 transition-all duration-500"
                  style={{ width: `${Math.max(overview.todayTotalAttempts > 0 ? 4 : 0, overview.todayGoalPct)}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-violet-100/85">
                <span className="text-emerald-300">✓ {overview.todayCorrect} सही</span>
                <span className="text-rose-300">✗ {overview.todayIncorrect} गलत</span>
                <span>Checklist: {overview.checkedSubjects}/{overview.totalSubjects}</span>
              </div>
            </div>
          </div>

          {/* CLEAN MASTER LIQUID READINESS PROGRESS BAR */}
          <div className="space-y-2 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="text-sky-100 flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-emerald-300" />
                Overall TRE 4.0 Selection Readiness: <strong className="text-white text-sm">{overview.overallReadinessPct}%</strong>
              </span>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-sky-100/90">
                <span className="inline-flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-sky-300" /> CS (80M): <strong>{overview.csReadinessPct}%</strong>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Landmark className="w-3.5 h-3.5 text-amber-300" /> Bihar GS (40M): <strong>{overview.gsReadinessPct}%</strong>
                </span>
                <span>
                  Solved: <strong>{overview.totalUniqueAttempted.toLocaleString()}</strong>/{overview.totalPlatformMcqs.toLocaleString()}
                </span>
              </div>
            </div>
            <div className="relative h-3.5 rounded-full bg-white/12 border border-white/20 p-0.5 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 liquid-sheen-bar transition-all duration-700"
                style={{ width: `${Math.max(4, overview.overallReadinessPct)}%` }}
              />
              <div className="absolute inset-y-0 left-1/4 w-px bg-white/25 pointer-events-none" />
              <div className="absolute inset-y-0 left-2/4 w-px bg-white/25 pointer-events-none" />
              <div className="absolute inset-y-0 left-3/4 w-px bg-white/25 pointer-events-none" />
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          MAIN 2-COLUMN COMMAND LAYOUT:
          LEFT (8 cols): AI Mentor + Date Log + Checklist Workspace
          RIGHT STICKY SIDE COLUMN (4 cols): TODAY'S 60-Q AI PACK (30 CS + 15 GK + 15 GS)
      =================================================================== */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* DEDICATED SIDE COLUMN: TODAY'S 60-QUESTION AI PACK */}
        <aside className="xl:col-span-4 xl:sticky xl:top-5 order-first xl:order-last">
          <section className="liquid-glass p-5 space-y-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gradient-to-r from-blue-600/15 via-violet-600/15 to-amber-500/15 border border-blue-400/35 text-[11px] font-extrabold text-blue-700 dark:text-sky-300">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Daily 60-Q AI Pack
                </span>
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                  {todayKey}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                  आज के 60 प्रश्न (AI Selected)
                </h2>
                {dailyPackProgress && (
                  <span className="text-xs font-black text-blue-600 dark:text-sky-300">
                    {dailyPackProgress.totalSolved}/{dailyPackProgress.totalQuestions}
                  </span>
                )}
              </div>

              <p className="text-[11px] text-slate-600 dark:text-slate-300 hindi-text">
                30 CS + 15 Bihar GK + 15 Bihar GS — सीधे टेस्ट दें, पूरा होते ही टिक ✓ लगेगा और कल नए 60 सवाल आएँगे।
              </p>

              {/* Overall 60-Q Progress Bar */}
              {dailyPackProgress && (
                <div className="space-y-1.5 pt-0.5">
                  <div className="h-2.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        dailyPackProgress.allCompleted
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                          : 'bg-gradient-to-r from-blue-600 via-violet-500 to-amber-400'
                      }`}
                      style={{
                        width: `${Math.max(
                          dailyPackProgress.totalSolved > 0 ? 4 : 0,
                          dailyPackProgress.overallPct
                        )}%`,
                      }}
                    />
                  </div>
                  {dailyPackProgress.allCompleted && (
                    <div className="px-3 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/45 text-emerald-800 dark:text-emerald-200 text-xs font-extrabold flex items-center gap-2">
                      <Trophy className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>Nice! You have done the right job — 60/60 Complete! ✓</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 3 Daily Pack Slots: 30 CS + 15 Bihar GK + 15 Bihar GS */}
            {dailyPackLoading || !dailyPackProgress ? (
              <div className="py-8 text-center space-y-2 text-xs text-slate-500 dark:text-slate-400">
                <Loader2 className="w-5 h-5 animate-spin mx-auto text-blue-500" />
                <p>AI आज के 60 प्रश्न तैयार कर रहा है...</p>
              </div>
            ) : (
              <div className="space-y-3">
                {(
                  [
                    {
                      item: dailyPackProgress.slots.cs,
                      tag: 'CS • 30 Qs',
                      accentBg: 'from-blue-500/12 to-sky-500/6 border-blue-400/40',
                      tagCls: 'bg-blue-600 text-white',
                      barCls: 'bg-gradient-to-r from-blue-600 to-sky-400',
                      btnCls: 'bg-blue-600 hover:bg-blue-700 text-white',
                      cta: 'Start 30 CS Qs',
                    },
                    {
                      item: dailyPackProgress.slots.gk,
                      tag: 'Bihar GK • 15 Qs',
                      accentBg: 'from-amber-500/14 to-orange-500/6 border-amber-400/45',
                      tagCls: 'bg-amber-500 text-slate-950',
                      barCls: 'bg-gradient-to-r from-amber-500 to-orange-400',
                      btnCls: 'bg-amber-500 hover:bg-amber-600 text-slate-950',
                      cta: 'Start 15 Bihar GK',
                    },
                    {
                      item: dailyPackProgress.slots.gs,
                      tag: 'Bihar GS • 15 Qs',
                      accentBg: 'from-violet-500/12 to-teal-500/6 border-violet-400/40',
                      tagCls: 'bg-violet-600 text-white',
                      barCls: 'bg-gradient-to-r from-violet-600 to-teal-400',
                      btnCls: 'bg-violet-600 hover:bg-violet-700 text-white',
                      cta: 'Start 15 Bihar GS',
                    },
                  ] as const
                ).map(({ item, tag, accentBg, tagCls, barCls, btnCls, cta }) => {
                  const done = item.completed;
                  return (
                    <div
                      key={item.slot.slotKey}
                      className={`rounded-2xl p-3.5 border bg-gradient-to-br space-y-2.5 transition ${
                        done
                          ? 'from-emerald-500/15 to-teal-500/8 border-emerald-400/55'
                          : accentBg
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${done ? 'bg-emerald-600 text-white' : tagCls}`}>
                          {tag}
                        </span>
                        {done ? (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-[10px] font-extrabold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Done • Nice Job!
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 truncate max-w-[140px]">
                            {item.slot.reasonBadge}
                          </span>
                        )}
                      </div>

                      <div>
                        <h3 className="text-sm font-black text-slate-900 dark:text-white hindi-text leading-snug">
                          {item.slot.domain === 'gs'
                            ? item.slot.subjectTitle
                            : item.slot.subjectShortName}
                        </h3>
                        <div className="mt-1 flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          <span>
                            {item.solvedCount}/{item.totalCount} हल
                          </span>
                          {item.solvedCount > 0 ? (
                            <span>
                              <span className="text-emerald-600 dark:text-emerald-400">✓ {item.correctCount}</span>{' '}
                              <span className="text-rose-600 dark:text-rose-400">✗ {item.incorrectCount}</span>
                            </span>
                          ) : (
                            <span>Exact {item.totalCount} Qs</span>
                          )}
                        </div>
                        <div className="mt-1.5 h-1.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              done ? 'bg-emerald-500' : barCls
                            }`}
                            style={{ width: `${Math.max(item.solvedCount > 0 ? 5 : 0, item.pct)}%` }}
                          />
                        </div>
                      </div>

                      <Link
                        to={item.launchUrl}
                        className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition shadow-sm ${
                          done
                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                            : btnCls
                        }`}
                      >
                        {done ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            Completed ({item.totalCount}/{item.totalCount}) • Review
                          </>
                        ) : item.solvedCount > 0 ? (
                          <>
                            <PlayCircle className="w-3.5 h-3.5" />
                            Continue ({item.totalCount - item.solvedCount} Left)
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            <PlayCircle className="w-3.5 h-3.5" />
                            {cta}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </Link>
                    </div>
                  );
                })}
              </div>
            )}

            <p className="text-[10px] text-slate-500 dark:text-slate-400 hindi-text leading-relaxed pt-1 border-t border-slate-200/70 dark:border-white/10">
              ✅ 100% Real-Synced: यहाँ हल किए गए सभी सवाल आपके मुख्य Chapters और Dashboard में भी Attempted दिखेंगे। कल ऑटोमैटिक नया 60-Q सेट मिलेगा।
            </p>
          </section>
        </aside>

        {/* MAIN LEFT COLUMN (8 COLS) */}
        <div className="xl:col-span-8 space-y-5 sm:space-y-6 order-last xl:order-first min-w-0">
      {/* ===================================================================
          SECTION 2: STRONG PROACTIVE AI MENTOR & REMAINING-TIME ACTION PLAN
      =================================================================== */}
      <section className="liquid-glass p-5 sm:p-6 space-y-5">
        {/* Honest Hours Sufficiency Verdict Banner */}
        <div
          className={`rounded-2xl p-4 sm:p-5 border space-y-2 ${
            studyCoachBrief.hoursStatus === 'target_met'
              ? 'bg-emerald-500/12 border-emerald-400/40'
              : studyCoachBrief.hoursStatus === 'almost_there'
                ? 'bg-sky-500/12 border-sky-400/40'
                : 'bg-gradient-to-r from-amber-500/14 via-rose-500/10 to-violet-500/12 border-amber-400/45'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-blue-600 text-white flex items-center justify-center shadow-md shrink-0">
                <Brain className="w-4 h-4" />
              </div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-300">
                Personal AI Mentor • Live Study Coach
              </span>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-extrabold border ${
                studyCoachBrief.hoursStatus === 'target_met'
                  ? 'bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 border-emerald-400/40'
                  : studyCoachBrief.hoursStatus === 'almost_there'
                    ? 'bg-sky-500/20 text-sky-800 dark:text-sky-200 border-sky-400/40'
                    : 'bg-rose-500/15 text-rose-800 dark:text-rose-200 border-rose-400/40'
              }`}
            >
              {studyCoachBrief.statusBadge}
            </span>
          </div>

          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-white hindi-text leading-snug">
            {studyCoachBrief.headlineHi}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 hindi-text leading-relaxed">
            {studyCoachBrief.detailHi}
          </p>
        </div>

        {/* 3 HIGHLIGHTED TIME-BLOCKED ACTION CARDS (CS High-Chance + Bihar GS Must-Do + Score Booster) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {studyCoachBrief.actionBlocks.map((block) => (
            <div
              key={block.id}
              className={`rounded-2xl p-4 border flex flex-col justify-between gap-3.5 transition hover:-translate-y-0.5 ${
                block.domain === 'cs'
                  ? 'bg-gradient-to-br from-blue-500/10 via-sky-500/6 to-white/60 dark:from-blue-500/14 dark:via-sky-500/8 dark:to-slate-900/50 border-blue-400/40'
                  : block.domain === 'gs'
                    ? 'bg-gradient-to-br from-amber-500/12 via-orange-500/6 to-white/60 dark:from-amber-500/15 dark:via-orange-500/8 dark:to-slate-900/50 border-amber-400/45'
                    : 'bg-gradient-to-br from-violet-500/10 via-rose-500/6 to-white/60 dark:from-violet-500/14 dark:via-rose-500/8 dark:to-slate-900/50 border-violet-400/40'
              }`}
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <span className="text-[11px] font-extrabold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1">
                    <Zap className="w-3.5 h-3.5 text-amber-500" />
                    {block.stepLabel}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${
                      block.domain === 'cs'
                        ? 'bg-blue-600 text-white border-blue-400'
                        : block.domain === 'gs'
                          ? 'bg-amber-500 text-slate-950 border-amber-300'
                          : 'bg-rose-600 text-white border-rose-400'
                    }`}
                  >
                    {block.highlightBadge}
                  </span>
                </div>

                <h3 className="text-sm sm:text-[15px] font-black text-slate-900 dark:text-white hindi-text">
                  {block.title}
                </h3>
                <p className="text-xs text-slate-700 dark:text-slate-200 hindi-text leading-relaxed">
                  {block.instructionHi}
                </p>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 pt-0.5">
                  📌 {block.topicsHint}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Link
                  to={block.primaryActionUrl}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-extrabold hover:opacity-90 transition shadow-sm"
                >
                  {block.primaryActionLabel}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                {block.secondaryActionLabel && block.secondaryActionUrl && (
                  <Link
                    to={block.secondaryActionUrl}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-slate-800 dark:text-white border border-slate-300/60 dark:border-white/15 text-xs font-bold transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    {block.secondaryActionLabel}
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Clean Inline Ask AI Mentor Console */}
        <div className="rounded-2xl p-4 liquid-inset space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-violet-500" />
              AI Mentor से पूछें (तुरंत अपने Live Data से जवाब पाएँ)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_AI_PROMPTS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setActiveCoachQuery(p.query)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                    activeCoachQuery === p.query
                      ? 'bg-violet-600 text-white border-violet-400'
                      : 'bg-white/75 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-slate-300/60 dark:border-white/10 hover:border-violet-400'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleCoachSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={coachInput}
              onChange={(e) => setCoachInput(e.target.value)}
              placeholder="कुछ भी पूछें: DBMS, OS, आधुनिक बिहार, कितने घंटे पढ़ूं, weak chapters..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-slate-900/70 border border-slate-200/80 dark:border-white/15 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-500"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white text-xs font-extrabold inline-flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Ask AI
            </button>
          </form>

          {coachReply && (
            <div className="p-4 rounded-2xl bg-white/85 dark:bg-slate-900/75 border border-violet-400/35 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                  {coachReply.headline}
                </h4>
                <button
                  type="button"
                  onClick={() => setActiveCoachQuery(null)}
                  className="text-[11px] font-bold text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  Hide
                </button>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-200 hindi-text leading-relaxed">
                {coachReply.summaryHi}
              </p>
              <ul className="space-y-1">
                {coachReply.bullets.map((b, i) => (
                  <li
                    key={i}
                    className="text-[11px] text-slate-700 dark:text-slate-200 hindi-text pl-2 border-l-2 border-violet-400/70"
                  >
                    {b}
                  </li>
                ))}
              </ul>
              {coachReply.actions.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {coachReply.actions.map((act) => (
                    <Link
                      key={act.label}
                      to={act.url}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                        act.variant === 'primary'
                          ? 'bg-violet-600 hover:bg-violet-700 text-white'
                          : 'bg-slate-100 dark:bg-white/10 text-slate-800 dark:text-white hover:bg-slate-200 dark:hover:bg-white/20'
                      }`}
                    >
                      {act.label}
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================
          SECTION 3: DATE-WISE LIVE LOG (STUDY HOURS + MCQs + CORRECT/WRONG)
      =================================================================== */}
      <section className="liquid-glass p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              तारीख के अनुसार पढ़ाई और टेस्ट रिकॉर्ड (Date-Wise Sync)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 hindi-text">
              किसी भी तारीख पर टैप करें — उस दिन कितने घंटे पढ़ा, कितने प्रश्न सही/गलत हुए और कहाँ कमज़ोर हैं, सब तुरंत दिखेगा।
            </p>
          </div>

          <div className="inline-flex p-1 rounded-2xl liquid-inset text-xs font-bold">
            {(
              [
                { id: 'inspector', label: 'तारीख रिपोर्ट' },
                { id: 'heatmap', label: 'Mission Grid' },
                { id: 'trend', label: '14-Day Trend' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                onClick={() => setActivityTab(t.id)}
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
                  activityTab === t.id
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* TAB 1: DATE INSPECTOR */}
        {activityTab === 'inspector' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {datePillKeys.map((dk) => {
                const log = dailyLogsMap.get(dk);
                const active = dk === selectedDateKey;
                const sec = dk === todayKey ? todayStudySeconds : log?.studySeconds || 0;
                const hasData = (log?.totalAttempts || 0) > 0 || sec > 0;
                return (
                  <button
                    key={dk}
                    onClick={() => setSelectedDateKey(dk)}
                    className={`shrink-0 px-3.5 py-2 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white border-blue-400 shadow-md shadow-blue-600/20'
                        : 'liquid-inset text-slate-700 dark:text-slate-200 hover:border-blue-400/60'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[11px] font-extrabold">
                      <span>{log?.shortDate || dk}</span>
                      {hasData && (
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            (log?.accuracy || 0) >= 75
                              ? 'bg-emerald-400'
                              : (log?.accuracy || 0) >= 58
                                ? 'bg-amber-400'
                                : (log?.totalAttempts || 0) > 0
                                  ? 'bg-rose-400'
                                  : 'bg-sky-400'
                          }`}
                        />
                      )}
                    </div>
                    <div
                      className={`text-[10px] font-semibold mt-0.5 ${
                        active ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {log?.totalAttempts || 0} Qs{sec >= 60 ? ` • ${formatStudyDurationShort(sec)}` : ''}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl p-4 liquid-inset space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Date Scorecard
                  </span>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white">
                    {selectedLog.displayDate}
                  </h3>
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${
                    selectedLog.verdict === 'excellent'
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/40'
                      : selectedLog.verdict === 'weak_alert'
                        ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-400/40'
                        : selectedLog.verdict === 'on_track'
                          ? 'bg-sky-500/15 text-sky-700 dark:text-sky-300 border-sky-400/40'
                          : selectedLog.verdict === 'needs_push'
                            ? 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-400/40'
                            : 'bg-slate-500/10 text-slate-600 dark:text-slate-300 border-slate-400/30'
                  }`}
                >
                  {selectedLog.verdict === 'weak_alert' ? (
                    <AlertTriangle className="w-3.5 h-3.5" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5" />
                  )}
                  {selectedLog.verdictTitle}
                </span>
              </div>

              {/* 5 Clean Counters: Study Hours + Total + Correct + Wrong + Accuracy */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                <div className="rounded-xl p-3 bg-teal-500/10 border border-teal-400/35 col-span-2 sm:col-span-1">
                  <p className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 flex items-center gap-1">
                    <Timer className="w-3.5 h-3.5" /> पढ़ाई समय
                  </p>
                  <p className="text-xl font-black text-teal-700 dark:text-teal-300 mt-0.5 font-mono">
                    {formatStudyDurationShort(selectedLog.studySeconds)}
                  </p>
                  <p className="text-[10px] font-semibold text-teal-600/80 dark:text-teal-300/75">
                    {selectedLog.isToday ? 'Live Counting' : 'Active Hours'}
                  </p>
                </div>

                <div className="rounded-xl p-3 bg-white/75 dark:bg-slate-900/60 border border-slate-200/70 dark:border-white/10">
                  <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    कुल प्रश्न
                  </p>
                  <p className="text-xl font-black text-slate-900 dark:text-white mt-0.5">
                    {selectedLog.totalAttempts}
                  </p>
                  <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                    CS: {selectedLog.csAttempts} • GS: {selectedLog.gsAttempts}
                  </p>
                </div>

                <div className="rounded-xl p-3 bg-emerald-500/10 border border-emerald-400/30">
                  <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> सही
                  </p>
                  <p className="text-xl font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
                    {selectedLog.correct}
                  </p>
                  <p className="text-[10px] font-semibold text-emerald-600/80 dark:text-emerald-300/75">
                    Correct
                  </p>
                </div>

                <div className="rounded-xl p-3 bg-rose-500/10 border border-rose-400/30">
                  <p className="text-[11px] font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1">
                    <XCircle className="w-3.5 h-3.5" /> गलत
                  </p>
                  <p className="text-xl font-black text-rose-700 dark:text-rose-300 mt-0.5">
                    {selectedLog.incorrect}
                  </p>
                  <p className="text-[10px] font-semibold text-rose-600/80 dark:text-rose-300/75">
                    Wrong
                  </p>
                </div>

                <div className="rounded-xl p-3 bg-sky-500/10 border border-sky-400/30">
                  <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                    Accuracy
                  </p>
                  <p className="text-xl font-black text-sky-700 dark:text-sky-300 mt-0.5">
                    {selectedLog.accuracy}%
                  </p>
                  <p className="text-[10px] font-semibold text-sky-600/80 dark:text-sky-300/75">
                    Mocks: {selectedLog.mocksCompleted}
                  </p>
                </div>
              </div>

              {/* AI Verdict Line */}
              <div
                className={`p-3.5 rounded-2xl border text-xs sm:text-sm hindi-text flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  selectedLog.verdict === 'weak_alert'
                    ? 'bg-rose-500/12 border-rose-400/40 text-rose-900 dark:text-rose-100'
                    : selectedLog.verdict === 'excellent'
                      ? 'bg-emerald-500/12 border-emerald-400/40 text-emerald-900 dark:text-emerald-100'
                      : 'bg-blue-500/10 border-blue-400/30 text-slate-800 dark:text-sky-100'
                }`}
              >
                <p className="font-medium leading-relaxed">{selectedLog.verdictMessageHi}</p>
                {selectedLog.weakestSubject && selectedLog.weakestSubject.accuracy < 70 && (
                  <Link
                    to={
                      selectedLog.weakestSubject.domain === 'cs'
                        ? `/practice/${selectedLog.weakestSubject.subjectId}?filter=incorrect`
                        : `/bihar-gs/practice/${selectedLog.weakestSubject.subjectId}?status=incorrect`
                    }
                    className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition"
                  >
                    {selectedLog.weakestSubject.shortLabel} सुधारें
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>

              {/* Subject Breakdown */}
              {selectedLog.subjects.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {selectedLog.subjects.map((sub) => (
                    <div
                      key={sub.key}
                      className="p-3 rounded-xl bg-white/75 dark:bg-slate-900/65 border border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2.5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                              sub.domain === 'cs'
                                ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                                : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                            }`}
                          >
                            {sub.domain === 'cs' ? 'CS' : 'GS'}
                          </span>
                          <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                            {sub.shortLabel}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                              sub.verdict === 'strong'
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : sub.verdict === 'moderate'
                                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
                                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                            }`}
                          >
                            {sub.accuracy}%
                          </span>
                        </div>
                        <div className="mt-1 flex items-center gap-2.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                          <span>{sub.total} Qs</span>
                          <span className="text-emerald-600 dark:text-emerald-400">✓ {sub.correct}</span>
                          <span className="text-rose-600 dark:text-rose-400">✗ {sub.incorrect}</span>
                        </div>
                      </div>
                      <Link
                        to={sub.practiceUrl}
                        className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold shrink-0"
                      >
                        Practice
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: MISSION GRID */}
        {activityTab === 'heatmap' && (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span className="font-semibold">
                Day 1 ({overview.startDateKey}) → Exam Day ({overview.examDateKey})
              </span>
              <span className="text-[11px] font-bold text-sky-600 dark:text-sky-300">
                कुल {overview.totalDays} दिन का मिशन कैलेंडर
              </span>
            </div>
            <div className="grid grid-cols-10 sm:grid-cols-12 gap-1.5 p-3 rounded-2xl liquid-inset max-h-64 overflow-y-auto">
              {hundredDayGrid.map((cell) => {
                const bg = cell.isFuture
                  ? 'bg-slate-200/40 dark:bg-white/5 text-slate-400 dark:text-slate-600 border-dashed border-slate-300/60 dark:border-white/10'
                  : cell.intensity === 4
                    ? 'bg-emerald-500 text-white border-emerald-300/50'
                    : cell.intensity === 3
                      ? 'bg-blue-500 text-white border-blue-300/50'
                      : cell.intensity === 2
                        ? 'bg-sky-400/80 text-slate-950 border-sky-300/50'
                        : cell.intensity === 1
                          ? 'bg-sky-200/80 dark:bg-sky-500/30 text-slate-800 dark:text-sky-100 border-sky-300/40'
                          : 'bg-white/60 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 border-slate-200/80 dark:border-white/10';
                return (
                  <button
                    key={cell.dateKey}
                    type="button"
                    onClick={() => {
                      setSelectedDateKey(cell.dateKey);
                      setActivityTab('inspector');
                    }}
                    title={`Day ${cell.dayIndex} (${cell.dateKey}): ${cell.totalAttempts} Qs`}
                    className={`h-8 rounded-lg border text-[10px] font-bold flex items-center justify-center transition hover:scale-105 cursor-pointer ${bg} ${
                      cell.isToday ? 'ring-2 ring-amber-400 ring-offset-1 dark:ring-offset-slate-950' : ''
                    }`}
                  >
                    {cell.dayIndex}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: 14-DAY TREND */}
        {activityTab === 'trend' && (
          <div className="space-y-3 p-4 rounded-2xl liquid-inset">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
              <span>पिछले 14 दिनों के डेली MCQs (Tap any bar)</span>
              <span>लक्ष्य: {overview.dailyMcqTarget} Qs/दिन</span>
            </div>
            <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5 items-end h-40 pt-4">
              {recent14Days.map((day) => {
                const maxVal = Math.max(
                  overview.dailyMcqTarget,
                  ...recent14Days.map((d) => d.totalAttempts),
                  10
                );
                const heightPct =
                  day.totalAttempts > 0 ? Math.max(10, Math.round((day.totalAttempts / maxVal) * 100)) : 4;
                const barColor =
                  day.totalAttempts === 0
                    ? 'bg-slate-300/60 dark:bg-white/10'
                    : day.accuracy >= 75
                      ? 'bg-gradient-to-t from-emerald-600 to-emerald-400'
                      : day.accuracy >= 58
                        ? 'bg-gradient-to-t from-blue-600 to-sky-400'
                        : 'bg-gradient-to-t from-rose-600 to-amber-400';
                return (
                  <button
                    key={day.dateKey}
                    type="button"
                    onClick={() => {
                      setSelectedDateKey(day.dateKey);
                      setActivityTab('inspector');
                    }}
                    title={`${day.displayDate}: ${day.totalAttempts} Qs (${day.accuracy}%)`}
                    className="flex flex-col items-center justify-end h-full gap-1 cursor-pointer"
                  >
                    <div className="w-full flex-1 flex items-end">
                      <div
                        className={`w-full rounded-t-md ${barColor} ${
                          day.isToday ? 'ring-2 ring-amber-400' : ''
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400">
                      {day.dateKey.slice(8)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ===================================================================
          SECTION 4: CLEAN TABBED WORKSPACE (CHECKLIST | RADAR | TODAY FOCUS)
      =================================================================== */}
      <section className="liquid-glass p-5 sm:p-6 space-y-5">
        {/* Top Segmented Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200/70 dark:border-white/10">
          <div className="inline-flex flex-wrap p-1 rounded-2xl liquid-inset gap-1">
            <button
              onClick={() => setWorkspaceTab('checklist')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                workspaceTab === 'checklist'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Study Checklist ({overview.checkedSubjects}/{overview.totalSubjects})
            </button>
            <button
              onClick={() => setWorkspaceTab('radar')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                workspaceTab === 'radar'
                  ? 'bg-gradient-to-r from-rose-600 to-amber-500 text-white shadow-sm'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              <Radar className="w-4 h-4" />
              High-Yield Radar ({blindSpots.length})
            </button>
            <button
              onClick={() => setWorkspaceTab('focus')}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                workspaceTab === 'focus'
                  ? 'bg-gradient-to-r from-violet-600 to-sky-600 text-white shadow-sm'
                  : 'text-slate-700 dark:text-slate-200 hover:bg-white/50 dark:hover:bg-white/10'
              }`}
            >
              <Compass className="w-4 h-4" />
              आज का Focus ({todayFocusAssessments.length})
            </button>
          </div>

          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            AI Satisfied: <strong className="text-emerald-600 dark:text-emerald-400">{overview.satisfiedSubjects}/{overview.totalSubjects}</strong> • Weak: <strong className="text-rose-600 dark:text-rose-400">{overview.weakSubjectsCount}</strong>
          </span>
        </div>

        {/* WORKSPACE TAB A: AI-VERIFIED STUDY CHECKLIST */}
        {workspaceTab === 'checklist' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: `सभी (${subjects.length})` },
                    { id: 'cs', label: `CS (${csSubjects.length})` },
                    { id: 'gs', label: `Bihar GS (${gsSubjects.length})` },
                    {
                      id: 'attention',
                      label: `ध्यान दें (${subjects.filter((s) => s.satisfaction === 'not_satisfied' || s.satisfaction === 'untouched_hot' || s.satisfaction === 'verify_test').length})`,
                    },
                    { id: 'satisfied', label: `Satisfied (${overview.satisfiedSubjects})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setChecklistTab(tab.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                      checklistTab === tab.id
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950 border-transparent'
                        : 'liquid-inset text-slate-700 dark:text-slate-200 hover:border-blue-400/50'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={checklistSearch}
                  onChange={(e) => setChecklistSearch(e.target.value)}
                  placeholder="चैप्टर खोजें (DBMS, 1857...)"
                  className="pl-8 pr-3 py-1.5 rounded-xl liquid-inset text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 w-full sm:w-52"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredChecklist.map((s) => {
                const isExpanded = Boolean(expandedSubjects[s.key]);
                const tier = tierLabel(s.treTier);
                const subCheckedCount = s.subItems.filter((si) => si.checked).length;

                return (
                  <div
                    key={s.key}
                    className="rounded-2xl p-4 liquid-inset space-y-3 transition hover:border-blue-400/50"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() =>
                            toggleChecklistItem({
                              itemId: s.key,
                              domain: s.domain,
                              subjectId: s.subjectId,
                            })
                          }
                          aria-label={`Mark ${s.shortName} as studied`}
                          className={`mt-0.5 w-7 h-7 rounded-xl border-2 flex items-center justify-center shrink-0 transition cursor-pointer ${
                            s.checked
                              ? 'bg-gradient-to-br from-emerald-500 to-teal-500 border-emerald-400 text-white shadow-md shadow-emerald-500/25'
                              : 'bg-white/70 dark:bg-slate-900/60 border-slate-300 dark:border-white/25 hover:border-blue-500 text-transparent'
                          }`}
                          title={s.checked ? 'पढ़ लिया टिक हटाएँ' : 'हाँ, मैंने यह पढ़ लिया — टिक करें'}
                        >
                          <Check className="w-4 h-4 stroke-[3]" />
                        </button>

                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                                s.domain === 'cs'
                                  ? 'bg-blue-600 text-white'
                                  : 'bg-amber-500 text-slate-950'
                              }`}
                            >
                              {s.code}
                            </span>
                            <h3 className="text-sm sm:text-[15px] font-extrabold text-slate-900 dark:text-white">
                              {s.domain === 'gs' ? s.titleHi : s.title}
                            </h3>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${tier.cls}`}>
                              {tier.text} • {s.expectedTreQuestions}
                            </span>
                          </div>

                          <p className="text-xs text-slate-600 dark:text-slate-300 hindi-text">
                            <span className="font-bold text-indigo-600 dark:text-sky-300">AI पूछता है:</span>{' '}
                            {s.aiPromptHi}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 pt-0.5">
                            <span>
                              MCQs: <strong className="text-slate-900 dark:text-white">{s.attempted}</strong>/{s.totalQuestions}
                            </span>
                            <span className="text-emerald-600 dark:text-emerald-400">✓ {s.correct} सही</span>
                            <span className="text-rose-600 dark:text-rose-400">✗ {s.incorrect} गलत</span>
                            <span>
                              Acc: <strong className="text-slate-900 dark:text-white">{s.accuracy}%</strong>
                            </span>
                            <span>
                              TRE PYQ: <strong className="text-amber-700 dark:text-amber-300">{s.trePyqSolved}/{s.trePyqTotal}</strong>
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col sm:items-end gap-2 shrink-0 pl-10 lg:pl-0">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-extrabold border self-start lg:self-end ${satisfactionBadgeClasses(
                            s.satisfaction
                          )}`}
                        >
                          {s.satisfaction === 'satisfied' ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : s.satisfaction === 'not_satisfied' ? (
                            <AlertTriangle className="w-3.5 h-3.5" />
                          ) : s.satisfaction === 'verify_test' ? (
                            <RefreshCw className="w-3.5 h-3.5" />
                          ) : (
                            <Sparkles className="w-3.5 h-3.5" />
                          )}
                          {s.satisfactionBadge}
                        </span>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <Link
                            to={s.practiceUrl}
                            className="px-2.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition"
                          >
                            Practice
                          </Link>
                          <Link
                            to={s.trePyqUrl}
                            className="px-2.5 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-900 dark:text-amber-200 border border-amber-400/40 text-[11px] font-bold inline-flex items-center gap-1 transition"
                          >
                            <Award className="w-3 h-3" />
                            TRE PYQ
                          </Link>
                          <Link
                            to={s.theoryUrl}
                            className="px-2.5 py-1.5 rounded-xl bg-white/75 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-slate-800 dark:text-white border border-slate-300/60 dark:border-white/15 text-[11px] font-bold transition"
                          >
                            Theory
                          </Link>
                          {s.incorrect > 0 && (
                            <Link
                              to={s.weakPracticeUrl}
                              className="px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold transition"
                            >
                              Fix {s.incorrect}
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="pl-10 flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-200/70 dark:border-white/10">
                      <p className="text-[11px] font-medium text-slate-700 dark:text-slate-300 hindi-text">
                        {s.aiVerdictHi}
                      </p>
                      {s.subItems.length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedSubjects((prev) => ({ ...prev, [s.key]: !prev[s.key] }))
                          }
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 dark:text-sky-300 hover:underline cursor-pointer shrink-0"
                        >
                          <span>Sub-Checklist ({subCheckedCount}/{s.subItems.length})</span>
                          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                        </button>
                      )}
                    </div>

                    {isExpanded && s.subItems.length > 0 && (
                      <div className="pl-10 grid grid-cols-1 md:grid-cols-2 gap-2 pt-1">
                        {s.subItems.map((si) => (
                          <div
                            key={si.itemId}
                            className="p-2.5 rounded-xl bg-white/75 dark:bg-slate-900/60 border border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-2"
                          >
                            <button
                              type="button"
                              onClick={() =>
                                toggleChecklistItem({
                                  itemId: si.itemId,
                                  domain: s.domain,
                                  subjectId: s.subjectId,
                                })
                              }
                              className="flex items-center gap-2 min-w-0 flex-1 text-left cursor-pointer"
                            >
                              <span
                                className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
                                  si.checked
                                    ? 'bg-emerald-500 border-emerald-400 text-white'
                                    : 'border-slate-300 dark:border-white/25 text-transparent'
                                }`}
                              >
                                <Check className="w-3 h-3 stroke-[3]" />
                              </span>
                              <div className="min-w-0">
                                <p
                                  className={`text-xs font-semibold truncate ${
                                    si.checked
                                      ? 'line-through text-slate-400 dark:text-slate-500'
                                      : 'text-slate-800 dark:text-slate-100'
                                  }`}
                                >
                                  {si.label}
                                </p>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                                  {si.attempted}/{si.totalQuestions} Qs
                                  {si.attempted > 0 ? ` • ${si.accuracy}% Acc` : ''}
                                </p>
                              </div>
                            </button>
                            <Link
                              to={si.practiceUrl}
                              className="px-2 py-1 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 text-blue-700 dark:text-sky-300 text-[10px] font-bold shrink-0"
                            >
                              Open
                            </Link>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* WORKSPACE TAB B: HIGH-YIELD & BLIND-SPOT RADAR */}
        {workspaceTab === 'radar' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-600 dark:text-slate-300 hindi-text">
                जो हाई-चांस TRE 4.0 चैप्टर (CS या Bihar Special) आपके ध्यान से उतर गए हैं या जिनमें Accuracy गिर रही है:
              </p>
              <div className="inline-flex p-1 rounded-xl liquid-inset text-xs font-bold">
                {(
                  [
                    { id: 'all', label: `सभी (${blindSpots.length})` },
                    { id: 'cs', label: `CS (${blindSpots.filter((b) => b.domain === 'cs').length})` },
                    { id: 'gs', label: `Bihar GS (${blindSpots.filter((b) => b.domain === 'gs').length})` },
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setRadarFilter(t.id)}
                    className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                      radarFilter === t.id
                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredBlindSpots.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {filteredBlindSpots.map((alert) => (
                  <div
                    key={alert.id}
                    className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                      alert.severity === 'critical'
                        ? 'bg-rose-500/10 border-rose-400/40'
                        : alert.severity === 'warning'
                          ? 'bg-amber-500/10 border-amber-400/40'
                          : 'bg-sky-500/10 border-sky-400/40'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                            alert.domain === 'cs'
                              ? 'bg-blue-600 text-white'
                              : 'bg-amber-500 text-slate-950'
                          }`}
                        >
                          {alert.domain === 'cs' ? 'CS • 80M' : 'BIHAR GS • 40M'}
                        </span>
                        <span className="text-[10px] font-extrabold text-slate-700 dark:text-slate-200 px-2 py-0.5 rounded-full bg-white/75 dark:bg-slate-900/60 border border-slate-300/50 dark:border-white/10">
                          {alert.badge}
                        </span>
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-900 dark:text-white hindi-text">
                        {alert.headlineHi}
                      </h3>
                      <p className="text-xs text-slate-700 dark:text-slate-300 hindi-text leading-relaxed">
                        {alert.detailHi}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      <Link
                        to={alert.actionUrl}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold"
                      >
                        {alert.actionLabel}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                      {alert.secondaryLabel && alert.secondaryUrl && (
                        <Link
                          to={alert.secondaryUrl}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/75 dark:bg-white/10 text-slate-800 dark:text-white border border-slate-300/60 dark:border-white/15 text-xs font-bold"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          {alert.secondaryLabel}
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-6 rounded-2xl liquid-inset text-center space-y-1.5">
                <ShieldCheck className="w-8 h-8 text-emerald-500 mx-auto" />
                <p className="text-sm font-bold text-slate-900 dark:text-white">कोई Critical Blind-Spot नहीं!</p>
              </div>
            )}
          </div>
        )}

        {/* WORKSPACE TAB C: TODAY'S SUBJECT FOCUS PICKER */}
        {workspaceTab === 'focus' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-slate-600 dark:text-slate-300 hindi-text">
                आज आप जिन विषयों पर फोकस करना चाहते हैं उन्हें चुनें — टेस्ट देते ही यहाँ लाइव प्रोग्रेस दिखेगा:
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={applyAiAutoPlanToday}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  AI Auto-Plan
                </button>
                <button
                  onClick={() => setShowFocusPicker((p) => !p)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl liquid-inset text-slate-800 dark:text-white text-xs font-bold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  {showFocusPicker ? 'Done' : 'विषय चुनें'}
                </button>
              </div>
            </div>

            {showFocusPicker && (
              <div className="p-3.5 rounded-2xl liquid-inset space-y-3">
                <p className="text-[11px] font-bold text-blue-700 dark:text-sky-300">Computer Science (14)</p>
                <div className="flex flex-wrap gap-1.5">
                  {csSubjects.map((s) => {
                    const selected = todayFocusKeys.includes(s.key);
                    return (
                      <button
                        key={s.key}
                        onClick={() => toggleTodayFocusSubject(s.key)}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                          selected
                            ? 'bg-blue-600 text-white border-blue-400'
                            : 'bg-white/75 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-slate-300/60 dark:border-white/10'
                        }`}
                      >
                        {selected ? '✓ ' : '+ '}
                        {s.shortName}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300">Bihar Special &amp; GS (12)</p>
                <div className="flex flex-wrap gap-1.5">
                  {gsSubjects.map((s) => {
                    const selected = todayFocusKeys.includes(s.key);
                    return (
                      <button
                        key={s.key}
                        onClick={() => toggleTodayFocusSubject(s.key)}
                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border transition cursor-pointer ${
                          selected
                            ? 'bg-amber-500 text-slate-950 border-amber-300'
                            : 'bg-white/75 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-slate-300/60 dark:border-white/10'
                        }`}
                      >
                        {selected ? '✓ ' : '+ '}
                        {s.shortName}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {todayFocusAssessments.map((s) => {
                const todaySub = todayLog.subjects.find((x) => x.key === s.key);
                const solvedToday = todaySub?.total || 0;
                const targetForSub = s.domain === 'cs' ? 20 : 15;
                const subPct = Math.min(100, Math.round((solvedToday / targetForSub) * 100));
                return (
                  <div
                    key={s.key}
                    className="p-3.5 rounded-2xl liquid-inset flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-extrabold ${
                            s.domain === 'cs'
                              ? 'bg-blue-500/15 text-blue-700 dark:text-sky-300'
                              : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {s.code}
                        </span>
                        <p className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white truncate">
                          {s.domain === 'gs' ? s.titleHi : s.shortName}
                        </p>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 h-2 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              subPct >= 100
                                ? 'bg-emerald-500'
                                : s.domain === 'cs'
                                  ? 'bg-blue-500'
                                  : 'bg-amber-500'
                            }`}
                            style={{ width: `${Math.max(solvedToday > 0 ? 8 : 0, subPct)}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 shrink-0">
                          आज {solvedToday}/{targetForSub} Qs
                        </span>
                      </div>
                    </div>

                    <Link
                      to={s.practiceUrl}
                      className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold hover:opacity-90 transition"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      Start
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
        </div>
      </div>
    </div>
  );
};
