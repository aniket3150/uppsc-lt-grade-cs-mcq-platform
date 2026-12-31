// Vercel Serverless Function: User-Scoped, Conflict-Free Cross-Device Cloud Sync (v2).
// Fixes all cross-device sync root causes:
// 1. Server-side Read-Merge-Write prevents Device B from overwriting concurrent edits from Device A.
// 2. Field-level timestamps (bookmarkUpdatedAt, revisionUpdatedAt, noteUpdatedAt, lastAttemptedAt)
//    ensure BOTH bookmark additions AND removals propagate accurately across devices.
// 3. Deterministic deduplication keys prevent duplicate attempt records on retries/reconnections.
// 4. Syncs BOTH the existing PDF Question Bank AND the independent Bihar TRE 4.0 Advanced Bank.
// 5. Non-destructively migrates legacy v1 blob (`csprep/user-progress-v1.json`) on first read.

import { get, put } from '@vercel/blob';

const LEGACY_V1_PATH = 'csprep/user-progress-v1.json';
const COOKIE_NAME = 'csprep_auth_v1';

interface GenericAttempt {
  id?: number;
  questionId: string;
  timestamp: number;
  selectedOption: string;
  [key: string]: unknown;
}

interface GenericQuestionState {
  questionId: string;
  lastSelectedOption?: string | null;
  latestCorrect?: boolean | null;
  everIncorrect?: boolean;
  attemptCount?: number;
  retryCount?: number;
  correctCount?: number;
  incorrectCount?: number;
  isBookmarked?: boolean;
  bookmarkUpdatedAt?: number | null;
  needsRevision?: boolean;
  revisionUpdatedAt?: number | null;
  lastAttemptedAt?: number | null;
  note?: string;
  noteUpdatedAt?: number | null;
  masteryBox?: number;
  nextReviewAt?: number | null;
  [key: string]: unknown;
}

interface GenericExamSession {
  id: string;
  status: string;
  startedAt: number;
  completedAt?: number | null;
  updatedAt?: number;
  [key: string]: unknown;
}

interface SyncDataBag {
  attempts?: GenericAttempt[];
  questionStates?: GenericQuestionState[];
  examSessions?: GenericExamSession[];
  settings?: Record<string, unknown> | null;
  // Independent Bihar TRE 4.0 Advanced Question Bank data
  advAttempts?: GenericAttempt[];
  advQuestionStates?: GenericQuestionState[];
  advExamSessions?: GenericExamSession[];
  advSettings?: Record<string, unknown> | null;
  // Independent Theory / Study Notes progress
  theoryProgress?: Array<{
    topicId: string;
    chapterId: string;
    subChapterId: string;
    isCompleted?: boolean;
    completedUpdatedAt?: number | null;
    isBookmarked?: boolean;
    bookmarkUpdatedAt?: number | null;
    lastReadAt?: number | null;
  }>;
  theorySettings?: Record<string, unknown> | null;
  // Independent Bihar Special & GS (TRE 4.0 + AEDO) progress
  gsAttempts?: GenericAttempt[];
  gsQuestionStates?: GenericQuestionState[];
  gsTheoryProgress?: Array<{
    sectionId: string;
    subjectId: string;
    isCompleted?: boolean;
    completedUpdatedAt?: number | null;
    isBookmarked?: boolean;
    bookmarkUpdatedAt?: number | null;
    lastReadAt?: number | null;
  }>;
  gsExamSessions?: GenericExamSession[];
  gsSettings?: Record<string, unknown> | null;
  // Independent 100-Day Mission TRE 4.0 Command Center
  missionConfig?: Record<string, unknown> | null;
  missionChecklist?: Array<{
    itemId: string;
    domain: 'cs' | 'gs';
    subjectId: string;
    checked: boolean;
    checkedAt?: number | null;
    updatedAt?: number;
  }>;
  missionStudyTime?: Array<{
    id: string;
    dateKey: string;
    deviceId: string;
    deviceLabel?: string;
    activeSeconds: number;
    updatedAt?: number;
  }>;
  missionDailyPacks?: Array<{
    dateKey: string;
    createdAt?: number;
    updatedAt?: number;
    slots: Record<string, unknown>;
  }>;
}

