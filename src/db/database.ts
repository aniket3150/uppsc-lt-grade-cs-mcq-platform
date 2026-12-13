import Dexie, { type EntityTable } from 'dexie';
import type {
  Question,
  AttemptRecord,
  QuestionState,
  ExamSession,
  UserSettings,
  BookManifest,
} from '../types';

export interface StoredManifest {
  id: 'current';
  manifest: BookManifest;
  loadedChapters: string[];
  version: string;
}

class CSMCQDatabase extends Dexie {
  questions!: EntityTable<Question, 'id'>;
  attempts!: EntityTable<AttemptRecord, 'id'>;
  questionStates!: EntityTable<QuestionState, 'questionId'>;
  examSessions!: EntityTable<ExamSession, 'id'>;
  settings!: EntityTable<UserSettings, 'id'>;
  meta!: EntityTable<StoredManifest, 'id'>;

  constructor() {
    super('CSMCQPlatformDB');
    this.version(1).stores({
      questions: 'id, chapterId, subChapterId, questionNumber, pdfPage, examName, examYear, language, verificationStatus, hasDiagram',
      attempts: '++id, questionId, chapterId, subChapterId, dateKey, timestamp, mode, examSessionId',
      questionStates: 'questionId, chapterId, subChapterId, latestCorrect, isBookmarked, needsRevision, lastAttemptedAt',
      examSessions: 'id, status, startedAt, completedAt',
      settings: 'id',
      meta: 'id',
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
    lastPracticeSession: null,
  };
  await db.settings.put(defaults);
  return defaults;
}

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

  // Already hydrated with same extraction timestamp & exact question count
  if (
    existingMeta &&
    existingMeta.version === manifest.extractedAt &&
    existingCount === manifest.totalExtractedQuestions
  ) {
    onProgress?.(manifest.chapters.length, manifest.chapters.length, 'Database ready');
    return manifest;
  }

  // Clear stale questions on bundle version update so no duplicate IDs accumulate
  await db.questions.clear();

  // Stage-wise import chapter by chapter (safe, idempotent bulkPut — no duplicates!)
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

// Export full user progress backup as JSON object
export async function exportProgressBackup() {
  const [attempts, questionStates, examSessions, settings] = await Promise.all([
    db.attempts.toArray(),
    db.questionStates.toArray(),
    db.examSessions.toArray(),
    db.settings.get('default'),
  ]);
  return {
    exportType: 'cs-mcq-platform-progress-backup',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    data: {
      attempts,
      questionStates,
      examSessions,
      settings: settings || null,
    },
  };
}

// Restore user progress backup safely
export async function importProgressBackup(payload: unknown): Promise<{
  attempts: number;
  states: number;
  exams: number;
}> {
  if (!payload || typeof payload !== 'object' || !('data' in payload)) {
    throw new Error('Invalid backup file format.');
  }
  const data = (payload as { data: Record<string, unknown> }).data;
  const attempts = Array.isArray(data.attempts) ? (data.attempts as AttemptRecord[]) : [];
  const states = Array.isArray(data.questionStates) ? (data.questionStates as QuestionState[]) : [];
  const exams = Array.isArray(data.examSessions) ? (data.examSessions as ExamSession[]) : [];
  const settings = data.settings as UserSettings | null;

  await db.transaction('rw', [db.attempts, db.questionStates, db.examSessions, db.settings], async () => {
    if (attempts.length > 0) {
      const cleanAttempts = attempts.map(({ id: _ignore, ...rest }) => rest);
      await db.attempts.clear();
      await db.attempts.bulkAdd(cleanAttempts);
    }
    if (states.length > 0) {
      await db.questionStates.bulkPut(states);
    }
    if (exams.length > 0) {
      await db.examSessions.bulkPut(exams);
    }
    if (settings && settings.id === 'default') {
      await db.settings.put(settings);
    }
  });

  return { attempts: attempts.length, states: states.length, exams: exams.length };
}

// Non-destructive bidirectional merge of cloud progress with local IndexedDB
export async function mergeProgressPayload(payload: unknown): Promise<boolean> {
  if (!payload || typeof payload !== 'object' || !('data' in payload)) return false;
  const data = (payload as { data: Record<string, unknown> }).data;
  const remoteAttempts = Array.isArray(data.attempts) ? (data.attempts as AttemptRecord[]) : [];
  const remoteStates = Array.isArray(data.questionStates) ? (data.questionStates as QuestionState[]) : [];
  const remoteExams = Array.isArray(data.examSessions) ? (data.examSessions as ExamSession[]) : [];
  const remoteSettings = data.settings as UserSettings | null;

  const [localAttempts, localStates, localExams, localSettings] = await Promise.all([
    db.attempts.toArray(),
    db.questionStates.toArray(),
    db.examSessions.toArray(),
    db.settings.get('default'),
  ]);

  // 1. Merge attempts (deduplicate by questionId + timestamp + selectedOption)
  const attemptKey = (a: AttemptRecord) => `${a.questionId}|${a.timestamp}|${a.selectedOption}`;
  const seenAttempts = new Set(localAttempts.map(attemptKey));
  const newAttempts: Omit<AttemptRecord, 'id'>[] = [];
  for (const ra of remoteAttempts) {
    const k = attemptKey(ra);
    if (!seenAttempts.has(k)) {
      seenAttempts.add(k);
      const { id: _ignore, ...rest } = ra;
      newAttempts.push(rest);
    }
  }

  // 2. Merge questionStates (keep latest attempt, max counts, union bookmarks/flags, latest note)
  const localStateMap = new Map(localStates.map((s) => [s.questionId, s]));
  const mergedStates: QuestionState[] = [];
  for (const rs of remoteStates) {
    const ls = localStateMap.get(rs.questionId);
    if (!ls) {
      mergedStates.push(rs);
    } else {
      const remoteNewer = (rs.lastAttemptedAt || 0) > (ls.lastAttemptedAt || 0);
      const remoteNoteNewer = (rs.noteUpdatedAt || 0) > (ls.noteUpdatedAt || 0);
      mergedStates.push({
        ...ls,
        lastSelectedOption: remoteNewer ? rs.lastSelectedOption : ls.lastSelectedOption,
        latestCorrect: remoteNewer ? rs.latestCorrect : ls.latestCorrect,
        lastAttemptedAt: Math.max(rs.lastAttemptedAt || 0, ls.lastAttemptedAt || 0) || null,
        everIncorrect: ls.everIncorrect || rs.everIncorrect,
        attemptCount: Math.max(ls.attemptCount, rs.attemptCount),
        retryCount: Math.max(ls.retryCount, rs.retryCount),
        correctCount: Math.max(ls.correctCount, rs.correctCount),
        incorrectCount: Math.max(ls.incorrectCount, rs.incorrectCount),
        isBookmarked: ls.isBookmarked || rs.isBookmarked,
        needsRevision: ls.needsRevision || rs.needsRevision,
        note: remoteNoteNewer ? rs.note : ls.note || rs.note,
        noteUpdatedAt: Math.max(ls.noteUpdatedAt || 0, rs.noteUpdatedAt || 0) || null,
        masteryBox: remoteNewer ? rs.masteryBox : ls.masteryBox,
        nextReviewAt: remoteNewer ? rs.nextReviewAt : ls.nextReviewAt,
      });
    }
  }

  // 3. Merge examSessions (prefer completed over in_progress, or latest timestamp)
  const localExamMap = new Map(localExams.map((e) => [e.id, e]));
  const mergedExams: ExamSession[] = [];
  for (const re of remoteExams) {
    const le = localExamMap.get(re.id);
    if (!le) {
      mergedExams.push(re);
    } else if (re.status === 'completed' && le.status !== 'completed') {
      mergedExams.push(re);
    } else if ((re.completedAt || re.startedAt) > (le.completedAt || le.startedAt)) {
      mergedExams.push(re);
    }
  }

  // 4. Merge lastPracticeSession if remote is newer
  let mergedSettings: UserSettings | null = null;
  if (remoteSettings && remoteSettings.id === 'default') {
    if (!localSettings) {
      mergedSettings = remoteSettings;
    } else {
      const rTs = remoteSettings.lastPracticeSession?.updatedAt || 0;
      const lTs = localSettings.lastPracticeSession?.updatedAt || 0;
      if (rTs > lTs) {
        mergedSettings = { ...localSettings, lastPracticeSession: remoteSettings.lastPracticeSession };
      }
    }
  }

  const changed =
    newAttempts.length > 0 || mergedStates.length > 0 || mergedExams.length > 0 || mergedSettings !== null;

  if (changed) {
    await db.transaction('rw', [db.attempts, db.questionStates, db.examSessions, db.settings], async () => {
      if (newAttempts.length > 0) await db.attempts.bulkAdd(newAttempts);
      if (mergedStates.length > 0) await db.questionStates.bulkPut(mergedStates);
      if (mergedExams.length > 0) await db.examSessions.bulkPut(mergedExams);
      if (mergedSettings) await db.settings.put(mergedSettings);
    });
  }
  return changed;
}

export async function pullCloudProgress(): Promise<{
  configured: boolean;
  merged: boolean;
  syncedAt: string | null;
  error?: string;
}> {
  try {
    const res = await fetch('/api/progress', { credentials: 'include', cache: 'no-store' });
    if (!res.ok) {
      return { configured: false, merged: false, syncedAt: null, error: `HTTP ${res.status}` };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { configured: false, merged: false, syncedAt: null };
    }
    const json = await res.json();
    if (!json.configured) {
      return { configured: false, merged: false, syncedAt: null };
    }
    let merged = false;
    if (json.payload) {
      merged = await mergeProgressPayload(json.payload);
    }
    return { configured: true, merged, syncedAt: json.updatedAt || json.payload?.syncedAt || null };
  } catch (err) {
    return {
      configured: false,
      merged: false,
      syncedAt: null,
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}

export async function pushCloudProgress(): Promise<{
  configured: boolean;
  saved: boolean;
  syncedAt: string | null;
  error?: string;
}> {
  try {
    const payload = await exportProgressBackup();
    const res = await fetch('/api/progress', {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      return { configured: false, saved: false, syncedAt: null, error: `HTTP ${res.status}` };
    }
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { configured: false, saved: false, syncedAt: null };
    }
    const json = await res.json();
    return {
      configured: Boolean(json.configured),
      saved: Boolean(json.saved),
      syncedAt: json.syncedAt || null,
      error: json.error,
    };
  } catch (err) {
    return {
      configured: false,
      saved: false,
      syncedAt: null,
      error: err instanceof Error ? err.message : 'Network error',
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
