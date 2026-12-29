import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BiharGsTheoryChapter } from '../types/biharGs';
import type { TheoryChapterData } from '../types/theory';
import {
  buildChapterLectureScript,
  rankHindiTeacherVoices,
  type LectureSegment,
  type RankedVoice,
  type VoiceGenderPref,
} from '../utils/hindiTeacherSpeech';
import { buildCsChapterLectureScript, rankCsTeacherVoices } from '../utils/csTeacherSpeech';
import {
  cancelPendingNeuralWork,
  clearNeuralVoiceCache,
  FREE_NEURAL_CS_MALE_VOICES,
  FREE_NEURAL_MALE_VOICES,
  isNeuralVoiceCached,
  isNeuralVoiceLoadedInMemory,
  synthesizeFreeNeuralHindiWav,
  warmupNeuralVoice,
  type FreeNeuralVoiceId,
  type FreeNeuralVoiceMeta,
  type NeuralAudioStats,
  type NeuralDownloadProgress,
} from '../utils/freeNeuralHindiTts';

export {
  FREE_NEURAL_CS_MALE_VOICES,
  FREE_NEURAL_MALE_VOICES,
  type FreeNeuralVoiceId,
  type FreeNeuralVoiceMeta,
  type NeuralAudioStats,
  type NeuralDownloadProgress,
};

export type AudioDomain = 'gs' | 'cs';
export type AudioEngineMode = 'neural' | 'browser' | 'studio';
export type StudioTtsProvider = 'azure' | 'sarvam' | 'google' | 'openai';

const SPEED_STORAGE_KEY = 'csprep_gs_audio_speed';
const TEACHER_MODE_KEY = 'csprep_gs_audio_teacher_mode';
const SMOOTH_FLOW_KEY = 'csprep_gs_audio_smooth_flow';
const STUDIO_WARMTH_KEY = 'csprep_audio_studio_warmth';
const GENDER_PREF_KEY = 'csprep_gs_audio_gender';
const ENGINE_KEY = 'csprep_gs_audio_engine_v3';
const STUDIO_PROVIDER_KEY = 'csprep_gs_studio_provider';
const STUDIO_API_KEY_STORAGE = 'csprep_gs_studio_api_key';

function domainKey(domain: AudioDomain, base: string): string {
  return domain === 'cs' ? `csprep_cs_${base}` : `csprep_gs_${base}`;
}

export const STUDIO_MALE_SPEAKERS: Record<StudioTtsProvider, Array<{ id: string; label: string }>> = {
  azure: [
    { id: 'hi-IN-MadhurNeural', label: 'MadhurNeural ★ (Best Human Male Hindi · 500k Free/mo)' },
    { id: 'hi-IN-KunalNeural', label: 'KunalNeural (Friendly Conversational Male Hindi)' },
    { id: 'hi-IN-RehaanNeural', label: 'RehaanNeural (Warm Expressive Male Hindi)' },
    { id: 'hi-IN-ArjunNeural', label: 'ArjunNeural (Clear Authoritative Male Hindi)' },
  ],
  sarvam: [
    { id: 'shubh', label: 'Shubh ★ (Natural Indian Male Hindi · Free Credits)' },
    { id: 'aditya', label: 'Aditya (Clear Male Professor Hindi)' },
    { id: 'dev', label: 'Dev (Deep Calm Male Hindi)' },
    { id: 'ratan', label: 'Ratan (Warm Narrator Male Hindi)' },
    { id: 'amit', label: 'Amit (Conversational Male Hindi)' },
  ],
  google: [
    { id: 'hi-IN-Neural2-B', label: 'Neural2-B ★ (Indian Male Hindi · 1M Free/mo)' },
    { id: 'hi-IN-Neural2-C', label: 'Neural2-C (Deep Male Hindi · 1M Free/mo)' },
  ],
  openai: [
    { id: 'ash', label: 'Ash ★ (Warm Expressive Male Teacher)' },
    { id: 'onyx', label: 'Onyx (Deep Authoritative Male)' },
    { id: 'echo', label: 'Echo (Smooth Flowing Male)' },
  ],
};

export const STUDIO_CS_MALE_SPEAKERS: Record<StudioTtsProvider, Array<{ id: string; label: string }>> = {
  azure: [
    { id: 'en-IN-PrabhatNeural', label: 'PrabhatNeural ★ (Indian Male CS Professor · 500k Free/mo)' },
    { id: 'en-IN-AaravNeural', label: 'AaravNeural (Warm Indian Male English/Hinglish)' },
    { id: 'hi-IN-MadhurNeural', label: 'MadhurNeural (Indian Male Hindi/Hinglish)' },
  ],
  google: [
    { id: 'en-IN-Neural2-B', label: 'en-IN-Neural2-B ★ (Indian Male CS Professor · 1M Free/mo)' },
    { id: 'en-IN-Neural2-C', label: 'en-IN-Neural2-C (Deep Indian Male · 1M Free/mo)' },
    { id: 'hi-IN-Neural2-B', label: 'hi-IN-Neural2-B (Indian Male Hindi)' },
  ],
  sarvam: STUDIO_MALE_SPEAKERS.sarvam,
  openai: STUDIO_MALE_SPEAKERS.openai,
};

export interface HindiTeacherAudioController {
  domain: AudioDomain;
  supported: boolean;
  segments: LectureSegment[];
  activeIndex: number;
  activeSegId: string | null;
  activeSectionId: string | null;
  activeSegment: LectureSegment | null;
  isPlaying: boolean;
  isPaused: boolean;
  isBuffering: boolean;
  needsTapToUnmute: boolean;
  isVisible: boolean;
  rate: number;
  teacherStyle: boolean;
  smoothFlow: boolean;
  studioWarmth: boolean;
  autoScroll: boolean;
  genderPref: VoiceGenderPref;
  audioEngine: AudioEngineMode;
  activeRuntimeMode: 'neural' | 'browser' | 'studio';
  neuralVoiceId: FreeNeuralVoiceId;
  availableNeuralVoices: FreeNeuralVoiceMeta[];
  neuralProgress: NeuralDownloadProgress | null;
  neuralCached: boolean;
  lastAudioStats: NeuralAudioStats | null;
  studioProvider: StudioTtsProvider;
  studioSpeaker: string;
  studioSpeakersMap: Record<StudioTtsProvider, Array<{ id: string; label: string }>>;
  studioApiKey: string;
  serverStudioProviders: StudioTtsProvider[];
  studioError: string | null;
  voices: RankedVoice[];
  selectedVoiceUri: string;
  hasNativeMaleHindiVoice: boolean;
  hasNaturalHindiVoice: boolean;
  setRate: (nextRate: number) => void;
  setTeacherStyle: (val: boolean) => void;
  setSmoothFlow: (val: boolean) => void;
  setStudioWarmth: (val: boolean) => void;
  setAutoScroll: (val: boolean) => void;
  setGenderPref: (pref: VoiceGenderPref) => void;
  setAudioEngine: (engine: AudioEngineMode) => void;
  setNeuralVoiceId: (voiceId: FreeNeuralVoiceId) => void;
  clearNeuralCache: () => Promise<void>;
  setStudioProvider: (provider: StudioTtsProvider) => void;
  setStudioSpeaker: (speaker: string) => void;
  setStudioApiKey: (key: string) => void;
  setSelectedVoiceUri: (uri: string) => void;
  playFromIndex: (index: number) => void;
  playSection: (sectionId: string) => void;
  playSegmentById: (segId: string) => void;
  resumeBlockedAudio: () => void;
  togglePlayPause: () => void;
  nextLine: () => void;
  prevLine: () => void;
  stop: () => void;
  scrollToActiveLine: () => void;
}