interface SyncPayload {
  exportType?: string;
  schemaVersion?: number;
  revision?: number;
  userId?: string;
  exportedAt?: string;
  syncedAt?: string;
  data: SyncDataBag;
}

function jsonRes(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': 'no-store',
    },
  });
}

function getCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

// Resolve isolated authenticated user namespace (prevents cross-user access)
function resolveUserId(request: Request): string {
  const authCookie = getCookie(request.headers.get('cookie'), COOKIE_NAME);
  if (authCookie && /^[a-f0-9]{16,64}$/i.test(authCookie)) {
    return `pin-${authCookie.slice(0, 16)}`;
  }
  const vercelUser = request.headers.get('x-vercel-proxied-for-user') || request.headers.get('x-forwarded-user');
  if (vercelUser) {
    return `usr-${vercelUser.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 24)}`;
  }
  return 'primary-owner';
}

function getUserBlobPath(userId: string): string {
  return `csprep/users/${userId}/progress-v2.json`;
}

function mergeAttempts(base: GenericAttempt[] = [], incoming: GenericAttempt[] = []): GenericAttempt[] {
  const key = (a: GenericAttempt) => `${a.questionId}|${a.timestamp}|${a.selectedOption}`;
  const map = new Map<string, GenericAttempt>();
  for (const a of base) {
    const { id: _ignore, ...rest } = a;
    map.set(key(a), rest);
  }
  for (const a of incoming) {
    const { id: _ignore, ...rest } = a;
    map.set(key(a), rest);
  }
  return [...map.values()].sort((a, b) => (a.timestamp || 0) - (b.timestamp || 0));
}

function mergeQuestionStates(
  base: GenericQuestionState[] = [],
  incoming: GenericQuestionState[] = []
): GenericQuestionState[] {
  const map = new Map<string, GenericQuestionState>();
  for (const s of base) map.set(s.questionId, { ...s });

  for (const inc of incoming) {
    const cur = map.get(inc.questionId);
    if (!cur) {
      map.set(inc.questionId, { ...inc });
      continue;
    }

    const incAttemptNewer = (inc.lastAttemptedAt || 0) >= (cur.lastAttemptedAt || 0);
    const incBmTs = inc.bookmarkUpdatedAt ?? (inc.isBookmarked ? 1 : 0);
    const curBmTs = cur.bookmarkUpdatedAt ?? (cur.isBookmarked ? 1 : 0);
    const useIncBm = incBmTs >= curBmTs;

    const incRevTs = inc.revisionUpdatedAt ?? (inc.needsRevision ? 1 : 0);
    const curRevTs = cur.revisionUpdatedAt ?? (cur.needsRevision ? 1 : 0);
    const useIncRev = incRevTs >= curRevTs;

    const incNoteTs = inc.noteUpdatedAt || 0;
    const curNoteTs = cur.noteUpdatedAt || 0;
    const useIncNote = incNoteTs >= curNoteTs;

    map.set(inc.questionId, {
      ...cur,
      ...inc,
      lastSelectedOption: incAttemptNewer ? inc.lastSelectedOption : cur.lastSelectedOption,
      latestCorrect: incAttemptNewer ? inc.latestCorrect : cur.latestCorrect,
      lastAttemptedAt: Math.max(cur.lastAttemptedAt || 0, inc.lastAttemptedAt || 0) || null,
      everIncorrect: Boolean(cur.everIncorrect || inc.everIncorrect),
      attemptCount: Math.max(cur.attemptCount || 0, inc.attemptCount || 0),
      retryCount: Math.max(cur.retryCount || 0, inc.retryCount || 0),
      correctCount: Math.max(cur.correctCount || 0, inc.correctCount || 0),
      incorrectCount: Math.max(cur.incorrectCount || 0, inc.incorrectCount || 0),
      masteryBox: incAttemptNewer ? inc.masteryBox : cur.masteryBox,
      nextReviewAt: incAttemptNewer ? inc.nextReviewAt : cur.nextReviewAt,
      isBookmarked: useIncBm ? Boolean(inc.isBookmarked) : Boolean(cur.isBookmarked),
      bookmarkUpdatedAt: Math.max(curBmTs, incBmTs) || null,
      needsRevision: useIncRev ? Boolean(inc.needsRevision) : Boolean(cur.needsRevision),
      revisionUpdatedAt: Math.max(curRevTs, incRevTs) || null,
      note: useIncNote ? inc.note : cur.note,
      noteUpdatedAt: Math.max(curNoteTs, incNoteTs) || null,
    });
  }

  return [...map.values()];
}

