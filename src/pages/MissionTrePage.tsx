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
} from 'lucide-react';
import { useMission } from '../context/MissionContext';
import type {
  AiCoachResponse,
  AiSatisfactionStatus,
  MissionSubjectAssessment,
} from '../types/mission';

function useLiveMidnightClock() {
  const [clockText, setClockText] = useState('');
  useEffect(() => {
    const update = () => {
      const now = new Date();
      const midnight = new Date(now);
      midnight.setHours(23, 59, 59, 999);
      const diffSec = Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000));
      const h = String(Math.floor(diffSec / 3600)).padStart(2, '0');
      const m = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
      const s = String(diffSec % 60).padStart(2, '0');
      setClockText(`${h}:${m}:${s}`);
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return clockText;
}

const QUICK_AI_PROMPTS = [
  { label: 'आज क्या पढ़ूं?', query: 'आज मुझे क्या पढ़ना चाहिए?' },
  { label: 'Bihar Special क्या छूटा?', query: 'बिहार स्पेशल में क्या छूट रहा है जो TRE 4.0 में आ सकता है?' },
  { label: 'मेरे Weak Chapters', query: 'मेरे सबसे कमजोर chapters और गलत सवाल कौन से हैं?' },
  { label: '100-Day Pace & Score', query: 'मेरा 100-Day selection score और pace कैसा है?' },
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
  } = missionState;

  const liveCountdown = useLiveMidnightClock();

  // Config popover state
  const [showConfigPanel, setShowConfigPanel] = useState(false);
  const [draftStartDate, setDraftStartDate] = useState(config.startDateKey);
  const [draftTotalDays, setDraftTotalDays] = useState(config.totalDays);
  const [draftCsTarget, setDraftCsTarget] = useState(config.dailyCsTarget);
  const [draftGsTarget, setDraftGsTarget] = useState(config.dailyGsTarget);
  const [configSavedBanner, setConfigSavedBanner] = useState(false);

  useEffect(() => {
    setDraftStartDate(config.startDateKey);
    setDraftTotalDays(config.totalDays);
    setDraftCsTarget(config.dailyCsTarget);
    setDraftGsTarget(config.dailyGsTarget);
  }, [config]);

  // Date-wise inspector state
  const [activityTab, setActivityTab] = useState<'inspector' | 'heatmap' | 'trend'>('inspector');
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey);

  // Today's focus picker modal/drawer toggle
  const [showFocusPicker, setShowFocusPicker] = useState(false);

  // AI Coach interactive state
  const [coachInput, setCoachInput] = useState('');
  const [coachQuery, setCoachQuery] = useState('आज मुझे क्या पढ़ना चाहिए?');
  const coachReply: AiCoachResponse = useMemo(
    () => askAiCoach(coachQuery),
    [askAiCoach, coachQuery]
  );

  // Blind-spot filter tab
  const [radarFilter, setRadarFilter] = useState<'all' | 'cs' | 'gs'>('all');

  // Checklist filters & expansion
  const [checklistTab, setChecklistTab] = useState<'all' | 'cs' | 'gs' | 'attention' | 'satisfied'>('all');
  const [checklistSearch, setChecklistSearch] = useState('');
  const [expandedSubjects, setExpandedSubjects] = useState<Record<string, boolean>>({});

  // Date selector pills: Today + up to 12 most recent active dates (deduplicated)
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
    return dailyLogsMap.get(selectedDateKey) || dailyLogsMap.get(todayKey)!;
  }, [dailyLogsMap, selectedDateKey, todayKey]);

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
    await updateMissionConfig({
      startDateKey: draftStartDate || todayKey,
      totalDays: Math.max(15, Math.min(365, Number(draftTotalDays) || 100)),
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
    setCoachQuery(coachInput.trim());
    setCoachInput('');
  };

  // SVG Ring Geometry
  const ringRadius = 50;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset =
    ringCircumference - (overview.overallReadinessPct / 100) * ringCircumference;

  return (
    <div className="liquid-stage p-3 sm:p-5 lg:p-6 space-y-5 sm:space-y-6">
      {/* ===================================================================
          BENTO 1: HERO 100-DAY MISSION COMMAND BAR (LIQUID GLASS)
      =================================================================== */}
      <section className="liquid-hero p-5 sm:p-7 text-white">
        <div className="relative z-10 space-y-6">
          {/* Top Status Pill Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 border border-emerald-300/35 text-emerald-200 text-[11px] font-bold tracking-wide backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                LIVE SYNCED • CS + BIHAR GS
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-sky-100 text-[11px] font-semibold backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                BPSC TRE 4.0 • CLASS 11–12 CS
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-mono text-sky-100">
                <Clock className="w-3.5 h-3.5 text-sky-300" />
                <span>आज शेष: {liveCountdown}</span>
              </div>
              <button
                onClick={() => setShowConfigPanel((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/14 hover:bg-white/22 border border-white/25 text-xs font-bold text-white transition cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Mission Settings</span>
              </button>
            </div>
          </div>

          {configSavedBanner && (
            <div className="px-4 py-2 rounded-2xl bg-emerald-500/25 border border-emerald-300/40 text-emerald-100 text-xs font-semibold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              100-Day Mission सेटिंग्स सेव और Cloud-Sync हो गईं!
            </div>
          )}

          {/* Collapsible Mission Settings Drawer */}
          {showConfigPanel && (
            <form
              onSubmit={handleSaveConfig}
              className="p-4 rounded-2xl bg-slate-950/60 border border-white/20 backdrop-blur-xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end"
            >
              <div>
                <label className="block text-[11px] font-semibold text-sky-200 mb-1">
                  Mission Start Date
                </label>
                <input
                  type="date"
                  value={draftStartDate}
                  onChange={(e) => setDraftStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-semibold focus:outline-none focus:border-sky-400"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-sky-200 mb-1">
                  Sprint Days
                </label>
                <select
                  value={draftTotalDays}
                  onChange={(e) => setDraftTotalDays(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-white/20 text-white text-xs font-semibold focus:outline-none focus:border-sky-400"
                >
                  <option value={60}>60 Days Intensive</option>
                  <option value={90}>90 Days Focus</option>
                  <option value={100}>100 Days TRE 4.0 (Default)</option>
                  <option value={120}>120 Days Complete</option>
                </select>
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
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Main Hero Split: Title & Countdown + Radial Selection Ring */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-baseline gap-3">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight bg-gradient-to-r from-white via-sky-100 to-amber-200 bg-clip-text text-transparent">
                  100-Day Mission: Bihar TRE 4.0
                </h1>
                <span className="px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/40 text-amber-200 text-xs font-extrabold">
                  Day {overview.dayNumber} / {overview.totalDays}
                </span>
              </div>
              <p className="text-sm sm:text-[15px] text-sky-100/85 hindi-text leading-relaxed">
                कंप्यूटर साइंस (80 Marks) + बिहार स्पेशल &amp; GS (40 Marks) — आपका हर टेस्ट, हर सही/गलत सवाल और हर टिक की गई चेकलिस्ट यहाँ लाइव सिंक होती है।{' '}
                <span className="font-bold text-amber-200">
                  {overview.daysRemaining} दिन शेष
                </span>{' '}
                (लक्ष्य तारीख: {overview.targetDateKey})।
              </p>

              {/* Pace Status Pill */}
              <div
                className={`inline-flex items-start sm:items-center gap-2 px-3.5 py-2 rounded-2xl border text-xs font-medium hindi-text ${
                  overview.paceStatus === 'ahead'
                    ? 'bg-emerald-500/20 border-emerald-300/35 text-emerald-100'
                    : overview.paceStatus === 'on_track'
                      ? 'bg-sky-500/20 border-sky-300/35 text-sky-100'
                      : 'bg-amber-500/20 border-amber-300/40 text-amber-100'
                }`}
              >
                <Zap className="w-4 h-4 shrink-0 mt-0.5 sm:mt-0 text-amber-300" />
                <span>{overview.paceMessageHi}</span>
              </div>
            </div>

            {/* Glowing Liquid Readiness Gauge Ring */}
            <div className="flex items-center gap-5 self-start md:self-center shrink-0">
              <div className="relative w-32 h-32 flex items-center justify-center">
                <div className="absolute inset-2 rounded-full bg-sky-400/20 blur-xl" />
                <svg className="w-32 h-32 -rotate-90 relative z-10" viewBox="0 0 120 120">
                  <defs>
                    <linearGradient id="treLiquidRing" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" />
                      <stop offset="55%" stopColor="#818cf8" />
                      <stop offset="100%" stopColor="#34d399" />
                    </linearGradient>
                  </defs>
                  <circle
                    cx="60"
                    cy="60"
                    r={ringRadius}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r={ringRadius}
                    fill="none"
                    stroke="url(#treLiquidRing)"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={ringCircumference}
                    strokeDashoffset={ringDashOffset}
                    className="transition-all duration-700 ease-out"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center">
                  <span className="text-2xl font-black tracking-tight text-white">
                    {overview.overallReadinessPct}%
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-200/90">
                    TRE Ready
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Signature Master Liquid Progress Bar + 100-Day Timeline */}
          <div className="space-y-3 pt-1">
            {/* Bar 1: Selection Readiness Progress */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-sky-100 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-300" />
                  Overall TRE 4.0 Selection Readiness
                </span>
                <span className="text-white">
                  {overview.overallReadinessPct}% • {overview.totalUniqueAttempted.toLocaleString()}/{overview.totalPlatformMcqs.toLocaleString()} MCQs
                </span>
              </div>
              <div className="relative h-4 rounded-full bg-white/12 border border-white/20 p-0.5 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-emerald-400 liquid-sheen-bar transition-all duration-700"
                  style={{ width: `${Math.max(4, overview.overallReadinessPct)}%` }}
                />
                {/* Milestone Ticks */}
                <div className="absolute inset-y-0 left-1/4 w-px bg-white/25 pointer-events-none" />
                <div className="absolute inset-y-0 left-2/4 w-px bg-white/25 pointer-events-none" />
                <div className="absolute inset-y-0 left-3/4 w-px bg-white/25 pointer-events-none" />
              </div>
              <div className="flex justify-between text-[10px] text-sky-200/75 font-semibold px-0.5">
                <span>0% Start</span>
                <span>25% Base</span>
                <span>50% Core</span>
                <span>75% Exam Ready</span>
                <span>100% Selection Lock</span>
              </div>
            </div>

            {/* Bar 2: 100-Day Sprint Clock Progress */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-[11px] font-semibold text-sky-200/85">
                <span>100-Day Countdown Timeline (Day {overview.dayNumber} of {overview.totalDays})</span>
                <span>{overview.timeProgressPct}% समय बीता • {overview.daysRemaining} दिन बाकी</span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400 transition-all duration-500"
                  style={{ width: `${Math.max(2, overview.timeProgressPct)}%` }}
                />
              </div>
            </div>
          </div>

          {/* 4 Frosted Micro-Glass KPI Cards inside Hero */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-1">
            <div className="rounded-2xl p-3.5 bg-white/10 border border-white/15 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px] font-semibold text-sky-200">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5 text-sky-300" /> CS (80 Marks)
                </span>
                <span className="font-extrabold text-white">{overview.csReadinessPct}%</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-sky-400"
                  style={{ width: `${Math.max(3, overview.csReadinessPct)}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] text-sky-100/75">
                {csSubjects.filter((s) => s.satisfaction === 'satisfied').length}/14 AI Satisfied
              </p>
            </div>

            <div className="rounded-2xl p-3.5 bg-white/10 border border-white/15 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px] font-semibold text-amber-200">
                <span className="flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 text-amber-300" /> Bihar GS (40M)
                </span>
                <span className="font-extrabold text-white">{overview.gsReadinessPct}%</span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-amber-400"
                  style={{ width: `${Math.max(3, overview.gsReadinessPct)}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] text-sky-100/75">
                {gsSubjects.filter((s) => s.satisfaction === 'satisfied').length}/12 AI Satisfied
              </p>
            </div>

            <div className="rounded-2xl p-3.5 bg-white/10 border border-white/15 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px] font-semibold text-emerald-200">
                <span className="flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-emerald-300" /> आज का टारगेट
                </span>
                <span className="font-extrabold text-white">
                  {overview.todayTotalAttempts}/{overview.dailyMcqTarget}
                </span>
              </div>
              <div className="mt-2 h-1.5 rounded-full bg-white/15 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-400"
                  style={{ width: `${Math.max(overview.todayTotalAttempts > 0 ? 4 : 0, overview.todayGoalPct)}%` }}
                />
              </div>
              <p className="mt-2 text-[11px] text-sky-100/75">
                {overview.todayCorrect} सही • {overview.todayIncorrect} गलत ({overview.todayAccuracy}%)
              </p>
            </div>

            <div className="rounded-2xl p-3.5 bg-white/10 border border-white/15 backdrop-blur-md">
              <div className="flex items-center justify-between text-[11px] font-semibold text-violet-200">
                <span className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5 text-orange-400" /> Checklist &amp; Streak
                </span>
                <span className="font-extrabold text-white">{overview.currentStreak}d</span>
              </div>
              <div className="mt-2 flex items-center gap-2 text-xs font-bold text-white">
                <span>{overview.checkedSubjects}/{overview.totalSubjects} पढ़े टिक</span>
              </div>
              <p className="mt-1 text-[11px] text-sky-100/75">
                Overall Accuracy: {overview.overallAccuracy}% • {overview.totalMocksCompleted} Mocks
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================
          BENTO 2: DATE-WISE LIVE ACTIVITY INSPECTOR + TODAY'S PLAN & AI COACH
      =================================================================== */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* LEFT (7 COLS): EXACT DATE-BY-DATE SYNCED ACTIVITY INSPECTOR */}
        <section className="xl:col-span-7 liquid-glass p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-sky-600 dark:text-sky-400" />
                Date-Wise Live Test &amp; Accuracy Log
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 hindi-text">
                किस तारीख को कितने प्रश्न किए, कितने सही/गलत हुए और कहाँ कमज़ोर पड़ रहे हैं — सब लाइव सिंक।
              </p>
            </div>

            <div className="inline-flex p-1 rounded-2xl liquid-inset text-xs font-bold">
              {(
                [
                  { id: 'inspector', label: 'तारीख रिपोर्ट' },
                  { id: 'heatmap', label: '100-Day Grid' },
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
              {/* Clickable Date Strip */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                {datePillKeys.map((dk) => {
                  const log = dailyLogsMap.get(dk);
                  const active = dk === selectedDateKey;
                  const hasData = (log?.totalAttempts || 0) > 0;
                  return (
                    <button
                      key={dk}
                      onClick={() => setSelectedDateKey(dk)}
                      className={`shrink-0 px-3 py-2 rounded-2xl border text-left transition cursor-pointer ${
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
                                  : 'bg-rose-400'
                            }`}
                          />
                        )}
                      </div>
                      <div
                        className={`text-[10px] font-semibold mt-0.5 ${
                          active ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {log?.totalAttempts || 0} Qs
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Date Summary Card */}
              <div className="rounded-2xl p-4 liquid-inset space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Selected Date Report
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

                {/* 4 Stat Counters for Selected Date */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div className="rounded-xl p-3 bg-white/70 dark:bg-slate-900/60 border border-slate-200/70 dark:border-white/10">
                    <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                      कुल प्रश्न (Total)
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
                      <CheckCircle2 className="w-3.5 h-3.5" /> सही (Correct)
                    </p>
                    <p className="text-xl font-black text-emerald-700 dark:text-emerald-300 mt-0.5">
                      {selectedLog.correct}
                    </p>
                    <p className="text-[10px] font-semibold text-emerald-600/80 dark:text-emerald-300/75">
                      सही उत्तर
                    </p>
                  </div>

                  <div className="rounded-xl p-3 bg-rose-500/10 border border-rose-400/30">
                    <p className="text-[11px] font-semibold text-rose-700 dark:text-rose-300 flex items-center gap-1">
                      <XCircle className="w-3.5 h-3.5" /> गलत (Wrong)
                    </p>
                    <p className="text-xl font-black text-rose-700 dark:text-rose-300 mt-0.5">
                      {selectedLog.incorrect}
                    </p>
                    <p className="text-[10px] font-semibold text-rose-600/80 dark:text-rose-300/75">
                      सुधार आवश्यक
                    </p>
                  </div>

                  <div className="rounded-xl p-3 bg-sky-500/10 border border-sky-400/30">
                    <p className="text-[11px] font-semibold text-sky-700 dark:text-sky-300">
                      सटीकता (Accuracy)
                    </p>
                    <p className="text-xl font-black text-sky-700 dark:text-sky-300 mt-0.5">
                      {selectedLog.accuracy}%
                    </p>
                    <p className="text-[10px] font-semibold text-sky-600/80 dark:text-sky-300/75">
                      Mocks: {selectedLog.mocksCompleted}
                    </p>
                  </div>
                </div>

                {/* AI Process Verdict Message */}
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

                {/* Subject-by-Subject Breakdown for Selected Date */}
                {selectedLog.subjects.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Subject-Wise Breakdown ({selectedLog.shortDate})
                    </p>
                    <div className="space-y-2">
                      {selectedLog.subjects.map((sub) => (
                        <div
                          key={sub.key}
                          className="p-3 rounded-xl bg-white/75 dark:bg-slate-900/65 border border-slate-200/70 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                                  sub.domain === 'cs'
                                    ? 'bg-blue-500/15 text-blue-700 dark:text-blue-300'
                                    : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                                }`}
                              >
                                {sub.domain === 'cs' ? 'CS' : 'BIHAR GS'}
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
                                {sub.verdict === 'strong'
                                  ? 'Strong ✓'
                                  : sub.verdict === 'moderate'
                                    ? 'Moderate'
                                    : 'Weak Alert ⚠️'}
                              </span>
                            </div>
                            <div className="mt-1.5 flex items-center gap-3 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                              <span>{sub.total} Qs</span>
                              <span className="text-emerald-600 dark:text-emerald-400">
                                {sub.correct} सही
                              </span>
                              <span className="text-rose-600 dark:text-rose-400">
                                {sub.incorrect} गलत
                              </span>
                              <span className="font-extrabold text-slate-900 dark:text-white">
                                {sub.accuracy}%
                              </span>
                            </div>
                            <div className="mt-1.5 h-1.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  sub.verdict === 'strong'
                                    ? 'bg-emerald-500'
                                    : sub.verdict === 'moderate'
                                      ? 'bg-amber-500'
                                      : 'bg-rose-500'
                                }`}
                                style={{ width: `${Math.max(4, sub.accuracy)}%` }}
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <Link
                              to={sub.practiceUrl}
                              className="px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition"
                            >
                              Practice
                            </Link>
                            <Link
                              to={sub.theoryUrl}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-200/80 dark:bg-white/10 hover:bg-slate-300/80 dark:hover:bg-white/20 text-slate-800 dark:text-white text-[11px] font-bold transition"
                            >
                              Theory
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-5 space-y-2.5">
                    <p className="text-xs text-slate-500 dark:text-slate-400 hindi-text">
                      इस तारीख को कोई प्रश्न हल नहीं हुए। आज के लिए CS या Bihar GS प्रैक्टिस शुरू करें:
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      <Link
                        to="/practice/07"
                        className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
                      >
                        CS Practice शुरू करें
                      </Link>
                      <Link
                        to="/bihar-gs/practice/gs-03?mode=only_pyq"
                        className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-bold transition"
                      >
                        Bihar Special PYQ शुरू करें
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: 100-DAY MISSION HEATMAP GRID */}
          {activityTab === 'heatmap' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-300">
                <span className="font-semibold">
                  Day 1 ({overview.startDateKey}) → Day {overview.totalDays} ({overview.targetDateKey})
                </span>
                <div className="flex items-center gap-1.5 text-[10px] font-semibold">
                  <span>Less</span>
                  <span className="w-3 h-3 rounded bg-slate-200 dark:bg-white/10" />
                  <span className="w-3 h-3 rounded bg-sky-300/70 dark:bg-sky-500/40" />
                  <span className="w-3 h-3 rounded bg-blue-500/80" />
                  <span className="w-3 h-3 rounded bg-emerald-500" />
                  <span>Target Hit</span>
                </div>
              </div>
              <div className="grid grid-cols-10 sm:grid-cols-10 gap-1.5 p-3 rounded-2xl liquid-inset">
                {hundredDayGrid.map((cell) => {
                  const bg = cell.isFuture
                    ? 'bg-slate-200/40 dark:bg-white/5 text-slate-400 dark:text-slate-600 border-dashed border-slate-300/60 dark:border-white/10'
                    : cell.intensity === 4
                      ? 'bg-emerald-500 text-white border-emerald-300/50 shadow-sm shadow-emerald-500/30'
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
                      title={`Day ${cell.dayIndex} (${cell.dateKey}): ${cell.totalAttempts} Qs${cell.totalAttempts > 0 ? ` • ${cell.accuracy}% Accuracy` : ''}`}
                      className={`h-8 sm:h-9 rounded-lg border text-[10px] font-bold flex flex-col items-center justify-center transition hover:scale-105 cursor-pointer ${bg} ${
                        cell.isToday ? 'ring-2 ring-amber-400 ring-offset-1 dark:ring-offset-slate-950' : ''
                      }`}
                    >
                      <span>{cell.dayIndex}</span>
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 hindi-text">
                किसी भी दिन के बॉक्स पर टैप करके उस तारीख के सही/गलत सवाल और विषयवार रिपोर्ट देखें।
              </p>
            </div>
          )}

          {/* TAB 3: 14-DAY TREND BAR VIEW */}
          {activityTab === 'trend' && (
            <div className="space-y-3 p-4 rounded-2xl liquid-inset">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                <span>पिछले 14 दिनों का डेली स्कोर (Click any bar to inspect)</span>
                <span>लक्ष्य: {overview.dailyMcqTarget} Qs/दिन</span>
              </div>
              <div className="grid grid-cols-[repeat(14,minmax(0,1fr))] gap-1.5 items-end h-44 pt-4">
                {recent14Days.map((day) => {
                  const maxVal = Math.max(
                    overview.dailyMcqTarget,
                    ...recent14Days.map((d) => d.totalAttempts),
                    10
                  );
                  const heightPct = day.totalAttempts > 0 ? Math.max(10, Math.round((day.totalAttempts / maxVal) * 100)) : 4;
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
                      className="flex flex-col items-center justify-end h-full gap-1 group cursor-pointer"
                    >
                      <span className="text-[9px] font-bold text-slate-500 dark:text-slate-400 opacity-0 group-hover:opacity-100 transition">
                        {day.totalAttempts}
                      </span>
                      <div className="w-full flex-1 flex items-end">
                        <div
                          className={`w-full rounded-t-md transition-all ${barColor} ${
                            day.isToday ? 'ring-2 ring-amber-400' : ''
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 truncate max-w-full">
                        {day.dateKey.slice(8)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </section>

        {/* RIGHT (5 COLS): TODAY'S FOCUS PICKER + PERSONAL AI COACH CONSOLE */}
        <div className="xl:col-span-5 flex flex-col gap-5">
          {/* Card A: Today's Study Subject Picker */}
          <section className="liquid-glass p-5 space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Compass className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  आज क्या पढ़ना है? (Live Focus)
                </h2>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  विषय चुनें — Practice करते ही प्रोग्रेस अपने आप अपडेट होगा
                </p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={applyAiAutoPlanToday}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-[11px] font-bold shadow-sm cursor-pointer"
                  title="AI automatically selects your highest-priority CS + Bihar GS subjects for today"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  AI Plan
                </button>
                <button
                  onClick={() => setShowFocusPicker((p) => !p)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl liquid-inset text-slate-800 dark:text-white text-[11px] font-bold hover:border-blue-400 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  चुनें
                </button>
              </div>
            </div>

            {/* Expandable Subject Picker */}
            {showFocusPicker && (
              <div className="p-3 rounded-2xl liquid-inset space-y-2.5 max-h-56 overflow-y-auto">
                <p className="text-[11px] font-bold text-blue-700 dark:text-sky-300">
                  Computer Science (14 Chapters)
                </p>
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
                            : 'bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-slate-300/60 dark:border-white/10'
                        }`}
                      >
                        {selected ? '✓ ' : '+ '}
                        {s.shortName}
                      </button>
                    );
                  })}
                </div>
                <p className="text-[11px] font-bold text-amber-700 dark:text-amber-300 pt-1">
                  Bihar Special &amp; GS (12 Subjects)
                </p>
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
                            : 'bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-200 border-slate-300/60 dark:border-white/10'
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

            {/* Selected Today's Focus Cards with Live Synced Today Counts */}
            <div className="space-y-2">
              {todayFocusAssessments.map((s) => {
                const todaySub = todayLog.subjects.find((x) => x.key === s.key);
                const solvedToday = todaySub?.total || 0;
                const targetForSub = s.domain === 'cs' ? 20 : 15;
                const subPct = Math.min(100, Math.round((solvedToday / targetForSub) * 100));
                return (
                  <div
                    key={s.key}
                    className="p-3 rounded-2xl liquid-inset flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold ${
                            s.domain === 'cs'
                              ? 'bg-blue-500/15 text-blue-700 dark:text-sky-300'
                              : 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                          }`}
                        >
                          {s.code}
                        </span>
                        <p className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                          {s.domain === 'gs' ? s.titleHi : s.shortName}
                        </p>
                      </div>
                      <div className="mt-1.5 flex items-center gap-2">
                        <div className="flex-1 h-1.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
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
                        <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 shrink-0">
                          आज {solvedToday}/{targetForSub}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={s.practiceUrl}
                      className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-[11px] font-bold hover:opacity-90 transition"
                    >
                      <PlayCircle className="w-3.5 h-3.5" />
                      Start
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Card B: Personal AI Mentor Console */}
          <section className="liquid-glass p-5 space-y-3.5 flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                  <Brain className="w-5 h-5 text-violet-600 dark:text-violet-400" />
                  Personal TRE 4.0 AI Mentor
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-violet-500/15 border border-violet-400/35 text-violet-700 dark:text-violet-300 text-[10px] font-extrabold">
                  100% Real Data
                </span>
              </div>

              {/* Quick Ask Pills */}
              <div className="flex flex-wrap gap-1.5">
                {QUICK_AI_PROMPTS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setCoachQuery(p.query)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition cursor-pointer ${
                      coachQuery === p.query
                        ? 'bg-violet-600 text-white border-violet-400 shadow-sm'
                        : 'liquid-inset text-slate-700 dark:text-slate-200 hover:border-violet-400/60'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              {/* AI Coach Output Bubble */}
              <div
                className={`p-4 rounded-2xl border space-y-2.5 ${
                  coachReply.tone === 'warning'
                    ? 'bg-rose-500/10 border-rose-400/35'
                    : coachReply.tone === 'positive'
                      ? 'bg-emerald-500/10 border-emerald-400/35'
                      : 'bg-indigo-500/10 border-indigo-400/35'
                }`}
              >
                <div className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-violet-600 dark:text-violet-300 shrink-0 mt-0.5" />
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white leading-snug">
                    {coachReply.headline}
                  </h3>
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200 hindi-text leading-relaxed">
                  {coachReply.summaryHi}
                </p>
                <ul className="space-y-1.5 pt-0.5">
                  {coachReply.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="text-[11px] text-slate-700 dark:text-slate-200 hindi-text leading-snug pl-2 border-l-2 border-violet-400/60"
                    >
                      {b}
                    </li>
                  ))}
                </ul>
                {coachReply.actions.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1.5">
                    {coachReply.actions.map((act) => (
                      <Link
                        key={act.label}
                        to={act.url}
                        className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-bold transition ${
                          act.variant === 'primary'
                            ? 'bg-violet-600 hover:bg-violet-700 text-white shadow-sm'
                            : 'bg-white/80 dark:bg-white/10 hover:bg-white dark:hover:bg-white/20 text-slate-800 dark:text-white border border-slate-300/60 dark:border-white/15'
                        }`}
                      >
                        {act.label}
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Interactive Ask Bar */}
            <form onSubmit={handleCoachSubmit} className="flex items-center gap-2 pt-1">
              <input
                type="text"
                value={coachInput}
                onChange={(e) => setCoachInput(e.target.value)}
                placeholder="पूछें: DBMS, आधुनिक बिहार, weak, 100 day..."
                className="flex-1 px-3.5 py-2 rounded-xl liquid-inset text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-violet-500"
              />
              <button
                type="submit"
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                aria-label="Ask AI Mentor"
              >
                <Send className="w-3.5 h-3.5" />
                Ask
              </button>
            </form>
          </section>
        </div>
      </div>

      {/* ===================================================================
          BENTO 3: AI BLIND-SPOT RADAR (FORGOTTEN TRE TOPICS + WEAKNESS ALERTS)
      =================================================================== */}
      <section className="liquid-glass p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Radar className="w-5 h-5 text-rose-500" />
              AI Blind-Spot Radar — क्या छूट रहा है / कहाँ Weak हो रहे हैं
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 hindi-text">
              अगर बिहार स्पेशल या CS का कोई ज़रूरी TRE 4.0 चैप्टर आपके ध्यान से उतर गया है या Accuracy गिर रही है, AI यहाँ तुरंत अलर्ट देता है।
            </p>
          </div>

          <div className="inline-flex p-1 rounded-2xl liquid-inset text-xs font-bold">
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
                className={`px-3 py-1.5 rounded-xl transition cursor-pointer ${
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
            {filteredBlindSpots.slice(0, 6).map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-2xl border flex flex-col justify-between gap-3 transition hover:-translate-y-0.5 ${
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
                    <span className="text-[10px] font-extrabold text-slate-700 dark:text-slate-200 px-2 py-0.5 rounded-full bg-white/70 dark:bg-slate-900/60 border border-slate-300/50 dark:border-white/10">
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
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 text-xs font-bold hover:opacity-90 transition"
                  >
                    {alert.actionLabel}
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  {alert.secondaryLabel && alert.secondaryUrl && (
                    <Link
                      to={alert.secondaryUrl}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/75 dark:bg-white/10 text-slate-800 dark:text-white border border-slate-300/60 dark:border-white/15 text-xs font-bold hover:bg-white dark:hover:bg-white/20 transition"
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
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              कोई Critical Blind-Spot नहीं मिला!
            </p>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              आपका इस सेक्शन का कवर बढ़िया है — अब Full Mock Tests देकर टाइम मैनेजमेंट पक्का करें।
            </p>
          </div>
        )}
      </section>

      {/* ===================================================================
          BENTO 4: COMPLETE INTERACTIVE AI-VERIFIED STUDY CHECKLIST (26 SUBJECTS)
      =================================================================== */}
      <section className="liquid-glass p-5 sm:p-6 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              AI-Verified TRE 4.0 Syllabus Checklist (CS 14 + Bihar GS 12)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 hindi-text">
              पढ़े हुए चैप्टर पर टिक करें — AI आपके असली टेस्ट Accuracy से क्रॉस-चेक करके बताएगा कि तैयारी से संतुष्ट है या Revision चाहिए!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={checklistSearch}
                onChange={(e) => setChecklistSearch(e.target.value)}
                placeholder="चैप्टर खोजें (DBMS, 1857...)"
                className="pl-8 pr-3 py-1.5 rounded-xl liquid-inset text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 w-52"
              />
            </div>
          </div>
        </div>

        {/* Checklist Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: `सभी विषय (${subjects.length})` },
              { id: 'cs', label: `Computer Science (${csSubjects.length})` },
              { id: 'gs', label: `Bihar Special & GS (${gsSubjects.length})` },
              {
                id: 'attention',
                label: `ध्यान दें (${subjects.filter((s) => s.satisfaction === 'not_satisfied' || s.satisfaction === 'untouched_hot' || s.satisfaction === 'verify_test').length})`,
              },
              { id: 'satisfied', label: `AI Satisfied (${overview.satisfiedSubjects})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setChecklistTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                checklistTab === tab.id
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-400 shadow-sm'
                  : 'liquid-inset text-slate-700 dark:text-slate-200 hover:border-blue-400/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Subject Checklist Rows */}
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
                  {/* Left: Interactive Liquid Checkbox + Subject Info & AI Question */}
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

                      {/* AI Prompt Question */}
                      <p className="text-xs text-slate-600 dark:text-slate-300 hindi-text">
                        <span className="font-bold text-indigo-600 dark:text-sky-300">AI पूछता है:</span>{' '}
                        {s.aiPromptHi}
                      </p>

                      {/* Live Synced Test Stats Strip */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300 pt-0.5">
                        <span>
                          MCQs: <strong className="text-slate-900 dark:text-white">{s.attempted}</strong>/{s.totalQuestions}
                        </span>
                        <span className="text-emerald-600 dark:text-emerald-400">✓ {s.correct} सही</span>
                        <span className="text-rose-600 dark:text-rose-400">✗ {s.incorrect} गलत</span>
                        <span>
                          Accuracy: <strong className="text-slate-900 dark:text-white">{s.accuracy}%</strong>
                        </span>
                        <span>
                          Theory: <strong className="text-slate-900 dark:text-white">{s.theoryPct}%</strong>
                        </span>
                        <span>
                          TRE PYQ: <strong className="text-amber-700 dark:text-amber-300">{s.trePyqSolved}/{s.trePyqTotal}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: AI Satisfaction Status Pill + Quick Action Launchers */}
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

                {/* AI Verdict Line + Subtopic Expand Toggle */}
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
                      <span>
                        Sub-Checklist ({subCheckedCount}/{s.subItems.length})
                      </span>
                      {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                    </button>
                  )}
                </div>

                {/* Expandable Sub-Topics Interactive Checklist */}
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
      </section>
    </div>
  );
};
