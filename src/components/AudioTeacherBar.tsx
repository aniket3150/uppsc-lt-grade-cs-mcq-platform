import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Crosshair,
  Download,
  Gauge,
  GraduationCap,
  KeyRound,
  Loader2,
  Mic,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sliders,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  Waves,
  Zap,
} from 'lucide-react';
import {
  type FreeNeuralVoiceId,
  type HindiTeacherAudioController,
  type StudioTtsProvider,
} from '../hooks/useHindiTeacherAudio';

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

  const isCs = audio.domain === 'cs';
  const activeNeuralMeta =
    audio.availableNeuralVoices.find((v) => v.id === audio.neuralVoiceId) ||
    audio.availableNeuralVoices[0];
  const isStudioReady =
    audio.audioEngine === 'studio' &&
    (Boolean(audio.studioApiKey) || audio.serverStudioProviders.includes(audio.studioProvider));
  const isNeuralMode = audio.audioEngine === 'neural';

  const shortNeuralName = activeNeuralMeta.id.startsWith('kokoro-')
    ? activeNeuralMeta.id === 'kokoro-hm_omega'
      ? 'Kokoro Omega'
      : 'Kokoro Psi'
    : activeNeuralMeta.name.split(' ')[0];

  const engineLabel =
    isNeuralMode && audio.activeRuntimeMode === 'browser' && audio.neuralProgress
      ? `Instant सर मोड (AI ${audio.neuralProgress.percent}% डाउनलोड)`
      : isNeuralMode
        ? `Human Male AI (${shortNeuralName}${audio.studioWarmth ? ' · Warm' : ''})`
        : isStudioReady
          ? `Cloud Male AI (${audio.studioSpeaker.replace(/^(hi|en)-IN-/, '')})`
          : isCs
            ? 'CS Professor (Instant)'
            : audio.genderPref === 'male'
              ? 'Instant सर मोड (Male)'
              : 'शिक्षक मोड';

  const diagAttr = audio.lastAudioStats
    ? `engine=${audio.lastAudioStats.engine};dur=${audio.lastAudioStats.durationSec};peak=${audio.lastAudioStats.peakAmp};rms=${audio.lastAudioStats.rmsAmp};nans=${audio.lastAudioStats.nanCount};ms=${audio.lastAudioStats.synthMs}`
    : `mode=${audio.activeRuntimeMode}`;

  return (
    <div
      className="fixed inset-x-2 sm:inset-x-4 lg:left-72 lg:right-6 bottom-[74px] lg:bottom-4 z-40 max-w-4xl mx-auto"
      role="region"
      aria-label="AI Hindi Teacher Audio Player"
      data-audio-diag={diagAttr}
    >
      <div className="rounded-2xl bg-[#0F1E3D]/98 dark:bg-slate-900/98 text-white border border-amber-400/40 shadow-2xl shadow-slate-950/50 backdrop-blur-md overflow-hidden">
        {/* Live Progress Hairline */}
        <div className="h-1 w-full bg-white/15">
          <div
            className="h-full bg-gradient-to-r from-yellow-400 via-amber-400 to-emerald-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* One-time Free Neural Male Model Download Progress Banner */}
        {isNeuralMode && audio.neuralProgress && audio.neuralProgress.stage !== 'ready' && (
          <div className="px-3 sm:px-4 py-2 bg-emerald-950/85 border-b border-emerald-400/30 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className="font-bold text-emerald-200 flex items-center gap-1.5 min-w-0 truncate">
                <Download className="w-3.5 h-3.5 shrink-0 animate-bounce text-emerald-300" />
                <span className="truncate">{audio.neuralProgress.message}</span>
              </span>
              <div className="flex items-center gap-2 shrink-0">
                <span className="font-mono font-extrabold text-yellow-300">
                  {audio.neuralProgress.percent}%
                </span>
                <button
                  type="button"
                  onClick={() => audio.setAudioEngine('browser')}
                  className="px-2 py-0.5 rounded-md bg-white/15 hover:bg-white/25 text-[10px] font-bold text-white cursor-pointer"
                  title="तुरंत ब्राउज़र वॉइस पर स्विच करें"
                >
                  ⚡ Instant
                </button>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-yellow-300 transition-all duration-200"
                style={{ width: `${Math.max(5, audio.neuralProgress.percent)}%` }}
              />
            </div>
          </div>
        )}

        {/* Explicit 1-Tap Unmute Banner if Browser Autoplay Policy Blocked Audio */}
        {audio.needsTapToUnmute && (
          <div className="px-3 sm:px-4 py-2 bg-amber-500/25 border-b border-amber-400/50 flex items-center justify-between gap-2 text-xs">
            <span className="font-bold text-yellow-100">
              🔊 ब्राउज़र ने ऑडियो रोका है — आवाज़ सुनने के लिए टैप करें:
            </span>
            <button
              type="button"
              onClick={audio.resumeBlockedAudio}
              className="px-3 py-1 rounded-lg bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold cursor-pointer shrink-0"
            >
              ▶ अभी सुनें
            </button>
          </div>
        )}

        {/* Main Compact Player Controls — full-width caption row on mobile so text never truncates tightly */}
        <div className="px-3 sm:px-4 py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          {/* Top/Left: Teacher Status & Active Spoken Line Caption */}
          <div className="flex items-center gap-2.5 min-w-0 w-full sm:flex-1">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                audio.isBuffering
                  ? 'bg-emerald-500 text-slate-950'
                  : audio.isPlaying
                    ? 'bg-yellow-400 text-slate-950 animate-pulse'
                    : 'bg-white/15 text-yellow-300'
              }`}
            >
              {audio.isBuffering ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : isNeuralMode || isStudioReady ? (
                <Mic className="w-4 h-4" />
              ) : (
                <Volume2 className="w-5 h-5" />
              )}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[11px] text-amber-200 font-bold">
                <span className="truncate">
                  {engineLabel} · {chapterTitle}
                </span>
                <span className="shrink-0 px-1.5 py-0.5 rounded bg-white/15 text-white font-mono text-[10px]">
                  {current}/{total}
                </span>
              </div>
              <p className="text-xs text-yellow-200/95 truncate hindi-text mt-0.5">
                {audio.isBuffering
                  ? audio.neuralProgress?.message || 'असली पुरुष AI आवाज़ तैयार हो रही है...'
                  : audio.activeSegment?.rawText || 'सुनने के लिए Play दबाएँ...'}
              </p>
            </div>
          </div>

          {/* Bottom/Right: Touch-friendly Transport + Speed + Voice Settings */}
          <div className="flex items-center justify-between sm:justify-end gap-1 sm:gap-1.5 shrink-0">
            <div className="flex items-center gap-1">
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
            </div>

            <div className="flex items-center gap-1">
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
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer"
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
                title="असली पुरुष AI वॉइस, स्पीड और सेटिंग्स"
                aria-expanded={settingsOpen}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Voice</span>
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
        </div>

        {/* Expandable 3-Mode Voice Engine, Speed Slider & Flow Panel */}
        {settingsOpen && (
          <div className="px-3.5 sm:px-4 py-3 bg-slate-950/80 border-t border-white/10 space-y-3 text-xs max-h-[60vh] overflow-y-auto">
            {/* Engine Mode Switcher: Free Human Male AI (Default) | Instant No-Download | Studio Pro API */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap rounded-xl bg-white/10 p-0.5 gap-0.5">
                <button
                  type="button"
                  onClick={() => audio.setAudioEngine('neural')}
                  className={`min-h-[34px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition ${
                    audio.audioEngine === 'neural'
                      ? 'bg-emerald-400 text-slate-950 shadow-xs'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <Mic className="w-3.5 h-3.5" /> Free Human Male AI
                </button>
                <button
                  type="button"
                  onClick={() => audio.setAudioEngine('browser')}
                  className={`min-h-[34px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition ${
                    audio.audioEngine === 'browser'
                      ? 'bg-yellow-400 text-slate-950 shadow-xs'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <Zap className="w-3.5 h-3.5" /> Instant (No Download)
                </button>
                <button
                  type="button"
                  onClick={() => audio.setAudioEngine('studio')}
                  className={`min-h-[34px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1 cursor-pointer transition ${
                    audio.audioEngine === 'studio'
                      ? 'bg-blue-400 text-slate-950 shadow-xs'
                      : 'text-slate-200 hover:text-white'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" /> Free Cloud API
                </button>
              </div>

              {audio.audioEngine === 'browser' && (
                <div className="inline-flex rounded-xl bg-white/10 p-0.5">
                  <button
                    type="button"
                    onClick={() => audio.setGenderPref('male')}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer transition ${
                      audio.genderPref === 'male' ? 'bg-blue-500 text-white' : 'text-slate-300'
                    }`}
                  >
                    ♂ पुरुष (Male)
                  </button>
                  <button
                    type="button"
                    onClick={() => audio.setGenderPref('female')}
                    className={`min-h-[34px] px-3 rounded-lg text-xs font-bold cursor-pointer transition ${
                      audio.genderPref === 'female' ? 'bg-pink-500 text-white' : 'text-slate-300'
                    }`}
                  >
                    ♀ महिला
                  </button>
                </div>
              )}
            </div>

            {/* Speed Control Row: Presets + Fine Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-amber-200 flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5" /> बोलने की गति (Speed): {audio.rate.toFixed(2)}x
                </span>
                <input
                  type="range"
                  min={0.6}
                  max={2.0}
                  step={0.05}
                  value={audio.rate}
                  onChange={(e) => audio.setRate(parseFloat(e.target.value))}
                  className="w-28 sm:w-44 accent-yellow-400 cursor-pointer"
                  aria-label="Speech speed slider"
                />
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

            {/* MODE 1: 100% FREE IN-BROWSER HUMAN MALE AI (CS: Ryan/Alan · Bihar GS: Rohan/Pratham) */}
            {audio.audioEngine === 'neural' && (
              <div className="p-3 rounded-xl bg-emerald-950/45 border border-emerald-400/35 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-[11px] font-bold text-emerald-200 flex items-center gap-1.5">
                    <Mic className="w-3.5 h-3.5" />
                    {isCs
                      ? '100% Free Human Male CS Professor AI (Zero-Jerk · Offline Cached)'
                      : '100% Free Open-Source Indian Male AI (बिना API Key, Offline Cached)'}
                  </label>
                  <div className="flex items-center gap-1.5">
                    {audio.neuralCached ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 text-[10px] font-bold">
                        <CheckCircle2 className="w-3 h-3" /> ऑफलाइन सेव है
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200 text-[10px] font-bold">
                        पहली बार ~{activeNeuralMeta.sizeMb} MB (एक बार ही)
                      </span>
                    )}
                    {audio.neuralCached && (
                      <button
                        type="button"
                        onClick={() => audio.clearNeuralCache()}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/10 hover:bg-red-600 text-[10px] font-bold text-slate-200 cursor-pointer"
                        title="ब्राउज़र कैश से वॉइस मॉडल हटाएँ"
                      >
                        <Trash2 className="w-3 h-3" /> Clear
                      </button>
                    )}
                  </div>
                </div>
                <select
                  value={audio.neuralVoiceId}
                  onChange={(e) => audio.setNeuralVoiceId(e.target.value as FreeNeuralVoiceId)}
                  className="w-full min-h-[36px] px-2.5 rounded-xl bg-slate-900 border border-emerald-400/30 text-xs font-semibold text-white cursor-pointer"
                >
                  {audio.availableNeuralVoices.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-emerald-100/85 leading-relaxed">
                  {isCs ? (
                    <>
                      ✅ <strong>Ryan ★ और Alan (~60MB)</strong> Studio Human Warmth EQ + Dual-Buffer Gapless इंजन के साथ चलते हैं — बिना किसी झटके (zero-jerk) के असली CS प्रोफेसर की तरह पढ़ाते हैं और एक बार डाउनलोड के बाद ऑफलाइन काम करते हैं!
                    </>
                  ) : (
                    <>
                      ✅ <strong>Rohan ★ और Pratham (60MB)</strong> अब Studio Human Warmth EQ + Dual-Buffer Gapless इंजन के साथ चलते हैं — हर लाइन के बीच कोई झटका (jerk) नहीं, और एक बार डाउनलोड के बाद हमेशा ऑफलाइन चलते हैं!
                    </>
                  )}
                </p>
              </div>
            )}

            {/* MODE 3: OPTIONAL STUDIO CLOUD API */}
            {audio.audioEngine === 'studio' && (
              <div className="p-3 rounded-xl bg-blue-950/40 border border-blue-400/30 space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="text-[11px] font-bold text-blue-200 block mb-1">
                      Free-Tier Cloud Male AI Provider
                    </label>
                    <select
                      value={audio.studioProvider}
                      onChange={(e) => audio.setStudioProvider(e.target.value as StudioTtsProvider)}
                      className="w-full min-h-[36px] px-2.5 rounded-xl bg-slate-900 border border-white/15 text-xs font-semibold text-white cursor-pointer"
                    >
                      <option value="azure">
                        Microsoft Azure F0 ★ (5 Lakh Chars/Month FREE · {isCs ? 'PrabhatNeural' : 'MadhurNeural'})
                      </option>
                      <option value="google">
                        Google Cloud Neural2 (10 Lakh Chars/Month FREE · {isCs ? 'Indian EN Male' : 'Male Hindi'})
                      </option>
                      <option value="sarvam">Sarvam AI Bulbul v3 (Free Credits · Native Indian Male)</option>
                      <option value="openai">OpenAI gpt-4o-mini-tts (Expressive Male Professor)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-blue-200 block mb-1">
                      Male Professor Voice
                    </label>
                    <select
                      value={audio.studioSpeaker}
                      onChange={(e) => audio.setStudioSpeaker(e.target.value)}
                      className="w-full min-h-[36px] px-2.5 rounded-xl bg-slate-900 border border-white/15 text-xs font-semibold text-white cursor-pointer"
                    >
                      {audio.studioSpeakersMap[audio.studioProvider].map((sp) => (
                        <option key={sp.id} value={sp.id}>
                          {sp.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {!audio.serverStudioProviders.includes(audio.studioProvider) && (
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-amber-200 flex items-center gap-1">
                      <KeyRound className="w-3.5 h-3.5" />
                      Personal {audio.studioProvider.toUpperCase()} API Key (saved only in your browser · cached in Vercel Blob)
                    </label>
                    <div className="flex gap-1.5">
                      <input
                        type="password"
                        value={audio.studioApiKey}
                        onChange={(e) => audio.setStudioApiKey(e.target.value)}
                        placeholder={
                          audio.studioProvider === 'azure'
                            ? 'Paste free Azure F0 key or key@centralindia (500k chars/mo free)...'
                            : audio.studioProvider === 'google'
                              ? 'Paste free Google Cloud TTS API key (1M chars/mo free)...'
                              : audio.studioProvider === 'sarvam'
                                ? 'Paste free sarvam.ai API key (free credits)...'
                                : `Paste ${audio.studioProvider.toUpperCase()} API key...`
                        }
                        className="flex-1 min-w-0 min-h-[36px] px-3 rounded-xl bg-slate-900 border border-white/20 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-400"
                      />
                      {audio.studioApiKey && (
                        <button
                          type="button"
                          onClick={() => audio.setStudioApiKey('')}
                          className="min-h-[36px] px-2.5 rounded-xl bg-white/10 hover:bg-red-600 text-xs font-bold cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* MODE 2: INSTANT BROWSER VOICE PICKER */}
            {audio.audioEngine === 'browser' && (
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-300 block">
                  {isCs
                    ? 'डिवाइस की CS प्रोफेसर आवाज़ (Indian English / Natural Male Voice)'
                    : 'डिवाइस की हिंदी पुरुष आवाज़ (Device Hindi Male Voice)'}
                </label>
                <select
                  value={audio.selectedVoiceUri}
                  onChange={(e) => audio.setSelectedVoiceUri(e.target.value)}
                  className="w-full min-h-[36px] px-2.5 rounded-xl bg-slate-800 border border-white/15 text-xs font-semibold text-white cursor-pointer truncate"
                >
                  {audio.voices.length === 0 ? (
                    <option value="">{isCs ? 'Default English (en-IN)' : 'Default Hindi (hi-IN)'}</option>
                  ) : (
                    audio.voices.map((v) => (
                      <option key={v.voice.voiceURI} value={v.voice.voiceURI}>
                        {v.label}
                      </option>
                    ))
                  )}
                </select>
              </div>
            )}

            {audio.studioError && (
              <p className="text-[11px] text-amber-200 bg-amber-500/15 border border-amber-400/30 rounded-lg px-2.5 py-1.5">
                {audio.studioError}
              </p>
            )}

            {/* Lecture Style, Studio Warmth EQ, Smooth Flow & Auto-Scroll Toggles */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => audio.setStudioWarmth(!audio.studioWarmth)}
                className={`min-h-[36px] px-3 rounded-xl inline-flex items-center gap-1.5 font-bold cursor-pointer transition ${
                  audio.studioWarmth
                    ? 'bg-amber-400/25 border border-amber-400/60 text-amber-200'
                    : 'bg-white/10 border border-white/15 text-slate-300'
                }`}
                title="Studio Human Warmth EQ — AI की मैटेलिक झनझनाहट हटाकर असली इंसानी आवाज़ जैसी गर्माहट लाता है"
              >
                <Mic className="w-3.5 h-3.5" />
                Human Warmth EQ: {audio.studioWarmth ? 'ON' : 'OFF'}
              </button>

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
                onClick={() => audio.setSmoothFlow(!audio.smoothFlow)}
                className={`min-h-[36px] px-3 rounded-xl inline-flex items-center gap-1.5 font-bold cursor-pointer transition ${
                  audio.smoothFlow
                    ? 'bg-cyan-500/25 border border-cyan-400/50 text-cyan-200'
                    : 'bg-white/10 border border-white/15 text-slate-300'
                }`}
                title={
                  isCs
                    ? 'तकनीकी सिंबल और शॉर्टकट को स्वाभाविक बोलचाल में बदलें'
                    : 'ब्रैकेट के अंग्रेज़ी अनुवाद हटाकर शुद्ध धाराप्रवाह हिंदी बोलें'
                }
              >
                <Waves className="w-4 h-4" />
                सरल प्रवाह (Flow): {audio.smoothFlow ? 'ON' : 'OFF'}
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
        )}
      </div>
    </div>
  );
};