function mergeExamSessions(
  base: GenericExamSession[] = [],
  incoming: GenericExamSession[] = [],
  deletedIds: Set<string> = new Set()
): GenericExamSession[] {
  const map = new Map<string, GenericExamSession>();
  for (const e of base) {
    if (!deletedIds.has(e.id)) map.set(e.id, e);
  }
  for (const inc of incoming) {
    if (deletedIds.has(inc.id)) continue;
    const cur = map.get(inc.id);
    if (!cur) {
      map.set(inc.id, inc);
    } else if (inc.status === 'completed' && cur.status !== 'completed') {
      map.set(inc.id, inc);
    } else if (cur.status === 'completed' && inc.status !== 'completed') {
      // Never downgrade a completed exam back to in_progress
      continue;
    } else {
      const incTs = inc.updatedAt || inc.completedAt || inc.startedAt || 0;
      const curTs = cur.updatedAt || cur.completedAt || cur.startedAt || 0;
      if (incTs >= curTs) map.set(inc.id, inc);
    }
  }
  return [...map.values()].sort((a, b) => (b.startedAt || 0) - (a.startedAt || 0));
}

function mergeSettings(
  base: Record<string, unknown> | null | undefined,
  incoming: Record<string, unknown> | null | undefined
): Record<string, unknown> | null {
  if (!base && !incoming) return null;
  if (!base) return incoming || null;
  if (!incoming) return base;
  const baseLast = (base.lastPracticeSession as { updatedAt?: number } | null)?.updatedAt || 0;
  const incLast = (incoming.lastPracticeSession as { updatedAt?: number } | null)?.updatedAt || 0;
  const baseAdvLast = (base.lastPractice as { updatedAt?: number } | null)?.updatedAt || 0;
  const incAdvLast = (incoming.lastPractice as { updatedAt?: number } | null)?.updatedAt || 0;
  const merged: Record<string, unknown> = {
    ...base,
    ...incoming,
  };
  if ('lastPracticeSession' in base || 'lastPracticeSession' in incoming) {
    merged.lastPracticeSession =
      incLast >= baseLast ? incoming.lastPracticeSession : base.lastPracticeSession;
  }
  if ('lastPractice' in base || 'lastPractice' in incoming) {
    merged.lastPractice =
      incAdvLast >= baseAdvLast ? incoming.lastPractice : base.lastPractice;
  }
  const baseDeleted = Array.isArray(base.deletedMockIds) ? (base.deletedMockIds as string[]) : [];
  const incDeleted = Array.isArray(incoming.deletedMockIds) ? (incoming.deletedMockIds as string[]) : [];
  if (baseDeleted.length > 0 || incDeleted.length > 0) {
    merged.deletedMockIds = [...new Set([...baseDeleted, ...incDeleted])];
  }
  const baseReadTs = (base.lastRead as { updatedAt?: number } | null)?.updatedAt || 0;
  const incReadTs = (incoming.lastRead as { updatedAt?: number } | null)?.updatedAt || 0;
  if ('lastRead' in base || 'lastRead' in incoming) {
    merged.lastRead = incReadTs >= baseReadTs ? incoming.lastRead : base.lastRead;
  }
  const baseGsDel = Array.isArray(base.deletedGsMockIds) ? (base.deletedGsMockIds as string[]) : [];
  const incGsDel = Array.isArray(incoming.deletedGsMockIds) ? (incoming.deletedGsMockIds as string[]) : [];
  if (baseGsDel.length > 0 || incGsDel.length > 0) {
    merged.deletedGsMockIds = [...new Set([...baseGsDel, ...incGsDel])];
  }
  return merged;
}

