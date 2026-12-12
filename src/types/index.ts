export interface QuestionOption {
  id: string; // 'A' | 'B' | 'C' | 'D' | 'E'
  text: string;
}

export interface Question {
  id: string;
  chapterId: string;
  chapterName: string;
  subChapterId: string;
  subChapter: string;
  questionNumber: number;
  pdfPage: number;
  printedPage: number;
  examName: string;
  examYear: string;
  shift: string;
  examRaw: string;
  questionText: string;
  questionTextEn: string;
  questionTextHi: string;
  language: 'English' | 'Hindi' | 'Bilingual';
  options: QuestionOption[];
  correctAnswer: string; // 'A' | 'B' | 'C' | 'D' | 'E' | '*' | ''
  explanation: string;
  hasDiagram: boolean;
  questionImage: string | null;
  verificationStatus: 'verified' | 'needs_review';
  reviewReasons: string[];
}

export interface SubChapterMeta {
  id: string;
  roman: string;
  name: string;
  startPage: number;
  questionCount: number;
}

export interface ChapterMeta {
  id: string;
  name: string;
  shortName: string;
  startPage: number;
  endPage: number;
  processedPages: number;
  publisherChartCount: number;
  extractedCount: number;
  verifiedCount: number;
  needsReviewCount: number;
  diagramCount: number;
  deltaFromChart: number;
  status: string;
  dataFile: string;
  subChapters: SubChapterMeta[];
}

export interface BookManifest {
  sourceFile: string;
  totalPdfPages: number;
  publisherSourcePapersTotal: number;
  publisherChapterwiseChartTotal: number;
  extractedAt: string;
  totalExtractedQuestions: number;
  totalVerifiedQuestions: number;
  totalNeedsReviewQuestions: number;
  totalDiagramQuestions: number;
  chapters: ChapterMeta[];
  exams: Record<string, number>;
  years: Record<string, number>;
}

export interface AttemptRecord {
  id?: number;
  questionId: string;
  chapterId: string;
  subChapterId: string;
  selectedOption: string;
  isCorrect: boolean;
  mode: 'practice' | 'exam' | 'revision';
  timeSpentSec: number;
  timestamp: number;
  dateKey: string; // YYYY-MM-DD
  examSessionId?: string;
}

export interface QuestionState {
  questionId: string;
  chapterId: string;
  subChapterId: string;
  lastSelectedOption: string | null;
  latestCorrect: boolean | null;
  everIncorrect: boolean;
  attemptCount: number;
  retryCount: number;
  correctCount: number;
  incorrectCount: number;
  isBookmarked: boolean;
  needsRevision: boolean;
  lastAttemptedAt: number | null;
}

export type PaletteStatus =
  | 'not_visited'
  | 'visited_unanswered'
  | 'answered'
  | 'marked_review'
  | 'answered_marked';

export interface ExamMarkingScheme {
  label: string;
  correctMarks: number;
  negativeMarks: number; // positive number subtracted, e.g., 0.33
}

export interface ExamConfig {
  title: string;
  mode: 'chapter' | 'subchapter' | 'full' | 'custom' | 'random' | 'incorrect' | 'exam_filter';
  chapterId?: string;
  subChapterId?: string;
  examFilter?: string;
  questionCount: number;
  durationMinutes: number;
  markingScheme: ExamMarkingScheme;
  shuffle: boolean;
}

export interface ExamSession {
  id: string;
  title: string;
  config: ExamConfig;
  questionIds: string[];
  answers: Record<string, string>; // questionId -> optionId
  visited: Record<string, boolean>;
  markedForReview: Record<string, boolean>;
  timePerQuestion: Record<string, number>;
  currentIndex: number;
  startedAt: number;
  completedAt: number | null;
  remainingSeconds: number;
  status: 'in_progress' | 'completed';
  // Computed on submission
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
  };
}

export interface LastPracticeSession {
  chapterId: string | 'all';
  subChapterId?: string;
  filter: QuestionFilterType;
  questionId: string;
  questionIndex: number;
  randomOrder: boolean;
  updatedAt: number;
}

export type QuestionFilterType =
  | 'all'
  | 'unattempted'
  | 'attempted'
  | 'correct'
  | 'incorrect'
  | 'bookmarked'
  | 'needs_revision'
  | 'needs_review';

export type LanguageDisplayMode = 'both' | 'en' | 'hi';

export interface UserSettings {
  id: 'default';
  theme: 'light' | 'dark';
  dailyGoal: number;
  languageDisplay: LanguageDisplayMode;
  lastPracticeSession: LastPracticeSession | null;
}
