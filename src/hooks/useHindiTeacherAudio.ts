import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { BiharGsTheoryChapter } from '../types/biharGs';
import {
  buildChapterLectureScript,
  rankHindiTeacherVoices,
  type LectureSegment,
  type RankedVoice,
} from '../utils/hindiTeacherSpeech';

const SPEED_STORAGE_KEY = 'csprep_gs_audio_speed';
const TEACHER_MODE_KEY = 'csprep_gs_audio_teacher_mode';
const VOICE_URI_KEY = 'csprep_gs_audio_voice_uri';

export interface HindiTeacherAudioController {
  supported: boolean;
  segments: LectureSegment[];
  activeIndex: number;
  activeSegId: string | null;
  activeSectionId: string | null;
  activeSegment: LectureSegment | null;
  isPlaying: boolean;
  isPaused: boolean;
  isVisible: boolean;
  rate: number;
  teacherStyle: boolean;
  autoScroll: boolean;
  voices: RankedVoice[];
  selectedVoiceUri: string;
  hasNaturalHindiVoice: boolean;
  setRate: (nextRate: number) => void;
  setTeacherStyle: (val: boolean) => void;
  setAutoScroll: (val: boolean) => void;
  setSelectedVoiceUri: (uri: string) => void;
  playFromIndex: (index: number) => void;
  playSection: (sectionId: string) => void;
  playSegmentById: (segId: string) => void;
  togglePlayPause: () => void;
  nextLine: () => void;
  prevLine: () => void;
  stop: () => void;
  scrollToActiveLine: () => void;
}

