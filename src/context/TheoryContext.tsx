import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { db, getOrCreateTheorySettings } from '../db/database';
import { useApp } from './AppContext';
import type {
  TheoryChapterData,
  TheoryLastRead,
  TheoryManifest,
  TheorySearchEntry,
  TheorySettings,
  TheoryTopicProgress,
} from '../types/theory';

export interface TheoryChapterProgressSummary {
  chapterId: string;
  totalTopics: number;
  completedTopics: number;
  bookmarkedTopics: number;
  completionPct: number;
}

interface TheoryContextValue {
  theoryLoading: boolean;
  theoryManifest: TheoryManifest | null;
  searchIndex: TheorySearchEntry[];
  progressMap: Map<string, TheoryTopicProgress>;
  theorySettings: TheorySettings;
  chapterProgressMap: Map<string, TheoryChapterProgressSummary>;
  overallStats: {
    totalChapters: number;
    totalSubChapters: number;
    totalTopics: number;
    completedTopics: number;
    bookmarkedTopics: number;
    completionPct: number;
    totalWordCount: number;
    totalPdfCovered: number;
    totalPdfAnalyzed: number;
  };
  loadChapterTheory: (chapterId: string) => Promise<TheoryChapterData | null>;
  toggleTopicCompleted: (params: { topicId: string; chapterId: string; subChapterId: string }) => Promise<void>;
  toggleTopicBookmarked: (params: { topicId: string; chapterId: string; subChapterId: string }) => Promise<void>;
  markLastRead: (lastRead: TheoryLastRead) => Promise<void>;
}

const TheoryContext = createContext<TheoryContextValue | null>(null);

const DEFAULT_SETTINGS: TheorySettings = {
  id: 'default',
  lastRead: null,
  updatedAt: 0,
};