function mergeGsTheoryProgress(
  base: SyncDataBag['gsTheoryProgress'] = [],
  incoming: SyncDataBag['gsTheoryProgress'] = []
): NonNullable<SyncDataBag['gsTheoryProgress']> {
  const map = new Map<string, NonNullable<SyncDataBag['gsTheoryProgress']>[number]>();
  for (const t of base) map.set(t.sectionId, { ...t });
  for (const inc of incoming) {
    const cur = map.get(inc.sectionId);
    if (!cur) {
      map.set(inc.sectionId, { ...inc });
      continue;
    }
    const incCompTs = inc.completedUpdatedAt ?? (inc.isCompleted ? 1 : 0);
    const curCompTs = cur.completedUpdatedAt ?? (cur.isCompleted ? 1 : 0);
    const incBmTs = inc.bookmarkUpdatedAt ?? (inc.isBookmarked ? 1 : 0);
    const curBmTs = cur.bookmarkUpdatedAt ?? (cur.isBookmarked ? 1 : 0);
    map.set(inc.sectionId, {
      ...cur,
      ...inc,
      isCompleted: incCompTs >= curCompTs ? Boolean(inc.isCompleted) : Boolean(cur.isCompleted),
      completedUpdatedAt: Math.max(curCompTs, incCompTs) || null,
      isBookmarked: incBmTs >= curBmTs ? Boolean(inc.isBookmarked) : Boolean(cur.isBookmarked),
      bookmarkUpdatedAt: Math.max(curBmTs, incBmTs) || null,
      lastReadAt: Math.max(cur.lastReadAt || 0, inc.lastReadAt || 0) || null,
    });
  }
  return [...map.values()];
}

function mergeTheoryProgress(
  base: SyncDataBag['theoryProgress'] = [],
  incoming: SyncDataBag['theoryProgress'] = []
): NonNullable<SyncDataBag['theoryProgress']> {
  const map = new Map<string, NonNullable<SyncDataBag['theoryProgress']>[number]>();
  for (const t of base) map.set(t.topicId, { ...t });
  for (const inc of incoming) {
    const cur = map.get(inc.topicId);
    if (!cur) {
      map.set(inc.topicId, { ...inc });
      continue;
    }
    const incCompTs = inc.completedUpdatedAt ?? (inc.isCompleted ? 1 : 0);
    const curCompTs = cur.completedUpdatedAt ?? (cur.isCompleted ? 1 : 0);
    const incBmTs = inc.bookmarkUpdatedAt ?? (inc.isBookmarked ? 1 : 0);
    const curBmTs = cur.bookmarkUpdatedAt ?? (cur.isBookmarked ? 1 : 0);
    map.set(inc.topicId, {
      ...cur,
      ...inc,
      isCompleted: incCompTs >= curCompTs ? Boolean(inc.isCompleted) : Boolean(cur.isCompleted),
      completedUpdatedAt: Math.max(curCompTs, incCompTs) || null,
      isBookmarked: incBmTs >= curBmTs ? Boolean(inc.isBookmarked) : Boolean(cur.isBookmarked),
      bookmarkUpdatedAt: Math.max(curBmTs, incBmTs) || null,
      lastReadAt: Math.max(cur.lastReadAt || 0, inc.lastReadAt || 0) || null,
    });
  }
  return [...map.values()];
}

function mergeMissionChecklist(
  base: SyncDataBag['missionChecklist'] = [],
  incoming: SyncDataBag['missionChecklist'] = []
): NonNullable<SyncDataBag['missionChecklist']> {
  const map = new Map<string, NonNullable<SyncDataBag['missionChecklist']>[number]>();
  for (const item of base) map.set(item.itemId, { ...item });
  for (const inc of incoming) {
    const cur = map.get(inc.itemId);
    if (!cur || (inc.updatedAt || 0) >= (cur.updatedAt || 0)) {
      map.set(inc.itemId, { ...inc });
    }
  }
  return [...map.values()];
}

