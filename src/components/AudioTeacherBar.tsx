import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Crosshair,
  Gauge,
  GraduationCap,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sliders,
  Square,
  Volume2,
} from 'lucide-react';
import type { HindiTeacherAudioController } from '../hooks/useHindiTeacherAudio';

const SPEED_PRESETS = [0.75, 0.9, 1.0, 1.15, 1.25, 1.5, 1.75, 2.0];

interface AudioTeacherBarProps {
  audio: HindiTeacherAudioController;
  chapterTitle: string;
}

export const AudioTeacherBar: React.FC<AudioTeacherBarProps> = ({ audio, chapterTitle }) => {
  const [settingsOpen, setSettingsOpen] = useState(false);

  if (!audio.isVisible) return null;

  const total = audio.segments.length;
  const current = Math.max(0, audio.activeIndex) + 1;
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;

  return (
    <div
      className="fixed inset-x-2 sm:inset-x-4 lg:left-72 lg:right-6 bottom-[74px] lg:bottom-4 z-40 max-w-4xl mx-auto"
      role="region"
      aria-label="AI Hindi Teacher Audio Player"
    >
      <div className="rounded-2xl bg-[#0F1E3D]/98 dark:bg-slate-900/98 text-white border border-amber-400/40 shadow-2xl shadow-slate-950/50 backdrop-blur-md overflow-hidden">
        {/* Live Progress Hairline */}
        <div className="h-1 w-full bg-white/15">
          <div
            className="h-full bg-gradient-to-r from-yellow-400 via-amber-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Main Compact Player Controls */}
        <div className="px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          {/* Left: Teacher Status & Active Spoken Line Caption */}
          <div className="flex items-center gap-2.5 min-w-0 flex-1">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                audio.isPlaying
                  ? 'bg-yellow-400 text-slate-950 animate-pulse'
                  : 'bg-white/15 text-yellow-300'
              }`}
            >
              <Volume2 className="w-5 h-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[11px] text-amber-200 font-bold">
                <span className="truncate">
                  {audio.teacherStyle ? 'शिक्षक मोड (Teacher Explain)' : 'सीधा पाठ (Direct Read)'} · {chapterTitle}
                </span>
                <span className="shrink-0 px-1.5 py-0.5 rounded bg-white/15 text-white font-mono text-[10px]">
                  {current}/{total}
                </span>
              </div>
              <p className="text-xs text-yellow-200/95 truncate hindi-text mt-0.5">
                {audio.activeSegment?.rawText || 'सुनने के लिए Play दबाएँ...'}
              </p>
            </div>
          </div>

          {/* Right: Touch-friendly Transport + Speed + Settings */}
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={audio.prevLine}
              disabled={audio.activeIndex <= 0}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 cursor-pointer"
              title="पिछली लाइन (Previous Line)"
              aria-label="Previous line"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={audio.togglePlayPause}
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold shadow-md cursor-pointer"
              title={audio.isPlaying ? 'रोकें (Pause)' : 'जारी रखें (Play)'}
              aria-label={audio.isPlaying ? 'Pause audio' : 'Play audio'}
            >
              {audio.isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={audio.nextLine}
              disabled={audio.activeIndex >= total - 1}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 cursor-pointer"
              title="अगली लाइन (Next Line)"
              aria-label="Next line"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            {/* Quick Speed Cycle Pill */}
            <button
              type="button"
              onClick={() => {
                const idx = SPEED_PRESETS.findIndex((s) => Math.abs(s - audio.rate) < 0.03);
                const next = SPEED_PRESETS[(idx + 1) % SPEED_PRESETS.length];
                audio.setRate(next);
              }}
              className="min-h-[36px] px-2.5 rounded-xl bg-amber-500/25 hover:bg-amber-500/40 border border-amber-400/40 text-yellow-200 text-xs font-extrabold font-mono cursor-pointer"
              title="आवाज़ की गति बदलें (Tap to cycle speed)"
            >
              {audio.rate.toFixed(2).replace(/\.00$/, '.0')}x
            </button>

            <button
              type="button"
              onClick={audio.scrollToActiveLine}
              className="hidden sm:flex w-9 h-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
              title="पीली हाइलाइट लाइन पर जाएँ (Locate Active Line)"
              aria-label="Locate highlighted line"
            >
              <Crosshair className="w-4 h-4 text-yellow-300" />
            </button>

            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              className={`min-h-[36px] px-2.5 inline-flex items-center gap-1 rounded-xl text-xs font-bold cursor-pointer transition ${
                settingsOpen ? 'bg-blue-600 text-white' : 'bg-white/10 hover:bg-white/20 text-slate-100'
              }`}
              title="आवाज़, गति और शिक्षक सेटिंग्स"
              aria-expanded={settingsOpen}
            >
              <Sliders className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Voice</span>
              {settingsOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={audio.stop}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-red-500/20 hover:bg-red-600 text-red-200 hover:text-white cursor-pointer"
              title="बंद करें (Stop)"
              aria-label="Stop audio"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          </div>
        </div>

        {/* Expandable Speed Slider, Teacher Style, Voice Selector & Auto-Scroll Panel */}
        {settingsOpen && (
          <div className="px-3.5 sm:px-4 py-3 bg-slate-950/60 border-t border-white/10 space-y-3 text-xs">
            {/* Speed Control Row: Presets + Fine Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-200 flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5" /> बोलने की गति (Speed): {audio.rate.toFixed(2)}x
                </span>
                <div className="flex items-center gap-1.5">
                  <input
                    type="range"
                    min={0.6}
                    max={2.0}
                    step={0.05}
                    value={audio.rate}
                    onChange={(e) => audio.setRate(parseFloat(e.target.value))}
                    className="w-28 sm:w-40 accent-yellow-400 cursor-pointer"
                    aria-label="Speech speed slider"
                  />
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {SPEED_PRESETS.map((sp) => (
                  <button
                    key={sp}
                    type="button"
                    onClick={() => audio.setRate(sp)}
                    className={`min-h-[32px] px-2.5 rounded-lg font-mono font-bold text-[11px] cursor-pointer transition ${
                      Math.abs(audio.rate - sp) < 0.03
                        ? 'bg-yellow-400 text-slate-950'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {sp}x
                  </button>
                ))}
              </div>
            </div>

            {/* Voice Picker + Teacher Style + Auto-Scroll */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
              <div className="space-y-1 min-w-0">
                <label className="text-[11px] font-bold text-slate-300 block">
                  हिंदी शिक्षक की आवाज़ (Natural Hindi Voice)
                </label>
                <select
                  value={audio.selectedVoiceUri}
                  onChange={(e) => audio.setSelectedVoiceUri(e.target.value)}
                  className="w-full min-h-[36px] px-2.5 rounded-xl bg-slate-800 border border-white/15 text-xs font-semibold text-white cursor-pointer truncate"
                >
                  {audio.voices.length === 0 ? (
                    <option value="">Default Hindi (hi-IN)</option>
                  ) : (
                    audio.voices.map((v) => (
                      <option key={v.voice.voiceURI} value={v.voice.voiceURI}>
                        {v.label}
                      </option>
                    ))
                  )}
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2 sm:justify-end pt-1">
                <button
                  type="button"
                  onClick={() => audio.setTeacherStyle(!audio.teacherStyle)}
                  className={`min-h-[36px] px-3 rounded-xl inline-flex items-center gap-1.5 font-bold cursor-pointer transition ${
                    audio.teacherStyle
                      ? 'bg-emerald-500/25 border border-emerald-400/50 text-emerald-200'
                      : 'bg-white/10 border border-white/15 text-slate-300'
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  शिक्षक शैली: {audio.teacherStyle ? 'ON' : 'OFF'}
                </button>

                <button
                  type="button"
                  onClick={() => audio.setAutoScroll(!audio.autoScroll)}
                  className={`min-h-[36px] px-3 rounded-xl inline-flex items-center gap-1.5 font-bold cursor-pointer transition ${
                    audio.autoScroll
                      ? 'bg-yellow-400/25 border border-yellow-400/50 text-yellow-200'
                      : 'bg-white/10 border border-white/15 text-slate-300'
                  }`}
                >
                  <Crosshair className="w-3.5 h-3.5" />
                  Auto-Scroll: {audio.autoScroll ? 'ON' : 'OFF'}
                </button>
              </div>
            </div>

            {!audio.hasNaturalHindiVoice && (
              <p className="text-[11px] text-amber-200/85 bg-amber-500/10 border border-amber-400/25 rounded-lg px-2.5 py-1.5">
                💡 सबसे स्वाभाविक इंसानी हिंदी आवाज़ के लिए <strong>Microsoft Edge</strong> (Swara / Madhur Natural) या{' '}
                <strong>Android Chrome</strong> (Google हिन्दी) में खोलें।
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