export const TheoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { notifyExternalMutation, onCloudRefreshSubscribe } = useApp();

  const [theoryLoading, setTheoryLoading] = useState(true);
  const [theoryManifest, setTheoryManifest] = useState<TheoryManifest | null>(null);
  const [searchIndex, setSearchIndex] = useState<TheorySearchEntry[]>([]);
  const [progressMap, setProgressMap] = useState<Map<string, TheoryTopicProgress>>(new Map());
  const [theorySettings, setTheorySettings] = useState<TheorySettings>(DEFAULT_SETTINGS);

  const chapterCacheRef = useRef<Map<string, TheoryChapterData>>(new Map());

  const refreshLocalProgress = useCallback(async () => {
    const [allProg, userSet] = await Promise.all([
      db.theoryProgress.toArray(),
      getOrCreateTheorySettings(),
    ]);
    const map = new Map<string, TheoryTopicProgress>();
    for (const p of allProg) map.set(p.topicId, p);
    setProgressMap(map);
    setTheorySettings(userSet);
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setTheoryLoading(true);
        const [mRes, sRes] = await Promise.all([
          fetch('/data/theory/manifest.json').catch(() => null),
          fetch('/data/theory/search-index.json').catch(() => null),
          refreshLocalProgress(),
        ]);
        if (mounted && mRes && mRes.ok) {
          setTheoryManifest((await mRes.json()) as TheoryManifest);
        }
        if (mounted && sRes && sRes.ok) {
          setSearchIndex((await sRes.json()) as TheorySearchEntry[]);
        }
      } finally {
        if (mounted) setTheoryLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [refreshLocalProgress]);

  useEffect(() => {
    return onCloudRefreshSubscribe(() => {
      refreshLocalProgress();
    });
  }, [onCloudRefreshSubscribe, refreshLocalProgress]);

  const loadChapterTheory = useCallback(async (chapterId: string): Promise<TheoryChapterData | null> => {
    const cached = chapterCacheRef.current.get(chapterId);
    if (cached) return cached;
    try {
      const res = await fetch(`/data/theory/theory-ch-${chapterId}.json`);
      if (!res.ok) return null;
      const data = (await res.json()) as TheoryChapterData;
      chapterCacheRef.current.set(chapterId, data);
      return data;
    } catch {
      return null;
    }
  }, []);

  const toggleTopicCompleted = useCallback(
    async ({ topicId, chapterId, subChapterId }: { topicId: string; chapterId: string; subChapterId: string }) => {
      const existing = await db.theoryProgress.get(topicId);
      const now = Date.now();
      const next: TheoryTopicProgress = existing
        ? {
            ...existing,
            isCompleted: !existing.isCompleted,
            completedUpdatedAt: now,
            lastReadAt: now,
          }
        : {
            topicId,
            chapterId,
            subChapterId,
            isCompleted: true,
            completedUpdatedAt: now,
            isBookmarked: false,
            bookmarkUpdatedAt: null,
            lastReadAt: now,
          };
      await db.theoryProgress.put(next);
      setProgressMap((prev) => {
        const m = new Map(prev);
        m.set(topicId, next);
        return m;
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const toggleTopicBookmarked = useCallback(
    async ({ topicId, chapterId, subChapterId }: { topicId: string; chapterId: string; subChapterId: string }) => {
      const existing = await db.theoryProgress.get(topicId);
      const now = Date.now();
      const next: TheoryTopicProgress = existing
        ? {
            ...existing,
            isBookmarked: !existing.isBookmarked,
            bookmarkUpdatedAt: now,
          }
        : {
            topicId,
            chapterId,
            subChapterId,
            isCompleted: false,
            completedUpdatedAt: null,
            isBookmarked: true,
            bookmarkUpdatedAt: now,
            lastReadAt: now,
          };
      await db.theoryProgress.put(next);
      setProgressMap((prev) => {
        const m = new Map(prev);
        m.set(topicId, next);
        return m;
      });
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const markLastRead = useCallback(
    async (lastRead: TheoryLastRead) => {
      const next: TheorySettings = {
        id: 'default',
        lastRead,
        updatedAt: Date.now(),
      };
      setTheorySettings(next);
      await db.theorySettings.put(next);
      notifyExternalMutation();
    },
    [notifyExternalMutation]
  );

  const { chapterProgressMap, overallStats } = useMemo(() => {
    const chMap = new Map<string, TheoryChapterProgressSummary>();
    let completedTotal = 0;
    let bookmarkedTotal = 0;

    if (theoryManifest) {
      for (const ch of theoryManifest.chapters) {
        chMap.set(ch.chapterId, {
          chapterId: ch.chapterId,
          totalTopics: ch.topicCount,
          completedTopics: 0,
          bookmarkedTopics: 0,
          completionPct: 0,
        });
      }
    }

    for (const p of progressMap.values()) {
      const rec = chMap.get(p.chapterId);
      if (p.isCompleted) {
        completedTotal++;
        if (rec) rec.completedTopics++;
      }
      if (p.isBookmarked) {
        bookmarkedTotal++;
        if (rec) rec.bookmarkedTopics++;
      }
    }

    for (const rec of chMap.values()) {
      rec.completionPct =
        rec.totalTopics > 0 ? Math.min(100, Math.round((rec.completedTopics / rec.totalTopics) * 100)) : 0;
    }

    const totalTopics = theoryManifest?.totalTopics || 0;
    return {
      chapterProgressMap: chMap,
      overallStats: {
        totalChapters: theoryManifest?.totalChapters || 14,
        totalSubChapters: theoryManifest?.totalSubChapters || 114,
        totalTopics,
        completedTopics: completedTotal,
        bookmarkedTopics: bookmarkedTotal,
        completionPct: totalTopics > 0 ? Math.round((completedTotal / totalTopics) * 100) : 0,
        totalWordCount: theoryManifest?.totalWordCount || 0,
        totalPdfCovered: theoryManifest?.totalOriginalPdfQuestionsMapped || 0,
        totalPdfAnalyzed: theoryManifest?.totalOriginalPdfQuestionsAnalyzed || 3617,
      },
    };
  }, [theoryManifest, progressMap]);

  return (
    <TheoryContext.Provider
      value={{
        theoryLoading,
        theoryManifest,
        searchIndex,
        progressMap,
        theorySettings,
        chapterProgressMap,
        overallStats,
        loadChapterTheory,
        toggleTopicCompleted,
        toggleTopicBookmarked,
        markLastRead,
      }}
    >
      {children}
    </TheoryContext.Provider>
  );
};

export function useTheory() {
  const ctx = useContext(TheoryContext);
  if (!ctx) throw new Error('useTheory must be used within TheoryProvider');
  return ctx;
}
