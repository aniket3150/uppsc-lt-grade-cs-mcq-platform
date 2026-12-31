import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  PlayCircle,
  ClipboardCheck,
  BarChart3,
  RotateCcw,
  Search,
  Settings,
  Sun,
  Moon,
  Flame,
  Target,
  Menu,
  X,
  GraduationCap,
  Cloud,
  CloudOff,
  RefreshCw,
  Layers,
  Brain,
  Trophy,
  BookOpenCheck,
  PanelLeftClose,
  PanelLeftOpen,
  EyeOff,
  Eye,
  Landmark,
  FileCheck2,
  ScrollText,
  TrendingUp,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/chapters', label: 'Chapters', icon: BookOpen },
  { to: '/practice', label: 'Practice Mode', icon: PlayCircle },
  { to: '/exam', label: 'Mock Exam', icon: ClipboardCheck },
  { to: '/revision', label: 'Smart Revision', icon: RotateCcw },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/search', label: 'Search & Exams', icon: Search },
  { to: '/settings', label: 'Backup & QA', icon: Settings },
];

const TRE_NAV_ITEMS = [
  { to: '/theory', label: 'Complete Theory / Notes', icon: BookOpenCheck },
  { to: '/advanced-bank', label: 'Advanced Bank (200/Ch)', icon: Layers },
  { to: '/ai-prep', label: 'AI Prep Assistant', icon: Brain },
  { to: '/tre-mock', label: 'TRE 4.0 Mocks', icon: Trophy },
];

const BIHAR_GS_NAV_ITEMS = [
  { to: '/bihar-gs', label: 'Bihar GS Hub (12 Subj)', icon: Landmark, end: true },
  { to: '/bihar-gs/progress', label: 'Bihar GS Progress', icon: TrendingUp, end: false },
  { to: '/bihar-gs/practice', label: 'PYQ & MCQ Practice', icon: ScrollText, end: false },
  { to: '/bihar-gs/mock', label: 'TRE / AEDO GS Mocks', icon: FileCheck2, end: false },
];

