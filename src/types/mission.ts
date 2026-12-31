// Types for the independent "Mission TRE 4.0 — 100-Day AI Command Center" module
// Syncs live with all existing CS (PDF + Advanced + Theory) and Bihar Special GS stores
// while storing checklist ticks, 100-day countdown config, and daily focus picks separately.

export type MissionDomain = 'cs' | 'gs';

export interface MissionConfig {
  id: 'default';
  /** Start date of the 100-day sprint (YYYY-MM-DD) */
  startDateKey: string;
  /** Total days in the mission (default 100) */
  totalDays: number;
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

export interface AiCoachResponse {
  id: string;
  query: string;
  headline: string;
  summaryHi: string;
  bullets: string[];
  actions: Array<{ label: string; url: string; variant?: 'primary' | 'secondary' }>;
  tone: 'positive' | 'warning' | 'info';
}
