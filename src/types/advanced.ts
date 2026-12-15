// Completely independent types for Module 1, 2, 4 & 5:
// ADVANCED QUESTION BANK – 200 QUESTIONS PER CHAPTER (Bihar TRE 4.0 CS Class 11–12)

export type AdvDifficulty = 'Easy' | 'Moderate' | 'Difficult';
export type AdvCategory =
  | 'PYQ'
  | 'Textbook-Based'
  | 'Conceptual'
  | 'Application-Based'
  | 'Expected Examination';
export type AdvPriority = 'High' | 'Medium' | 'Low';

export interface AdvQuestionOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface AdvancedQuestion {
  id: string; // e.g. "adv-ch01-q001"
  chapterId: string; // "01".."14"
  chapterName: string;
  subChapter: string;
  questionNumber: number; // 1..200
  questionText: string;
  options: AdvQuestionOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  wrongOptionNotes: Record<'A' | 'B' | 'C' | 'D', string>;
  conceptSummary: string;
  example: string;
  difficulty: AdvDifficulty;
  category: AdvCategory;
  sourceReference: string;
  examRelevance: string;
  priority: AdvPriority;
  conceptTag: string;
  verificationStatus: 'verified' | 'needs_review';
}

export interface AdvChapterManifest {
  id: string;
  name: string;
  shortName: string;
  questionCount: number;
  dataFile: string;
  difficultyBreakdown: Record<AdvDifficulty, number>;
  priorityBreakdown: Record<AdvPriority, number>;
  categoryBreakdown: Record<string, number>;
  answerDistribution: Record<'A' | 'B' | 'C' | 'D', number>;
  subChapterCount: number;
  conceptCount: number;
  subChapters: Array<{ name: string; count: number }>;
  validationErrors: number;
}

export interface AdvancedBankManifest {
  title: string;
  targetExam: string;
  generatedAt: string;
  totalChapters: number;
  totalQuestions: number;
  validationStatus: 'passed' | 'issues_found';
  totalErrors: number;
  chapters: AdvChapterManifest[];
}

export interface AdvAttemptRecord {
  id?: number;
  questionId: string;
  chapterId: string;
  subChapter: string;
  conceptTag: string;
  selectedOption: 'A' | 'B' | 'C' | 'D';
  isCorrect: boolean;
  mode: 'practice' | 'mock' | 'revision';
  timeSpentSec: number;
  timestamp: number;
  dateKey: string;
  examSessionId?: string;
}

export interface AdvQuestionState {
  questionId: string;
  chapterId: string;
  subChapter: string;
  conceptTag: string;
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
  masteryBox: number; // 0..4 spaced repetition
  nextReviewAt: number | null;
}

export type AdvFilterType =
  | 'all'
  | 'high_priority'
  | 'difficult'
  | 'unattempted'
  | 'incorrect'
  | 'bookmarked'
  | 'due_review';

export interface AdvMockMarkingScheme {
  label: string;
  correctMarks: number;
  negativeMarks: number;
}

export interface AdvMockConfig {
  title: string;
  mode: 'chapter' | 'multi_chapter' | 'full_syllabus' | 'weak_concepts' | 'high_priority';
  chapterIds: string[];
  questionCount: number;
  durationMinutes: number;
  markingScheme: AdvMockMarkingScheme;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface AdvMockSession {
  id: string;
  title: string;
  config: AdvMockConfig;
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
    chapterBreakdown: Array<{
      chapterId: string;
      chapterName: string;
      total: number;
      attempted: number;
      correct: number;
      incorrect: number;
      accuracy: number;
    }>;
    weakConcepts: Array<{
      conceptTag: string;
      chapterId: string;
      incorrect: number;
      total: number;
    }>;
  };
}

export interface AdvLastPractice {
  chapterId: string;
  filter: AdvFilterType;
  questionId: string;
  questionIndex: number;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  updatedAt: number;
}

export interface AdvUserSettings {
  id: 'default';
  lastPractice: AdvLastPractice | null;
  deletedMockIds?: string[];
  updatedAt: number;
}

export interface SyncMetaRecord {
  id: 'default';
  revision: number;
  pendingSync: boolean;
  lastSyncedAt: string | null;
  lastError: string | null;
  deviceId: string;
}
