import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { db, getOrCreateMissionConfig, getOrCreateSyncMeta, getTodayKey } from '../db/database';
import { useApp } from './AppContext';
import { useAdvanced } from './AdvancedContext';
import { useTheory } from './TheoryContext';
import { useBiharGs } from './BiharGsContext';
import {
  computeMissionState,
  generateAiCoachReply,
  type MissionEngineResult,
} from '../utils/missionEngine';
import {
  OFFICIAL_TRE4_EXAM_DATE,
  type AiCoachResponse,
  type MissionChecklistItem,
  type MissionConfig,
  type MissionDomain,
  type MissionStudyTimeRecord,
} from '../types/mission';

function detectDeviceLabel(): string {
  if (typeof window === 'undefined') return 'Desktop';
  const w = window.innerWidth;
  if (w < 640) return 'Mobile';
  if (w < 1024) return 'Tablet';
  return 'Desktop';
}

interface MissionContextValue {
  missionLoading: boolean;
  config: MissionConfig;
  checklistMap: Map<string, MissionChecklistItem>;
  missionState: MissionEngineResult;
  todayKey: string;
  todayFocusKeys: string[];
  /** Live active study timer status */
  isTimerActive: boolean;
  todayStudySeconds: number;
  totalStudySeconds: number;
  todayDeviceBreakdown: Array<{ deviceId: string; deviceLabel: string; seconds: number }>;
  toggleChecklistItem: (params: {
    itemId: string;
    domain: MissionDomain;
    subjectId: string;
  }) => Promise<void>;
  toggleTodayFocusSubject: (subjectKey: string) => Promise<void>;
  applyAiAutoPlanToday: () => Promise<void>;
  updateMissionConfig: (
    patch: Partial<
      Pick<
        MissionConfig,
        | 'startDateKey'
        | 'examDateKey'
        | 'totalDays'
        | 'dailyStudyHoursTarget'
        | 'dailyMcqTarget'
        | 'dailyCsTarget'
        | 'dailyGsTarget'
      >
    >
  ) => Promise<void>;
  askAiCoach: (query: string) => AiCoachResponse;
}

const MissionContext = createContext<MissionContextValue | null>(null);

const DEFAULT_CONFIG: MissionConfig = {
  id: 'default',
  startDateKey: getTodayKey(),
  examDateKey: OFFICIAL_TRE4_EXAM_DATE,
  totalDays: 114,
  dailyStudyHoursTarget: 5,
  dailyMcqTarget: 60,
  dailyCsTarget: 40,
  dailyGsTarget: 20,
  focusSubjectsByDate: {},
  updatedAt: 0,
};