const BROWSER_PREQUEUE = 3;
const STUDIO_PREFETCH = 3;
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function safeGet(key: string, fallback: string): string {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, val: string): void {
  try {
    localStorage.setItem(key, val);
  } catch {
    // ignore
  }
}

interface StudioAudioRig {
  ctx: AudioContext;
  lowShelf: BiquadFilterNode;
  presencePeak: BiquadFilterNode;
  deHarshShelf: BiquadFilterNode;
  connectedEls: WeakSet<HTMLAudioElement>;
}

/**
 * Shared Studio Warmth Web Audio API Mastering Chain:
 * Routes ping-pong HTMLAudioElements (with preservesPitch = true!) through:
 *  High-Pass (80 Hz) -> Warm Male Chest Shelf (185 Hz, +2.6 dB) ->
 *  Vocal Clarity Presence (2500 Hz, +1.4 dB) -> De-Metallic Shelf (5600 Hz, -3.2 dB) ->
 *  Broadcast DynamicsCompressor -> Speakers!
 * Result: Warm, smooth, studio-microphone human teacher tone with ZERO chipmunk speed distortion.
 */
function createStudioRig(): StudioAudioRig | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    const ctx = new Ctor();
    const highPass = ctx.createBiquadFilter();
    highPass.type = 'highpass';
    highPass.frequency.value = 80;

    const lowShelf = ctx.createBiquadFilter();
    lowShelf.type = 'lowshelf';
    lowShelf.frequency.value = 185;
    lowShelf.gain.value = 2.6;

    const presencePeak = ctx.createBiquadFilter();
    presencePeak.type = 'peaking';
    presencePeak.frequency.value = 2500;
    presencePeak.Q.value = 1.05;
    presencePeak.gain.value = 1.4;

    const deHarshShelf = ctx.createBiquadFilter();
    deHarshShelf.type = 'highshelf';
    deHarshShelf.frequency.value = 5600;
    deHarshShelf.gain.value = -3.2;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 16;
    compressor.ratio.value = 2.4;
    compressor.attack.value = 0.008;
    compressor.release.value = 0.14;

    highPass.connect(lowShelf);
    lowShelf.connect(presencePeak);
    presencePeak.connect(deHarshShelf);
    deHarshShelf.connect(compressor);
    compressor.connect(ctx.destination);

    // Attach entry point on lowShelf's upstream (highPass)
    (ctx as unknown as { __csprepInput?: AudioNode }).__csprepInput = highPass;

    return {
      ctx,
      lowShelf,
      presencePeak,
      deHarshShelf,
      connectedEls: new WeakSet<HTMLAudioElement>(),
    };
  } catch {
    return null;
  }
}

function applyStudioWarmthTuning(rig: StudioAudioRig | null, enabled: boolean): void {
  if (!rig) return;
  try {
    const t = rig.ctx.currentTime;
    rig.lowShelf.gain.setTargetAtTime(enabled ? 2.6 : 0, t, 0.03);
    rig.presencePeak.gain.setTargetAtTime(enabled ? 1.4 : 0, t, 0.03);
    rig.deHarshShelf.gain.setTargetAtTime(enabled ? -3.2 : 0, t, 0.03);
  } catch {
    // ignore
  }
}

export interface UseTeacherAudioOptions {
  domain: AudioDomain;
  contentKey: string | undefined;
  segments: LectureSegment[];
  onEnsureSectionExpanded?: (sectionId: string) => void;
}