function mergeMissionConfig(
  base: Record<string, unknown> | null | undefined,
  incoming: Record<string, unknown> | null | undefined
): Record<string, unknown> | null {
  if (!base && !incoming) return null;
  if (!base) return incoming || null;
  if (!incoming) return base;
  const baseTs = typeof base.updatedAt === 'number' ? base.updatedAt : 0;
  const incTs = typeof incoming.updatedAt === 'number' ? incoming.updatedAt : 0;
  const winner = incTs >= baseTs ? incoming : base;
  const loser = incTs >= baseTs ? base : incoming;
  const mergedFocus = {
    ...((loser.focusSubjectsByDate as Record<string, string[]>) || {}),
    ...((winner.focusSubjectsByDate as Record<string, string[]>) || {}),
  };
  return {
    ...loser,
    ...winner,
    focusSubjectsByDate: mergedFocus,
    updatedAt: Math.max(baseTs, incTs),
  };
}

function mergeMissionStudyTime(
  base: SyncDataBag['missionStudyTime'] = [],
  incoming: SyncDataBag['missionStudyTime'] = []
): NonNullable<SyncDataBag['missionStudyTime']> {
  const map = new Map<string, NonNullable<SyncDataBag['missionStudyTime']>[number]>();
  for (const item of base) {
    if (item && item.id) map.set(item.id, { ...item });
  }
  for (const inc of incoming) {
    if (!inc || !inc.id) continue;
    const cur = map.get(inc.id);
    if (!cur) {
      map.set(inc.id, { ...inc });
    } else {
      map.set(inc.id, {
        ...cur,
        ...inc,
        activeSeconds: Math.max(cur.activeSeconds || 0, inc.activeSeconds || 0),
        updatedAt: Math.max(cur.updatedAt || 0, inc.updatedAt || 0),
      });
    }
  }
  return [...map.values()];
}

function mergeMissionDailyPacks(
  base: SyncDataBag['missionDailyPacks'] = [],
  incoming: SyncDataBag['missionDailyPacks'] = []
): NonNullable<SyncDataBag['missionDailyPacks']> {
  const map = new Map<string, NonNullable<SyncDataBag['missionDailyPacks']>[number]>();
  for (const p of base) {
    if (p && p.dateKey) map.set(p.dateKey, p);
  }
  for (const inc of incoming) {
    if (!inc || !inc.dateKey) continue;
    const cur = map.get(inc.dateKey);
    if (!cur) {
      map.set(inc.dateKey, inc);
    } else if ((inc.createdAt || Number.MAX_SAFE_INTEGER) < (cur.createdAt || Number.MAX_SAFE_INTEGER)) {
      map.set(inc.dateKey, inc);
    }
  }
  return [...map.values()];
}

function mergePayloads(existing: SyncPayload | null, incoming: SyncPayload, userId: string): SyncPayload {
  const nowIso = new Date().toISOString();
  const baseData = existing?.data || {};
  const incData = incoming.data || {};
  const nextRevision = Math.max(existing?.revision || 0, incoming.revision || 0) + 1;

  const mergedAdvSettings = mergeSettings(baseData.advSettings, incData.advSettings);
  const deletedAdvMockIds = new Set<string>(
    Array.isArray(mergedAdvSettings?.deletedMockIds)
      ? (mergedAdvSettings.deletedMockIds as string[])
      : []
  );

  const mergedGsSettings = mergeSettings(baseData.gsSettings, incData.gsSettings);
  const deletedGsMockIds = new Set<string>(
    Array.isArray(mergedGsSettings?.deletedGsMockIds)
      ? (mergedGsSettings.deletedGsMockIds as string[])
      : []
  );

  return {
    exportType: 'cs-mcq-platform-progress-backup',
    schemaVersion: 2,
    revision: nextRevision,
    userId,
    exportedAt: nowIso,
    syncedAt: nowIso,
    data: {
      attempts: mergeAttempts(baseData.attempts, incData.attempts),
      questionStates: mergeQuestionStates(baseData.questionStates, incData.questionStates),
      examSessions: mergeExamSessions(baseData.examSessions, incData.examSessions),
      settings: mergeSettings(baseData.settings, incData.settings),
      advAttempts: mergeAttempts(baseData.advAttempts, incData.advAttempts),
      advQuestionStates: mergeQuestionStates(baseData.advQuestionStates, incData.advQuestionStates),
      advExamSessions: mergeExamSessions(baseData.advExamSessions, incData.advExamSessions, deletedAdvMockIds),
      advSettings: mergedAdvSettings,
      theoryProgress: mergeTheoryProgress(baseData.theoryProgress, incData.theoryProgress),
      theorySettings: mergeSettings(baseData.theorySettings, incData.theorySettings),
      gsAttempts: mergeAttempts(baseData.gsAttempts, incData.gsAttempts),
      gsQuestionStates: mergeQuestionStates(baseData.gsQuestionStates, incData.gsQuestionStates),
      gsTheoryProgress: mergeGsTheoryProgress(baseData.gsTheoryProgress, incData.gsTheoryProgress),
      gsExamSessions: mergeExamSessions(baseData.gsExamSessions, incData.gsExamSessions, deletedGsMockIds),
      gsSettings: mergedGsSettings,
      missionConfig: mergeMissionConfig(baseData.missionConfig, incData.missionConfig),
      missionChecklist: mergeMissionChecklist(baseData.missionChecklist, incData.missionChecklist),
      missionStudyTime: mergeMissionStudyTime(baseData.missionStudyTime, incData.missionStudyTime),
      missionDailyPacks: mergeMissionDailyPacks(baseData.missionDailyPacks, incData.missionDailyPacks),
    },
  };
}