export const MissionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const {
    manifest,
    questions,
    questionStates,
    attempts,
    examSessions,
    chapterStats,
    subChapterStats,
    notifyExternalMutation,
    onCloudRefreshSubscribe,
  } = useApp();

  const { advAttempts, advStates, advMockSessions, advChapterStats } = useAdvanced();
  const { chapterProgressMap: theoryChapterProgressMap } = useTheory();
  const {
    gsManifest,
    gsAttempts,
    gsStates,
    gsTheoryProgress,
    gsMockSessions,
    subjectProgressMap: gsSubjectProgressMap,
  } = useBiharGs();

  const [missionLoading, setMissionLoading] = useState(true);
  const [config, setConfig] = useState<MissionConfig>(DEFAULT_CONFIG);
  const [checklistMap, setChecklistMap] = useState<Map<string, MissionChecklistItem>>(new Map());
  const [studyRecords, setStudyRecords] = useState<MissionStudyTimeRecord[]>([]);
  const [todayKey, setTodayKey] = useState<string>(() => getTodayKey());
  const [isTimerActive, setIsTimerActive] = useState<boolean>(
    () => typeof document === 'undefined' || document.visibilityState === 'visible'
  );
  // Live unsaved seconds accumulated on THIS device since last DB flush
  const [liveDeltaSec, setLiveDeltaSec] = useState<number>(0);

  const deviceIdRef = useRef<string>('local-device');
  const deviceLabelRef = useRef<string>(detectDeviceLabel());
  const liveDeltaRef = useRef<number>(0);
  const currentDateRef = useRef<string>(todayKey);
  const studyRecordsRef = useRef<MissionStudyTimeRecord[]>([]);

  useEffect(() => {
    studyRecordsRef.current = studyRecords;
  }, [studyRecords]);

  const refreshMissionStore = useCallback(async () => {
    try {
      const [cfg, items, studyRows, syncMeta] = await Promise.all([
        getOrCreateMissionConfig(),
        db.missionChecklist.toArray(),
        db.missionStudyTime.toArray(),
        getOrCreateSyncMeta(),
      ]);
      deviceIdRef.current = syncMeta.deviceId;
      setConfig(cfg);
      const map = new Map<string, MissionChecklistItem>();
      for (const item of items) map.set(item.itemId, item);
      setChecklistMap(map);
      setStudyRecords(studyRows);
    } finally {
      setMissionLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMissionStore();
  }, [refreshMissionStore]);

  useEffect(() => {
    return onCloudRefreshSubscribe(() => {
      refreshMissionStore();
    });
  }, [onCloudRefreshSubscribe, refreshMissionStore]);

  // Persist accumulated live seconds cleanly into this device's per-date bucket
  const flushStudySeconds = useCallback(
    async (triggerSync = true) => {
      const delta = liveDeltaRef.current;
      if (delta <= 0) return;
      const dateKey = currentDateRef.current;
      const deviceId = deviceIdRef.current;
      const recordId = `${dateKey}::${deviceId}`;
      liveDeltaRef.current = 0;
      setLiveDeltaSec(0);

      try {
        const existing = await db.missionStudyTime.get(recordId);
        const nextSec = (existing?.activeSeconds || 0) + delta;
        const nextRec: MissionStudyTimeRecord = {
          id: recordId,
          dateKey,
          deviceId,
          deviceLabel: existing?.deviceLabel || deviceLabelRef.current,
          activeSeconds: nextSec,
          updatedAt: Date.now(),
        };
        await db.missionStudyTime.put(nextRec);
        setStudyRecords((prev) => {
          const idx = prev.findIndex((r) => r.id === recordId);
          if (idx >= 0) {
            const copy = [...prev];
            copy[idx] = nextRec;
            return copy;
          }
          return [...prev, nextRec];
        });
        if (triggerSync) notifyExternalMutation();
      } catch {
        // Re-credit delta if DB write failed transiently
        liveDeltaRef.current += delta;
        setLiveDeltaSec(liveDeltaRef.current);
      }
    },
    [notifyExternalMutation]
  );

  // Global active study timer: ticks every second while app tab is open & visible across ALL pages!
  useEffect(() => {
    let flushCounter = 0;
    const tickInterval = window.setInterval(() => {
      if (document.visibilityState !== 'visible') {
        setIsTimerActive(false);
        return;
      }
      setIsTimerActive(true);

      // Handle midnight rollover cleanly
      const nowKey = getTodayKey();
      if (nowKey !== currentDateRef.current) {
        flushStudySeconds(true);
        currentDateRef.current = nowKey;
        setTodayKey(nowKey);
      }

      liveDeltaRef.current += 1;
      setLiveDeltaSec(liveDeltaRef.current);
      flushCounter += 1;
      // Save to IndexedDB every 15s (batched cloud sync pushes every 20s)
      if (flushCounter >= 15) {
        flushCounter = 0;
        flushStudySeconds(true);
      }
    }, 1000);

    const handleVisibility = () => {
      const visible = document.visibilityState === 'visible';
      setIsTimerActive(visible);
      if (!visible) {
        flushStudySeconds(true);
      }
    };

    const handlePageHide = () => {
      flushStudySeconds(true);
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);

    return () => {
      window.clearInterval(tickInterval);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
      flushStudySeconds(false);
    };
  }, [flushStudySeconds]);

  // Aggregate cross-device study seconds per date + cumulative total (Phone + Tablet + Laptop)
  const { studySecondsByDate, todayStudySeconds, totalStudySeconds, todayDeviceBreakdown } =
    useMemo(() => {
      const byDate = new Map<string, number>();
      let total = 0;
      const todayDevMap = new Map<string, { deviceId: string; deviceLabel: string; seconds: number }>();

      for (const rec of studyRecords) {
        const s = Math.max(0, rec.activeSeconds || 0);
        byDate.set(rec.dateKey, (byDate.get(rec.dateKey) || 0) + s);
        total += s;
        if (rec.dateKey === todayKey) {
          todayDevMap.set(rec.deviceId, {
            deviceId: rec.deviceId,
            deviceLabel: rec.deviceLabel || 'Device',
            seconds: s,
          });
        }
      }

      // Add live unsaved seconds for THIS device on todayKey
      if (liveDeltaSec > 0) {
        byDate.set(todayKey, (byDate.get(todayKey) || 0) + liveDeltaSec);
        total += liveDeltaSec;
        const myId = deviceIdRef.current;
        const cur = todayDevMap.get(myId);
        if (cur) {
          todayDevMap.set(myId, { ...cur, seconds: cur.seconds + liveDeltaSec });
        } else {
          todayDevMap.set(myId, {
            deviceId: myId,
            deviceLabel: deviceLabelRef.current,
            seconds: liveDeltaSec,
          });
        }
      }

      return {
        studySecondsByDate: byDate,
        todayStudySeconds: byDate.get(todayKey) || 0,
        totalStudySeconds: total,
        todayDeviceBreakdown: [...todayDevMap.values()].sort((a, b) => b.seconds - a.seconds),
      };
    }, [studyRecords, liveDeltaSec, todayKey]);

  // Throttle full heavy mission recomputation on study time to every 15s (or when persisted) while keeping live clock 1s smooth!
  const stableStudyMinuteBucket = Math.floor(todayStudySeconds / 15);
  const missionState = useMemo(
    () =>
      computeMissionState({
        todayKey,
        config,
        checklistMap,
        studySecondsByDate,
        todayStudySeconds,
        totalStudySeconds,
        manifest,
        questions,
        questionStates,
        attempts,
        examSessions,
        chapterStats,
        subChapterStats,
        advAttempts,
        advStates,
        advExamSessions: advMockSessions,
        advChapterStats,
        theoryChapterProgressMap,
        gsManifest,
        gsAttempts,
        gsStates,
        gsTheoryProgress,
        gsMockSessions,
        gsSubjectProgressMap,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      todayKey,
      config,
      checklistMap,
      stableStudyMinuteBucket,
      studyRecords,
      manifest,
      questions,
      questionStates,
      attempts,
      examSessions,
      chapterStats,
      subChapterStats,
      advAttempts,
      advStates,
      advMockSessions,
      advChapterStats,
      theoryChapterProgressMap,
      gsManifest,
      gsAttempts,
      gsStates,
      gsTheoryProgress,
      gsMockSessions,
      gsSubjectProgressMap,
    ]
  );

  const todayFocusKeys = useMemo(() => {
    const saved = config.focusSubjectsByDate?.[todayKey];
    if (Array.isArray(saved) && saved.length > 0) return saved;
    return missionState.recommendedFocusKeys;
  }, [config.focusSubjectsByDate, todayKey, missionState.recommendedFocusKeys]);

  const toggleChecklistItem = useCallback(
    async ({
      itemId,
      domain,
      subjectId,
    }: {
      itemId: string;
      domain: MissionDomain;
      subjectId: string;
    }) => {
      const existing = checklistMap.get(itemId);
      const now = Date.now();
      const nextChecked = !(existing?.checked ?? false);
      const next: MissionChecklistItem = {
        itemId,
        domain,
        subjectId,
        checked: nextChecked,
        checkedAt: nextChecked ? now : null,
        updatedAt: now,
      };
      await db.missionChecklist.put(next);
      setChecklistMap((prev) => {
        const copy = new Map(prev);
        copy.set(itemId, next);
        return copy;
      });
      notifyExternalMutation();
    },
    [checklistMap, notifyExternalMutation]
  );

  const updateMissionConfig = useCallback(
    async (
      patch: Partial<
        Pick<
          MissionConfig,
          | 'startDateKey'
          | 'examDateKey'
          | 'totalDays'
          | 'dailyStudyHoursTarget'
          | 'dailyMcqTarget'
          | 'dailyCsTarget'
          | 'dailyGsTarget'
        >
      >
    ) => {
      const next: MissionConfig = {
        ...config,
        ...patch,
        updatedAt: Date.now(),
      };
      await db.missionConfig.put(next);
      setConfig(next);
      notifyExternalMutation();
    },
    [config, notifyExternalMutation]
  );

  const toggleTodayFocusSubject = useCallback(
    async (subjectKey: string) => {
      const cur = config.focusSubjectsByDate?.[todayKey]
        ? [...config.focusSubjectsByDate[todayKey]]
        : [...missionState.recommendedFocusKeys];
      const idx = cur.indexOf(subjectKey);
      if (idx >= 0) {
        cur.splice(idx, 1);
      } else {
        cur.push(subjectKey);
      }
      const next: MissionConfig = {
        ...config,
        focusSubjectsByDate: {
          ...(config.focusSubjectsByDate || {}),
          [todayKey]: cur,
        },
        updatedAt: Date.now(),
      };
      await db.missionConfig.put(next);
      setConfig(next);
      notifyExternalMutation();
    },
    [config, todayKey, missionState.recommendedFocusKeys, notifyExternalMutation]
  );

  const applyAiAutoPlanToday = useCallback(async () => {
    const next: MissionConfig = {
      ...config,
      focusSubjectsByDate: {
        ...(config.focusSubjectsByDate || {}),
        [todayKey]: [...missionState.recommendedFocusKeys],
      },
      updatedAt: Date.now(),
    };
    await db.missionConfig.put(next);
    setConfig(next);
    notifyExternalMutation();
  }, [config, todayKey, missionState.recommendedFocusKeys, notifyExternalMutation]);

  const askAiCoach = useCallback(
    (query: string) => generateAiCoachReply(query, missionState, todayKey, todayFocusKeys),
    [missionState, todayKey, todayFocusKeys]
  );

  const value = useMemo<MissionContextValue>(
    () => ({
      missionLoading,
      config,
      checklistMap,
      missionState,
      todayKey,
      todayFocusKeys,
      isTimerActive,
      todayStudySeconds,
      totalStudySeconds,
      todayDeviceBreakdown,
      toggleChecklistItem,
      toggleTodayFocusSubject,
      applyAiAutoPlanToday,
      updateMissionConfig,
      askAiCoach,
    }),
    [
      missionLoading,
      config,
      checklistMap,
      missionState,
      todayKey,
      todayFocusKeys,
      isTimerActive,
      todayStudySeconds,
      totalStudySeconds,
      todayDeviceBreakdown,
      toggleChecklistItem,
      toggleTodayFocusSubject,
      applyAiAutoPlanToday,
      updateMissionConfig,
      askAiCoach,
    ]
  );

  return <MissionContext.Provider value={value}>{children}</MissionContext.Provider>;
};

export function useMission(): MissionContextValue {
  const ctx = useContext(MissionContext);
  if (!ctx) throw new Error('useMission must be used inside MissionProvider');
  return ctx;
}
