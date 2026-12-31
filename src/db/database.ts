import Dexie, { type EntityTable } from 'dexie';
import type {
  Question,
  AttemptRecord,
  QuestionState,
  ExamSession,
  UserSettings,
  BookManifest,
} from '../types';
import type {
  AdvancedBankManifest,
  AdvancedQuestion,
  AdvAttemptRecord,
  AdvMockSession,
  AdvQuestionState,
  AdvUserSettings,
  SyncMetaRecord,
} from '../types/advanced';
import type { TheorySettings, TheoryTopicProgress } from '../types/theory';
import type {
  GsAttemptRecord,
  GsMockSession,
  GsQuestionState,
  GsTheoryProgress,
  GsUserSettings,
} from '../types/biharGs';
import {
  OFFICIAL_TRE4_EXAM_DATE,
  type MissionChecklistItem,
  type MissionConfig,
  type MissionDailyPack,
  type MissionStudyTimeRecord,
} from '../types/mission';

export interface StoredManifest {
  id: 'current';
  manifest: BookManifest;
  loadedChapters: string[];
  version: string;
}

export interface StoredAdvManifest {
  id: 'current';
  manifest: AdvancedBankManifest;
  loadedChapters: string[];
  version: string;
}

class CSMCQDatabase extends Dexie {
  // === EXISTING UPPSC LT GRADE PDF QUESTION BANK (100% PRESERVED) ===
  questions!: EntityTable<Question, 'id'>;
  attempts!: EntityTable<AttemptRecord, 'id'>;
  questionStates!: EntityTable<QuestionState, 'questionId'>;
  examSessions!: EntityTable<ExamSession, 'id'>;
  settings!: EntityTable<UserSettings, 'id'>;
  meta!: EntityTable<StoredManifest, 'id'>;

  // === COMPLETELY INDEPENDENT ADVANCED QUESTION BANK (BIHAR TRE 4.0 — 200 Qs/CH) ===
  advQuestions!: EntityTable<AdvancedQuestion, 'id'>;
  advAttempts!: EntityTable<AdvAttemptRecord, 'id'>;
  advQuestionStates!: EntityTable<AdvQuestionState, 'questionId'>;
  advExamSessions!: EntityTable<AdvMockSession, 'id'>;
  advSettings!: EntityTable<AdvUserSettings, 'id'>;
  advMeta!: EntityTable<StoredAdvManifest, 'id'>;
  syncMeta!: EntityTable<SyncMetaRecord, 'id'>;

  // === COMPLETELY INDEPENDENT THEORY / STUDY NOTES PROGRESS ===
  theoryProgress!: EntityTable<TheoryTopicProgress, 'topicId'>;
  theorySettings!: EntityTable<TheorySettings, 'id'>;

  // === COMPLETELY INDEPENDENT BIHAR SPECIAL & GENERAL STUDIES (TRE 4.0 + AEDO) ===
  gsAttempts!: EntityTable<GsAttemptRecord, 'id'>;
  gsQuestionStates!: EntityTable<GsQuestionState, 'questionId'>;
  gsTheoryProgress!: EntityTable<GsTheoryProgress, 'sectionId'>;
  gsExamSessions!: EntityTable<GsMockSession, 'id'>;
  gsSettings!: EntityTable<GsUserSettings, 'id'>;

  // === COMPLETELY INDEPENDENT 100-DAY MISSION TRE 4.0 COMMAND CENTER ===
  missionConfig!: EntityTable<MissionConfig, 'id'>;
  missionChecklist!: EntityTable<MissionChecklistItem, 'itemId'>;
  missionStudyTime!: EntityTable<MissionStudyTimeRecord, 'id'>;
  missionDailyPacks!: EntityTable<MissionDailyPack, 'dateKey'>;

