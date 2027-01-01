// Completely independent TypeScript schema for BIHAR SPECIAL & GENERAL STUDIES
// Dual-Exam Platform: BPSC TRE 4.0 (Class 11–12 Part II GS) + BPSC AEDO Preliminary Exam
// Mathematics is explicitly excluded from this phase.

export type GsQuestionCategory =
  | 'ACTUAL_PYQ'
  | 'ADAPTED_PYQ'
  | 'MEMORY_BASED_PYQ'
  | 'PYQ_BASED_NEW'
  | 'RESEARCH_BASED_NEW'
  | 'CONCEPTUAL'
  | 'ADVANCED'
  | 'CURRENT_AFFAIRS'
  | 'EXPECTED_PRACTICE';

export type GsQuestionFormat =
  | 'Factual'
  | 'Conceptual'
  | 'Statement-Based'
  | 'Match the Following'
  | 'Chronology'
  | 'Location-Based'
  | 'Map-Based'
  | 'Assertion-Reason'
  | 'Analytical'
  | 'PYQ-Conceptual'
  | 'Current Affairs';

export type GsDifficulty = 'Basic' | 'Moderate' | 'Advanced';

export type GsExamTag =
  | 'COMMON – BOTH'
  | 'TRE 4.0'
  | 'AEDO PRE'
  | 'SUPPLEMENTARY BIHAR GS';

export type GsFocusExam = 'TRE_PYQ' | 'TRE_4_SPECIAL' | 'AEDO_SPECIAL' | 'TRE_AEDO_BOTH';

export type GsPrepMode = 'all' | 'common' | 'tre' | 'aedo';

export interface GsQuestionOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface GsRepeatedExam {
  examName: string;
  examYear: string;
}

export interface BiharGsQuestion {
  id: string; // e.g., "gs01-q0001"
  subjectId: string; // "gs-01".."gs-12"
  subject: string;
  chapter: string;
  subchapter: string;
  questionNumber: number;
  question_type: GsQuestionCategory;
  question_format: GsQuestionFormat;
  // Mandatory for ACTUAL_PYQ / ADAPTED_PYQ; empty/null for non-PYQ categories
  exam_name: string | null;
  exam_year: string | null;
  repeated_exams?: GsRepeatedExam[];
  event_date?: string | null; // For Current Affairs (exact date e.g. "2026-03-14")
  project_status?: 'Proposed' | 'Approved' | 'Ongoing' | 'Completed' | null;
  source_title: string;
  source_url: string | null;
  difficulty: GsDifficulty;
  question: string;
  options: GsQuestionOption[];
  correct_answer: 'A' | 'B' | 'C' | 'D';
  explanation: string; // Detailed Hindi explanation with necessary English terms
  background_info?: string;
  exam_tags: GsExamTag[];
  /** Explicit tag for dedicated BPSC TRE + AEDO section-wise bank (excludes heavy CCE PCS prelims when filtered) */
  focus_exam?: GsFocusExam | null;
  verificationStatus: 'verified' | 'needs_review';
}

export interface GsTheoryTimelineItem {
  period: string;
  event: string;
  significance: string;
}

export interface GsTheoryTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface GsTheoryStatistic {
  metric: string;
  value: string;
  referenceYear: string;
  source: string;
}

export interface GsTheoryPersonality {
  name: string;
  role: string;
  keyFacts: string;
}

export interface GsTheorySection {
  sectionId: string;
  subchapter: string;
  title: string;
  examTags: GsExamTag[];
  introduction: string;
  detailedExplanation: string; // Rich Hindi prose with English terms
  historicalOrConceptualContext?: string;
  causesAndConsequences?: string;
  keyLocations?: string[];
  importantDates?: string[];
  examFacts: string[];
  frequentlyConfusedFacts: string[];
  tables?: GsTheoryTable[];
  asciiMapOrDiagram?: {
    title: string;
    caption?: string;
    ascii: string;
  } | null;
}

export interface BiharGsTheoryChapter {
  subjectId: string;
  subjectNumber: number;
  titleEn: string;
  titleHi: string;
  examTags: GsExamTag[];
  syllabusCategory: 'COMMON' | 'TRE_PRIORITY' | 'AEDO_PRIORITY' | 'SUPPLEMENTARY';
  overview: string;
  wordCount: number;
  estimatedReadMinutes: number;
  sections: GsTheorySection[];
  timeline: GsTheoryTimelineItem[];
  importantPersonalities: GsTheoryPersonality[];
  statistics: GsTheoryStatistic[];
  chapterSummary: string;
  quickRevisionNotes: string[];
  references: string[];
  lastUpdated: string;
  verificationStatus: 'verified' | 'needs_review';
}

export interface GsSyllabusExamProfile {
  examKey: 'TRE_4' | 'AEDO_PRE';
  title: string;
  advertisementRef: string;
  paperStructure: string;
  gsQuestionCount: number;
  totalQuestions: number;
  durationMinutes: number;
  negativeMarkingRule: string;
  omrOptionRule: string;
  officialNote: string;
  mathExclusionNote: string;
}

export interface GsSyllabusMatrix {
  generatedAt: string;
  exams: {
    tre4: GsSyllabusExamProfile;
    aedoPre: GsSyllabusExamProfile;
  };
  commonTopics: Array<{ subjectId: string; subject: string; topics: string[]; officialBasis: string }>;
  treSpecificTopics: Array<{ subjectId: string; subject: string; topics: string[]; officialBasis: string }>;
  aedoSpecificTopics: Array<{ subjectId: string; subject: string; topics: string[]; officialBasis: string }>;
  supplementaryBiharTopics: Array<{ subjectId: string; subject: string; topics: string[]; relevanceNote: string }>;
}

