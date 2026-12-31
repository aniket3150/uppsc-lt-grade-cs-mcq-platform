// Types for the independent "Mission TRE 4.0 — Official Exam Countdown & AI Study Command Center"
// Syncs live with all existing CS (PDF + Advanced + Theory) and Bihar Special GS stores
// while storing official exam target, cross-device active study time, and verified checklist separately.

export type MissionDomain = 'cs' | 'gs';

export const OFFICIAL_TRE4_EXAM_DATE = '2027-04-24';
export const OFFICIAL_TRE4_WINDOW_LABEL = '24–27 April 2027';
export const OFFICIAL_TRE4_SOURCE_NOTE = 'BPSC Official Calendar (Advt. No. 15/2026 • Tentative)';

export interface MissionConfig {
  id: 'default';
  /** Start date of the user's preparation sprint (YYYY-MM-DD) */
  startDateKey: string;
  /** Official BPSC TRE 4.0 target exam date (YYYY-MM-DD, defaults to 2027-04-24, editable) */
  examDateKey?: string;
  /** Optional legacy totalDays fallback */
  totalDays: number;
  /** Daily active study hours goal (default 5 hours) */
  dailyStudyHoursTarget?: number;
  /** Daily combined MCQ target (CS + Bihar GS) */
  dailyMcqTarget: number;
  /** Daily CS MCQ target */
  dailyCsTarget: number;
  /** Daily Bihar GS MCQ target */
  dailyGsTarget: number;
  /** Map of dateKey (YYYY-MM-DD) -> list of focus keys like 'cs:07', 'gs:gs-03' */
  focusSubjectsByDate: Record<string, string[]>;
  updatedAt: number;
}

/**
 * Device-isolated active study time record for conflict-free cross-device sync!
 * Keyed by `${dateKey}::${deviceId}` so Phone + Laptop + Tablet NEVER overwrite each other;
 * daily & cumulative totals simply sum across all synced devices cleanly.
 */
export interface MissionStudyTimeRecord {
  id: string; // `${dateKey}::${deviceId}`
  dateKey: string; // YYYY-MM-DD
  deviceId: string;
  deviceLabel: string; // 'Mobile' | 'Tablet' | 'Desktop'
  activeSeconds: number;
  updatedAt: number;
}

export interface MissionChecklistItem {
  /** Deterministic key: 'cs:07', 'cs:07:07-03', 'gs:gs-03', 'gs:gs-03:sub-0' */
  itemId: string;
  domain: MissionDomain;
  /** Chapter ID ('01'..'14') for CS or Subject ID ('gs-01'..'gs-12') for Bihar GS */
  subjectId: string;
  /** User ticked "हाँ, मैंने यह पढ़ लिया" */
  checked: boolean;
  checkedAt: number | null;
  /** Field-level Last-Write-Wins timestamp for conflict-free cross-device sync */
  updatedAt: number;
}

export type AiSatisfactionStatus =
  | 'satisfied'       // Ticked AND verified with strong real test accuracy (>=75%, >=10 Qs)
  | 'verify_test'     // Ticked as studied, but <10 MCQs attempted to prove mastery
  | 'not_satisfied'   // Weak accuracy (<60%) — AI warns even if user ticked "studied"
  | 'improving'       // Moderate accuracy (60-74%) — keep pushing to 75%+
  | 'untouched_hot'   // Unticked & untouched high-yield TRE 4.0 priority topic
  | 'pending';        // Standard untouched topic

export interface SubjectDailyBreakdown {
  key: string; // 'cs:07' | 'gs:gs-03'
  domain: MissionDomain;
  subjectId: string;
  label: string;
  shortLabel: string;
  total: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  verdict: 'strong' | 'moderate' | 'weak';
  practiceUrl: string;
  theoryUrl: string;
}

export interface DailyMissionLog {
  dateKey: string;
  displayDate: string;
  shortDate: string;
  isToday: boolean;
  studySeconds: number;
  totalAttempts: number;
  csAttempts: number;
  gsAttempts: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  mocksCompleted: number;
  subjects: SubjectDailyBreakdown[];
  verdict: 'excellent' | 'on_track' | 'needs_push' | 'weak_alert' | 'idle';
  verdictTitle: string;
  verdictMessageHi: string;
  weakestSubject: SubjectDailyBreakdown | null;
  strongestSubject: SubjectDailyBreakdown | null;
}