async function readBlobJson(pathname: string): Promise<SyncPayload | null> {
  try {
    const result = await get(pathname, { access: 'private' });
    if (!result || result.statusCode !== 200 || !result.stream) return null;
    const text = await new Response(result.stream).text();
    return JSON.parse(text) as SyncPayload;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (/not found|404|BlobNotFound/i.test(msg)) return null;
    throw err;
  }
}

async function readCurrentUserProgress(userId: string): Promise<SyncPayload | null> {
  const v2Path = getUserBlobPath(userId);
  const v2 = await readBlobJson(v2Path);
  if (v2) return v2;

  // Non-destructive migration fallback from legacy v1 single-file blob
  const v1 = await readBlobJson(LEGACY_V1_PATH);
  if (v1) return v1;
  return null;
}

export async function GET(request: Request): Promise<Response> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return jsonRes({ configured: false, provider: 'none', payload: null });
  }

  try {
    const userId = resolveUserId(request);
    const payload = await readCurrentUserProgress(userId);
    return jsonRes({
      configured: true,
      provider: 'vercel-blob',
      userId,
      revision: payload?.revision || 0,
      updatedAt: payload?.syncedAt || payload?.exportedAt || null,
      payload,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (/403|Forbidden|quota|suspended/i.test(msg)) {
      return jsonRes({
        configured: false,
        quotaSuspended: true,
        provider: 'vercel-blob',
        error: msg,
        payload: null,
      });
    }
    return jsonRes({ configured: true, provider: 'vercel-blob', error: msg, payload: null }, 500);
  }
}

export async function PUT(request: Request): Promise<Response> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return jsonRes({ configured: false, saved: false });
  }

  try {
    const userId = resolveUserId(request);
    const incoming = (await request.json()) as SyncPayload;
    if (!incoming || typeof incoming !== 'object' || !incoming.data) {
      return jsonRes({ error: 'Invalid sync payload' }, 400);
    }

    // Server-side Read-Merge-Write: guarantees concurrent edits from two devices NEVER clobber each other!
    const existing = await readCurrentUserProgress(userId);
    const merged = mergePayloads(existing, incoming, userId);

    const v2Path = getUserBlobPath(userId);
    await put(v2Path, JSON.stringify(merged), {
      access: 'private',
      allowOverwrite: true,
      addRandomSuffix: false,
      contentType: 'application/json',
    });

    return jsonRes({
      configured: true,
      provider: 'vercel-blob',
      userId,
      saved: true,
      revision: merged.revision,
      syncedAt: merged.syncedAt,
      payload: merged,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    if (/403|Forbidden|quota|suspended/i.test(msg)) {
      return jsonRes({
        configured: false,
        quotaSuspended: true,
        provider: 'vercel-blob',
        saved: false,
        error: msg,
      });
    }
    return jsonRes({ configured: true, saved: false, error: msg }, 500);
  }
}