export interface BiharGsSubchapterMeta {
  subchapter: string;
  totalQuestions: number;
  pyqCount: number;
  actualPyqCount: number;
  newMcqCount: number;
  treAedoCount?: number;
  trePyqCount?: number;
  basicCount: number;
  moderateCount: number;
  advancedCount: number;
}

export interface BiharGsManifestSubject {
  subjectId: string;
  subjectNumber: number;
  titleEn: string;
  titleHi: string;
  shortName: string;
  examTags: GsExamTag[];
  syllabusCategory: 'COMMON' | 'TRE_PRIORITY' | 'AEDO_PRIORITY' | 'SUPPLEMENTARY';
  theoryFile: string;
  questionsFile: string;
  subchapters: string[];
  subchapterBreakdown?: BiharGsSubchapterMeta[];
  theorySections: number;
  theoryWordCount: number;
  totalQuestions: number;
  pyqCount: number; // ACTUAL_PYQ + ADAPTED_PYQ + MEMORY_BASED_PYQ
  actualPyqCount: number;
  newMcqCount: number;
  treAedoCount?: number;
  trePyqCount?: number;
  categoryBreakdown: Record<GsQuestionCategory, number>;
  difficultyBreakdown: Record<GsDifficulty, number>;
  examTagBreakdown: Record<GsExamTag, number>;
  examNamesPresent: string[];
  verificationStatus: 'verified' | 'needs_review';
}

export interface BiharGsManifest {
  title: string;
  subtitle: string;
  generatedAt: string;
  mathExcluded: boolean;
  totalSubjects: number;
  totalTheorySections: number;
  totalTheoryWords: number;
  totalQuestions: number;
  totalPyqs: number;
  totalActualPyqs: number;
  totalNewMcqs: number;
  totalTreAedoSpecial?: number;
  totalTrePyqs?: number;
  validationStatus: 'passed' | 'issues_found';
  totalErrors: number;
  subjects: BiharGsManifestSubject[];
}

// === INDEPENDENT DEXIE v4 STORAGE TABLES FOR BIHAR GS ===

export interface GsAttemptRecord {
  id?: number;
  questionId: string;
  subjectId: string;
  subchapter: string;
  questionType: GsQuestionCategory;
  examTags: GsExamTag[];
  selectedOption: 'A' | 'B' | 'C' | 'D';
  isCorrect: boolean;
  mode: 'practice' | 'mock' | 'revision';
  prepTrack: GsPrepMode;
  timeSpentSec: number;
  timestamp: number;
  dateKey: string;
  examSessionId?: string;
}

export interface GsQuestionState {
  questionId: string;
  subjectId: string;
  subchapter: string;
  questionType: GsQuestionCategory;
  examTags: GsExamTag[];
  lastSelectedOption: 'A' | 'B' | 'C' | 'D' | null;
  latestCorrect: boolean | null;
  everIncorrect: boolean;
  attemptCount: number;
  retryCount: number;
  correctCount: number;
  incorrectCount: number;
  isBookmarked: boolean;
  bookmarkUpdatedAt: number | null;
  needsRevision: boolean;
  revisionUpdatedAt: number | null;
  lastAttemptedAt: number | null;
  note?: string;
  noteUpdatedAt?: number | null;
}

export interface GsTheoryProgress {
  sectionId: string; // e.g., "gs01-sec01"
  subjectId: string;
  isCompleted: boolean;
  completedUpdatedAt: number | null;
  isBookmarked: boolean;
  bookmarkUpdatedAt: number | null;
  lastReadAt: number | null;
}

export type GsMockMode =
  | 'tre_bihar_gs'
  | 'aedo_bihar_gs'
  | 'combined_tre_aedo'
  | 'chapter_wise'
  | 'pyq_only'
  | 'mixed_revision';

export interface GsMockMarkingScheme {
  label: string;
  correctMarks: number;
  negativeMarks: number;
  isOfficialReference: boolean;
}

export interface GsMockConfig {
  title: string;
  mode: GsMockMode;
  subjectIds: string[];
  questionCount: number;
  durationMinutes: number;
  markingScheme: GsMockMarkingScheme;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface GsMockSession {
  id: string;
  title: string;
  config: GsMockConfig;
  questionIds: string[];
  answers: Record<string, 'A' | 'B' | 'C' | 'D'>;
  visited: Record<string, boolean>;
  markedForReview: Record<string, boolean>;
  timePerQuestion: Record<string, number>;
  currentIndex: number;
  startedAt: number;
  updatedAt: number;
  completedAt: number | null;
  remainingSeconds: number;
  status: 'in_progress' | 'completed';
  summary?: {
    totalQuestions: number;
    attempted: number;
    correct: number;
    incorrect: number;
    unattempted: number;
    accuracy: number;
    score: number;
    maxScore: number;
    timeTakenSeconds: number;
    subjectBreakdown: Array<{
      subjectId: string;
      subjectName: string;
      total: number;
      attempted: number;
      correct: number;
      incorrect: number;
      accuracy: number;
    }>;
  };
}

export interface GsUserSettings {
  id: 'default';
  preferredPrepMode: GsPrepMode;
  lastPractice: {
    subjectId: string;
    questionId: string;
    questionIndex: number;
    updatedAt: number;
  } | null;
  lastTheoryRead: {
    subjectId: string;
    sectionId: string;
    sectionTitle: string;
    updatedAt: number;
  } | null;
  deletedGsMockIds?: string[];
  updatedAt: number;
}
