import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BiharGsTheoryChapter } from '../types/biharGs';
import {
  buildChapterLectureScript,
  rankHindiTeacherVoices,
  type LectureSegment,
  type RankedVoice,
  type VoiceGenderPref,
} from '../utils/hindiTeacherSpeech';
import {
  cancelPendingNeuralWork,
  clearNeuralVoiceCache,
  FREE_NEURAL_MALE_VOICES,
  isNeuralVoiceCached,
  isNeuralVoiceLoadedInMemory,
  synthesizeFreeNeuralHindiWav,
  warmupNeuralVoice,
  type FreeNeuralVoiceId,
  type NeuralAudioStats,
  type NeuralDownloadProgress,
} from '../utils/freeNeuralHindiTts';

export {
  FREE_NEURAL_MALE_VOICES,
  type FreeNeuralVoiceId,
  type NeuralAudioStats,
  type NeuralDownloadProgress,
};

const SPEED_STORAGE_KEY = 'csprep_gs_audio_speed';
const TEACHER_MODE_KEY = 'csprep_gs_audio_teacher_mode';
const SMOOTH_FLOW_KEY = 'csprep_gs_audio_smooth_flow';
const GENDER_PREF_KEY = 'csprep_gs_audio_gender';
const VOICE_URI_KEY = 'csprep_gs_audio_voice_uri';
const ENGINE_KEY = 'csprep_gs_audio_engine_v3';
const NEURAL_VOICE_KEY = 'csprep_gs_neural_voice_v3';
const STUDIO_PROVIDER_KEY = 'csprep_gs_studio_provider';
const STUDIO_SPEAKER_KEY = 'csprep_gs_studio_speaker';
const STUDIO_API_KEY_STORAGE = 'csprep_gs_studio_api_key';

export type AudioEngineMode = 'neural' | 'browser' | 'studio';
export type StudioTtsProvider = 'azure' | 'sarvam' | 'google' | 'openai';

