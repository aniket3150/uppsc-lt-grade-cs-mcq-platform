// Completely independent TypeScript schema for COMPLETE THEORY / STUDY NOTES module.
// Grounded primarily in the original uploaded PDF MCQs (public/data/chapters/ch-01..14.json).

export interface TheoryDefinition {
  term: string;
  englishDefinition: string;
  hinglishExplanation: string;
}

export interface TheoryFormula {
  name: string;
  formula: string;
  variables?: string;
  derivationOrNote: string;
  example?: string;
}

export interface TheoryTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface TheoryCodeBlock {
  title: string;
  language: string;
  code: string;
  output?: string;
  explanation: string;
}

export interface TheoryDiagram {
  title: string;
  caption?: string;
  ascii: string;
}

export interface TheoryWorkedExample {
  title: string;
  problem: string;
  steps: string[];
  finalAnswer: string;
}

export interface TheoryTopic {
  subjectId: string;
  chapterId: string;
  subChapterId: string;
  subChapterName: string;
  topicId: string;
  title: string;
  estimatedReadMinutes: number;
  wordCount: number;
  summaryIntro: string;
  definitions: TheoryDefinition[];
  detailedContent: string;
  keyPoints: string[];
  formulas: TheoryFormula[];
  tables: TheoryTable[];
  codeSnippets: TheoryCodeBlock[];
  diagrams: TheoryDiagram[];
  workedExamples: TheoryWorkedExample[];
  exceptionsAndSpecialCases: string[];
  commonMisconceptions: string[];
  examTips: string[];
  realWorldApplications: string[];
  connectionsToOtherTopics: string[];
  references: string[];
  pdfQuestionIds: string[]; // Original PDF MCQ IDs ONLY (ch01-q0001..), never AI-generated IDs
  verificationStatus: 'verified' | 'needs_review';
  lastUpdated: string;
}

export interface TheorySubChapterGroup {
  subChapterId: string;
  roman: string;
  name: string;
  pdfQuestionCount: number;
  coveredPdfQuestionCount: number;
  topics: TheoryTopic[];
}

export interface TheoryRememberItem {
  category: 'Definition' | 'Rule' | 'Formula' | 'Difference' | 'Fact';
  title: string;
  detail: string;
}

export interface TheoryChapterData {
  subjectId: string;
  chapterId: string;
  chapterName: string;
  shortName: string;
  pageRange: string;
  overview: string;
  totalTopics: number;
  totalWordCount: number;
  estimatedReadMinutes: number;
  subChapters: TheorySubChapterGroup[];
  learningChecklist: string[];
  importantConceptsToRemember: TheoryRememberItem[];
  originalPdfCoverage: {
    totalOriginalPdfQuestions: number;
    mappedPdfQuestions: number;
    coveragePercentage: number;
    subChapterCoverage: Array<{
      subChapterId: string;
      subChapterName: string;
      totalPdfQuestions: number;
      mappedPdfQuestions: number;
      topicCount: number;
    }>;
    note: string;
  };
  references: string[];
  verificationStatus: 'verified' | 'needs_review';
  lastUpdated: string;
}

export interface TheoryManifestChapter {
  chapterId: string;
  chapterName: string;
  shortName: string;
  pageRange: string;
  dataFile: string;
  subChapterCount: number;
  topicCount: number;
  wordCount: number;
  estimatedReadMinutes: number;
  totalOriginalPdfQuestions: number;
  mappedPdfQuestions: number;
  coveragePercentage: number;
  subChapters: Array<{
    subChapterId: string;
    name: string;
    topicCount: number;
    pdfQuestionCount: number;
  }>;
  verificationStatus: 'verified' | 'needs_review';
  lastUpdated: string;
}

export interface TheoryManifest {
  title: string;
  subjectId: string;
  subjectName: string;
  foundationNote: string;
  generatedAt: string;
  totalChapters: number;
  totalSubChapters: number;
  totalTopics: number;
  totalWordCount: number;
  totalOriginalPdfQuestionsAnalyzed: number;
  totalOriginalPdfQuestionsMapped: number;
  overallCoveragePercentage: number;
  validationStatus: 'passed' | 'issues_found';
  chapters: TheoryManifestChapter[];
}

export interface TheorySearchEntry {
  topicId: string;
  chapterId: string;
  chapterShort: string;
  subChapterId: string;
  subChapterName: string;
  title: string;
  snippet: string;
  terms: string;
  pdfQuestionCount: number;
}

export interface TheoryTopicProgress {
  topicId: string;
  chapterId: string;
  subChapterId: string;
  isCompleted: boolean;
  completedUpdatedAt: number | null;
  isBookmarked: boolean;
  bookmarkUpdatedAt: number | null;
  lastReadAt: number | null;
}

export interface TheoryLastRead {
  chapterId: string;
  subChapterId: string;
  topicId: string;
  topicTitle: string;
  updatedAt: number;
}

export interface TheorySettings {
  id: 'default';
  lastRead: TheoryLastRead | null;
  updatedAt: number;
}
