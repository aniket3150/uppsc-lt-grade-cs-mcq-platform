import type { AttemptRecord, Question, QuestionState } from '../types';
import type { AdvAttemptRecord } from '../types/advanced';
import type { BiharGsQuestion, GsAttemptRecord, GsQuestionState } from '../types/biharGs';
import type {
  DailyPackProgressSummary,
  DailyPackSlot,
  DailyPackSlotKey,
  DailyPackSlotProgress,
  MissionDailyPack,
  MissionSubjectAssessment,
} from '../types/mission';
import { isBiharTreOrStetQuestion } from './csExamFilters';

// Bihar GK (History, Art/Culture, Personalities, Census/Misc, Education) vs Bihar GS Core (Geography, Polity, Economy, Current Affairs, Environment)
export const BIHAR_GK_SUBJECT_IDS = ['gs-03', 'gs-01', 'gs-07', 'gs-12', 'gs-08', 'gs-02', 'gs-09'];
export const BIHAR_GS_CORE_SUBJECT_IDS = ['gs-04', 'gs-06', 'gs-05', 'gs-11', 'gs-10'];

export const DAILY_PACK_LS_KEY = 'csprep_daily_pack_v1';

export function hashDateSeed(dateKey: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateKey.length; i++) {
    h ^= dateKey.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function pickSubjectForDate(
  candidates: MissionSubjectAssessment[],
  dateKey: string,
  salt: number,
  avoidSubjectId?: string
): MissionSubjectAssessment | null {
  if (candidates.length === 0) return null;
  const pool =
    candidates.length > 1 && avoidSubjectId
      ? candidates.filter((c) => c.subjectId !== avoidSubjectId)
      : candidates;

  // Score by real TRE 4.0 priority (weakness + untouched high-yield + low completion)
  const ranked = [...pool].sort((a, b) => {
    const score = (s: MissionSubjectAssessment) => {
      let val = s.treWeightage * 10;
      if (s.satisfaction === 'not_satisfied') val += 45;
      else if (s.satisfaction === 'untouched_hot') val += 35;
      else if (s.satisfaction === 'verify_test') val += 22;
      else if (s.satisfaction === 'improving') val += 15;
      else if (s.satisfaction === 'pending') val += 12;
      if (s.attempted < 30) val += 10;
      return val;
    };
    return score(b) - score(a);
  });

  // Rotate cleanly among the top 4 priority subjects based on calendar date so every day feels fresh & strategic!
  const topSlice = ranked.slice(0, Math.min(4, ranked.length));
  const idx = (hashDateSeed(dateKey) + salt) % topSlice.length;
  return topSlice[idx] || ranked[0];
}

function reasonBadgeFor(s: MissionSubjectAssessment): string {
  if (s.satisfaction === 'not_satisfied') return `Weak Fix (${s.accuracy}%)`;
  if (s.satisfaction === 'untouched_hot') return `TRE Must-Do • ${s.expectedTreQuestions}`;
  if (s.satisfaction === 'verify_test') return 'Verify Checklist';
  if (s.treTier === 'must_do') return `High Chance • ${s.expectedTreQuestions}`;
  return `TRE Priority • ${s.expectedTreQuestions}`;
}

export function selectCsPackQuestionIds(
  chapterQuestions: Question[],
  questionStates: Map<string, QuestionState>,
  count: number,
  dateKey: string
): string[] {
  const seed = hashDateSeed(`${dateKey}:cs`);
  const scored = chapterQuestions.map((q, idx) => {
    const st = questionStates.get(q.id);
    const unattempted = !st || st.attemptCount === 0;
    const wrong = Boolean(st && st.latestCorrect === false);
    const trePyq = isBiharTreOrStetQuestion(q);

    // Priority buckets:
    // 0: Unattempted Bihar TRE / STET PYQ
    // 1: Previously Wrong Bihar TRE / STET PYQ
    // 2: Unattempted Regular Q
    // 3: Previously Wrong Regular Q
    // 4: Already Correct (fallback revision only if < 30 remain)
    let bucket = 4;
    if (unattempted && trePyq) bucket = 0;
    else if (wrong && trePyq) bucket = 1;
    else if (unattempted) bucket = 2;
    else if (wrong) bucket = 3;

    const tie = ((idx * 2654435761 + seed) >>> 0) % 100000;
    return { id: q.id, qNum: q.questionNumber, bucket, tie };
  });

  scored.sort((a, b) => a.bucket - b.bucket || a.tie - b.tie);
  // Keep original book question order inside the selected 30 for smooth natural study flow
  const picked = scored.slice(0, Math.min(count, scored.length));
  picked.sort((a, b) => a.qNum - b.qNum);
  return picked.map((x) => x.id);
}

export function selectGsPackQuestionIds(
  subjectQuestions: BiharGsQuestion[],
  gsStates: Map<string, GsQuestionState>,
  count: number,
  dateKey: string,
  slotKey: 'gk' | 'gs'
): string[] {
  const seed = hashDateSeed(`${dateKey}:${slotKey}`);
  const scored = subjectQuestions.map((q, idx) => {
    const st = gsStates.get(q.id);
    const unattempted = !st || st.attemptCount === 0;
    const wrong = Boolean(st && st.latestCorrect === false);
    const isTrePyq =
      q.focus_exam === 'TRE_PYQ' ||
      (q.question_type === 'ACTUAL_PYQ' && (q.exam_name || '').toLowerCase().includes('tre'));
    const isTreAedoSpecial = Boolean(q.focus_exam) || isTrePyq;
    const isTreTagged =
      q.exam_tags.includes('TRE 4.0') || q.exam_tags.includes('COMMON – BOTH');

    // Prioritize pure BPSC TRE PYQs & TRE/AEDO Special MCQs BEFORE heavy state-PCS CCE Prelims!
    let bucket = 5;
    if (unattempted && isTrePyq) bucket = 0;
    else if (unattempted && isTreAedoSpecial) bucket = 1;
    else if (wrong && isTreAedoSpecial) bucket = 2;
    else if (unattempted && isTreTagged) bucket = 3;
    else if (wrong || isTreAedoSpecial) bucket = 4;

    const tie = ((idx * 2654435761 + seed) >>> 0) % 100000;
    return { id: q.id, origIdx: idx, bucket, tie };
  });

  scored.sort((a, b) => a.bucket - b.bucket || a.tie - b.tie);
  const picked = scored.slice(0, Math.min(count, scored.length));
  picked.sort((a, b) => a.origIdx - b.origIdx);
  return picked.map((x) => x.id);
}

export async function generateDailyPackForDate(params: {
  dateKey: string;
  previousPack: MissionDailyPack | null;
  csSubjects: MissionSubjectAssessment[];
  gsSubjects: MissionSubjectAssessment[];
  allCsQuestions: Question[];
  questionStates: Map<string, QuestionState>;
  gsStates: Map<string, GsQuestionState>;
  loadGsSubjectQuestions: (subjectId: string) => Promise<BiharGsQuestion[]>;
}): Promise<MissionDailyPack | null> {
  const {
    dateKey,
    previousPack,
    csSubjects,
    gsSubjects,
    allCsQuestions,
    questionStates,
    gsStates,
    loadGsSubjectQuestions,
  } = params;

  if (csSubjects.length === 0 || gsSubjects.length === 0 || allCsQuestions.length === 0) {
    return null;
  }

  // 1. Pick today's CS chapter (30 Qs)
  const chosenCs = pickSubjectForDate(
    csSubjects,
    dateKey,
    1,
    previousPack?.slots.cs.subjectId
  );

  // 2. Pick today's Bihar GK subject (15 Qs)
  const gkPool = gsSubjects.filter((s) => BIHAR_GK_SUBJECT_IDS.includes(s.subjectId));
  const chosenGk = pickSubjectForDate(
    gkPool.length > 0 ? gkPool : gsSubjects,
    dateKey,
    3,
    previousPack?.slots.gk.subjectId
  );

  // 3. Pick today's Bihar GS Core subject (15 Qs)
  const gsPool = gsSubjects.filter(
    (s) => BIHAR_GS_CORE_SUBJECT_IDS.includes(s.subjectId) && s.subjectId !== chosenGk?.subjectId
  );
  const chosenGs = pickSubjectForDate(
    gsPool.length > 0 ? gsPool : gsSubjects.filter((s) => s.subjectId !== chosenGk?.subjectId),
    dateKey,
    7,
    previousPack?.slots.gs.subjectId
  );

  if (!chosenCs || !chosenGk || !chosenGs) return null;

  const csChapterQs = allCsQuestions.filter((q) => q.chapterId === chosenCs.subjectId);
  const csIds = selectCsPackQuestionIds(csChapterQs, questionStates, 30, dateKey);

  const [gkQuestions, gsQuestions] = await Promise.all([
    loadGsSubjectQuestions(chosenGk.subjectId),
    loadGsSubjectQuestions(chosenGs.subjectId),
  ]);

  const gkIds = selectGsPackQuestionIds(gkQuestions, gsStates, 15, dateKey, 'gk');
  const gsIds = selectGsPackQuestionIds(gsQuestions, gsStates, 15, dateKey, 'gs');

  if (csIds.length === 0 || gkIds.length === 0 || gsIds.length === 0) return null;

  const now = Date.now();
  const csSlot: DailyPackSlot = {
    slotKey: 'cs',
    domain: 'cs',
    label: 'Computer Science (30 Qs)',
    subjectId: chosenCs.subjectId,
    subjectTitle: chosenCs.title,
    subjectShortName: chosenCs.shortName,
    reasonBadge: reasonBadgeFor(chosenCs),
    targetCount: csIds.length,
    questionIds: csIds,
  };

  const gkSlot: DailyPackSlot = {
    slotKey: 'gk',
    domain: 'gs',
    label: 'Bihar GK Special (15 Qs)',
    subjectId: chosenGk.subjectId,
    subjectTitle: chosenGk.titleHi,
    subjectShortName: chosenGk.shortName,
    reasonBadge: reasonBadgeFor(chosenGk),
    targetCount: gkIds.length,
    questionIds: gkIds,
  };

  const gsSlot: DailyPackSlot = {
    slotKey: 'gs',
    domain: 'gs',
    label: 'Bihar GS Core (15 Qs)',
    subjectId: chosenGs.subjectId,
    subjectTitle: chosenGs.titleHi,
    subjectShortName: chosenGs.shortName,
    reasonBadge: reasonBadgeFor(chosenGs),
    targetCount: gsIds.length,
    questionIds: gsIds,
  };

  return {
    dateKey,
    createdAt: now,
    updatedAt: now,
    slots: {
      cs: csSlot,
      gk: gkSlot,
      gs: gsSlot,
    },
  };
}

export function readCachedDailyPack(dateKey: string): MissionDailyPack | null {
  try {
    const raw = localStorage.getItem(DAILY_PACK_LS_KEY);
    if (!raw) return null;
    const map = JSON.parse(raw) as Record<string, MissionDailyPack>;
    return map?.[dateKey] || null;
  } catch {
    return null;
  }
}

export function writeCachedDailyPack(pack: MissionDailyPack): void {
  try {
    const raw = localStorage.getItem(DAILY_PACK_LS_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, MissionDailyPack>) : {};
    map[pack.dateKey] = pack;
    // Keep only the latest 14 packs in localStorage to stay super lightweight
    const keys = Object.keys(map).sort();
    while (keys.length > 14) {
      const oldest = keys.shift();
      if (oldest) delete map[oldest];
    }
    localStorage.setItem(DAILY_PACK_LS_KEY, JSON.stringify(map));
  } catch {
    // ignore quota errors
  }
}

export function computeDailyPackProgress(params: {
  pack: MissionDailyPack | null;
  csAttempts: AttemptRecord[];
  advAttempts?: AdvAttemptRecord[];
  csStates: Map<string, QuestionState>;
  gsAttempts: GsAttemptRecord[];
  gsStates: Map<string, GsQuestionState>;
}): DailyPackProgressSummary | null {
  const { pack, csAttempts, advAttempts = [], csStates, gsAttempts, gsStates } = params;
  if (!pack) return null;

  // Map of questionId -> latest attempt correctness recorded ON pack.dateKey (across PDF CS + AI Bank + Bihar GS!)
  const csTodayMap = new Map<string, boolean>();
  const csSubjectTodayMap = new Map<string, Map<string, boolean>>();
  for (const a of csAttempts) {
    if (a.dateKey === pack.dateKey) {
      csTodayMap.set(a.questionId, a.isCorrect);
      const subMap = csSubjectTodayMap.get(a.chapterId) || new Map<string, boolean>();
      subMap.set(a.questionId, a.isCorrect);
      csSubjectTodayMap.set(a.chapterId, subMap);
    }
  }
  for (const a of advAttempts) {
    if (a.dateKey === pack.dateKey) {
      const subMap = csSubjectTodayMap.get(a.chapterId) || new Map<string, boolean>();
      subMap.set(a.questionId, a.isCorrect);
      csSubjectTodayMap.set(a.chapterId, subMap);
    }
  }

  const gsTodayMap = new Map<string, boolean>();
  const gsSubjectTodayMap = new Map<string, Map<string, boolean>>();
  for (const a of gsAttempts) {
    if (a.dateKey === pack.dateKey) {
      gsTodayMap.set(a.questionId, a.isCorrect);
      const subMap = gsSubjectTodayMap.get(a.subjectId) || new Map<string, boolean>();
      subMap.set(a.questionId, a.isCorrect);
      gsSubjectTodayMap.set(a.subjectId, subMap);
    }
  }

  const evalSlot = (slot: DailyPackSlot, slotKey: DailyPackSlotKey): DailyPackSlotProgress => {
    const todayMap = slot.domain === 'cs' ? csTodayMap : gsTodayMap;
    const statesMap = slot.domain === 'cs' ? csStates : gsStates;
    const subjectToday =
      slot.domain === 'cs'
        ? csSubjectTodayMap.get(slot.subjectId)
        : gsSubjectTodayMap.get(slot.subjectId);

    const countedIds = new Map<string, boolean>();

    // 1. Exact pack question IDs solved today or right after pack creation
    for (const qId of slot.questionIds) {
      if (todayMap.has(qId)) {
        countedIds.set(qId, Boolean(todayMap.get(qId)));
      } else {
        const st = statesMap.get(qId);
        if (st && st.attemptCount > 0 && (st.lastAttemptedAt || 0) >= pack.createdAt) {
          countedIds.set(qId, Boolean(st.latestCorrect));
        }
      }
    }

    // 2. Also credit any additional questions solved TODAY in the exact same chapter/subject
    //    (e.g., solved via Chapters, Advanced AI Bank 200/Ch, or Bihar GS Hub!) up to slot target
    const total = slot.questionIds.length;
    if (subjectToday && countedIds.size < total) {
      for (const [qId, isCorr] of subjectToday.entries()) {
        if (countedIds.size >= total) break;
        if (!countedIds.has(qId)) {
          countedIds.set(qId, isCorr);
        }
      }
    }

    let solved = 0;
    let correct = 0;
    let incorrect = 0;
    for (const isCorr of countedIds.values()) {
      solved += 1;
      if (isCorr) correct += 1;
      else incorrect += 1;
    }

    const pct = total > 0 ? Math.min(100, Math.round((solved / total) * 100)) : 0;
    const launchUrl =
      slot.domain === 'cs'
        ? `/practice/${slot.subjectId}?dailyPack=${encodeURIComponent(pack.dateKey)}&slot=${slotKey}`
        : `/bihar-gs/practice/${slot.subjectId}?dailyPack=${encodeURIComponent(pack.dateKey)}&slot=${slotKey}`;

    return {
      slot,
      solvedCount: solved,
      correctCount: correct,
      incorrectCount: incorrect,
      totalCount: total,
      pct,
      completed: total > 0 && solved >= total,
      launchUrl,
    };
  };

  const csProg = evalSlot(pack.slots.cs, 'cs');
  const gkProg = evalSlot(pack.slots.gk, 'gk');
  const gsProg = evalSlot(pack.slots.gs, 'gs');

  const totalQuestions = csProg.totalCount + gkProg.totalCount + gsProg.totalCount;
  const totalSolved = csProg.solvedCount + gkProg.solvedCount + gsProg.solvedCount;
  const totalCorrect = csProg.correctCount + gkProg.correctCount + gsProg.correctCount;
  const totalIncorrect = csProg.incorrectCount + gkProg.incorrectCount + gsProg.incorrectCount;
  const overallPct =
    totalQuestions > 0 ? Math.min(100, Math.round((totalSolved / totalQuestions) * 100)) : 0;

  return {
    dateKey: pack.dateKey,
    totalQuestions,
    totalSolved,
    totalCorrect,
    totalIncorrect,
    overallPct,
    allCompleted: csProg.completed && gkProg.completed && gsProg.completed,
    slots: {
      cs: csProg,
      gk: gkProg,
      gs: gsProg,
    },
  };
}