export const STUDIO_MALE_SPEAKERS: Record<StudioTtsProvider, Array<{ id: string; label: string }>> = {
  azure: [
    { id: 'hi-IN-MadhurNeural', label: 'MadhurNeural ★ (Best Human Male Teacher · 500k Free/mo)' },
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

export interface HindiTeacherAudioController {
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
  autoScroll: boolean;
  genderPref: VoiceGenderPref;
  audioEngine: AudioEngineMode;
  activeRuntimeMode: 'neural' | 'browser' | 'studio';
  neuralVoiceId: FreeNeuralVoiceId;
  neuralProgress: NeuralDownloadProgress | null;
  neuralCached: boolean;
  lastAudioStats: NeuralAudioStats | null;
  studioProvider: StudioTtsProvider;
  studioSpeaker: string;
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
// Valid 44.1kHz 16-bit mono 1-sample silent WAV for unlocking mobile HTMLAudioElement inside tap gestures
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
    // ignore storage errors
  }
}

export function useHindiTeacherAudio(
  chapter: BiharGsTheoryChapter | null,
  onEnsureSectionExpanded?: (sectionId: string) => void
): HindiTeacherAudioController {
  const speechSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';
  const audioSupported = typeof window !== 'undefined' && typeof Audio !== 'undefined';
  const supported = speechSupported || audioSupported;

  const segments = useMemo(() => (chapter ? buildChapterLectureScript(chapter) : []), [chapter]);

  const [genderPref, setGenderPrefState] = useState<VoiceGenderPref>(() => {
    const saved = safeGet(GENDER_PREF_KEY, 'male');
    return saved === 'female' || saved === 'all' ? saved : 'male';
  });
  const [rawVoices, setRawVoices] = useState<SpeechSynthesisVoice[]>([]);
  const voices = useMemo(() => rankHindiTeacherVoices(rawVoices, genderPref), [rawVoices, genderPref]);

  const [selectedVoiceUri, setSelectedVoiceUriState] = useState<string>(() => safeGet(VOICE_URI_KEY, ''));
  const [rate, setRateState] = useState<number>(() => {
    const saved = parseFloat(safeGet(SPEED_STORAGE_KEY, '1'));
    return Number.isFinite(saved) && saved >= 0.6 && saved <= 2.0 ? saved : 1.0;
  });
  const [teacherStyle, setTeacherStyleState] = useState<boolean>(() => safeGet(TEACHER_MODE_KEY, '1') !== '0');
  const [smoothFlow, setSmoothFlowState] = useState<boolean>(() => safeGet(SMOOTH_FLOW_KEY, '1') !== '0');
  const [autoScroll, setAutoScroll] = useState<boolean>(true);

  const [neuralVoiceId, setNeuralVoiceIdState] = useState<FreeNeuralVoiceId>(() => {
    const saved = safeGet(NEURAL_VOICE_KEY, 'hi_IN-rohan-medium');
    if (
      saved === 'hi_IN-rohan-medium' ||
      saved === 'hi_IN-pratham-medium' ||
      saved === 'kokoro-hm_omega' ||
      saved === 'kokoro-hm_psi'
    ) {
      return saved;
    }
    return 'hi_IN-rohan-medium';
  });
  const [neuralProgress, setNeuralProgress] = useState<NeuralDownloadProgress | null>(null);
  const [neuralCached, setNeuralCached] = useState<boolean>(false);
  const [lastAudioStats, setLastAudioStats] = useState<NeuralAudioStats | null>(null);

  const [serverStudioProviders, setServerStudioProviders] = useState<StudioTtsProvider[]>([]);
  const [studioProvider, setStudioProviderState] = useState<StudioTtsProvider>(() => {
    const saved = safeGet(STUDIO_PROVIDER_KEY, 'azure');
    return saved === 'sarvam' || saved === 'google' || saved === 'openai' ? saved : 'azure';
  });
  const [studioSpeaker, setStudioSpeakerState] = useState<string>(() =>
    safeGet(STUDIO_SPEAKER_KEY, STUDIO_MALE_SPEAKERS.azure[0].id)
  );
  const [studioApiKey, setStudioApiKeyState] = useState<string>(() => safeGet(STUDIO_API_KEY_STORAGE, ''));

  const [audioEngine, setAudioEngineState] = useState<AudioEngineMode>(() => {
    const saved = safeGet(ENGINE_KEY, 'neural');
    return saved === 'browser' || saved === 'studio' ? saved : 'neural';
  });
  const [activeRuntimeMode, setActiveRuntimeMode] = useState<'neural' | 'browser' | 'studio'>('neural');
  const [studioError, setStudioError] = useState<string | null>(null);

  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [needsTapToUnmute, setNeedsTapToUnmute] = useState<boolean>(false);

  // Refs for race-free async audio/speech callbacks
  const playbackGenRef = useRef<number>(0);
  const queuedUpToRef = useRef<number>(-1);
  const queuedUtterancesRef = useRef<Set<SpeechSynthesisUtterance>>(new Set());
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const blobCacheRef = useRef<Map<string, { url: string; stats?: NeuralAudioStats }>>(new Map());
  const inflightFetchRef = useRef<Map<string, Promise<{ url: string; stats?: NeuralAudioStats }>>>(new Map());
  const hotSwapPendingRef = useRef<boolean>(false);

  const segmentsRef = useRef(segments);
  const rateRef = useRef(rate);
  const teacherStyleRef = useRef(teacherStyle);
  const smoothFlowRef = useRef(smoothFlow);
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

  // Check whether selected free neural voice is already cached offline in Browser Cache Storage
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

  // Discover whether Vercel server has an optional Studio Male TTS key configured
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
          setStudioSpeakerState(STUDIO_MALE_SPEAKERS[provs[0]][0].id);
        }
      })
      .catch(() => {
        // Local dev without serverless API
      });
    return () => { active = false; };
  }, []);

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

  // Synchronously unlock/prime HTMLAudioElement inside every user tap so async playback never gets autoplay-blocked
  const unlockMobileAudio = useCallback(() => {
    if (!audioSupported) return;
    try {
      if (!audioElRef.current) {
        audioElRef.current = new Audio();
      }
      const el = audioElRef.current;
      el.onended = null;
      el.onerror = null;
      el.src = SILENT_WAV_DATA_URI;
      el.muted = true;
      const p = el.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (el.src === SILENT_WAV_DATA_URI) {
            el.pause();
          }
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
  }, [audioSupported]);

  const stopAllHardware = useCallback(() => {
    playbackGenRef.current += 1;
    cancelPendingNeuralWork(playbackGenRef.current);
    // CRITICAL: Clear stale inflight promises so a cancelled generation can NEVER deadlock the next click!
    inflightFetchRef.current.clear();
    hotSwapPendingRef.current = false;
    queuedUpToRef.current = -1;
    queuedUtterancesRef.current.clear();
    if (speechSupported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
    if (audioElRef.current) {
      try {
        audioElRef.current.onended = null;
        audioElRef.current.onerror = null;
        audioElRef.current.pause();
        audioElRef.current.currentTime = 0;
      } catch {
        // ignore
      }
    }
    setIsBuffering(false);
    setNeedsTapToUnmute(false);
  }, [speechSupported]);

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
  }, [chapter?.subjectId, stopAllHardware]);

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
        }, 50);
      }
    },
    [scrollToSegId]
  );

  // Forward ref to startNeuralAt so Instant Browser mode can hot-swap seamlessly once background AI download hits 100%!
  const startNeuralAtRef = useRef<((idx: number, allowWarmupBridge?: boolean) => Promise<void>) | null>(null);

  // === ENGINE 2: ZERO-GAP NATIVE-QUEUED CONTINUOUS BROWSER MALE ENGINE (0.1s Instant Start!) ===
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
        utt.lang = chosenRanked.voice.lang || 'hi-IN';
      } else {
        utt.lang = 'hi-IN';
      }

      let pitch = teacherStyleRef.current ? seg.pitch : 0.96;
      if (chosenRanked) {
        if (genderPrefRef.current === 'male' && chosenRanked.gender === 'female') {
          pitch = 0.84;
        } else if (chosenRanked.gender === 'male' && chosenRanked.tier === 'neural') {
          pitch = teacherStyleRef.current ? Math.min(1.0, seg.pitch + 0.02) : 0.98;
        } else if (genderPrefRef.current === 'female') {
          pitch = 1.02;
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

        // If background Neural AI model finished downloading while this line spoke, seamlessly hot-swap on the next line!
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
    [speechSupported, buildUtteranceText, activateLineUi]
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
    },
    [speechSupported, stopAllHardware, activateLineUi, enqueueBrowserSegment]
  );

  // === ENGINE 1 (DEFAULT): 100% FREE IN-BROWSER HUMAN MALE AI (Web Worker + Loudness Verification!) ===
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
        // Only delete if this exact promise is still the stored one
        if (inflightFetchRef.current.get(cacheKey) === promise) {
          inflightFetchRef.current.delete(cacheKey);
        }
      });

      inflightFetchRef.current.set(cacheKey, promise);
      return promise;
    },
    [buildUtteranceText]
  );

  const prefetchNeuralAhead = useCallback(
    (fromIndex: number, myGen: number, voiceOverride?: FreeNeuralVoiceId) => {
      const list = segmentsRef.current;
      const activeVoice = voiceOverride || neuralVoiceIdRef.current;
      const ahead = activeVoice.startsWith('kokoro-') ? 1 : 2;
      for (let offset = 1; offset <= ahead; offset++) {
        const target = fromIndex + offset;
        if (target < list.length && myGen === playbackGenRef.current) {
          fetchNeuralAudioUrl(target, myGen, false, false, activeVoice).catch(() => {
            // Silent background prefetch failure or cancellation
          });
        }
      }
    },
    [fetchNeuralAudioUrl]
  );

  const playHtmlAudioEntry = useCallback(
    async (
      entry: { url: string; stats?: NeuralAudioStats },
      index: number,
      myGen: number,
      onEndedNext: () => void,
      onPlaybackError: () => void
    ) => {
      if (!audioElRef.current) {
        audioElRef.current = new Audio();
      }
      const el = audioElRef.current;
      el.muted = false;
      el.volume = 1.0;
      el.src = entry.url;
      el.preservesPitch = true;
      el.playbackRate = rateRef.current;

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
    },
    []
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

      // INSTANT-START BRIDGE: Whenever the AI voice isn't loaded into worker RAM yet (first download OR
      // first click after page reload while loading from local cache), start speaking IMMEDIATELY (0.1s!)
      // via smooth Male Browser voice so there is ZERO dead silence — while warming up Rohan/Pratham in
      // the background Web Worker, pre-synthesizing the next line, and hot-swapping seamlessly at 100%!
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
              // If browser speech isn't actively speaking (e.g. headless/no system TTS voices), start Neural AI immediately!
              const browserActuallySpeaking =
                speechSupported &&
                (window.speechSynthesis.speaking || window.speechSynthesis.pending);
              if (!browserActuallySpeaking && startNeuralAtRef.current) {
                startNeuralAtRef.current(Math.max(0, activeIndexRef.current), false);
              } else {
                // Pre-synthesize the upcoming line right away so the hot-swap has 0ms gap!
                const nextTarget = Math.min(segmentsRef.current.length - 1, Math.max(0, activeIndexRef.current) + 1);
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
      setActiveRuntimeMode('neural');
      activateLineUi(index, myGen);
      setIsBuffering(true);

      try {
        const entry = await fetchNeuralAudioUrl(index, myGen, true, true, voiceId);
        if (myGen !== playbackGenRef.current) return;
        setNeuralProgress(null);

        await playHtmlAudioEntry(
          entry,
          index,
          myGen,
          () => {
            const nextIdx = index + 1;
            if (nextIdx < segmentsRef.current.length) {
              startNeuralAt(nextIdx, false);
            } else {
              setIsPlaying(false);
              isPlayingRef.current = false;
              setIsPaused(false);
              setActiveIndex(-1);
              activeIndexRef.current = -1;
            }
          },
          () => {
            setStudioError('Audio playback fallback — Instant Male voice चालू है।');
            startBrowserQueueAt(index);
          }
        );

        prefetchNeuralAhead(index, myGen, voiceId);
      } catch (err) {
        if (myGen !== playbackGenRef.current) return;
        const typedErr = err as Error & { name?: string; cancelled?: boolean };

        // If browser autoplay policy blocked el.play() after a long download, show an explicit 1-tap unmute CTA!
        if (typedErr?.name === 'NotAllowedError') {
          setIsBuffering(false);
          setNeedsTapToUnmute(true);
          setIsPlaying(false);
          isPlayingRef.current = false;
          setIsPaused(true);
          return;
        }

        // If a stale cancellation leaked, retry once cleanly instead of freezing silently
        if (typedErr?.cancelled) {
          startBrowserQueueAt(index);
          return;
        }

        // If Kokoro failed (e.g. low RAM phone or invalid waveform), automatically fall back to Fast Piper Rohan!
        if (voiceId.startsWith('kokoro-')) {
          setNeuralProgress(null);
          setStudioError('Kokoro की जगह तेज़ Rohan Male AI शुरू किया गया।');
          setNeuralVoiceIdState('hi_IN-rohan-medium');
          neuralVoiceIdRef.current = 'hi_IN-rohan-medium';
          safeSet(NEURAL_VOICE_KEY, 'hi_IN-rohan-medium');
          startNeuralAt(index, true);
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
      speechSupported,
      stopAllHardware,
      unlockMobileAudio,
      activateLineUi,
      fetchNeuralAudioUrl,
      playHtmlAudioEntry,
      prefetchNeuralAhead,
      startBrowserQueueAt,
    ]
  );

  useEffect(() => {
    startNeuralAtRef.current = startNeuralAt;
  }, [startNeuralAt]);

  // === ENGINE 3: FREE-TIER CLOUD MALE AI (/api/tts + Vercel Blob Cache) ===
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
    (fromIndex: number) => {
      const list = segmentsRef.current;
      for (let offset = 1; offset <= STUDIO_PREFETCH; offset++) {
        const target = fromIndex + offset;
        if (target < list.length) {
          fetchStudioAudioUrl(target).catch(() => undefined);
        }
      }
    },
    [fetchStudioAudioUrl]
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
      setActiveRuntimeMode('studio');
      activateLineUi(index, myGen);
      setIsBuffering(true);

      prefetchStudioAhead(index);

      try {
        const entry = await fetchStudioAudioUrl(index);
        if (myGen !== playbackGenRef.current) return;

        await playHtmlAudioEntry(
          entry,
          index,
          myGen,
          () => {
            const nextIdx = index + 1;
            if (nextIdx < segmentsRef.current.length) {
              startStudioAt(nextIdx);
            } else {
              setIsPlaying(false);
              isPlayingRef.current = false;
              setIsPaused(false);
              setActiveIndex(-1);
              activeIndexRef.current = -1;
            }
          },
          () => {
            setStudioError('Cloud playback error — switching to Free Human Male AI.');
            startNeuralAt(index, true);
          }
        );
      } catch (err) {
        if (myGen !== playbackGenRef.current) return;
        setIsBuffering(false);
        const msg = err instanceof Error ? err.message : 'Cloud TTS unavailable';
        setStudioError(`${msg} — Free Human Male AI चालू है।`);
        startNeuralAt(index, true);
      }
    },
    [
      stopAllHardware,
      unlockMobileAudio,
      activateLineUi,
      prefetchStudioAhead,
      fetchStudioAudioUrl,
      playHtmlAudioEntry,
      startNeuralAt,
    ]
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
    const el = audioElRef.current;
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
        audioElRef.current &&
        isPlayingRef.current
      ) {
        audioElRef.current.preservesPitch = true;
        audioElRef.current.playbackRate = clamped;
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

  const setGenderPref = useCallback(
    (pref: VoiceGenderPref) => {
      setGenderPrefState(pref);
      genderPrefRef.current = pref;
      safeSet(GENDER_PREF_KEY, pref);
      const reRanked = rankHindiTeacherVoices(rawVoices, pref);
      voicesRef.current = reRanked;
      if (reRanked.length > 0) {
        setSelectedVoiceUriState(reRanked[0].voice.voiceURI);
        selectedVoiceUriRef.current = reRanked[0].voice.voiceURI;
        safeSet(VOICE_URI_KEY, reRanked[0].voice.voiceURI);
      }
      if (isPlayingRef.current && activeIndexRef.current >= 0 && audioEngineRef.current === 'browser') {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [rawVoices, speakAtIndex]
  );

  const setSelectedVoiceUri = useCallback(
    (uri: string) => {
      setSelectedVoiceUriState(uri);
      selectedVoiceUriRef.current = uri;
      safeSet(VOICE_URI_KEY, uri);
      if (isPlayingRef.current && activeIndexRef.current >= 0 && audioEngineRef.current === 'browser') {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex]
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
      safeSet(NEURAL_VOICE_KEY, voiceId);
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
    [startNeuralAt]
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
      const defaultSpk = STUDIO_MALE_SPEAKERS[provider][0].id;
      setStudioSpeakerState(defaultSpk);
      studioSpeakerRef.current = defaultSpk;
      safeSet(STUDIO_SPEAKER_KEY, defaultSpk);
      setStudioError(null);
      if (isPlayingRef.current && activeIndexRef.current >= 0 && audioEngineRef.current === 'studio') {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex]
  );

  const setStudioSpeaker = useCallback(
    (speaker: string) => {
      setStudioSpeakerState(speaker);
      studioSpeakerRef.current = speaker;
      safeSet(STUDIO_SPEAKER_KEY, speaker);
      if (isPlayingRef.current && activeIndexRef.current >= 0 && audioEngineRef.current === 'studio') {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex]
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
    autoScroll,
    genderPref,
    audioEngine,
    activeRuntimeMode,
    neuralVoiceId,
    neuralProgress,
    neuralCached,
    lastAudioStats,
    studioProvider,
    studioSpeaker,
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