export interface MissionSubjectAssessment {
  key: string; // 'cs:07' | 'gs:gs-03'
  domain: MissionDomain;
  subjectId: string;
  code: string; // 'CS 07' | 'GS 03'
  title: string;
  titleHi: string;
  shortName: string;
  treWeightage: number; // 1..10
  treTier: 'must_do' | 'high_yield' | 'core' | 'standard';
  expectedTreQuestions: string; // e.g. '8–12 Qs'
  aiPromptHi: string;
  keyTopicsPreview: string[];
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  accuracy: number;
  completionPct: number;
  theoryTotal: number;
  theoryCompleted: number;
  theoryPct: number;
  trePyqTotal: number;
  trePyqSolved: number;
  lastPracticedDateKey: string | null;
  daysSinceLastPractice: number | null;
  checked: boolean;
  checkedAt: number | null;
  satisfaction: AiSatisfactionStatus;
  satisfactionBadge: string;
  aiVerdictHi: string;
  practiceUrl: string;
  trePyqUrl: string;
  weakPracticeUrl: string;
  theoryUrl: string;
  subItems: Array<{
    itemId: string;
    label: string;
    totalQuestions: number;
    attempted: number;
    correct: number;
    incorrect: number;
    accuracy: number;
    checked: boolean;
    practiceUrl: string;
  }>;
}

export interface BlindSpotAlert {
  id: string;
  domain: MissionDomain;
  subjectKey: string;
  subjectLabel: string;
  severity: 'critical' | 'warning' | 'opportunity';
  category: 'untouched_tre' | 'weak_accuracy' | 'unchecked_verify' | 'revision_decay';
  badge: string;
  headlineHi: string;
  detailHi: string;
  actionLabel: string;
  actionUrl: string;
  secondaryLabel?: string;
  secondaryUrl?: string;
}

export interface AiActionBlock {
  id: string;
  stepLabel: string; // e.g. 'Step 1 • 60 Min'
  domain: MissionDomain | 'mixed';
  highlightBadge: string; // e.g. 'TRE 4.0 High Chance • 10–14 Qs'
  title: string;
  instructionHi: string;
  topicsHint: string;
  primaryActionLabel: string;
  primaryActionUrl: string;
  secondaryActionLabel?: string;
  secondaryActionUrl?: string;
}

export interface AiStudyCoachBrief {
  hoursStatus: 'not_enough' | 'almost_there' | 'target_met';
  statusBadge: string;
  headlineHi: string;
  detailHi: string;
  remainingMinutesToday: number;
  recommendedDailyHours: number;
  actionBlocks: AiActionBlock[];
}

export interface AiCoachResponse {
  id: string;
  query: string;
  headline: string;
  summaryHi: string;
  bullets: string[];
  actions: Array<{ label: string; url: string; variant?: 'primary' | 'secondary' }>;
  tone: 'positive' | 'warning' | 'info';
}

export type DailyPackSlotKey = 'cs' | 'gk' | 'gs';

export interface DailyPackSlot {
  slotKey: DailyPackSlotKey;
  domain: MissionDomain;
  label: string; // e.g. 'Computer Science' | 'Bihar GK Special' | 'Bihar GS Core'
  subjectId: string; // '06' or 'gs-03'
  subjectTitle: string;
  subjectShortName: string;
  reasonBadge: string; // e.g. 'TRE Must-Do' | 'Weak Fix' | 'High Yield'
  targetCount: number; // 30 for CS, 15 for GK, 15 for GS
  /** Exact real Question IDs from db.questions (CS) or bihar-gs JSON (GK/GS) — 100% synced! */
  questionIds: string[];
}

export interface MissionDailyPack {
  /** Primary key = YYYY-MM-DD so each calendar day gets its own locked 60-Q pack and rotates tomorrow! */
  dateKey: string;
  createdAt: number;
  updatedAt: number;
  slots: {
    cs: DailyPackSlot;
    gk: DailyPackSlot;
    gs: DailyPackSlot;
  };
}

export interface DailyPackSlotProgress {
  slot: DailyPackSlot;
  solvedCount: number;
  correctCount: number;
  incorrectCount: number;
  totalCount: number;
  pct: number;
  completed: boolean;
  launchUrl: string;
}

export interface DailyPackProgressSummary {
  dateKey: string;
  totalQuestions: number;
  totalSolved: number;
  totalCorrect: number;
  totalIncorrect: number;
  overallPct: number;
  allCompleted: boolean;
  slots: {
    cs: DailyPackSlotProgress;
    gk: DailyPackSlotProgress;
    gs: DailyPackSlotProgress;
  };
}
