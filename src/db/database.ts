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
