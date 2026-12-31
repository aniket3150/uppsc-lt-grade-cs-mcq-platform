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
  computeDailyPackProgress,
  generateDailyPackForDate,
  readCachedDailyPack,
  writeCachedDailyPack,
} from '../utils/dailyPackEngine';
import {
  OFFICIAL_TRE4_EXAM_DATE,
  type AiCoachResponse,
  type DailyPackProgressSummary,
  type MissionChecklistItem,
  type MissionConfig,
  type MissionDailyPack,
  type MissionDomain,
  type MissionStudyTimeRecord,
} from '../types/mission';

const STUDY_TIME_LS_KEY = 'csprep_study_time_v1';
const DEVICE_ID_LS_KEY = 'csprep_device_id_v1';

function detectDeviceLabel(): string {
  if (typeof window === 'undefined') return 'Desktop';
  const w = window.innerWidth;
  if (w < 640) return 'Mobile';
  if (w < 1024) return 'Tablet';
  return 'Desktop';
}

function getSyncDeviceId(): string {
  try {
    const existing = localStorage.getItem(DEVICE_ID_LS_KEY);
    if (existing && existing.length >= 6) return existing;
    const fresh =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `dev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(DEVICE_ID_LS_KEY, fresh);
    return fresh;
  } catch {
    return 'local-device';
  }
}

function readStudyTimeFromLocalStorage(): MissionStudyTimeRecord[] {
  try {
    const raw = localStorage.getItem(STUDY_TIME_LS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Record<string, MissionStudyTimeRecord>;
    if (!parsed || typeof parsed !== 'object') return [];
    return Object.values(parsed).filter(
      (r) => r && typeof r.id === 'string' && typeof r.dateKey === 'string' && typeof r.activeSeconds === 'number'
    );
  } catch {
    return [];
  }
}

function writeStudyTimeToLocalStorage(records: MissionStudyTimeRecord[]): void {
  try {
    const obj: Record<string, MissionStudyTimeRecord> = {};
    for (const r of records) {
      if (r && r.id) obj[r.id] = r;
    }
    localStorage.setItem(STUDY_TIME_LS_KEY, JSON.stringify(obj));
  } catch {
    // ignore storage quota errors
  }
}

function mergeStudyRecordLists(
  a: MissionStudyTimeRecord[],
  b: MissionStudyTimeRecord[]
): MissionStudyTimeRecord[] {
  const map = new Map<string, MissionStudyTimeRecord>();
  for (const r of [...a, ...b]) {
    if (!r || !r.id) continue;
    const cur = map.get(r.id);
    if (!cur) {
      map.set(r.id, { ...r });
    } else {
      map.set(r.id, {
        ...cur,
        ...r,
        activeSeconds: Math.max(cur.activeSeconds || 0, r.activeSeconds || 0),
        updatedAt: Math.max(cur.updatedAt || 0, r.updatedAt || 0),
      });
    }
  }
  return [...map.values()];
}

interface MissionContextValue {
  missionLoading: boolean;
  config: MissionConfig;
  checklistMap: Map<string, MissionChecklistItem>;
  missionState: MissionEngineResult;
  todayKey: string;
  todayFocusKeys: string[];
  /** Live active study timer (persists synchronously every second; pauses when page is hidden/closed) */
  isTimerActive: boolean;
  todayStudySeconds: number;
  totalStudySeconds: number;
  todayDeviceBreakdown: Array<{ deviceId: string; deviceLabel: string; seconds: number }>;
  /** Today's locked 60-Question AI Pack (30 CS + 15 Bihar GK + 15 Bihar GS), auto-rotates tomorrow */
  todayDailyPack: MissionDailyPack | null;
  dailyPackLoading: boolean;
  dailyPackProgress: DailyPackProgressSummary | null;
  getDailyPackByDate: (dateKey: string) => Promise<MissionDailyPack | null>;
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
    gsLoading,
    gsManifest,
    gsAttempts,
    gsStates,
    gsTheoryProgress,
    gsMockSessions,
    subjectProgressMap: gsSubjectProgressMap,
    loadSubjectQuestions,
  } = useBiharGs();

  const [missionLoading, setMissionLoading] = useState(true);
  const [config, setConfig] = useState<MissionConfig>(DEFAULT_CONFIG);
  const [checklistMap, setChecklistMap] = useState<Map<string, MissionChecklistItem>>(new Map());

  // Synchronously hydrate study time from localStorage BEFORE first paint -> ZERO reset on refresh!
  const [studyRecords, setStudyRecords] = useState<MissionStudyTimeRecord[]>(() =>
    readStudyTimeFromLocalStorage()
  );
  const [todayKey, setTodayKey] = useState<string>(() => getTodayKey());
  const [isTimerActive, setIsTimerActive] = useState<boolean>(
    () => typeof document === 'undefined' || document.visibilityState === 'visible'
  );

  // Synchronously hydrate Today's Daily 60-Q Pack from localStorage if already generated today
  const [todayDailyPack, setTodayDailyPack] = useState<MissionDailyPack | null>(() =>
    readCachedDailyPack(getTodayKey())
  );
  const [dailyPackLoading, setDailyPackLoading] = useState<boolean>(false);

  const deviceIdRef = useRef<string>(getSyncDeviceId());
  const deviceLabelRef = useRef<string>(detectDeviceLabel());
  const currentDateRef = useRef<string>(todayKey);
  const studyRecordsRef = useRef<MissionStudyTimeRecord[]>(studyRecords);
  const generatingPackDateRef = useRef<string | null>(null);

  useEffect(() => {
    studyRecordsRef.current = studyRecords;
  }, [studyRecords]);

  // Hydrate Dexie tables and merge monotonically with localStorage mirror (NEVER regresses timer!)
  const refreshMissionStore = useCallback(async () => {
    try {
      const [cfg, items, dbStudyRows, syncMeta, dbTodayPack] = await Promise.all([
        getOrCreateMissionConfig(),
        db.missionChecklist.toArray(),
        db.missionStudyTime.toArray(),
        getOrCreateSyncMeta(),
        db.missionDailyPacks.get(currentDateRef.current),
      ]);

      // Align deviceId with syncMeta & persist synchronously in localStorage
      if (syncMeta?.deviceId) {
        const oldId = deviceIdRef.current;
        deviceIdRef.current = syncMeta.deviceId;
        try {
          localStorage.setItem(DEVICE_ID_LS_KEY, syncMeta.deviceId);
        } catch {
          // ignore
        }
        // If localStorage had seconds under a temporary ID before syncMeta aligned, fold them seamlessly
        if (oldId !== syncMeta.deviceId) {
          const curLS = readStudyTimeFromLocalStorage();
          const remapped = curLS.map((r) =>
            r.deviceId === oldId
              ? { ...r, deviceId: syncMeta.deviceId, id: `${r.dateKey}::${syncMeta.deviceId}` }
              : r
          );
          writeStudyTimeToLocalStorage(remapped);
        }
      }

      setConfig(cfg);
      const map = new Map<string, MissionChecklistItem>();
      for (const item of items) map.set(item.itemId, item);
      setChecklistMap(map);

      // Monotonic merge between localStorage (zero-loss live mirror) and IndexedDB (cloud-synced store)
      const lsRows = readStudyTimeFromLocalStorage();
      const mergedStudy = mergeStudyRecordLists(lsRows, dbStudyRows);
      studyRecordsRef.current = mergedStudy;
      writeStudyTimeToLocalStorage(mergedStudy);
      setStudyRecords(mergedStudy);

      // Push any higher localStorage seconds back into IndexedDB cleanly
      if (mergedStudy.length > 0) {
        await db.missionStudyTime.bulkPut(mergedStudy);
      }

      // Hydrate today's locked Daily Pack if present in DB
      if (dbTodayPack) {
        writeCachedDailyPack(dbTodayPack);
        setTodayDailyPack(dbTodayPack);
      }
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

  // Persist current device's active study row to IndexedDB monotonically
  const syncMyStudyRowToDb = useCallback(
    async (triggerCloudSync = true) => {
      const dateKey = currentDateRef.current;
      const deviceId = deviceIdRef.current;
      const recordId = `${dateKey}::${deviceId}`;
      const localRec = studyRecordsRef.current.find((r) => r.id === recordId);
      if (!localRec || localRec.activeSeconds <= 0) return;

      try {
        const existing = await db.missionStudyTime.get(recordId);
        const bestSec = Math.max(existing?.activeSeconds || 0, localRec.activeSeconds);
        const toSave: MissionStudyTimeRecord = {
          ...localRec,
          activeSeconds: bestSec,
          updatedAt: Date.now(),
        };
        await db.missionStudyTime.put(toSave);
        if (triggerCloudSync) notifyExternalMutation();
      } catch {
        // localStorage already has the exact seconds safe — DB will catch up on next tick
      }
    },
    [notifyExternalMutation]
  );

  // BULLETPROOF LIVE STUDY TIMER:
  // - Counts ONLY when tab is live & visible (pauses immediately when minimized, switched, or closed)
  // - Saves synchronously to localStorage EVERY 1 SECOND -> ZERO lost seconds on F5/Refresh/Close!
  // - Mirrors to IndexedDB + Cloud Sync every 10s and immediately on tab hide
  useEffect(() => {
    let dbSyncTick = 0;

    const tickInterval = window.setInterval(() => {
      if (document.visibilityState !== 'visible') {
        setIsTimerActive(false);
        return;
      }
      setIsTimerActive(true);

      const nowKey = getTodayKey();
      if (nowKey !== currentDateRef.current) {
        syncMyStudyRowToDb(true);
        currentDateRef.current = nowKey;
        setTodayKey(nowKey);
        setTodayDailyPack(readCachedDailyPack(nowKey));
      }

      const dateKey = currentDateRef.current;
      const deviceId = deviceIdRef.current;
      const recordId = `${dateKey}::${deviceId}`;
      const now = Date.now();

      const prevList = studyRecordsRef.current;
      const idx = prevList.findIndex((r) => r.id === recordId);
      let nextList: MissionStudyTimeRecord[];
      if (idx >= 0) {
        nextList = [...prevList];
        nextList[idx] = {
          ...nextList[idx],
          activeSeconds: (nextList[idx].activeSeconds || 0) + 1,
          updatedAt: now,
        };
      } else {
        nextList = [
          ...prevList,
          {
            id: recordId,
            dateKey,
            deviceId,
            deviceLabel: deviceLabelRef.current,
            activeSeconds: 1,
            updatedAt: now,
          },
        ];
      }

      // Synchronous atomic write -> survives instant refresh/close with ZERO data loss!
      studyRecordsRef.current = nextList;
      writeStudyTimeToLocalStorage(nextList);
      setStudyRecords(nextList);

      dbSyncTick += 1;
      if (dbSyncTick >= 10) {
        dbSyncTick = 0;
        syncMyStudyRowToDb(true);
      }
    }, 1000);

    const handleVisibility = () => {
      const visible = document.visibilityState === 'visible';
      setIsTimerActive(visible);
      if (!visible) {
        writeStudyTimeToLocalStorage(studyRecordsRef.current);
        syncMyStudyRowToDb(true);
      }
    };

    const handlePageHide = () => {
      writeStudyTimeToLocalStorage(studyRecordsRef.current);
      syncMyStudyRowToDb(true);
    };

    document.addEventListener('visibilitychange', handleVisibility);
    window.addEventListener('pagehide', handlePageHide);
    window.addEventListener('beforeunload', handlePageHide);

    return () => {
      window.clearInterval(tickInterval);
      document.removeEventListener('visibilitychange', handleVisibility);
      window.removeEventListener('pagehide', handlePageHide);
      window.removeEventListener('beforeunload', handlePageHide);
      writeStudyTimeToLocalStorage(studyRecordsRef.current);
      syncMyStudyRowToDb(false);
    };
  }, [syncMyStudyRowToDb]);

  // Exact Study Time Totals: Today = sum of all devices on todayKey; Total = Today + all previous days across all devices!
  const { studySecondsByDate, todayStudySeconds, totalStudySeconds, todayDeviceBreakdown } =
    useMemo(() => {
      const byDate = new Map<string, number>();
      let total = 0;
      const todayDevMap = new Map<string, { deviceId: string; deviceLabel: string; seconds: number }>();

      for (const rec of studyRecords) {
        const s = Math.max(0, Math.floor(rec.activeSeconds || 0));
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

      return {
        studySecondsByDate: byDate,
        todayStudySeconds: byDate.get(todayKey) || 0,
        totalStudySeconds: total,
        todayDeviceBreakdown: [...todayDevMap.values()].sort((a, b) => b.seconds - a.seconds),
      };
    }, [studyRecords, todayKey]);

  // Throttle heavy Mission analytics recomputation on study ticks to every 15s while keeping UI timer 1s live!
  const stableStudyBucket = Math.floor(todayStudySeconds / 15);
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
      stableStudyBucket,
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

  // Auto-ensure Today's Locked 60-Question AI Pack (30 CS + 15 Bihar GK + 15 Bihar GS)
  useEffect(() => {
    if (
      missionLoading ||
      gsLoading ||
      !manifest ||
      !gsManifest ||
      questions.length === 0 ||
      missionState.csSubjects.length === 0 ||
      missionState.gsSubjects.length === 0
    ) {
      return;
    }

    if (todayDailyPack && todayDailyPack.dateKey === todayKey) return;
    if (generatingPackDateRef.current === todayKey) return;
    generatingPackDateRef.current = todayKey;

    let cancelled = false;
    (async () => {
      try {
        setDailyPackLoading(true);
        const existingInDb = await db.missionDailyPacks.get(todayKey);
        if (existingInDb) {
          writeCachedDailyPack(existingInDb);
          if (!cancelled) setTodayDailyPack(existingInDb);
          return;
        }

        // Check previous day's pack so today rotates cleanly to fresh chapters!
        const allPacks = await db.missionDailyPacks.orderBy('dateKey').reverse().limit(2).toArray();
        const prevPack = allPacks.find((p) => p.dateKey < todayKey) || null;

        const generated = await generateDailyPackForDate({
          dateKey: todayKey,
          previousPack: prevPack,
          csSubjects: missionState.csSubjects,
          gsSubjects: missionState.gsSubjects,
          allCsQuestions: questions,
          questionStates,
          gsStates,
          loadGsSubjectQuestions: loadSubjectQuestions,
        });

        if (generated && !cancelled) {
          await db.missionDailyPacks.put(generated);
          writeCachedDailyPack(generated);
          setTodayDailyPack(generated);
          notifyExternalMutation();
        }
      } finally {
        if (!cancelled) setDailyPackLoading(false);
        generatingPackDateRef.current = null;
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [
    todayKey,
    todayDailyPack,
    missionLoading,
    gsLoading,
    manifest,
    gsManifest,
    questions,
    missionState.csSubjects,
    missionState.gsSubjects,
    questionStates,
    gsStates,
    loadSubjectQuestions,
    notifyExternalMutation,
  ]);

  const getDailyPackByDate = useCallback(async (dateKey: string): Promise<MissionDailyPack | null> => {
    if (todayDailyPack && todayDailyPack.dateKey === dateKey) return todayDailyPack;
    const cached = readCachedDailyPack(dateKey);
    if (cached) return cached;
    const fromDb = await db.missionDailyPacks.get(dateKey);
    if (fromDb) {
      writeCachedDailyPack(fromDb);
      return fromDb;
    }
    return null;
  }, [todayDailyPack]);

  const dailyPackProgress = useMemo(
    () =>
      computeDailyPackProgress({
        pack: todayDailyPack,
        csAttempts: attempts,
        advAttempts,
        csStates: questionStates,
        gsAttempts,
        gsStates,
      }),
    [todayDailyPack, attempts, advAttempts, questionStates, gsAttempts, gsStates]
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
      if (idx >= 0) cur.splice(idx, 1);
      else cur.push(subjectKey);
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
      todayDailyPack,
      dailyPackLoading,
      dailyPackProgress,
      getDailyPackByDate,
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
      todayDailyPack,
      dailyPackLoading,
      dailyPackProgress,
      getDailyPackByDate,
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