  constructor() {
    super('CSMCQPlatformDB');

    // Original v1 schema — preserved verbatim for non-destructive migration
    this.version(1).stores({
      questions:
        'id, chapterId, subChapterId, questionNumber, pdfPage, examName, examYear, language, verificationStatus, hasDiagram',
      attempts: '++id, questionId, chapterId, subChapterId, dateKey, timestamp, mode, examSessionId',
      questionStates:
        'questionId, chapterId, subChapterId, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      examSessions: 'id, status, startedAt, completedAt',
      settings: 'id',
      meta: 'id',
    });

    // Additive v2 migration — adds strictly separate tables for Advanced Question Bank & Sync metadata
    this.version(2).stores({
      questions:
        'id, chapterId, subChapterId, questionNumber, pdfPage, examName, examYear, language, verificationStatus, hasDiagram',
      attempts: '++id, questionId, chapterId, subChapterId, dateKey, timestamp, mode, examSessionId',
      questionStates:
        'questionId, chapterId, subChapterId, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      examSessions: 'id, status, startedAt, completedAt',
      settings: 'id',
      meta: 'id',
      advQuestions: 'id, chapterId, subChapter, questionNumber, difficulty, category, priority, conceptTag',
      advAttempts: '++id, questionId, chapterId, conceptTag, dateKey, timestamp, mode, examSessionId',
      advQuestionStates:
        'questionId, chapterId, conceptTag, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt, nextReviewAt',
      advExamSessions: 'id, status, startedAt, completedAt',
      advSettings: 'id',
      advMeta: 'id',
      syncMeta: 'id',
    });

    // Additive v3 migration — adds strictly separate tables for Theory Study Notes progress & bookmarks
    this.version(3).stores({
      questions:
        'id, chapterId, subChapterId, questionNumber, pdfPage, examName, examYear, language, verificationStatus, hasDiagram',
      attempts: '++id, questionId, chapterId, subChapterId, dateKey, timestamp, mode, examSessionId',
      questionStates:
        'questionId, chapterId, subChapterId, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      examSessions: 'id, status, startedAt, completedAt',
      settings: 'id',
      meta: 'id',
      advQuestions: 'id, chapterId, subChapter, questionNumber, difficulty, category, priority, conceptTag',
      advAttempts: '++id, questionId, chapterId, conceptTag, dateKey, timestamp, mode, examSessionId',
      advQuestionStates:
        'questionId, chapterId, conceptTag, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt, nextReviewAt',
      advExamSessions: 'id, status, startedAt, completedAt',
      advSettings: 'id',
      advMeta: 'id',
      syncMeta: 'id',
      theoryProgress: 'topicId, chapterId, subChapterId, isCompleted, isBookmarked, lastReadAt',
      theorySettings: 'id',
    });

    // Additive v4 migration — adds strictly separate tables for Bihar Special & GS (TRE 4.0 + AEDO)
    this.version(4).stores({
      questions:
        'id, chapterId, subChapterId, questionNumber, pdfPage, examName, examYear, language, verificationStatus, hasDiagram',
      attempts: '++id, questionId, chapterId, subChapterId, dateKey, timestamp, mode, examSessionId',
      questionStates:
        'questionId, chapterId, subChapterId, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      examSessions: 'id, status, startedAt, completedAt',
      settings: 'id',
      meta: 'id',
      advQuestions: 'id, chapterId, subChapter, questionNumber, difficulty, category, priority, conceptTag',
      advAttempts: '++id, questionId, chapterId, conceptTag, dateKey, timestamp, mode, examSessionId',
      advQuestionStates:
        'questionId, chapterId, conceptTag, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt, nextReviewAt',
      advExamSessions: 'id, status, startedAt, completedAt',
      advSettings: 'id',
      advMeta: 'id',
      syncMeta: 'id',
      theoryProgress: 'topicId, chapterId, subChapterId, isCompleted, isBookmarked, lastReadAt',
      theorySettings: 'id',
      gsAttempts: '++id, questionId, subjectId, questionType, prepTrack, dateKey, timestamp, mode, examSessionId',
      gsQuestionStates:
        'questionId, subjectId, questionType, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      gsTheoryProgress: 'sectionId, subjectId, isCompleted, isBookmarked, lastReadAt',
      gsExamSessions: 'id, status, startedAt, completedAt',
      gsSettings: 'id',
    });

    // Additive v5 migration — adds independent Mission TRE 4.0 100-day sprint config & study checklist
    this.version(5).stores({
      questions:
        'id, chapterId, subChapterId, questionNumber, pdfPage, examName, examYear, language, verificationStatus, hasDiagram',
      attempts: '++id, questionId, chapterId, subChapterId, dateKey, timestamp, mode, examSessionId',
      questionStates:
        'questionId, chapterId, subChapterId, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      examSessions: 'id, status, startedAt, completedAt',
      settings: 'id',
      meta: 'id',
      advQuestions: 'id, chapterId, subChapter, questionNumber, difficulty, category, priority, conceptTag',
      advAttempts: '++id, questionId, chapterId, conceptTag, dateKey, timestamp, mode, examSessionId',
      advQuestionStates:
        'questionId, chapterId, conceptTag, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt, nextReviewAt',
      advExamSessions: 'id, status, startedAt, completedAt',
      advSettings: 'id',
      advMeta: 'id',
      syncMeta: 'id',
      theoryProgress: 'topicId, chapterId, subChapterId, isCompleted, isBookmarked, lastReadAt',
      theorySettings: 'id',
      gsAttempts: '++id, questionId, subjectId, questionType, prepTrack, dateKey, timestamp, mode, examSessionId',
      gsQuestionStates:
        'questionId, subjectId, questionType, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      gsTheoryProgress: 'sectionId, subjectId, isCompleted, isBookmarked, lastReadAt',
      gsExamSessions: 'id, status, startedAt, completedAt',
      gsSettings: 'id',
      missionConfig: 'id',
      missionChecklist: 'itemId, domain, subjectId, checked, updatedAt',
    });

    // Additive v6 migration — adds device-isolated cross-device study hours tracker
    this.version(6).stores({
      questions:
        'id, chapterId, subChapterId, questionNumber, pdfPage, examName, examYear, language, verificationStatus, hasDiagram',
      attempts: '++id, questionId, chapterId, subChapterId, dateKey, timestamp, mode, examSessionId',
      questionStates:
        'questionId, chapterId, subChapterId, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      examSessions: 'id, status, startedAt, completedAt',
      settings: 'id',
      meta: 'id',
      advQuestions: 'id, chapterId, subChapter, questionNumber, difficulty, category, priority, conceptTag',
      advAttempts: '++id, questionId, chapterId, conceptTag, dateKey, timestamp, mode, examSessionId',
      advQuestionStates:
        'questionId, chapterId, conceptTag, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt, nextReviewAt',
      advExamSessions: 'id, status, startedAt, completedAt',
      advSettings: 'id',
      advMeta: 'id',
      syncMeta: 'id',
      theoryProgress: 'topicId, chapterId, subChapterId, isCompleted, isBookmarked, lastReadAt',
      theorySettings: 'id',
      gsAttempts: '++id, questionId, subjectId, questionType, prepTrack, dateKey, timestamp, mode, examSessionId',
      gsQuestionStates:
        'questionId, subjectId, questionType, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      gsTheoryProgress: 'sectionId, subjectId, isCompleted, isBookmarked, lastReadAt',
      gsExamSessions: 'id, status, startedAt, completedAt',
      gsSettings: 'id',
      missionConfig: 'id',
      missionChecklist: 'itemId, domain, subjectId, checked, updatedAt',
      missionStudyTime: 'id, dateKey, deviceId, updatedAt',
    });

    // Additive v7 migration — adds locked Daily 60-Question AI Pack per dateKey
    this.version(7).stores({
      questions:
        'id, chapterId, subChapterId, questionNumber, pdfPage, examName, examYear, language, verificationStatus, hasDiagram',
      attempts: '++id, questionId, chapterId, subChapterId, dateKey, timestamp, mode, examSessionId',
      questionStates:
        'questionId, chapterId, subChapterId, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      examSessions: 'id, status, startedAt, completedAt',
      settings: 'id',
      meta: 'id',
      advQuestions: 'id, chapterId, subChapter, questionNumber, difficulty, category, priority, conceptTag',
      advAttempts: '++id, questionId, chapterId, conceptTag, dateKey, timestamp, mode, examSessionId',
      advQuestionStates:
        'questionId, chapterId, conceptTag, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt, nextReviewAt',
      advExamSessions: 'id, status, startedAt, completedAt',
      advSettings: 'id',
      advMeta: 'id',
      syncMeta: 'id',
      theoryProgress: 'topicId, chapterId, subChapterId, isCompleted, isBookmarked, lastReadAt',
      theorySettings: 'id',
      gsAttempts: '++id, questionId, subjectId, questionType, prepTrack, dateKey, timestamp, mode, examSessionId',
      gsQuestionStates:
        'questionId, subjectId, questionType, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      gsTheoryProgress: 'sectionId, subjectId, isCompleted, isBookmarked, lastReadAt',
      gsExamSessions: 'id, status, startedAt, completedAt',
      gsSettings: 'id',
      missionConfig: 'id',
      missionChecklist: 'itemId, domain, subjectId, checked, updatedAt',
      missionStudyTime: 'id, dateKey, deviceId, updatedAt',
      missionDailyPacks: 'dateKey, updatedAt',
    });
  }
}