const MOBILE_BOTTOM_NAV = [
  { to: '/', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/chapters', label: 'Chapters', icon: BookOpen, end: false },
  { to: '/practice', label: 'Practice', icon: PlayCircle, end: false },
  { to: '/bihar-gs', label: 'Bihar GS', icon: Landmark, end: false },
  { to: '/exam', label: 'Mocks', icon: ClipboardCheck, end: false },
];

const TABLET_QUICK_NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/mission-tre', label: 'Mission AI', end: false },
  { to: '/chapters', label: 'CS Bank', end: false },
  { to: '/theory', label: 'CS Theory', end: false },
  { to: '/bihar-gs', label: 'Bihar GS', end: true },
  { to: '/bihar-gs/progress', label: 'GS Prog', end: false },
];

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { settings, updateTheme, globalStats, cloudSyncStatus, syncNow } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarHidden, setSidebarHidden] = useState<boolean>(() => {
    try {
      return localStorage.getItem('csprep_sidebar_hidden') === '1';
    } catch {
      return false;
    }
  });
  const [mobileBarHidden, setMobileBarHidden] = useState<boolean>(() => {
    try {
      return localStorage.getItem('csprep_mobile_bar_hidden') === '1';
    } catch {
      return false;
    }
  });
  const location = useLocation();

  const toggleDesktopSidebar = () => {
    setSidebarHidden((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('csprep_sidebar_hidden', next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const toggleMobileBar = () => {
    setMobileBarHidden((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('csprep_mobile_bar_hidden', next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  // Hide chrome during active full-screen exam runner
  const isExamActive =
    location.pathname.startsWith('/exam/run/') ||
    location.pathname.startsWith('/tre-mock/run/') ||
    location.pathname.startsWith('/bihar-gs/mock/run/');
  if (isExamActive) {
    return <div className="min-h-screen bg-slate-50 dark:bg-slate-950">{children}</div>;
  }

  const goalPct = Math.min(100, Math.round((globalStats.todayAttempts / settings.dailyGoal) * 100));

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Desktop Sidebar (collapsible for distraction-free reading) */}
      {!sidebarHidden && (
        <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#0F1E3D] text-slate-100 border-r border-slate-800/70 z-30">
          {/* Brand + Hide Sidebar Button */}
          <div className="flex items-center justify-between gap-2 px-4 py-5 border-b border-white/10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-900/40 shrink-0">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="min-w-0">
                <h1 className="text-base font-bold tracking-tight text-white truncate">CS Prep Pro</h1>
                <p className="text-[11px] text-blue-200/80 truncate">UPPSC LT Grade CS</p>
              </div>
            </div>
            <button
              onClick={toggleDesktopSidebar}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-blue-100 transition cursor-pointer shrink-0"
              title="Hide Sidebar (Focus Reading Mode)"
              aria-label="Hide sidebar"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <NavLink
            to="/mission-tre"
            className={({ isActive }) =>
              `mb-2 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold border transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-600 text-white border-sky-300/60 shadow-lg shadow-indigo-950/60'
                  : 'bg-gradient-to-r from-sky-500/15 via-indigo-500/15 to-violet-500/15 text-sky-100 border-sky-400/30 hover:border-sky-300/60 hover:from-sky-500/25 hover:to-violet-500/25'
              }`
            }
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Sparkles className="w-[18px] h-[18px] text-amber-300 shrink-0" />
              <span className="truncate">Mission TRE 4.0</span>
            </span>
            <span className="px-1.5 py-0.5 rounded-md bg-emerald-400/25 text-emerald-200 text-[9px] font-extrabold tracking-wider shrink-0">
              LIVE
            </span>
          </NavLink>

          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-900/40'
                    : 'text-slate-300 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              <Icon className="w-[18px] h-[18px] shrink-0" />
              <span>{label}</span>
            </NavLink>
          ))}

          <div className="pt-3 mt-3 border-t border-white/10">
            <p className="px-3.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-300/80">
              Bihar TRE 4.0 CS Prep
            </p>
            {TRE_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/40'
                      : 'text-slate-300 hover:bg-white/8 hover:text-white'
                  }`
                }
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="truncate">{label}</span>
              </NavLink>
            ))}
          </div>

          <div className="pt-3 mt-3 border-t border-white/10">
            <p className="px-3.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300/90">
              Bihar Special &amp; GS (TRE + AEDO)
            </p>
            {BIHAR_GS_NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-amber-600 text-white shadow-md shadow-amber-950/40'
                      : 'text-slate-300 hover:bg-white/8 hover:text-white'
                  }`
                }
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                <span className="truncate">{label}</span>
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Daily Goal & Streak Widget */}
        <div className="p-4 m-3 rounded-xl bg-white/6 border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-blue-200 font-medium">
              <Target className="w-3.5 h-3.5 text-blue-400" /> Daily Goal
            </span>
            <span className="font-semibold text-white">
              {globalStats.todayAttempts}/{settings.dailyGoal}
            </span>
          </div>
          <div className="h-2 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${goalPct}%` }}
            />
          </div>
          {(globalStats.todayAdvAttempts > 0 || globalStats.todayGsAttempts > 0) && (
            <div className="flex items-center justify-between text-[10px] text-blue-200/80 font-medium">
              <span>PDF: {globalStats.todayPdfAttempts}</span>
              <span>AI Bank: {globalStats.todayAdvAttempts}</span>
              <span>Bihar GS: {globalStats.todayGsAttempts}</span>
            </div>
          )}
          <div className="flex items-center justify-between pt-1 text-xs">
            <span className="flex items-center gap-1.5 text-orange-300 font-medium">
              <Flame className="w-3.5 h-3.5 text-orange-400" />
              {globalStats.currentStreak} day streak
            </span>
            <button
              onClick={() => updateTheme(settings.theme === 'dark' ? 'light' : 'dark')}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition"
              title={`Switch to ${settings.theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              {settings.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
          <button
            onClick={() => syncNow()}
            className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white/8 hover:bg-white/15 text-[11px] font-medium transition cursor-pointer"
            title="Click to sync progress across devices"
          >
            <span className="flex items-center gap-1.5">
              {cloudSyncStatus === 'synced' ? (
                <Cloud className="w-3.5 h-3.5 text-emerald-400" />
              ) : cloudSyncStatus === 'syncing' ? (
                <RefreshCw className="w-3.5 h-3.5 text-blue-300 animate-spin" />
              ) : (
                <CloudOff className="w-3.5 h-3.5 text-slate-400" />
              )}
              {cloudSyncStatus === 'synced'
                ? 'Cloud Synced'
                : cloudSyncStatus === 'syncing'
                  ? 'Syncing...'
                  : cloudSyncStatus === 'error'
                    ? 'Sync Retry'
                    : 'Local Storage'}
            </span>
            <span className="text-blue-200/80">Sync</span>
          </button>
        </div>
      </aside>
      )}

      {/* Floating Show Sidebar Button (Desktop only when hidden) */}
      {sidebarHidden && (
        <button
          onClick={toggleDesktopSidebar}
          className="hidden lg:inline-flex fixed top-3 left-3 z-40 items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0F1E3D]/95 hover:bg-blue-700 text-white text-xs font-bold shadow-lg border border-white/15 backdrop-blur-md transition cursor-pointer"
          title="Show Sidebar"
          aria-label="Show sidebar"
        >
          <PanelLeftOpen className="w-4 h-4" />
          <span>Menu</span>
        </button>
      )}

      {/* Main Content Area */}
      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-200 ${sidebarHidden ? 'lg:pl-0' : 'lg:pl-64'}`}>
        {/* Mobile & Tablet Top Bar */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between gap-2 px-3 sm:px-5 py-2.5 bg-[#0F1E3D] text-white shadow-sm">
          <div className="flex items-center gap-2 min-w-0 shrink-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 shrink-0 cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <GraduationCap className="w-5 h-5 text-blue-400 shrink-0" />
              <span className="font-bold text-sm truncate md:hidden">CS Prep Pro</span>
            </div>
          </div>

          {/* Tablet (md..lg) inline quick navigation */}
          <nav className="hidden md:flex items-center gap-0.5 lg:gap-1 min-w-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Tablet quick navigation">
            {TABLET_QUICK_NAV.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `px-2 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap ${
                    isActive
                      ? to.startsWith('/bihar-gs')
                        ? 'bg-amber-500 text-slate-950'
                        : to === '/mission-tre'
                          ? 'bg-gradient-to-r from-sky-500 to-violet-500 text-white'
                          : 'bg-blue-600 text-white'
                      : to === '/mission-tre'
                        ? 'text-sky-200 bg-white/8 hover:bg-white/15'
                        : 'text-slate-200 hover:bg-white/12'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={toggleMobileBar}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
              title={mobileBarHidden ? 'Show bottom taskbar' : 'Hide bottom taskbar'}
              aria-label={mobileBarHidden ? 'Show bottom taskbar' : 'Hide bottom taskbar'}
            >
              {mobileBarHidden ? <Eye className="w-4 h-4 text-emerald-300" /> : <EyeOff className="w-4 h-4 text-slate-200" />}
            </button>
            <button
              onClick={() => syncNow()}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
              title="Sync progress across devices"
              aria-label="Sync progress"
            >
              {cloudSyncStatus === 'synced' ? (
                <Cloud className="w-4 h-4 text-emerald-400" />
              ) : cloudSyncStatus === 'syncing' ? (
                <RefreshCw className="w-4 h-4 text-blue-300 animate-spin" />
              ) : (
                <CloudOff className="w-4 h-4 text-slate-300" />
              )}
            </button>
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 h-9 rounded-full bg-orange-500/20 text-orange-300 text-xs font-semibold">
              <Flame className="w-3.5 h-3.5" /> {globalStats.currentStreak}
            </span>
            <button
              onClick={() => updateTheme(settings.theme === 'dark' ? 'light' : 'dark')}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
              aria-label="Toggle theme"
            >
              {settings.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs" onClick={() => setMobileMenuOpen(false)} />
            <div className="relative w-72 max-w-[80vw] bg-[#0F1E3D] text-white h-full flex flex-col shadow-2xl z-10">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-6 h-6 text-blue-400" />
                  <div>
                    <p className="font-bold text-sm">CS Prep Pro</p>
                    <p className="text-[11px] text-blue-200/80">
                      {globalStats.totalQuestions.toLocaleString()} Solved MCQs
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
                <NavLink
                  to="/mission-tre"
                  onClick={() => setMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `mb-2 flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-sm font-bold border transition ${
                      isActive
                        ? 'bg-gradient-to-r from-sky-500 via-indigo-500 to-violet-600 text-white border-sky-300/60'
                        : 'bg-gradient-to-r from-sky-500/15 to-violet-500/15 text-sky-100 border-sky-400/30 hover:bg-white/10'
                    }`
                  }
                >
                  <span className="flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Mission TRE 4.0</span>
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-400/25 text-emerald-200 text-[9px] font-extrabold">
                    LIVE
                  </span>
                </NavLink>

                {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    end={to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                        isActive ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-white/10'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4" />
                    <span>{label}</span>
                  </NavLink>
                ))}
                <div className="pt-3 mt-3 border-t border-white/10">
                  <p className="px-3.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-blue-300/80">
                    Bihar TRE 4.0 CS Prep
                  </p>
                  {TRE_NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                          isActive ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:bg-white/10'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{label}</span>
                    </NavLink>
                  ))}
                </div>
                <div className="pt-3 mt-3 border-t border-white/10">
                  <p className="px-3.5 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-300/90">
                    Bihar Special &amp; GS (TRE + AEDO)
                  </p>
                  {BIHAR_GS_NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                    <NavLink
                      key={to}
                      to={to}
                      end={end}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                          isActive ? 'bg-amber-600 text-white' : 'text-slate-300 hover:bg-white/10'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{label}</span>
                    </NavLink>
                  ))}
                </div>
              </nav>
            </div>
          </div>
        )}

        {/* Page Main */}
        <main
          className={`flex-1 w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-5 ${
            mobileBarHidden ? 'pb-8' : 'pb-24'
          } lg:pb-8 min-w-0`}
        >
          {children}
        </main>

        {/* Mobile & Tablet Sticky Bottom Navigation (collapsible for distraction-free reading) */}
        {!mobileBarHidden && (
          <nav
            className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-1.5 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] flex items-center justify-around shadow-lg"
            aria-label="Mobile bottom navigation"
          >
            {MOBILE_BOTTOM_NAV.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-0.5 min-w-[56px] min-h-[48px] px-2 py-1 rounded-xl text-[11px] font-semibold transition ${
                    isActive
                      ? to.startsWith('/bihar-gs')
                        ? 'text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50'
                        : 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/50'
                      : 'text-slate-500 dark:text-slate-400'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{label}</span>
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
};