export function useTeacherAudio({
  domain,
  contentKey,
  segments,
  onEnsureSectionExpanded,
}: UseTeacherAudioOptions): HindiTeacherAudioController {
  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';
  const audioSupported = typeof window !== 'undefined' && typeof Audio !== 'undefined';
  const supported = speechSupported || audioSupported;

  const availableNeuralVoices =
    domain === 'cs' ? FREE_NEURAL_CS_MALE_VOICES : FREE_NEURAL_MALE_VOICES;
  const defaultNeuralVoice: FreeNeuralVoiceId =
    domain === 'cs' ? 'en_US-ryan-medium' : 'hi_IN-rohan-medium';
  const studioSpeakersMap = domain === 'cs' ? STUDIO_CS_MALE_SPEAKERS : STUDIO_MALE_SPEAKERS;

  const neuralVoiceStorageKey = domainKey(domain, 'neural_voice_v3');
  const voiceUriStorageKey = domainKey(domain, 'audio_voice_uri');
  const studioSpeakerStorageKey = domainKey(domain, 'studio_speaker');

  const [genderPref, setGenderPrefState] = useState<VoiceGenderPref>(() => {
    const saved = safeGet(GENDER_PREF_KEY, 'male');
    return saved === 'female' || saved === 'all' ? saved : 'male';
  });
  const [rawVoices, setRawVoices] = useState<SpeechSynthesisVoice[]>([]);
  const voices = useMemo(
    () =>
      domain === 'cs'
        ? rankCsTeacherVoices(rawVoices, genderPref)
        : rankHindiTeacherVoices(rawVoices, genderPref),
    [domain, rawVoices, genderPref]
  );

  const [selectedVoiceUri, setSelectedVoiceUriState] = useState<string>(() =>
    safeGet(voiceUriStorageKey, '')
  );
  const [rate, setRateState] = useState<number>(() => {
    const saved = parseFloat(safeGet(SPEED_STORAGE_KEY, '1'));
    return Number.isFinite(saved) && saved >= 0.6 && saved <= 2.0 ? saved : 1.0;
  });
  const [teacherStyle, setTeacherStyleState] = useState<boolean>(
    () => safeGet(TEACHER_MODE_KEY, '1') !== '0'
  );
  const [smoothFlow, setSmoothFlowState] = useState<boolean>(
    () => safeGet(SMOOTH_FLOW_KEY, '1') !== '0'
  );
  const [studioWarmth, setStudioWarmthState] = useState<boolean>(
    () => safeGet(STUDIO_WARMTH_KEY, '1') !== '0'
  );
  const [autoScroll, setAutoScroll] = useState<boolean>(true);

  const [neuralVoiceId, setNeuralVoiceIdState] = useState<FreeNeuralVoiceId>(() => {
    const saved = safeGet(neuralVoiceStorageKey, defaultNeuralVoice) as FreeNeuralVoiceId;
    return availableNeuralVoices.some((v) => v.id === saved) ? saved : defaultNeuralVoice;
  });
  const [neuralProgress, setNeuralProgress] = useState<NeuralDownloadProgress | null>(null);
  const [neuralCached, setNeuralCached] = useState<boolean>(false);
  const [lastAudioStats, setLastAudioStats] = useState<NeuralAudioStats | null>(null);

  const [serverStudioProviders, setServerStudioProviders] = useState<StudioTtsProvider[]>([]);
  const [studioProvider, setStudioProviderState] = useState<StudioTtsProvider>(() => {
    const saved = safeGet(STUDIO_PROVIDER_KEY, 'azure');
    return saved === 'sarvam' || saved === 'google' || saved === 'openai' ? saved : 'azure';
  });
  const [studioSpeaker, setStudioSpeakerState] = useState<string>(() => {
    const fallbackSpk = studioSpeakersMap[studioProvider]?.[0]?.id || studioSpeakersMap.azure[0].id;
    const saved = safeGet(studioSpeakerStorageKey, fallbackSpk);
    return saved || fallbackSpk;
  });
  const [studioApiKey, setStudioApiKeyState] = useState<string>(() =>
    safeGet(STUDIO_API_KEY_STORAGE, '')
  );

  const [audioEngine, setAudioEngineState] = useState<AudioEngineMode>(() => {
    const saved = safeGet(ENGINE_KEY, 'neural');
    return saved === 'browser' || saved === 'studio' ? saved : 'neural';
  });
  const [activeRuntimeMode, setActiveRuntimeMode] = useState<'neural' | 'browser' | 'studio'>(
    'neural'
  );
  const [studioError, setStudioError] = useState<string | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [needsTapToUnmute, setNeedsTapToUnmute] = useState<boolean>(false);

  // Dual Ping-Pong HTMLAudioElement slots for ZERO-JERK seamless sentence transitions!
  const audioPoolRef = useRef<[HTMLAudioElement | null, HTMLAudioElement | null]>([null, null]);
  const activeSlotRef = useRef<0 | 1>(0);
  const preloadedNextUrlRef = useRef<{ slot: 0 | 1; url: string } | null>(null);
  const studioRigRef = useRef<StudioAudioRig | null>(null);
  const breathTimerRef = useRef<number | null>(null);
  const browserKeepAliveRef = useRef<number | null>(null);

  const playbackGenRef = useRef<number>(0);
  const queuedUpToRef = useRef<number>(-1);
  const queuedUtterancesRef = useRef<Set<SpeechSynthesisUtterance>>(new Set());
  const blobCacheRef = useRef<Map<string, { url: string; stats?: NeuralAudioStats }>>(new Map());
  const inflightFetchRef = useRef<
    Map<string, Promise<{ url: string; stats?: NeuralAudioStats }>>
  >(new Map());
  const hotSwapPendingRef = useRef<boolean>(false);

  const segmentsRef = useRef(segments);
  const rateRef = useRef(rate);
  const teacherStyleRef = useRef(teacherStyle);
  const smoothFlowRef = useRef(smoothFlow);
  const studioWarmthRef = useRef(studioWarmth);
  const autoScrollRef = useRef(autoScroll);
  const genderPrefRef = useRef(genderPref);
  const voicesRef = useRef(voices);
  const selectedVoiceUriRef = useRef(selectedVoiceUri);
  const audioEngineRef = useRef(audioEngine);
  const neuralVoiceIdRef = useRef(neuralVoiceId);
  const neuralCachedRef = useRef(neuralCached);
  const studioProviderRef = useRef(studioProvider);
  const studioSpeakerRef = useRef(studioSpeaker);
  const studioApiKeyRef = useRef(studioApiKey);
  const serverProvidersRef = useRef(serverStudioProviders);
  const activeIndexRef = useRef(activeIndex);
  const isPlayingRef = useRef(isPlaying);
  const onExpandRef = useRef(onEnsureSectionExpanded);

  useEffect(() => { segmentsRef.current = segments; }, [segments]);
  useEffect(() => { rateRef.current = rate; }, [rate]);
  useEffect(() => { teacherStyleRef.current = teacherStyle; }, [teacherStyle]);
  useEffect(() => { smoothFlowRef.current = smoothFlow; }, [smoothFlow]);
  useEffect(() => {
    studioWarmthRef.current = studioWarmth;
    applyStudioWarmthTuning(studioRigRef.current, studioWarmth);
  }, [studioWarmth]);
  useEffect(() => { autoScrollRef.current = autoScroll; }, [autoScroll]);
  useEffect(() => { genderPrefRef.current = genderPref; }, [genderPref]);
  useEffect(() => { voicesRef.current = voices; }, [voices]);
  useEffect(() => { selectedVoiceUriRef.current = selectedVoiceUri; }, [selectedVoiceUri]);
  useEffect(() => { audioEngineRef.current = audioEngine; }, [audioEngine]);
  useEffect(() => { neuralVoiceIdRef.current = neuralVoiceId; }, [neuralVoiceId]);
  useEffect(() => { neuralCachedRef.current = neuralCached; }, [neuralCached]);
  useEffect(() => { studioProviderRef.current = studioProvider; }, [studioProvider]);
  useEffect(() => { studioSpeakerRef.current = studioSpeaker; }, [studioSpeaker]);
  useEffect(() => { studioApiKeyRef.current = studioApiKey; }, [studioApiKey]);
  useEffect(() => { serverProvidersRef.current = serverStudioProviders; }, [serverStudioProviders]);
  useEffect(() => { activeIndexRef.current = activeIndex; }, [activeIndex]);
  useEffect(() => { isPlayingRef.current = isPlaying; }, [isPlaying]);
  useEffect(() => { onExpandRef.current = onEnsureSectionExpanded; }, [onEnsureSectionExpanded]);

  const ensureAudioPool = useCallback((): [HTMLAudioElement, HTMLAudioElement] | null => {
    if (!audioSupported) return null;
    if (!audioPoolRef.current[0]) {
      const a = new Audio();
      a.preload = 'auto';
      audioPoolRef.current[0] = a;
    }
    if (!audioPoolRef.current[1]) {
      const b = new Audio();
      b.preload = 'auto';
      audioPoolRef.current[1] = b;
    }
    const pool: [HTMLAudioElement, HTMLAudioElement] = [
      audioPoolRef.current[0]!,
      audioPoolRef.current[1]!,
    ];

    // Wire both ping-pong elements through the warm Studio Mastering Web Audio chain (once!)
    if (!studioRigRef.current) {
      studioRigRef.current = createStudioRig();
      applyStudioWarmthTuning(studioRigRef.current, studioWarmthRef.current);
    }
    const rig = studioRigRef.current;
    if (rig) {
      const inputNode = (rig.ctx as unknown as { __csprepInput?: AudioNode }).__csprepInput;
      if (inputNode) {
        for (const el of pool) {
          if (!rig.connectedEls.has(el)) {
            try {
              const srcNode = rig.ctx.createMediaElementSource(el);
              srcNode.connect(inputNode);
              rig.connectedEls.add(el);
            } catch {
              // Fall back to direct audio element output if already connected or restricted
            }
          }
        }
      }
      if (rig.ctx.state === 'suspended') {
        rig.ctx.resume().catch(() => undefined);
      }
    }
    return pool;
  }, [audioSupported]);

  // Check offline cache status of active free neural voice
  useEffect(() => {
    let active = true;
    isNeuralVoiceCached(neuralVoiceId).then((cached) => {
      if (active) {
        setNeuralCached(cached);
        neuralCachedRef.current = cached;
      }
    });
    return () => { active = false; };
  }, [neuralVoiceId]);

  // Discover optional server-configured Free Cloud TTS providers
  useEffect(() => {
    let active = true;
    fetch('/api/tts')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { serverConfigured?: boolean; availableProviders?: StudioTtsProvider[] } | null) => {
        if (!active || !data) return;
        const provs = data.availableProviders || [];
        setServerStudioProviders(provs);
        if (provs.length > 0 && !safeGet(ENGINE_KEY, '')) {
          setAudioEngineState('studio');
          setStudioProviderState(provs[0]);
          setStudioSpeakerState(studioSpeakersMap[provs[0]][0].id);
        }
      })
      .catch(() => {
        // Local dev without serverless API
      });
    return () => { active = false; };
  }, [studioSpeakersMap]);

  // Load browser voices & handle async voiceschanged
  useEffect(() => {
    if (!speechSupported) return;
    const loadVoices = () => {
      const raw = window.speechSynthesis.getVoices();
      if (!raw || raw.length === 0) return;
      setRawVoices(raw);
    };
    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);
    const t1 = window.setTimeout(loadVoices, 300);
    const t2 = window.setTimeout(loadVoices, 1200);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [speechSupported]);

  useEffect(() => {
    if (voices.length === 0) return;
    if (!selectedVoiceUri || !voices.some((v) => v.voice.voiceURI === selectedVoiceUri)) {
      setSelectedVoiceUriState(voices[0].voice.voiceURI);
    }
  }, [voices, selectedVoiceUri]);

  // Prime BOTH ping-pong audio elements & AudioContext synchronously on user tap (ONLY on user jump, NEVER between sentences!)
  const unlockMobileAudio = useCallback(() => {
    const pool = ensureAudioPool();
    if (!pool) return;
    for (const el of pool) {
      try {
        if (el.src && el.src !== SILENT_WAV_DATA_URI) continue;
        el.onended = null;
        el.onerror = null;
        el.src = SILENT_WAV_DATA_URI;
        el.muted = true;
        const p = el.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            if (el.src === SILENT_WAV_DATA_URI) el.pause();
            el.muted = false;
          }).catch(() => {
            el.muted = false;
          });
        } else {
          el.muted = false;
        }
      } catch {
        // ignore
      }
    }
  }, [ensureAudioPool]);

  const clearTimers = useCallback(() => {
    if (breathTimerRef.current !== null) {
      window.clearTimeout(breathTimerRef.current);
      breathTimerRef.current = null;
    }
    if (browserKeepAliveRef.current !== null) {
      window.clearInterval(browserKeepAliveRef.current);
      browserKeepAliveRef.current = null;
    }
  }, []);

  const stopAllHardware = useCallback(() => {
    clearTimers();
    playbackGenRef.current += 1;
    cancelPendingNeuralWork(playbackGenRef.current);
    inflightFetchRef.current.clear();
    hotSwapPendingRef.current = false;
    preloadedNextUrlRef.current = null;
    queuedUpToRef.current = -1;
    queuedUtterancesRef.current.clear();
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    for (const el of audioPoolRef.current) {
      if (!el) continue;
      try {
        el.onended = null;
        el.onerror = null;
        el.pause();
        el.currentTime = 0;
      } catch {
        // ignore
      }
    }
    setIsBuffering(false);
    setNeedsTapToUnmute(false);
  }, [clearTimers, speechSupported]);

  useEffect(() => {
    stopAllHardware();
    setActiveIndex(-1);
    setIsPlaying(false);
    setIsPaused(false);
    return () => {
      stopAllHardware();
      for (const entry of blobCacheRef.current.values()) {
        try {
          URL.revokeObjectURL(entry.url);
        } catch {
          // ignore
        }
      }
      blobCacheRef.current.clear();
      inflightFetchRef.current.clear();
    };
  }, [contentKey, stopAllHardware]);

  const scrollToSegId = useCallback((segId: string) => {
    window.requestAnimationFrame(() => {
      const el = document.querySelector(`[data-speech-seg="${CSS.escape(segId)}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      }
    });
  }, []);

  const buildUtteranceText = useCallback((seg: LectureSegment): string => {
    const core = smoothFlowRef.current ? seg.smoothSpokenText : seg.spokenText;
    if (teacherStyleRef.current && seg.teacherIntro) {
      return `${seg.teacherIntro} ${core}`;
    }
    return core;
  }, []);

  const activateLineUi = useCallback(
    (index: number, myGen: number) => {
      const seg = segmentsRef.current[index];
      if (!seg) return;
      if (seg.sectionId && onExpandRef.current) {
        onExpandRef.current(seg.sectionId);
      }
      setActiveIndex(index);
      activeIndexRef.current = index;
      setIsPlaying(true);
      isPlayingRef.current = true;
      setIsPaused(false);

      if (autoScrollRef.current) {
        window.setTimeout(() => {
          if (myGen === playbackGenRef.current) scrollToSegId(seg.segId);
        }, 45);
      }
    },
    [scrollToSegId]
  );

  const startNeuralAtRef = useRef<((idx: number, allowWarmupBridge?: boolean) => Promise<void>) | null>(null);

  // === ENGINE 2: ZERO-GAP NATURAL-PITCH BROWSER TEACHER ENGINE (0.1s Instant Start!) ===
  const enqueueBrowserSegment = useCallback(
    (index: number, myGen: number) => {
      if (!speechSupported) return;
      const list = segmentsRef.current;
      if (index < 0 || index >= list.length || myGen !== playbackGenRef.current) return;

      const seg = list[index];
      const text = buildUtteranceText(seg);
      const utt = new SpeechSynthesisUtterance(text);

      const chosenRanked =
        voicesRef.current.find((v) => v.voice.voiceURI === selectedVoiceUriRef.current) ||
        voicesRef.current[0] ||
        null;

      if (chosenRanked) {
        utt.voice = chosenRanked.voice;
        utt.lang = chosenRanked.voice.lang || (domain === 'cs' ? 'en-IN' : 'hi-IN');
      } else {
        utt.lang = domain === 'cs' ? 'en-IN' : 'hi-IN';
      }

      // IMPORTANT HUMANIZER FIX:
      // NEVER crush browser voice pitch down to 0.84 (causes robotic Darth Vader distortion!).
      // Keep natural studio voice pitch (0.97–1.01) so even browser voices sound genuinely human!
      let pitch = 1.0;
      if (chosenRanked) {
        if (chosenRanked.tier === 'neural') {
          pitch = 1.0;
        } else if (chosenRanked.gender === 'male') {
          pitch = teacherStyleRef.current ? 0.98 : 0.99;
        } else {
          pitch = 0.98;
        }
      }

      utt.rate = rateRef.current;
      utt.pitch = pitch;
      utt.volume = 1.0;

      utt.onstart = () => {
        if (myGen !== playbackGenRef.current) return;
        setActiveRuntimeMode('browser');
        activateLineUi(index, myGen);

        while (
          queuedUpToRef.current < Math.min(segmentsRef.current.length - 1, index + BROWSER_PREQUEUE) &&
          myGen === playbackGenRef.current
        ) {
          const nextToQueue = queuedUpToRef.current + 1;
          queuedUpToRef.current = nextToQueue;
          enqueueBrowserSegment(nextToQueue, myGen);
        }
      };

      utt.onend = () => {
        queuedUtterancesRef.current.delete(utt);
        if (myGen !== playbackGenRef.current) return;

        // Seamless hot-swap to Free Neural Male AI once background download hits 100%
        if (
          hotSwapPendingRef.current &&
          audioEngineRef.current === 'neural' &&
          index + 1 < segmentsRef.current.length &&
          startNeuralAtRef.current
        ) {
          hotSwapPendingRef.current = false;
          startNeuralAtRef.current(index + 1, false);
          return;
        }

        if (index >= segmentsRef.current.length - 1) {
          clearTimers();
          setIsPlaying(false);
          isPlayingRef.current = false;
          setIsPaused(false);
          setActiveIndex(-1);
          activeIndexRef.current = -1;
        }
      };

      utt.onerror = (ev) => {
        queuedUtterancesRef.current.delete(utt);
        if (myGen !== playbackGenRef.current) return;
        if (ev.error === 'interrupted' || ev.error === 'canceled') return;
        if (ev.error === 'not-allowed') {
          setNeedsTapToUnmute(true);
          setIsPlaying(false);
          isPlayingRef.current = false;
          setIsPaused(true);
          return;
        }
        if (index >= segmentsRef.current.length - 1) {
          setIsPlaying(false);
          isPlayingRef.current = false;
        }
      };

      try {
        queuedUtterancesRef.current.add(utt);
        window.speechSynthesis.speak(utt);
      } catch {
        queuedUtterancesRef.current.delete(utt);
        setIsPlaying(false);
      }
    },
    [speechSupported, domain, buildUtteranceText, activateLineUi, clearTimers]
  );

  const startBrowserQueueAt = useCallback(
    (startIndex: number, keepProgressBanner = false) => {
      if (!speechSupported) return;
      const list = segmentsRef.current;
      if (startIndex < 0 || startIndex >= list.length) {
        stopAllHardware();
        setIsPlaying(false);
        setIsPaused(false);
        setActiveIndex(-1);
        return;
      }

      stopAllHardware();
      if (!keepProgressBanner) setNeuralProgress(null);
      const myGen = playbackGenRef.current;
      setActiveRuntimeMode('browser');
      activateLineUi(startIndex, myGen);

      const initialEnd = Math.min(list.length - 1, startIndex + BROWSER_PREQUEUE - 1);
      queuedUpToRef.current = initialEnd;
      for (let i = startIndex; i <= initialEnd; i++) {
        enqueueBrowserSegment(i, myGen);
      }

      // Chrome desktop speechSynthesis anti-freeze watchdog (prevents random 15s stalls)
      browserKeepAliveRef.current = window.setInterval(() => {
        if (myGen !== playbackGenRef.current || !isPlayingRef.current) return;
        try {
          if (window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
          }
        } catch {
          // ignore
        }
      }, 4500);
    },
    [speechSupported, stopAllHardware, activateLineUi, enqueueBrowserSegment]
  );

  // === ENGINE 1 (DEFAULT): ZERO-JERK DUAL-BUFFER FREE HUMAN MALE AI + STUDIO WARMTH EQ ===
  const fetchNeuralAudioUrl = useCallback(
    async (
      index: number,
      myGen: number,
      priority: boolean,
      reportProgress: boolean,
      voiceOverride?: FreeNeuralVoiceId
    ): Promise<{ url: string; stats?: NeuralAudioStats }> => {
      const seg = segmentsRef.current[index];
      if (!seg) throw new Error('Invalid segment');
      const voiceId = voiceOverride || neuralVoiceIdRef.current;
      const text = buildUtteranceText(seg);
      const cacheKey = `neural|${voiceId}|${text}`;

      const cached = blobCacheRef.current.get(cacheKey);
      if (cached) return cached;

      const existingPromise = inflightFetchRef.current.get(cacheKey);
      if (existingPromise) return existingPromise;

      const promise = (async () => {
        const res = await synthesizeFreeNeuralHindiWav(text, voiceId, {
          gen: myGen,
          priority,
          onProgress: reportProgress
            ? (prog) => {
                if (myGen !== playbackGenRef.current) return;
                setNeuralProgress(prog);
                if (prog.stage === 'ready') {
                  setNeuralCached(true);
                  neuralCachedRef.current = true;
                }
              }
            : undefined,
        });
        setNeuralCached(true);
        neuralCachedRef.current = true;
        const url = URL.createObjectURL(res.blob);
        const entry = { url, stats: res.stats };
        blobCacheRef.current.set(cacheKey, entry);
        return entry;
      })().finally(() => {
        if (inflightFetchRef.current.get(cacheKey) === promise) {
          inflightFetchRef.current.delete(cacheKey);
        }
      });

      inflightFetchRef.current.set(cacheKey, promise);
      return promise;
    },
    [buildUtteranceText]
  );

  const preloadNextSlotElement = useCallback(
    (nextEntryUrl: string, currentSlot: 0 | 1) => {
      const pool = audioPoolRef.current;
      const nextSlot: 0 | 1 = currentSlot === 0 ? 1 : 0;
      const nextEl = pool[nextSlot];
      if (!nextEl) return;
      if (preloadedNextUrlRef.current?.slot === nextSlot && preloadedNextUrlRef.current.url === nextEntryUrl) {
        return;
      }
      try {
        nextEl.onended = null;
        nextEl.onerror = null;
        nextEl.pause();
        nextEl.src = nextEntryUrl;
        nextEl.preservesPitch = true;
        nextEl.playbackRate = rateRef.current;
        nextEl.load();
        preloadedNextUrlRef.current = { slot: nextSlot, url: nextEntryUrl };
      } catch {
        // non-fatal
      }
    },
    []
  );

  const prefetchNeuralAhead = useCallback(
    (fromIndex: number, myGen: number, currentSlot: 0 | 1, voiceOverride?: FreeNeuralVoiceId) => {
      const list = segmentsRef.current;
      const activeVoice = voiceOverride || neuralVoiceIdRef.current;
      const ahead = activeVoice.startsWith('kokoro-') ? 1 : 3;
      for (let offset = 1; offset <= ahead; offset++) {
        const target = fromIndex + offset;
        if (target < list.length && myGen === playbackGenRef.current) {
          fetchNeuralAudioUrl(target, myGen, false, false, activeVoice)
            .then((entry) => {
              // Pre-decode Line N+1 into the alternate ping-pong <audio> slot so switch takes < 5ms!
              if (offset === 1 && myGen === playbackGenRef.current) {
                preloadNextSlotElement(entry.url, currentSlot);
              }
            })
            .catch(() => {
              // Silent background prefetch failure or cancellation
            });
        }
      }
    },
    [fetchNeuralAudioUrl, preloadNextSlotElement]
  );

  const playHtmlAudioEntry = useCallback(
    async (
      entry: { url: string; stats?: NeuralAudioStats },
      _index: number,
      myGen: number,
      onEndedNext: () => void,
      onPlaybackError: () => void
    ): Promise<0 | 1> => {
      const pool = ensureAudioPool();
      if (!pool) throw new Error('Audio playback not supported');

      // Prefer the preloaded ping-pong slot if it already has this exact URL buffered!
      let slot: 0 | 1 = activeSlotRef.current;
      if (preloadedNextUrlRef.current && preloadedNextUrlRef.current.url === entry.url) {
        slot = preloadedNextUrlRef.current.slot;
        preloadedNextUrlRef.current = null;
      } else {
        slot = activeSlotRef.current === 0 ? 1 : 0;
      }
      activeSlotRef.current = slot;

      const el = pool[slot];
      const otherEl = pool[slot === 0 ? 1 : 0];
      otherEl.onended = null;
      otherEl.onerror = null;
      if (!otherEl.paused) {
        try {
          otherEl.pause();
        } catch {
          // ignore
        }
      }

      if (el.src !== entry.url) {
        el.src = entry.url;
      }
      el.currentTime = 0;
      el.muted = false;
      el.volume = 1.0;
      el.preservesPitch = true;
      el.playbackRate = rateRef.current;

      if (studioRigRef.current && studioRigRef.current.ctx.state === 'suspended') {
        studioRigRef.current.ctx.resume().catch(() => undefined);
      }

      if (entry.stats) {
        setLastAudioStats(entry.stats);
      }

      el.onended = () => {
        if (myGen !== playbackGenRef.current) return;
        onEndedNext();
      };

      el.onerror = () => {
        if (myGen !== playbackGenRef.current) return;
        onPlaybackError();
      };

      setIsBuffering(false);
      setNeedsTapToUnmute(false);
      await el.play();
      return slot;
    },
    [ensureAudioPool]
  );

  /**
   * CONTINUOUS GAPLESS NEURAL PLAYBACK (Line N -> Line N+1):
   * NEVER calls stopAllHardware(), NEVER cancels prefetched worker jobs, NEVER flashes silent WAV!
   * Simply plays the already-prefetched & pre-decoded next ping-pong <audio> slot after a tiny natural breath!
   */
  const playNeuralLineInGen = useCallback(
    async (index: number, myGen: number, voiceId: FreeNeuralVoiceId) => {
      if (myGen !== playbackGenRef.current) return;
      const list = segmentsRef.current;
      if (index < 0 || index >= list.length) {
        setIsPlaying(false);
        isPlayingRef.current = false;
        setIsPaused(false);
        setActiveIndex(-1);
        activeIndexRef.current = -1;
        return;
      }

      setActiveRuntimeMode('neural');
      activateLineUi(index, myGen);

      // Only show buffering spinner if this line isn't ALREADY ready in RAM cache!
      const seg = list[index];
      const cacheKey = `neural|${voiceId}|${buildUtteranceText(seg)}`;
      const isAlreadyCached = blobCacheRef.current.has(cacheKey);
      if (!isAlreadyCached) {
        setIsBuffering(true);
      }

      try {
        const entry = await fetchNeuralAudioUrl(index, myGen, true, true, voiceId);
        if (myGen !== playbackGenRef.current) return;
        setNeuralProgress(null);

        const usedSlot = await playHtmlAudioEntry(
          entry,
          index,
          myGen,
          () => {
            if (myGen !== playbackGenRef.current) return;
            const nextIdx = index + 1;
            if (nextIdx >= segmentsRef.current.length) {
              setIsPlaying(false);
              isPlayingRef.current = false;
              setIsPaused(false);
              setActiveIndex(-1);
              activeIndexRef.current = -1;
              return;
            }
            // Natural human teacher breathing cadence (85ms normal continuation, 220ms before new section heading)
            const nextSeg = segmentsRef.current[nextIdx];
            const breathMs = nextSeg?.isMajorTransition ? 220 : 85;
            breathTimerRef.current = window.setTimeout(() => {
              breathTimerRef.current = null;
              if (myGen === playbackGenRef.current) {
                playNeuralLineInGen(nextIdx, myGen, voiceId);
              }
            }, breathMs);
          },
          () => {
            if (myGen !== playbackGenRef.current) return;
            setStudioError('Audio playback fallback — Instant Male voice चालू है।');
            startBrowserQueueAt(index);
          }
        );

        // Keep 3 upcoming lines synthesized & Line N+1 pre-decoded in the alternate ping-pong slot!
        prefetchNeuralAhead(index, myGen, usedSlot, voiceId);
      } catch (err) {
        if (myGen !== playbackGenRef.current) return;
        const typedErr = err as Error & { name?: string; cancelled?: boolean };

        if (typedErr?.name === 'NotAllowedError') {
          setIsBuffering(false);
          setNeedsTapToUnmute(true);
          setIsPlaying(false);
          isPlayingRef.current = false;
          setIsPaused(true);
          return;
        }

        if (typedErr?.cancelled) {
          startBrowserQueueAt(index);
          return;
        }

        if (voiceId.startsWith('kokoro-')) {
          setNeuralProgress(null);
          setStudioError('Kokoro की जगह तेज़ Rohan Male AI शुरू किया गया।');
          setNeuralVoiceIdState('hi_IN-rohan-medium');
          neuralVoiceIdRef.current = 'hi_IN-rohan-medium';
          safeSet(neuralVoiceStorageKey, 'hi_IN-rohan-medium');
          startNeuralAtRef.current?.(index, true);
          return;
        }

        setIsBuffering(false);
        setNeuralProgress(null);
        const msg = err instanceof Error ? err.message : 'Free Neural AI unavailable';
        setStudioError(`${msg} — Instant Male voice चालू है।`);
        startBrowserQueueAt(index);
      }
    },
    [
      activateLineUi,
      buildUtteranceText,
      fetchNeuralAudioUrl,
      playHtmlAudioEntry,
      prefetchNeuralAhead,
      startBrowserQueueAt,
      neuralVoiceStorageKey,
    ]
  );

  const startNeuralAt = useCallback(
    async (index: number, allowWarmupBridge = true) => {
      const list = segmentsRef.current;
      if (index < 0 || index >= list.length) {
        stopAllHardware();
        setIsPlaying(false);
        setIsPaused(false);
        setActiveIndex(-1);
        return;
      }

      const voiceId = neuralVoiceIdRef.current;
      const alreadyLoaded = isNeuralVoiceLoadedInMemory(voiceId);

      // Instant-start bridge ONLY when model is not yet loaded in worker RAM (0.1s start while warming up!)
      if (allowWarmupBridge && !alreadyLoaded && speechSupported) {
        unlockMobileAudio();
        startBrowserQueueAt(index, true);
        const bridgeGen = playbackGenRef.current;

        warmupNeuralVoice(voiceId, (prog) => {
          setNeuralProgress(prog);
          if (prog.stage === 'ready') {
            setNeuralCached(true);
            neuralCachedRef.current = true;
          }
        })
          .then(() => {
            setNeuralCached(true);
            neuralCachedRef.current = true;
            setNeuralProgress(null);
            if (bridgeGen === playbackGenRef.current && isPlayingRef.current && audioEngineRef.current === 'neural') {
              const browserActuallySpeaking =
                speechSupported &&
                (window.speechSynthesis.speaking || window.speechSynthesis.pending);
              if (!browserActuallySpeaking && startNeuralAtRef.current) {
                startNeuralAtRef.current(Math.max(0, activeIndexRef.current), false);
              } else {
                const nextTarget = Math.min(
                  segmentsRef.current.length - 1,
                  Math.max(0, activeIndexRef.current) + 1
                );
                fetchNeuralAudioUrl(nextTarget, bridgeGen, false, false, voiceId).catch(() => undefined);
                hotSwapPendingRef.current = true;
              }
            }
          })
          .catch((err) => {
            setNeuralProgress(null);
            const msg = err instanceof Error ? err.message : 'AI download failed';
            setStudioError(`${msg} — Instant Male voice जारी है।`);
          });
        return;
      }

      stopAllHardware();
      unlockMobileAudio();
      const myGen = playbackGenRef.current;
      setStudioError(null);
      await playNeuralLineInGen(index, myGen, voiceId);
    },
    [
      speechSupported,
      stopAllHardware,
      unlockMobileAudio,
      startBrowserQueueAt,
      fetchNeuralAudioUrl,
      playNeuralLineInGen,
    ]
  );

  useEffect(() => {
    startNeuralAtRef.current = startNeuralAt;
  }, [startNeuralAt]);

  // === ENGINE 3: ZERO-JERK DUAL-BUFFER FREE CLOUD MALE AI (/api/tts + Vercel Blob Cache) ===
  const fetchStudioAudioUrl = useCallback(
    async (index: number): Promise<{ url: string }> => {
      const seg = segmentsRef.current[index];
      if (!seg) throw new Error('Invalid segment');
      const provider = studioProviderRef.current;
      const speaker = studioSpeakerRef.current;
      const text = buildUtteranceText(seg);
      const cacheKey = `studio|${provider}|${speaker}|${text}`;

      const cached = blobCacheRef.current.get(cacheKey);
      if (cached) return cached;

      const existingPromise = inflightFetchRef.current.get(cacheKey);
      if (existingPromise) return existingPromise;

      const promise = (async () => {
        const headers: Record<string, string> = { 'Content-Type': 'application/json' };
        if (studioApiKeyRef.current.trim()) {
          headers['x-tts-api-key'] = studioApiKeyRef.current.trim();
        }
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers,
          body: JSON.stringify({ text, provider, speaker }),
        });
        if (!res.ok) {
          const errJson = (await res.json().catch(() => null)) as { error?: string } | null;
          throw new Error(errJson?.error || `Cloud TTS failed (${res.status})`);
        }
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const entry = { url };
        blobCacheRef.current.set(cacheKey, entry);
        return entry;
      })().finally(() => {
        if (inflightFetchRef.current.get(cacheKey) === promise) {
          inflightFetchRef.current.delete(cacheKey);
        }
      });

      inflightFetchRef.current.set(cacheKey, promise);
      return promise;
    },
    [buildUtteranceText]
  );

  const prefetchStudioAhead = useCallback(
    (fromIndex: number, myGen: number, currentSlot: 0 | 1) => {
      const list = segmentsRef.current;
      for (let offset = 1; offset <= STUDIO_PREFETCH; offset++) {
        const target = fromIndex + offset;
        if (target < list.length) {
          fetchStudioAudioUrl(target)
            .then((entry) => {
              if (offset === 1 && myGen === playbackGenRef.current) {
                preloadNextSlotElement(entry.url, currentSlot);
              }
            })
            .catch(() => undefined);
        }
      }
    },
    [fetchStudioAudioUrl, preloadNextSlotElement]
  );

  const playStudioLineInGen = useCallback(
    async (index: number, myGen: number) => {
      if (myGen !== playbackGenRef.current) return;
      const list = segmentsRef.current;
      if (index < 0 || index >= list.length) {
        setIsPlaying(false);
        isPlayingRef.current = false;
        setIsPaused(false);
        setActiveIndex(-1);
        activeIndexRef.current = -1;
        return;
      }

      setActiveRuntimeMode('studio');
      activateLineUi(index, myGen);

      const seg = list[index];
      const cacheKey = `studio|${studioProviderRef.current}|${studioSpeakerRef.current}|${buildUtteranceText(seg)}`;
      if (!blobCacheRef.current.has(cacheKey)) {
        setIsBuffering(true);
      }

      try {
        const entry = await fetchStudioAudioUrl(index);
        if (myGen !== playbackGenRef.current) return;

        const usedSlot = await playHtmlAudioEntry(
          entry,
          index,
          myGen,
          () => {
            if (myGen !== playbackGenRef.current) return;
            const nextIdx = index + 1;
            if (nextIdx >= segmentsRef.current.length) {
              setIsPlaying(false);
              isPlayingRef.current = false;
              setIsPaused(false);
              setActiveIndex(-1);
              activeIndexRef.current = -1;
              return;
            }
            const nextSeg = segmentsRef.current[nextIdx];
            const breathMs = nextSeg?.isMajorTransition ? 210 : 85;
            breathTimerRef.current = window.setTimeout(() => {
              breathTimerRef.current = null;
              if (myGen === playbackGenRef.current) {
                playStudioLineInGen(nextIdx, myGen);
              }
            }, breathMs);
          },
          () => {
            if (myGen !== playbackGenRef.current) return;
            setStudioError('Cloud playback error — switching to Free Human Male AI.');
            startNeuralAt(index, true);
          }
        );

        prefetchStudioAhead(index, myGen, usedSlot);
      } catch (err) {
        if (myGen !== playbackGenRef.current) return;
        setIsBuffering(false);
        const msg = err instanceof Error ? err.message : 'Cloud TTS unavailable';
        setStudioError(`${msg} — Free Human Male AI चालू है।`);
        startNeuralAt(index, true);
      }
    },
    [
      activateLineUi,
      buildUtteranceText,
      fetchStudioAudioUrl,
      playHtmlAudioEntry,
      prefetchStudioAhead,
      startNeuralAt,
    ]
  );

  const startStudioAt = useCallback(
    async (index: number) => {
      const list = segmentsRef.current;
      if (index < 0 || index >= list.length) {
        stopAllHardware();
        setIsPlaying(false);
        setIsPaused(false);
        setActiveIndex(-1);
        return;
      }

      stopAllHardware();
      unlockMobileAudio();
      const myGen = playbackGenRef.current;
      setStudioError(null);
      await playStudioLineInGen(index, myGen);
    },
    [stopAllHardware, unlockMobileAudio, playStudioLineInGen]
  );

  const canUseStudio = useCallback(() => {
    return (
      audioEngineRef.current === 'studio' &&
      (Boolean(studioApiKeyRef.current.trim()) ||
        serverProvidersRef.current.includes(studioProviderRef.current))
    );
  }, []);

  const speakAtIndex = useCallback(
    (index: number) => {
      if (audioEngineRef.current === 'neural') {
        startNeuralAt(index, true);
      } else if (canUseStudio()) {
        startStudioAt(index);
      } else {
        startBrowserQueueAt(index);
      }
    },
    [canUseStudio, startNeuralAt, startStudioAt, startBrowserQueueAt]
  );

  const playFromIndex = useCallback((index: number) => speakAtIndex(index), [speakAtIndex]);

  const playSection = useCallback(
    (sectionId: string) => {
      const idx = segmentsRef.current.findIndex((s) => s.sectionId === sectionId);
      if (idx >= 0) speakAtIndex(idx);
    },
    [speakAtIndex]
  );

  const playSegmentById = useCallback(
    (segId: string) => {
      const idx = segmentsRef.current.findIndex((s) => s.segId === segId);
      if (idx >= 0) speakAtIndex(idx);
    },
    [speakAtIndex]
  );

  const resumeBlockedAudio = useCallback(() => {
    setNeedsTapToUnmute(false);
    if (studioRigRef.current && studioRigRef.current.ctx.state === 'suspended') {
      studioRigRef.current.ctx.resume().catch(() => undefined);
    }
    const el = audioPoolRef.current[activeSlotRef.current];
    if (el && el.src && el.src !== SILENT_WAV_DATA_URI) {
      el.muted = false;
      el.volume = 1.0;
      el.play()
        .then(() => {
          setIsPlaying(true);
          isPlayingRef.current = true;
          setIsPaused(false);
        })
        .catch(() => {
          const idx = activeIndexRef.current >= 0 ? activeIndexRef.current : 0;
          speakAtIndex(idx);
        });
      return;
    }
    const idx = activeIndexRef.current >= 0 ? activeIndexRef.current : 0;
    speakAtIndex(idx);
  }, [speakAtIndex]);

  const togglePlayPause = useCallback(() => {
    if (!supported || segmentsRef.current.length === 0) return;
    if (needsTapToUnmute) {
      resumeBlockedAudio();
      return;
    }
    if (isPlayingRef.current) {
      stopAllHardware();
      setIsPlaying(false);
      isPlayingRef.current = false;
      setIsPaused(true);
    } else {
      const resumeIdx = activeIndexRef.current >= 0 ? activeIndexRef.current : 0;
      speakAtIndex(resumeIdx);
    }
  }, [supported, needsTapToUnmute, resumeBlockedAudio, stopAllHardware, speakAtIndex]);

  const nextLine = useCallback(() => {
    if (segmentsRef.current.length === 0) return;
    const target = Math.min(segmentsRef.current.length - 1, Math.max(0, activeIndexRef.current + 1));
    speakAtIndex(target);
  }, [speakAtIndex]);

  const prevLine = useCallback(() => {
    if (segmentsRef.current.length === 0) return;
    const target = Math.max(0, activeIndexRef.current - 1);
    speakAtIndex(target);
  }, [speakAtIndex]);

  const stop = useCallback(() => {
    stopAllHardware();
    setIsPlaying(false);
    isPlayingRef.current = false;
    setIsPaused(false);
    setActiveIndex(-1);
    activeIndexRef.current = -1;
    setNeuralProgress(null);
    setStudioError(null);
  }, [stopAllHardware]);

  const setRate = useCallback(
    (nextRate: number) => {
      const clamped = Math.round(Math.min(2.0, Math.max(0.6, nextRate)) * 100) / 100;
      setRateState(clamped);
      rateRef.current = clamped;
      safeSet(SPEED_STORAGE_KEY, String(clamped));

      if (
        (activeRuntimeMode === 'neural' || activeRuntimeMode === 'studio') &&
        isPlayingRef.current
      ) {
        for (const el of audioPoolRef.current) {
          if (el) {
            el.preservesPitch = true;
            el.playbackRate = clamped;
          }
        }
        return;
      }
      if (isPlayingRef.current && activeIndexRef.current >= 0) {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [activeRuntimeMode, speakAtIndex]
  );

  const setTeacherStyle = useCallback(
    (val: boolean) => {
      setTeacherStyleState(val);
      teacherStyleRef.current = val;
      safeSet(TEACHER_MODE_KEY, val ? '1' : '0');
      if (isPlayingRef.current && activeIndexRef.current >= 0) {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex]
  );

  const setSmoothFlow = useCallback(
    (val: boolean) => {
      setSmoothFlowState(val);
      smoothFlowRef.current = val;
      safeSet(SMOOTH_FLOW_KEY, val ? '1' : '0');
      if (isPlayingRef.current && activeIndexRef.current >= 0) {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex]
  );

  const setStudioWarmth = useCallback((val: boolean) => {
    setStudioWarmthState(val);
    studioWarmthRef.current = val;
    safeSet(STUDIO_WARMTH_KEY, val ? '1' : '0');
    applyStudioWarmthTuning(studioRigRef.current, val);
  }, []);

  const setGenderPref = useCallback(
    (pref: VoiceGenderPref) => {
      setGenderPrefState(pref);
      genderPrefRef.current = pref;
      safeSet(GENDER_PREF_KEY, pref);
      const reRanked =
        domain === 'cs'
          ? rankCsTeacherVoices(rawVoices, pref)
          : rankHindiTeacherVoices(rawVoices, pref);
      voicesRef.current = reRanked;
      if (reRanked.length > 0) {
        setSelectedVoiceUriState(reRanked[0].voice.voiceURI);
        selectedVoiceUriRef.current = reRanked[0].voice.voiceURI;
        safeSet(voiceUriStorageKey, reRanked[0].voice.voiceURI);
      }
      if (isPlayingRef.current && activeIndexRef.current >= 0 && audioEngineRef.current === 'browser') {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [domain, rawVoices, speakAtIndex, voiceUriStorageKey]
  );

  const setSelectedVoiceUri = useCallback(
    (uri: string) => {
      setSelectedVoiceUriState(uri);
      selectedVoiceUriRef.current = uri;
      safeSet(voiceUriStorageKey, uri);
      if (isPlayingRef.current && activeIndexRef.current >= 0 && audioEngineRef.current === 'browser') {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex, voiceUriStorageKey]
  );

  const setAudioEngine = useCallback(
    (engine: AudioEngineMode) => {
      setAudioEngineState(engine);
      audioEngineRef.current = engine;
      safeSet(ENGINE_KEY, engine);
      setStudioError(null);
      setNeuralProgress(null);
      if (isPlayingRef.current && activeIndexRef.current >= 0) {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex]
  );

  const setNeuralVoiceId = useCallback(
    (voiceId: FreeNeuralVoiceId) => {
      setNeuralVoiceIdState(voiceId);
      neuralVoiceIdRef.current = voiceId;
      safeSet(neuralVoiceStorageKey, voiceId);
      setStudioError(null);
      setNeuralProgress(null);
      isNeuralVoiceCached(voiceId).then((cached) => {
        setNeuralCached(cached);
        neuralCachedRef.current = cached;
        if (isPlayingRef.current && activeIndexRef.current >= 0 && audioEngineRef.current === 'neural') {
          startNeuralAt(activeIndexRef.current, !cached);
        }
      });
    },
    [startNeuralAt, neuralVoiceStorageKey]
  );

  const clearNeuralCache = useCallback(async () => {
    await clearNeuralVoiceCache();
    setNeuralCached(false);
    neuralCachedRef.current = false;
    setNeuralProgress(null);
  }, []);

  const setStudioProvider = useCallback(
    (provider: StudioTtsProvider) => {
      setStudioProviderState(provider);
      studioProviderRef.current = provider;
      safeSet(STUDIO_PROVIDER_KEY, provider);
      const defaultSpk = studioSpeakersMap[provider][0].id;
      setStudioSpeakerState(defaultSpk);
      studioSpeakerRef.current = defaultSpk;
      safeSet(studioSpeakerStorageKey, defaultSpk);
      setStudioError(null);
      if (isPlayingRef.current && activeIndexRef.current >= 0 && audioEngineRef.current === 'studio') {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex, studioSpeakersMap, studioSpeakerStorageKey]
  );

  const setStudioSpeaker = useCallback(
    (speaker: string) => {
      setStudioSpeakerState(speaker);
      studioSpeakerRef.current = speaker;
      safeSet(studioSpeakerStorageKey, speaker);
      if (isPlayingRef.current && activeIndexRef.current >= 0 && audioEngineRef.current === 'studio') {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex, studioSpeakerStorageKey]
  );

  const setStudioApiKey = useCallback((key: string) => {
    const trimmed = key.trim();
    setStudioApiKeyState(trimmed);
    studioApiKeyRef.current = trimmed;
    safeSet(STUDIO_API_KEY_STORAGE, trimmed);
    setStudioError(null);
  }, []);

  const activeSegment = activeIndex >= 0 && activeIndex < segments.length ? segments[activeIndex] : null;
  const activeSegId = activeSegment?.segId ?? null;
  const activeSectionId = activeSegment?.sectionId ?? null;
  const hasNaturalHindiVoice = voices.some((v) => v.tier === 'neural' && v.isHindi);
  const hasNativeMaleHindiVoice = voices.some((v) => v.isHindi && v.gender === 'male');

  const scrollToActiveLine = useCallback(() => {
    if (activeSegId) scrollToSegId(activeSegId);
  }, [activeSegId, scrollToSegId]);

  return {
    domain,
    supported,
    segments,
    activeIndex,
    activeSegId,
    activeSectionId,
    activeSegment,
    isPlaying,
    isPaused,
    isBuffering,
    needsTapToUnmute,
    isVisible: activeIndex >= 0 || isPlaying || isPaused,
    rate,
    teacherStyle,
    smoothFlow,
    studioWarmth,
    autoScroll,
    genderPref,
    audioEngine,
    activeRuntimeMode,
    neuralVoiceId,
    availableNeuralVoices,
    neuralProgress,
    neuralCached,
    lastAudioStats,
    studioProvider,
    studioSpeaker,
    studioSpeakersMap,
    studioApiKey,
    serverStudioProviders,
    studioError,
    voices,
    selectedVoiceUri,
    hasNativeMaleHindiVoice,
    hasNaturalHindiVoice,
    setRate,
    setTeacherStyle,
    setSmoothFlow,
    setStudioWarmth,
    setAutoScroll,
    setGenderPref,
    setAudioEngine,
    setNeuralVoiceId,
    clearNeuralCache,
    setStudioProvider,
    setStudioSpeaker,
    setStudioApiKey,
    setSelectedVoiceUri,
    playFromIndex,
    playSection,
    playSegmentById,
    resumeBlockedAudio,
    togglePlayPause,
    nextLine,
    prevLine,
    stop,
    scrollToActiveLine,
  };
}

/**
 * Bihar GS Hindi Theory Teacher Audio Hook (zero breaking changes!)
 */
export function useHindiTeacherAudio(
  chapter: BiharGsTheoryChapter | null,
  onEnsureSectionExpanded?: (sectionId: string) => void
): HindiTeacherAudioController {
  const segments = useMemo(() => (chapter ? buildChapterLectureScript(chapter) : []), [chapter]);
  return useTeacherAudio({
    domain: 'gs',
    contentKey: chapter?.subjectId,
    segments,
    onEnsureSectionExpanded,
  });
}

/**
 * Computer Science Theory Teacher Audio Hook (English + Hinglish Human Male Professor!)
 */
export function useCsTeacherAudio(
  chapter: TheoryChapterData | null,
  onEnsureSectionExpanded?: (topicId: string) => void
): HindiTeacherAudioController {
  const segments = useMemo(() => (chapter ? buildCsChapterLectureScript(chapter) : []), [chapter]);
  return useTeacherAudio({
    domain: 'cs',
    contentKey: chapter?.chapterId,
    segments,
    onEnsureSectionExpanded,
  });
}