export const db = new CSMCQDatabase();

export function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export async function getOrCreateSettings(): Promise<UserSettings> {
  const existing = await db.settings.get('default');
  if (existing) return existing;
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches;
  const defaults: UserSettings = {
    id: 'default',
    theme: prefersDark ? 'dark' : 'light',
    dailyGoal: 30,
    languageDisplay: 'both',
    fontSize: 'md',
    autoAdvance: false,
    lastPracticeSession: null,
  };
  await db.settings.put(defaults);
  return defaults;
}

export async function getOrCreateAdvSettings(): Promise<AdvUserSettings> {
  const existing = await db.advSettings.get('default');
  if (existing) return existing;
  const defaults: AdvUserSettings = {
    id: 'default',
    lastPractice: null,
    updatedAt: Date.now(),
  };
  await db.advSettings.put(defaults);
  return defaults;
}

export async function getOrCreateSyncMeta(): Promise<SyncMetaRecord> {
  const existing = await db.syncMeta.get('default');
  if (existing) return existing;
  const deviceId =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID()
      : `dev-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const defaults: SyncMetaRecord = {
    id: 'default',
    revision: 0,
    pendingSync: false,
    lastSyncedAt: null,
    lastError: null,
    deviceId,
  };
  await db.syncMeta.put(defaults);
  return defaults;
}

export async function markPendingSync(pending: boolean, extra?: Partial<SyncMetaRecord>): Promise<void> {
  const cur = await getOrCreateSyncMeta();
  await db.syncMeta.put({
    ...cur,
    pendingSync: pending,
    ...extra,
  });
}

// === Hydrate EXISTING PDF Question Bank (unchanged behavior) ===
export async function hydrateDatabaseFromBundle(
  onProgress?: (loaded: number, total: number, label: string) => void
): Promise<BookManifest> {
  const manifestRes = await fetch('/data/manifest.json');
  if (!manifestRes.ok) {
    throw new Error(`Failed to load /data/manifest.json (${manifestRes.status})`);
  }
  const manifest: BookManifest = await manifestRes.json();
  const existingMeta = await db.meta.get('current');
  const existingCount = await db.questions.count();

  if (
    existingMeta &&
    existingMeta.version === manifest.extractedAt &&
    existingCount === manifest.totalExtractedQuestions
  ) {
    onProgress?.(manifest.chapters.length, manifest.chapters.length, 'Database ready');
    return manifest;
  }

  await db.questions.clear();

  const loadedChapters: string[] = [];
  const total = manifest.chapters.length;

  for (let i = 0; i < manifest.chapters.length; i++) {
    const ch = manifest.chapters[i];
    onProgress?.(i, total, `Loading Chapter ${ch.id}: ${ch.shortName}`);
    const res = await fetch(ch.dataFile);
    if (!res.ok) {
      throw new Error(`Failed to load chapter file ${ch.dataFile}`);
    }
    const questions: Question[] = await res.json();
    await db.questions.bulkPut(questions);
    loadedChapters.push(ch.id);
  }

  await db.meta.put({
    id: 'current',
    manifest,
    loadedChapters,
    version: manifest.extractedAt,
  });

  onProgress?.(total, total, 'All 14 chapters loaded');
  return manifest;
}

// === Hydrate INDEPENDENT Bihar TRE 4.0 Advanced Question Bank (200 Qs / chapter) ===
export async function hydrateAdvancedBankFromBundle(
  onProgress?: (loaded: number, total: number, label: string) => void
): Promise<AdvancedBankManifest | null> {
  try {
    const res = await fetch('/data/advanced/manifest.json');
    if (!res.ok) return null;
    const manifest: AdvancedBankManifest = await res.json();
    const existingMeta = await db.advMeta.get('current');
    const existingCount = await db.advQuestions.count();

    if (
      existingMeta &&
      existingMeta.version === manifest.generatedAt &&
      existingCount === manifest.totalQuestions
    ) {
      onProgress?.(manifest.chapters.length, manifest.chapters.length, 'Advanced Bank ready');
      return manifest;
    }

    await db.advQuestions.clear();
    const loadedChapters: string[] = [];
    const total = manifest.chapters.length;

    for (let i = 0; i < manifest.chapters.length; i++) {
      const ch = manifest.chapters[i];
      onProgress?.(i, total, `Loading Bihar TRE 4.0 Ch ${ch.id}: ${ch.shortName}`);
      const chRes = await fetch(ch.dataFile);
      if (!chRes.ok) continue;
      const questions: AdvancedQuestion[] = await chRes.json();
      await db.advQuestions.bulkPut(questions);
      loadedChapters.push(ch.id);
    }

    await db.advMeta.put({
      id: 'current',
      manifest,
      loadedChapters,
      version: manifest.generatedAt,
    });
    onProgress?.(total, total, 'Advanced Bank loaded');
    return manifest;
  } catch {
    return null;
  }
}

export async function getOrCreateTheorySettings(): Promise<TheorySettings> {
  const existing = await db.theorySettings.get('default');
  if (existing) return existing;
  const fresh: TheorySettings = {
    id: 'default',
    lastRead: null,
    updatedAt: 0,
  };
  await db.theorySettings.put(fresh);
  return fresh;
}

export async function getOrCreateGsSettings(): Promise<GsUserSettings> {
  const existing = await db.gsSettings.get('default');
  if (existing) return existing;
  const fresh: GsUserSettings = {
    id: 'default',
    preferredPrepMode: 'all',
    lastPractice: null,
    lastTheoryRead: null,
    deletedGsMockIds: [],
    updatedAt: 0,
  };
  await db.gsSettings.put(fresh);
  return fresh;
}

export async function getOrCreateMissionConfig(): Promise<MissionConfig> {
  const existing = await db.missionConfig.get('default');
  if (existing) {
    // Non-destructively upgrade v5 config with official BPSC TRE 4.0 exam date & daily hours target
    if (!existing.examDateKey || !existing.dailyStudyHoursTarget) {
      const upgraded: MissionConfig = {
        ...existing,
        examDateKey: existing.examDateKey || OFFICIAL_TRE4_EXAM_DATE,
        dailyStudyHoursTarget: existing.dailyStudyHoursTarget || 5,
      };
      await db.missionConfig.put(upgraded);
      return upgraded;
    }
    return existing;
  }
  const fresh: MissionConfig = {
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
  await db.missionConfig.put(fresh);
  return fresh;
}

// === Full Unified Export (Existing CS + Advanced CS + Theory + Independent Bihar GS + Mission + Study Time) ===
export async function exportProgressBackup() {
  const [
    attempts,
    questionStates,
    examSessions,
    settings,
    advAttempts,
    advQuestionStates,
    advExamSessions,
    advSettings,
    theoryProgress,
    theorySettings,
    gsAttempts,
    gsQuestionStates,
    gsTheoryProgress,
    gsExamSessions,
    gsSettings,
    missionConfig,
    missionChecklist,
    missionStudyTime,
    missionDailyPacks,
    syncMeta,
  ] = await Promise.all([
    db.attempts.toArray(),
    db.questionStates.toArray(),
    db.examSessions.toArray(),
    db.settings.get('default'),
    db.advAttempts.toArray(),
    db.advQuestionStates.toArray(),
    db.advExamSessions.toArray(),
    db.advSettings.get('default'),
    db.theoryProgress.toArray(),
    db.theorySettings.get('default'),
    db.gsAttempts.toArray(),
    db.gsQuestionStates.toArray(),
    db.gsTheoryProgress.toArray(),
    db.gsExamSessions.toArray(),
    db.gsSettings.get('default'),
    db.missionConfig.get('default'),
    db.missionChecklist.toArray(),
    db.missionStudyTime.toArray(),
    db.missionDailyPacks.toArray(),
    getOrCreateSyncMeta(),
  ]);

  return {
    exportType: 'cs-mcq-platform-progress-backup',
    schemaVersion: 2,
    revision: syncMeta.revision || 0,
    deviceId: syncMeta.deviceId,
    exportedAt: new Date().toISOString(),
    data: {
      attempts,
      questionStates,
      examSessions,
      settings: settings || null,
      advAttempts,
      advQuestionStates,
      advExamSessions,
      advSettings: advSettings || null,
      theoryProgress,
      theorySettings: theorySettings || null,
      gsAttempts,
      gsQuestionStates,
      gsTheoryProgress,
      gsExamSessions,
      gsSettings: gsSettings || null,
      missionConfig: missionConfig || null,
      missionChecklist,
      missionStudyTime,
      missionDailyPacks,
    },
  };
}

// Restore backup safely (preserves both modules)
export async function importProgressBackup(payload: unknown): Promise<{
  attempts: number;
  states: number;
  exams: number;
  advAttempts: number;
  advStates: number;
  advExams: number;
}> {
  if (!payload || typeof payload !== 'object' || !('data' in payload)) {
    throw new Error('Invalid backup file format.');
  }
  const data = (payload as { data: Record<string, unknown> }).data;
  const attempts = Array.isArray(data.attempts) ? (data.attempts as AttemptRecord[]) : [];
  const states = Array.isArray(data.questionStates) ? (data.questionStates as QuestionState[]) : [];
  const exams = Array.isArray(data.examSessions) ? (data.examSessions as ExamSession[]) : [];
  const settings = data.settings as UserSettings | null;

  const advAttempts = Array.isArray(data.advAttempts) ? (data.advAttempts as AdvAttemptRecord[]) : [];
  const advStates = Array.isArray(data.advQuestionStates) ? (data.advQuestionStates as AdvQuestionState[]) : [];
  const advExams = Array.isArray(data.advExamSessions) ? (data.advExamSessions as AdvMockSession[]) : [];
  const advSettings = data.advSettings as AdvUserSettings | null;

  await db.transaction(
    'rw',
    [
      db.attempts,
      db.questionStates,
      db.examSessions,
      db.settings,
      db.advAttempts,
      db.advQuestionStates,
      db.advExamSessions,
      db.advSettings,
    ],
    async () => {
      if (attempts.length > 0) {
        const cleanAttempts = attempts.map(({ id: _ignore, ...rest }) => rest);
        await db.attempts.clear();
        await db.attempts.bulkAdd(cleanAttempts);
      }
      if (states.length > 0) await db.questionStates.bulkPut(states);
      if (exams.length > 0) await db.examSessions.bulkPut(exams);
      if (settings && settings.id === 'default') await db.settings.put(settings);

      if (advAttempts.length > 0) {
        const cleanAdv = advAttempts.map(({ id: _ignore, ...rest }) => rest);
        await db.advAttempts.clear();
        await db.advAttempts.bulkAdd(cleanAdv);
      }
      if (advStates.length > 0) await db.advQuestionStates.bulkPut(advStates);
      if (advExams.length > 0) await db.advExamSessions.bulkPut(advExams);
      if (advSettings && advSettings.id === 'default') await db.advSettings.put(advSettings);
    }
  );

  return {
    attempts: attempts.length,
    states: states.length,
    exams: exams.length,
    advAttempts: advAttempts.length,
    advStates: advStates.length,
    advExams: advExams.length,
  };
}

// Field-level Last-Write-Wins merge helper (handles bookmark toggle/untoggle + concurrent edits cleanly!)
function mergeStateArrays<
  T extends {
    questionId: string;
    lastSelectedOption: string | null;
    latestCorrect: boolean | null;
    everIncorrect: boolean;
    attemptCount: number;
    retryCount: number;
    correctCount: number;
    incorrectCount: number;
    isBookmarked: boolean;
    bookmarkUpdatedAt?: number | null;
    needsRevision: boolean;
    revisionUpdatedAt?: number | null;
    lastAttemptedAt: number | null;
    note?: string;
    noteUpdatedAt?: number | null;
    masteryBox?: number;
    nextReviewAt?: number | null;
  }
>(localArr: T[], remoteArr: T[]): T[] {
  const localMap = new Map(localArr.map((s) => [s.questionId, s]));
  const toPut: T[] = [];

  for (const rs of remoteArr) {
    const ls = localMap.get(rs.questionId);
    if (!ls) {
      toPut.push(rs);
      continue;
    }

    const rAttemptNewer = (rs.lastAttemptedAt || 0) > (ls.lastAttemptedAt || 0);
    const rBmTs = rs.bookmarkUpdatedAt ?? (rs.isBookmarked ? 1 : 0);
    const lBmTs = ls.bookmarkUpdatedAt ?? (ls.isBookmarked ? 1 : 0);
    const useRemoteBm = rBmTs > lBmTs;

    const rRevTs = rs.revisionUpdatedAt ?? (rs.needsRevision ? 1 : 0);
    const lRevTs = ls.revisionUpdatedAt ?? (ls.needsRevision ? 1 : 0);
    const useRemoteRev = rRevTs > lRevTs;

    const rNoteTs = rs.noteUpdatedAt || 0;
    const lNoteTs = ls.noteUpdatedAt || 0;
    const useRemoteNote = rNoteTs > lNoteTs;

    const merged: T = {
      ...ls,
      lastSelectedOption: rAttemptNewer ? rs.lastSelectedOption : ls.lastSelectedOption,
      latestCorrect: rAttemptNewer ? rs.latestCorrect : ls.latestCorrect,
      lastAttemptedAt: Math.max(rs.lastAttemptedAt || 0, ls.lastAttemptedAt || 0) || null,
      everIncorrect: ls.everIncorrect || rs.everIncorrect,
      attemptCount: Math.max(ls.attemptCount, rs.attemptCount),
      retryCount: Math.max(ls.retryCount, rs.retryCount),
      correctCount: Math.max(ls.correctCount, rs.correctCount),
      incorrectCount: Math.max(ls.incorrectCount, rs.incorrectCount),
      masteryBox: rAttemptNewer ? rs.masteryBox : ls.masteryBox,
      nextReviewAt: rAttemptNewer ? rs.nextReviewAt : ls.nextReviewAt,
      isBookmarked: useRemoteBm ? rs.isBookmarked : ls.isBookmarked,
      bookmarkUpdatedAt: Math.max(rBmTs, lBmTs) || null,
      needsRevision: useRemoteRev ? rs.needsRevision : ls.needsRevision,
      revisionUpdatedAt: Math.max(rRevTs, lRevTs) || null,
      note: useRemoteNote ? rs.note : ls.note,
      noteUpdatedAt: Math.max(rNoteTs, lNoteTs) || null,
    };

    if (JSON.stringify(merged) !== JSON.stringify(ls)) {
      toPut.push(merged);
    }
  }
  return toPut;
}

// Non-destructive bidirectional merge of cloud progress with local IndexedDB (both PDF Bank & Advanced Bank!)
export async function mergeProgressPayload(payload: unknown): Promise<boolean> {
  if (!payload || typeof payload !== 'object' || !('data' in payload)) return false;
  const pObj = payload as { revision?: number; syncedAt?: string; data: Record<string, unknown> };
  const data = pObj.data;

  const remoteAttempts = Array.isArray(data.attempts) ? (data.attempts as AttemptRecord[]) : [];
  const remoteStates = Array.isArray(data.questionStates) ? (data.questionStates as QuestionState[]) : [];
  const remoteExams = Array.isArray(data.examSessions) ? (data.examSessions as ExamSession[]) : [];
  const remoteSettings = data.settings as UserSettings | null;

  const remoteAdvAttempts = Array.isArray(data.advAttempts) ? (data.advAttempts as AdvAttemptRecord[]) : [];
  const remoteAdvStates = Array.isArray(data.advQuestionStates) ? (data.advQuestionStates as AdvQuestionState[]) : [];
  const remoteAdvExams = Array.isArray(data.advExamSessions) ? (data.advExamSessions as AdvMockSession[]) : [];
  const remoteAdvSettings = data.advSettings as AdvUserSettings | null;
  const remoteTheoryProgress = Array.isArray(data.theoryProgress)
    ? (data.theoryProgress as TheoryTopicProgress[])
    : [];
  const remoteTheorySettings = data.theorySettings as TheorySettings | null;
  const remoteGsAttempts = Array.isArray(data.gsAttempts) ? (data.gsAttempts as GsAttemptRecord[]) : [];
  const remoteGsStates = Array.isArray(data.gsQuestionStates) ? (data.gsQuestionStates as GsQuestionState[]) : [];
  const remoteGsTheory = Array.isArray(data.gsTheoryProgress) ? (data.gsTheoryProgress as GsTheoryProgress[]) : [];
  const remoteGsExams = Array.isArray(data.gsExamSessions) ? (data.gsExamSessions as GsMockSession[]) : [];
  const remoteGsSettings = data.gsSettings as GsUserSettings | null;
  const remoteMissionConfig = data.missionConfig as MissionConfig | null;
  const remoteMissionChecklist = Array.isArray(data.missionChecklist)
    ? (data.missionChecklist as MissionChecklistItem[])
    : [];
  const remoteMissionStudyTime = Array.isArray(data.missionStudyTime)
    ? (data.missionStudyTime as MissionStudyTimeRecord[])
    : [];
  const remoteMissionDailyPacks = Array.isArray(data.missionDailyPacks)
    ? (data.missionDailyPacks as MissionDailyPack[])
    : [];

  const [
    localAttempts,
    localStates,
    localExams,
    localSettings,
    localAdvAttempts,
    localAdvStates,
    localAdvExams,
    localAdvSettings,
    localTheoryProgress,
    localTheorySettings,
    localGsAttempts,
    localGsStates,
    localGsTheory,
    localGsExams,
    localGsSettings,
    localMissionConfig,
    localMissionChecklist,
    localMissionStudyTime,
    localMissionDailyPacks,
  ] = await Promise.all([
    db.attempts.toArray(),
    db.questionStates.toArray(),
    db.examSessions.toArray(),
    db.settings.get('default'),
    db.advAttempts.toArray(),
    db.advQuestionStates.toArray(),
    db.advExamSessions.toArray(),
    db.advSettings.get('default'),
    db.theoryProgress.toArray(),
    db.theorySettings.get('default'),
    db.gsAttempts.toArray(),
    db.gsQuestionStates.toArray(),
    db.gsTheoryProgress.toArray(),
    db.gsExamSessions.toArray(),
    db.gsSettings.get('default'),
    db.missionConfig.get('default'),
    db.missionChecklist.toArray(),
    db.missionStudyTime.toArray(),
    db.missionDailyPacks.toArray(),
  ]);

  // 1. Deduplicated attempts union (PDF Bank)
  const aKey = (a: { questionId: string; timestamp: number; selectedOption: string }) =>
    `${a.questionId}|${a.timestamp}|${a.selectedOption}`;
  const seenA = new Set(localAttempts.map(aKey));
  const newAttempts: Omit<AttemptRecord, 'id'>[] = [];
  for (const ra of remoteAttempts) {
    const k = aKey(ra);
    if (!seenA.has(k)) {
      seenA.add(k);
      const { id: _ignore, ...rest } = ra;
      newAttempts.push(rest);
    }
  }

  // 2. Deduplicated attempts union (Advanced Bank)
  const seenAdvA = new Set(localAdvAttempts.map(aKey));
  const newAdvAttempts: Omit<AdvAttemptRecord, 'id'>[] = [];
  for (const ra of remoteAdvAttempts) {
    const k = aKey(ra);
    if (!seenAdvA.has(k)) {
      seenAdvA.add(k);
      const { id: _ignore, ...rest } = ra;
      newAdvAttempts.push(rest);
    }
  }

  // 3. Field-level LWW states merge (both banks)
  const mergedStates = mergeStateArrays(localStates, remoteStates);
  const mergedAdvStates = mergeStateArrays(localAdvStates, remoteAdvStates);

  // 4. Exam sessions merge (both banks)
  const localExamMap = new Map(localExams.map((e) => [e.id, e]));
  const mergedExams: ExamSession[] = [];
  for (const re of remoteExams) {
    const le = localExamMap.get(re.id);
    if (!le) mergedExams.push(re);
    else if (re.status === 'completed' && le.status !== 'completed') mergedExams.push(re);
    else if (le.status !== 'completed' && (re.completedAt || re.startedAt) > (le.completedAt || le.startedAt)) {
      mergedExams.push(re);
    }
  }

  const deletedAdvMockSet = new Set<string>([
    ...(localAdvSettings?.deletedMockIds || []),
    ...(remoteAdvSettings?.deletedMockIds || []),
  ]);
  const advExamsToDelete = localAdvExams
    .filter((e) => deletedAdvMockSet.has(e.id))
    .map((e) => e.id);

  const localAdvExamMap = new Map(localAdvExams.map((e) => [e.id, e]));
  const mergedAdvExams: AdvMockSession[] = [];
  for (const re of remoteAdvExams) {
    if (deletedAdvMockSet.has(re.id)) continue;
    const le = localAdvExamMap.get(re.id);
    if (!le) mergedAdvExams.push(re);
    else if (re.status === 'completed' && le.status !== 'completed') mergedAdvExams.push(re);
    else if (
      le.status !== 'completed' &&
      (re.updatedAt || re.completedAt || re.startedAt) > (le.updatedAt || le.completedAt || le.startedAt)
    ) {
      mergedAdvExams.push(re);
    }
  }

  // 5. Settings merge
  let mergedSettings: UserSettings | null = null;
  if (remoteSettings && remoteSettings.id === 'default') {
    if (!localSettings) mergedSettings = remoteSettings;
    else {
      const rTs = remoteSettings.lastPracticeSession?.updatedAt || 0;
      const lTs = localSettings.lastPracticeSession?.updatedAt || 0;
      if (rTs > lTs) {
        mergedSettings = { ...localSettings, lastPracticeSession: remoteSettings.lastPracticeSession };
      }
    }
  }

  let mergedAdvSettings: AdvUserSettings | null = null;
  if (remoteAdvSettings && remoteAdvSettings.id === 'default') {
    const mergedDeleted = [...deletedAdvMockSet];
    const localDeletedLen = localAdvSettings?.deletedMockIds?.length || 0;
    if (!localAdvSettings) {
      mergedAdvSettings = { ...remoteAdvSettings, deletedMockIds: mergedDeleted };
    } else if (
      (remoteAdvSettings.updatedAt || 0) > (localAdvSettings.updatedAt || 0) ||
      mergedDeleted.length > localDeletedLen
    ) {
      const rLpTs = remoteAdvSettings.lastPractice?.updatedAt || 0;
      const lLpTs = localAdvSettings.lastPractice?.updatedAt || 0;
      mergedAdvSettings = {
        ...localAdvSettings,
        ...remoteAdvSettings,
        lastPractice: rLpTs >= lLpTs ? remoteAdvSettings.lastPractice : localAdvSettings.lastPractice,
        deletedMockIds: mergedDeleted,
        updatedAt: Math.max(localAdvSettings.updatedAt || 0, remoteAdvSettings.updatedAt || 0),
      };
    }
  }

  // 6. Independent Theory progress & settings merge (field-level LWW)
  const localTheoryMap = new Map(localTheoryProgress.map((t) => [t.topicId, t]));
  const mergedTheoryProgress: TheoryTopicProgress[] = [];
  for (const rt of remoteTheoryProgress) {
    const lt = localTheoryMap.get(rt.topicId);
    if (!lt) {
      mergedTheoryProgress.push(rt);
      continue;
    }
    const rCompTs = rt.completedUpdatedAt ?? (rt.isCompleted ? 1 : 0);
    const lCompTs = lt.completedUpdatedAt ?? (lt.isCompleted ? 1 : 0);
    const rBmTs = rt.bookmarkUpdatedAt ?? (rt.isBookmarked ? 1 : 0);
    const lBmTs = lt.bookmarkUpdatedAt ?? (lt.isBookmarked ? 1 : 0);
    const mergedT: TheoryTopicProgress = {
      ...lt,
      isCompleted: rCompTs > lCompTs ? rt.isCompleted : lt.isCompleted,
      completedUpdatedAt: Math.max(rCompTs, lCompTs) || null,
      isBookmarked: rBmTs > lBmTs ? rt.isBookmarked : lt.isBookmarked,
      bookmarkUpdatedAt: Math.max(rBmTs, lBmTs) || null,
      lastReadAt: Math.max(rt.lastReadAt || 0, lt.lastReadAt || 0) || null,
    };
    if (JSON.stringify(mergedT) !== JSON.stringify(lt)) {
      mergedTheoryProgress.push(mergedT);
    }
  }

  let mergedTheorySettings: TheorySettings | null = null;
  if (remoteTheorySettings && remoteTheorySettings.id === 'default') {
    const rReadTs = remoteTheorySettings.lastRead?.updatedAt || 0;
    const lReadTs = localTheorySettings?.lastRead?.updatedAt || 0;
    if (!localTheorySettings || rReadTs > lReadTs) {
      mergedTheorySettings = remoteTheorySettings;
    }
  }

  // 7. Independent Bihar Special & GS progress merge (attempts, states, theory, mocks, tombstones)
  const seenGsA = new Set(localGsAttempts.map(aKey));
  const newGsAttempts: Omit<GsAttemptRecord, 'id'>[] = [];
  for (const ra of remoteGsAttempts) {
    const k = aKey(ra);
    if (!seenGsA.has(k)) {
      seenGsA.add(k);
      const { id: _ignore, ...rest } = ra;
      newGsAttempts.push(rest);
    }
  }
  const mergedGsStates = mergeStateArrays(localGsStates, remoteGsStates);

  const localGsTheoryMap = new Map(localGsTheory.map((t) => [t.sectionId, t]));
  const mergedGsTheory: GsTheoryProgress[] = [];
  for (const rt of remoteGsTheory) {
    const lt = localGsTheoryMap.get(rt.sectionId);
    if (!lt) {
      mergedGsTheory.push(rt);
      continue;
    }
    const rCompTs = rt.completedUpdatedAt ?? (rt.isCompleted ? 1 : 0);
    const lCompTs = lt.completedUpdatedAt ?? (lt.isCompleted ? 1 : 0);
    const rBmTs = rt.bookmarkUpdatedAt ?? (rt.isBookmarked ? 1 : 0);
    const lBmTs = lt.bookmarkUpdatedAt ?? (lt.isBookmarked ? 1 : 0);
    const mergedT: GsTheoryProgress = {
      ...lt,
      isCompleted: rCompTs > lCompTs ? rt.isCompleted : lt.isCompleted,
      completedUpdatedAt: Math.max(rCompTs, lCompTs) || null,
      isBookmarked: rBmTs > lBmTs ? rt.isBookmarked : lt.isBookmarked,
      bookmarkUpdatedAt: Math.max(rBmTs, lBmTs) || null,
      lastReadAt: Math.max(rt.lastReadAt || 0, lt.lastReadAt || 0) || null,
    };
    if (JSON.stringify(mergedT) !== JSON.stringify(lt)) mergedGsTheory.push(mergedT);
  }

  const deletedGsMockSet = new Set<string>([
    ...(localGsSettings?.deletedGsMockIds || []),
    ...(remoteGsSettings?.deletedGsMockIds || []),
  ]);
  const gsExamsToDelete = localGsExams.filter((e) => deletedGsMockSet.has(e.id)).map((e) => e.id);
  const localGsExamMap = new Map(localGsExams.map((e) => [e.id, e]));
  const mergedGsExams: GsMockSession[] = [];
  for (const re of remoteGsExams) {
    if (deletedGsMockSet.has(re.id)) continue;
    const le = localGsExamMap.get(re.id);
    if (!le) mergedGsExams.push(re);
    else if (re.status === 'completed' && le.status !== 'completed') mergedGsExams.push(re);
    else if (
      le.status !== 'completed' &&
      (re.updatedAt || re.completedAt || re.startedAt) > (le.updatedAt || le.completedAt || le.startedAt)
    ) {
      mergedGsExams.push(re);
    }
  }

  let mergedGsSettings: GsUserSettings | null = null;
  if (remoteGsSettings && remoteGsSettings.id === 'default') {
    const mergedDel = [...deletedGsMockSet];
    const localDelLen = localGsSettings?.deletedGsMockIds?.length || 0;
    if (!localGsSettings) {
      mergedGsSettings = { ...remoteGsSettings, deletedGsMockIds: mergedDel };
    } else if (
      (remoteGsSettings.updatedAt || 0) > (localGsSettings.updatedAt || 0) ||
      mergedDel.length > localDelLen
    ) {
      mergedGsSettings = {
        ...localGsSettings,
        ...remoteGsSettings,
        deletedGsMockIds: mergedDel,
        updatedAt: Math.max(localGsSettings.updatedAt || 0, remoteGsSettings.updatedAt || 0),
      };
    }
  }

  // 8. Independent 100-Day Mission TRE 4.0 config & checklist merge (field-level LWW)
  const localMissionMap = new Map(localMissionChecklist.map((m) => [m.itemId, m]));
  const mergedMissionChecklist: MissionChecklistItem[] = [];
  for (const rm of remoteMissionChecklist) {
    const lm = localMissionMap.get(rm.itemId);
    if (!lm) {
      mergedMissionChecklist.push(rm);
      continue;
    }
    if ((rm.updatedAt || 0) > (lm.updatedAt || 0)) {
      mergedMissionChecklist.push(rm);
    }
  }

  let mergedMissionConfig: MissionConfig | null = null;
  if (remoteMissionConfig && remoteMissionConfig.id === 'default') {
    if (!localMissionConfig) {
      mergedMissionConfig = remoteMissionConfig;
    } else if ((remoteMissionConfig.updatedAt || 0) > (localMissionConfig.updatedAt || 0)) {
      mergedMissionConfig = {
        ...localMissionConfig,
        ...remoteMissionConfig,
        focusSubjectsByDate: {
          ...(localMissionConfig.focusSubjectsByDate || {}),
          ...(remoteMissionConfig.focusSubjectsByDate || {}),
        },
        updatedAt: Math.max(localMissionConfig.updatedAt || 0, remoteMissionConfig.updatedAt || 0),
      };
    }
  }

  // 9. Cross-device study hours merge (monotonic Math.max per dateKey::deviceId so Phone+Laptop+Tablet sum cleanly!)
  const localStudyMap = new Map(localMissionStudyTime.map((r) => [r.id, r]));
  const mergedMissionStudyTime: MissionStudyTimeRecord[] = [];
  for (const rs of remoteMissionStudyTime) {
    if (!rs || typeof rs.id !== 'string') continue;
    const ls = localStudyMap.get(rs.id);
    if (!ls) {
      mergedMissionStudyTime.push(rs);
      continue;
    }
    const maxSec = Math.max(ls.activeSeconds || 0, rs.activeSeconds || 0);
    const maxTs = Math.max(ls.updatedAt || 0, rs.updatedAt || 0);
    if (maxSec > (ls.activeSeconds || 0) || maxTs > (ls.updatedAt || 0)) {
      mergedMissionStudyTime.push({
        ...ls,
        ...rs,
        activeSeconds: maxSec,
        updatedAt: maxTs,
      });
    }
  }

  // 10. Locked Daily 60-Q Pack merge (earliest created pack wins per dateKey so devices share identical daily questions!)
  const localPackMap = new Map(localMissionDailyPacks.map((p) => [p.dateKey, p]));
  const mergedMissionDailyPacks: MissionDailyPack[] = [];
  for (const rp of remoteMissionDailyPacks) {
    if (!rp || typeof rp.dateKey !== 'string') continue;
    const lp = localPackMap.get(rp.dateKey);
    if (!lp) {
      mergedMissionDailyPacks.push(rp);
    } else if ((rp.createdAt || Number.MAX_SAFE_INTEGER) < (lp.createdAt || Number.MAX_SAFE_INTEGER)) {
      mergedMissionDailyPacks.push(rp);
    }
  }

  const changed =
    newAttempts.length > 0 ||
    mergedStates.length > 0 ||
    mergedExams.length > 0 ||
    mergedSettings !== null ||
    newAdvAttempts.length > 0 ||
    mergedAdvStates.length > 0 ||
    mergedAdvExams.length > 0 ||
    advExamsToDelete.length > 0 ||
    mergedAdvSettings !== null ||
    mergedTheoryProgress.length > 0 ||
    mergedTheorySettings !== null ||
    newGsAttempts.length > 0 ||
    mergedGsStates.length > 0 ||
    mergedGsTheory.length > 0 ||
    mergedGsExams.length > 0 ||
    gsExamsToDelete.length > 0 ||
    mergedGsSettings !== null ||
    mergedMissionChecklist.length > 0 ||
    mergedMissionConfig !== null ||
    mergedMissionStudyTime.length > 0 ||
    mergedMissionDailyPacks.length > 0;

  if (changed) {
    await db.transaction(
      'rw',
      [
        db.attempts,
        db.questionStates,
        db.examSessions,
        db.settings,
        db.advAttempts,
        db.advQuestionStates,
        db.advExamSessions,
        db.advSettings,
        db.theoryProgress,
        db.theorySettings,
        db.gsAttempts,
        db.gsQuestionStates,
        db.gsTheoryProgress,
        db.gsExamSessions,
        db.gsSettings,
        db.missionConfig,
        db.missionChecklist,
        db.missionStudyTime,
        db.missionDailyPacks,
      ],
      async () => {
        if (newAttempts.length > 0) await db.attempts.bulkAdd(newAttempts);
        if (mergedStates.length > 0) await db.questionStates.bulkPut(mergedStates);
        if (mergedExams.length > 0) await db.examSessions.bulkPut(mergedExams);
        if (mergedSettings) await db.settings.put(mergedSettings);

        if (newAdvAttempts.length > 0) await db.advAttempts.bulkAdd(newAdvAttempts);
        if (mergedAdvStates.length > 0) await db.advQuestionStates.bulkPut(mergedAdvStates);
        if (mergedAdvExams.length > 0) await db.advExamSessions.bulkPut(mergedAdvExams);
        if (advExamsToDelete.length > 0) await db.advExamSessions.bulkDelete(advExamsToDelete);
        if (mergedAdvSettings) await db.advSettings.put(mergedAdvSettings);

        if (mergedTheoryProgress.length > 0) await db.theoryProgress.bulkPut(mergedTheoryProgress);
        if (mergedTheorySettings) await db.theorySettings.put(mergedTheorySettings);

        if (newGsAttempts.length > 0) await db.gsAttempts.bulkAdd(newGsAttempts);
        if (mergedGsStates.length > 0) await db.gsQuestionStates.bulkPut(mergedGsStates);
        if (mergedGsTheory.length > 0) await db.gsTheoryProgress.bulkPut(mergedGsTheory);
        if (mergedGsExams.length > 0) await db.gsExamSessions.bulkPut(mergedGsExams);
        if (gsExamsToDelete.length > 0) await db.gsExamSessions.bulkDelete(gsExamsToDelete);
        if (mergedGsSettings) await db.gsSettings.put(mergedGsSettings);

        if (mergedMissionChecklist.length > 0) await db.missionChecklist.bulkPut(mergedMissionChecklist);
        if (mergedMissionConfig) await db.missionConfig.put(mergedMissionConfig);
        if (mergedMissionStudyTime.length > 0) await db.missionStudyTime.bulkPut(mergedMissionStudyTime);
        if (mergedMissionDailyPacks.length > 0) await db.missionDailyPacks.bulkPut(mergedMissionDailyPacks);
      }
    );
  }

  if (typeof pObj.revision === 'number') {
    const sm = await getOrCreateSyncMeta();
    if (pObj.revision > sm.revision) {
      await db.syncMeta.put({
        ...sm,
        revision: pObj.revision,
        lastSyncedAt: pObj.syncedAt || sm.lastSyncedAt,
      });
    }
  }

  return changed;
}

export async function pullCloudProgress(): Promise<{
  configured: boolean;
  merged: boolean;
  revision: number;
  syncedAt: string | null;
  error?: string;
}> {
  try {
    const res = await fetch('/api/progress', { credentials: 'include', cache: 'no-store' });
    if (!res.ok) {
      return { configured: false, merged: false, revision: 0, syncedAt: null, error: `HTTP ${res.status}` };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { configured: false, merged: false, revision: 0, syncedAt: null };
    }
    const json = await res.json();
    if (!json.configured) {
      return { configured: false, merged: false, revision: 0, syncedAt: null };
    }
    let merged = false;
    if (json.payload) {
      merged = await mergeProgressPayload(json.payload);
    }
    const syncedAt = json.updatedAt || json.payload?.syncedAt || null;
    await markPendingSync(false, {
      revision: json.revision || 0,
      lastSyncedAt: syncedAt,
      lastError: null,
    });
    return { configured: true, merged, revision: json.revision || 0, syncedAt };
  } catch (err) {
    return {
      configured: false,
      merged: false,
      revision: 0,
      syncedAt: null,
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}

export async function pushCloudProgress(options?: { keepalive?: boolean }): Promise<{
  configured: boolean;
  saved: boolean;
  mergedFromServer: boolean;
  revision: number;
  syncedAt: string | null;
  error?: string;
}> {
  try {
    const payload = await exportProgressBackup();
    const res = await fetch('/api/progress', {
      method: 'PUT',
      credentials: 'include',
      keepalive: Boolean(options?.keepalive),
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      await markPendingSync(true, { lastError: `HTTP ${res.status}` });
      return {
        configured: false,
        saved: false,
        mergedFromServer: false,
        revision: 0,
        syncedAt: null,
        error: `HTTP ${res.status}`,
      };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { configured: false, saved: false, mergedFromServer: false, revision: 0, syncedAt: null };
    }
    const json = await res.json();
    let mergedFromServer = false;
    // Apply canonical merged state returned by server so any concurrent edits from another device immediately appear!
    if (json.saved && json.payload && !options?.keepalive) {
      mergedFromServer = await mergeProgressPayload(json.payload);
    }
    if (json.saved) {
      await markPendingSync(false, {
        revision: json.revision || 0,
        lastSyncedAt: json.syncedAt || new Date().toISOString(),
        lastError: null,
      });
    }
    return {
      configured: Boolean(json.configured),
      saved: Boolean(json.saved),
      mergedFromServer,
      revision: json.revision || 0,
      syncedAt: json.syncedAt || null,
      error: json.error,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Network error';
    await markPendingSync(true, { lastError: msg });
    return {
      configured: false,
      saved: false,
      mergedFromServer: false,
      revision: 0,
      syncedAt: null,
      error: msg,
    };
  }
}

// Stage-wise import of custom question JSON batch (deduplicated by question id)
export async function importQuestionBatch(questions: Question[]): Promise<number> {
  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error('Expected a non-empty JSON array of questions.');
  }
  const valid = questions.filter((q) => q && typeof q.id === 'string' && typeof q.questionText === 'string');
  if (valid.length === 0) {
    throw new Error('No valid question records found in the file.');
  }
  await db.questions.bulkPut(valid);
  return valid.length;
}