export function useHindiTeacherAudio(
  chapter: BiharGsTheoryChapter | null,
  onEnsureSectionExpanded?: (sectionId: string) => void
): HindiTeacherAudioController {
  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';

  const segments = useMemo(() => (chapter ? buildChapterLectureScript(chapter) : []), [chapter]);

  const [voices, setVoices] = useState<RankedVoice[]>([]);
  const [selectedVoiceUri, setSelectedVoiceUriState] = useState<string>(() => {
    try {
      return localStorage.getItem(VOICE_URI_KEY) || '';
    } catch {
      return '';
    }
  });
  const [rate, setRateState] = useState<number>(() => {
    try {
      const saved = parseFloat(localStorage.getItem(SPEED_STORAGE_KEY) || '1');
      return Number.isFinite(saved) && saved >= 0.6 && saved <= 2.0 ? saved : 1.0;
    } catch {
      return 1.0;
    }
  });
  const [teacherStyle, setTeacherStyleState] = useState<boolean>(() => {
    try {
      return localStorage.getItem(TEACHER_MODE_KEY) !== '0';
    } catch {
      return true;
    }
  });
  const [autoScroll, setAutoScroll] = useState<boolean>(true);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Refs for bulletproof async speech callbacks without stale closures
  const playbackGenRef = useRef<number>(0);
  const pauseTimerRef = useRef<number | null>(null);
  const segmentsRef = useRef<LectureSegment[]>(segments);
  const rateRef = useRef<number>(rate);
  const teacherStyleRef = useRef<boolean>(teacherStyle);
  const autoScrollRef = useRef<boolean>(autoScroll);
  const voicesRef = useRef<RankedVoice[]>(voices);
  const selectedVoiceUriRef = useRef<string>(selectedVoiceUri);
  const activeIndexRef = useRef<number>(activeIndex);
  const isPlayingRef = useRef<boolean>(isPlaying);
  const onExpandRef = useRef(onEnsureSectionExpanded);

  useEffect(() => {
    segmentsRef.current = segments;
  }, [segments]);
  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);
  useEffect(() => {
    teacherStyleRef.current = teacherStyle;
  }, [teacherStyle]);
  useEffect(() => {
    autoScrollRef.current = autoScroll;
  }, [autoScroll]);
  useEffect(() => {
    voicesRef.current = voices;
  }, [voices]);
  useEffect(() => {
    selectedVoiceUriRef.current = selectedVoiceUri;
  }, [selectedVoiceUri]);
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);
  useEffect(() => {
    onExpandRef.current = onEnsureSectionExpanded;
  }, [onEnsureSectionExpanded]);

  // Load & rank browser/OS voices (handling async voiceschanged on Chrome/Edge/Android)
  useEffect(() => {
    if (!supported) return;
    const loadVoices = () => {
      const raw = window.speechSynthesis.getVoices();
      if (!raw || raw.length === 0) return;
      const ranked = rankHindiTeacherVoices(raw);
      setVoices(ranked);
      setSelectedVoiceUriState((prev) => {
        if (prev && ranked.some((r) => r.voice.voiceURI === prev)) return prev;
        return ranked[0]?.voice.voiceURI || '';
      });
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
  }, [supported]);

  const clearPendingTimer = useCallback(() => {
    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
      pauseTimerRef.current = null;
    }
  }, []);

  const cancelSpeechNow = useCallback(() => {
    playbackGenRef.current += 1;
    clearPendingTimer();
    if (supported) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore browser cancel quirks
      }
    }
  }, [supported, clearPendingTimer]);

  // Reset & stop cleanly whenever chapter changes or component unmounts
  useEffect(() => {
    cancelSpeechNow();
    setActiveIndex(-1);
    setIsPlaying(false);
    setIsPaused(false);
    return () => {
      cancelSpeechNow();
    };
  }, [chapter?.subjectId, cancelSpeechNow]);

  const scrollToSegId = useCallback((segId: string) => {
    window.requestAnimationFrame(() => {
      const el = document.querySelector(`[data-speech-seg="${CSS.escape(segId)}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
      }
    });
  }, []);

  const speakAtIndex = useCallback(
    (index: number) => {
      if (!supported) return;
      const list = segmentsRef.current;
      if (index < 0 || index >= list.length) {
        cancelSpeechNow();
        setIsPlaying(false);
        setIsPaused(false);
        setActiveIndex(-1);
        return;
      }

      cancelSpeechNow();
      const myGen = playbackGenRef.current;
      const seg = list[index];

      // Auto-expand the target section if collapsed so the yellow highlight is visible
      if (seg.sectionId && onExpandRef.current) {
        onExpandRef.current(seg.sectionId);
      }

      setActiveIndex(index);
      activeIndexRef.current = index;
      setIsPlaying(true);
      isPlayingRef.current = true;
      setIsPaused(false);

      if (autoScrollRef.current) {
        // Give React a frame if section just expanded
        window.setTimeout(() => {
          if (myGen === playbackGenRef.current) scrollToSegId(seg.segId);
        }, 70);
      }

      const fullSpoken =
        teacherStyleRef.current && seg.teacherIntro
          ? `${seg.teacherIntro} ${seg.spokenText}`
          : seg.spokenText;

      const utt = new SpeechSynthesisUtterance(fullSpoken);
      const picked =
        voicesRef.current.find((v) => v.voice.voiceURI === selectedVoiceUriRef.current)?.voice ||
        voicesRef.current[0]?.voice ||
        null;

      if (picked) {
        utt.voice = picked;
        utt.lang = picked.lang || 'hi-IN';
      } else {
        utt.lang = 'hi-IN';
      }

      utt.rate = rateRef.current;
      utt.pitch = teacherStyleRef.current ? seg.pitch : 1.0;
      utt.volume = 1.0;

      utt.onend = () => {
        if (myGen !== playbackGenRef.current) return;
        const nextIdx = index + 1;
        if (nextIdx >= segmentsRef.current.length) {
          setIsPlaying(false);
          setIsPaused(false);
          setActiveIndex(-1);
          return;
        }
        // Natural human teacher pause scaled inversely with playback speed
        const basePause = teacherStyleRef.current ? seg.pauseAfterMs : 180;
        const scaledPause = Math.max(90, Math.round(basePause / Math.max(0.75, rateRef.current)));
        pauseTimerRef.current = window.setTimeout(() => {
          if (myGen !== playbackGenRef.current) return;
          speakAtIndex(nextIdx);
        }, scaledPause);
      };

      utt.onerror = (ev) => {
        if (myGen !== playbackGenRef.current) return;
        // 'interrupted' / 'canceled' happen normally on skip/stop; advance gently on synthesis glitch
        if (ev.error === 'interrupted' || ev.error === 'canceled') return;
        const nextIdx = index + 1;
        if (nextIdx < segmentsRef.current.length) {
          pauseTimerRef.current = window.setTimeout(() => {
            if (myGen === playbackGenRef.current) speakAtIndex(nextIdx);
          }, 220);
        } else {
          setIsPlaying(false);
          setIsPaused(false);
        }
      };

      try {
        window.speechSynthesis.speak(utt);
      } catch {
        setIsPlaying(false);
      }
    },
    [supported, cancelSpeechNow, scrollToSegId]
  );

  const playFromIndex = useCallback(
    (index: number) => {
      speakAtIndex(index);
    },
    [speakAtIndex]
  );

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

  // Bulletproof segment-level pause/resume (avoids Android Chrome & Safari speechSynthesis.pause() bugs)
  const togglePlayPause = useCallback(() => {
    if (!supported || segmentsRef.current.length === 0) return;
    if (isPlayingRef.current) {
      cancelSpeechNow();
      setIsPlaying(false);
      isPlayingRef.current = false;
      setIsPaused(true);
    } else {
      const resumeIdx = activeIndexRef.current >= 0 ? activeIndexRef.current : 0;
      speakAtIndex(resumeIdx);
    }
  }, [supported, cancelSpeechNow, speakAtIndex]);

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
    cancelSpeechNow();
    setIsPlaying(false);
    isPlayingRef.current = false;
    setIsPaused(false);
    setActiveIndex(-1);
    activeIndexRef.current = -1;
  }, [cancelSpeechNow]);

  const setRate = useCallback(
    (nextRate: number) => {
      const clamped = Math.round(Math.min(2.0, Math.max(0.6, nextRate)) * 100) / 100;
      setRateState(clamped);
      rateRef.current = clamped;
      try {
        localStorage.setItem(SPEED_STORAGE_KEY, String(clamped));
      } catch {
        // ignore storage errors
      }
      // Instantly apply new speed on the currently highlighted yellow line!
      if (isPlayingRef.current && activeIndexRef.current >= 0) {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex]
  );

  const setTeacherStyle = useCallback(
    (val: boolean) => {
      setTeacherStyleState(val);
      teacherStyleRef.current = val;
      try {
        localStorage.setItem(TEACHER_MODE_KEY, val ? '1' : '0');
      } catch {
        // ignore
      }
      if (isPlayingRef.current && activeIndexRef.current >= 0) {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex]
  );

  const setSelectedVoiceUri = useCallback(
    (uri: string) => {
      setSelectedVoiceUriState(uri);
      selectedVoiceUriRef.current = uri;
      try {
        localStorage.setItem(VOICE_URI_KEY, uri);
      } catch {
        // ignore
      }
      if (isPlayingRef.current && activeIndexRef.current >= 0) {
        speakAtIndex(activeIndexRef.current);
      }
    },
    [speakAtIndex]
  );

  const activeSegment = activeIndex >= 0 && activeIndex < segments.length ? segments[activeIndex] : null;
  const activeSegId = activeSegment?.segId ?? null;
  const activeSectionId = activeSegment?.sectionId ?? null;
  const hasNaturalHindiVoice = voices.some((v) => v.tier === 'neural' && v.isHindi);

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
    isVisible: activeIndex >= 0 || isPlaying || isPaused,
    rate,
    teacherStyle,
    autoScroll,
    voices,
    selectedVoiceUri,
    hasNaturalHindiVoice,
    setRate,
    setTeacherStyle,
    setAutoScroll,
    setSelectedVoiceUri,
    playFromIndex,
    playSection,
    playSegmentById,
    togglePlayPause,
    nextLine,
    prevLine,
    stop,
    scrollToActiveLine,
  };
}
