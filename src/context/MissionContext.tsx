import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { db, getOrCreateMissionConfig, getTodayKey } from '../db/database';
import { useApp } from './AppContext';
import { useAdvanced } from './AdvancedContext';
import { useTheory } from './TheoryContext';
import { useBiharGs } from './BiharGsContext';
import {
  computeMissionState,
  generateAiCoachReply,
  type MissionEngineResult,
} from '../utils/missionEngine';
import type {
  AiCoachResponse,
  MissionChecklistItem,
  MissionConfig,
  MissionDomain,
} from '../types/mission';

interface MissionContextValue {
  missionLoading: boolean;
  config: MissionConfig;
  checklistMap: Map<string, MissionChecklistItem>;
  missionState: MissionEngineResult;
  todayKey: string;
  todayFocusKeys: string[];
  toggleChecklistItem: (params: {
    itemId: string;
    domain: MissionDomain;
    subjectId: string;
  }) => Promise<void>;
  toggleTodayFocusSubject: (subjectKey: string) => Promise<void>;
  applyAiAutoPlanToday: () => Promise<void>;
  updateMissionConfig: (patch: Partial<Pick<MissionConfig, 'startDateKey' | 'totalDays' | 'dailyMcqTarget' | 'dailyCsTarget' | 'dailyGsTarget'>>) => Promise<void>;
  askAiCoach: (query: string) => AiCoachResponse;
}

const MissionContext = createContext<MissionContextValue | null>(null);

const DEFAULT_CONFIG: MissionConfig = {
  id: 'default',
  startDateKey: getTodayKey(),
  totalDays: 100,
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
  const todayKey = getTodayKey();

  const refreshMissionStore = useCallback(async () => {
    try {
      const [cfg, items] = await Promise.all([
        getOrCreateMissionConfig(),
        db.missionChecklist.toArray(),
      ]);
      setConfig(cfg);
      const map = new Map<string, MissionChecklistItem>();
      for (const item of items) map.set(item.itemId, item);
      setChecklistMap(map);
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

  const missionState = useMemo(
    () =>
      computeMissionState({
        todayKey,
        config,
        checklistMap,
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
    [
      todayKey,
      config,
      checklistMap,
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
          'startDateKey' | 'totalDays' | 'dailyMcqTarget' | 'dailyCsTarget' | 'dailyGsTarget'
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
