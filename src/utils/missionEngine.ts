import type { AttemptRecord, BookManifest, ExamSession, Question, QuestionState } from '../types';
import type { AdvAttemptRecord, AdvMockSession, AdvQuestionState } from '../types/advanced';
import type {
  BiharGsManifest,
  GsAttemptRecord,
  GsMockSession,
  GsQuestionState,
  GsTheoryProgress,
} from '../types/biharGs';
import type { TheoryChapterProgressSummary } from '../context/TheoryContext';
import type { ChapterStats, SubChapterStats } from '../context/AppContext';
import type { AdvChapterStats } from '../context/AdvancedContext';
import type { GsSubjectProgress } from '../context/BiharGsContext';
import {
  OFFICIAL_TRE4_EXAM_DATE,
  OFFICIAL_TRE4_SOURCE_NOTE,
  OFFICIAL_TRE4_WINDOW_LABEL,
  type AiActionBlock,
  type AiCoachResponse,
  type AiSatisfactionStatus,
  type AiStudyCoachBrief,
  type BlindSpotAlert,
  type DailyMissionLog,
  type MissionChecklistItem,
  type MissionConfig,
  type MissionDomain,
  type MissionSubjectAssessment,
  type SubjectDailyBreakdown,
} from '../types/mission';
import { isBiharTreOrStetQuestion } from './csExamFilters';

export interface TreSubjectBlueprint {
  treWeightage: number; // 1..10
  treTier: 'must_do' | 'high_yield' | 'core' | 'standard';
  expectedTreQuestions: string;
  titleHi: string;
  aiPromptHi: string;
  keyTopicsPreview: string[];
}

// Verified BPSC TRE 4.0 (Class 11–12 Computer Science — Part III: 80 Marks) weightage blueprint
export const CS_TRE_BLUEPRINT: Record<string, TreSubjectBlueprint> = {
  '01': {
    treWeightage: 9,
    treTier: 'must_do',
    expectedTreQuestions: '8–11 Qs',
    titleHi: 'डिजिटल लॉजिक एवं डिस्क्रीट मैथ्स',
    aiPromptHi: 'क्या आपने Number Systems, K-Map, Logic Gates, Flip-Flops और Boolean Algebra पक्का कर लिया?',
    keyTopicsPreview: ['Number Systems & 2s Complement', 'K-Map Minimization', 'MUX/Decoders & Flip-Flops'],
  },
  '02': {
    treWeightage: 8,
    treTier: 'high_yield',
    expectedTreQuestions: '5–8 Qs',
    titleHi: 'कंप्यूटर आर्किटेक्चर एवं ऑर्गनाइजेशन',
    aiPromptHi: 'क्या आपने Addressing Modes, Cache Memory Hierarchy, Instruction Cycle और Pipelining पढ़ लिया?',
    keyTopicsPreview: ['Addressing Modes', 'Cache & Memory Hierarchy', 'CPU Registers & Pipelining'],
  },
  '03': {
    treWeightage: 10,
    treTier: 'must_do',
    expectedTreQuestions: '14–18 Qs',
    titleHi: 'डेटा स्ट्रक्चर एवं एल्गोरिदम (DSA)',
    aiPromptHi: 'TRE 4.0 का सबसे बड़ा हिस्सा! क्या आपने Stack/Queue, Trees/BST, Sorting Complexity और Graph Algorithms पढ़ लिए?',
    keyTopicsPreview: ['Stack/Queue & Postfix', 'BST/AVL Traversals', 'Sorting & Big-O Complexity'],
  },
  '04': {
    treWeightage: 8,
    treTier: 'high_yield',
    expectedTreQuestions: '6–9 Qs',
    titleHi: 'C प्रोग्रामिंग एवं प्रॉब्लम सॉल्विंग',
    aiPromptHi: 'क्या आपने Pointers, Arrays, Recursion, Storage Classes और Output-Based C Questions प्रैक्टिस किए?',
    keyTopicsPreview: ['Pointers & Arrays', 'Recursion & Functions', 'Operators & Output Tracing'],
  },
  '05': {
    treWeightage: 8,
    treTier: 'high_yield',
    expectedTreQuestions: '6–9 Qs',
    titleHi: 'ऑब्जेक्ट ओरिएंटेड तकनीक (OOT & Java/C++)',
    aiPromptHi: 'क्या आपने Inheritance, Polymorphism, Virtual Functions, Encapsulation और Constructors क्लियर कर लिए?',
    keyTopicsPreview: ['Polymorphism & Virtual Functions', 'Inheritance & Constructors', 'Java/C++ OOP Rules'],
  },
  '06': {
    treWeightage: 9,
    treTier: 'must_do',
    expectedTreQuestions: '10–14 Qs',
    titleHi: 'ऑपरेटिंग सिस्टम (OS)',
    aiPromptHi: 'क्या आपने CPU Scheduling, Deadlock (Banker Algo), Paging/Page Replacement और Semaphores पढ़ लिए?',
    keyTopicsPreview: ['CPU & Disk Scheduling', 'Deadlock & Banker Algo', 'Paging & LRU/FIFO'],
  },
  '07': {
    treWeightage: 9,
    treTier: 'must_do',
    expectedTreQuestions: '8–12 Qs',
    titleHi: 'डेटाबेस मैनेजमेंट सिस्टम (DBMS & SQL)',
    aiPromptHi: 'क्या आपने ER Model, Keys, Normalization (1NF–BCNF), SQL Joins और ACID Transactions तैयार कर लिए?',
    keyTopicsPreview: ['Normalization (1NF–BCNF)', 'SQL Queries & Joins', 'Keys & ACID Transactions'],
  },
  '08': {
    treWeightage: 8,
    treTier: 'must_do',
    expectedTreQuestions: '7–10 Qs',
    titleHi: 'कंप्यूटर नेटवर्क (CN)',
    aiPromptHi: 'क्या आपने OSI vs TCP/IP Layers, IPv4 Subnetting, Routing Protocols और HTTP/DNS/TCP Ports याद कर लिए?',
    keyTopicsPreview: ['OSI & TCP/IP Layers', 'IPv4 Addressing & Subnetting', 'TCP/UDP & Routing'],
  },
  '09': {
    treWeightage: 7,
    treTier: 'core',
    expectedTreQuestions: '4–6 Qs',
    titleHi: 'सॉफ्टवेयर इंजीनियरिंग',
    aiPromptHi: 'क्या आपने SDLC Models (Waterfall, Agile, Spiral), Cohesion/Coupling और Black-Box/White-Box Testing पढ़ ली?',
    keyTopicsPreview: ['SDLC & Agile/Spiral', 'Cohesion vs Coupling', 'Testing & COCOMO'],
  },
  '10': {
    treWeightage: 7,
    treTier: 'core',
    expectedTreQuestions: '4–6 Qs',
    titleHi: 'इंटरनेट एवं वेब टेक्नोलॉजी',
    aiPromptHi: 'क्या आपने HTML5 Tags, CSS, XML, JavaScript Basics और Client-Server Protocols पढ़ लिए?',
    keyTopicsPreview: ['HTML/CSS/XML Basics', 'HTTP/HTTPS & Cookies', 'Scripting & Web Servers'],
  },
  '11': {
    treWeightage: 5,
    treTier: 'standard',
    expectedTreQuestions: '2–3 Qs',
    titleHi: 'सिस्टम एनालिसिस एवं डिजाइन (SAD)',
    aiPromptHi: 'क्या आपने DFD, Feasibility Study, System Design और Structured Analysis के मुख्य बिंदु देख लिए?',
    keyTopicsPreview: ['DFD & Decision Tables', 'Feasibility Analysis', 'System Implementation'],
  },
  '12': {
    treWeightage: 6,
    treTier: 'core',
    expectedTreQuestions: '3–5 Qs',
    titleHi: 'इनफॉर्मेशन सिक्योरिटी एवं साइबर लॉ',
    aiPromptHi: 'क्या आपने Cryptography (RSA/AES), Firewalls, Malware Types और IT Act 2000 कवर कर लिया?',
    keyTopicsPreview: ['Encryption & Digital Signature', 'Phishing/Malware/Firewalls', 'IT Act & Cyber Laws'],
  },
  '13': {
    treWeightage: 5,
    treTier: 'standard',
    expectedTreQuestions: '2–3 Qs',
    titleHi: 'कंप्यूटर ग्राफिक्स',
    aiPromptHi: 'क्या आपने Bresenham/DDA Algorithms, 2D Transformations और Clipping Basics रिवाइज कर लिए?',
    keyTopicsPreview: ['DDA & Bresenham Line', '2D Transformations', 'Cohen-Sutherland Clipping'],
  },
  '14': {
    treWeightage: 6,
    treTier: 'core',
    expectedTreQuestions: '4–6 Qs',
    titleHi: 'मिसलेनियस एवं Emerging Tech (AI/Cloud/Python)',
    aiPromptHi: 'क्या आपने Python Basics, AI/ML Fundamentals, Cloud Computing और Misc PYQs देख लिए?',
    keyTopicsPreview: ['Python & AI/ML Basics', 'Cloud & IoT Concepts', 'Mixed Exam PYQs'],
  },
};

// Verified BPSC TRE 4.0 (Part II: General Studies — 40 Marks) Bihar Special high-weightage blueprint
export const GS_TRE_BLUEPRINT: Record<string, TreSubjectBlueprint> = {
  'gs-03': {
    treWeightage: 10,
    treTier: 'must_do',
    expectedTreQuestions: '5–7 Qs',
    titleHi: 'बिहार का आधुनिक इतिहास (स्वतंत्रता संग्राम)',
    aiPromptHi: 'BPSC TRE का सबसे महत्वपूर्ण बिहार चैप्टर! क्या आपने 1857 (वीर कुंवर सिंह), चंपारण सत्याग्रह (1917) और भारत छोड़ो आंदोलन पढ़ लिया?',
    keyTopicsPreview: ['1857 & वीर कुंवर सिंह', 'चंपारण सत्याग्रह 1917', 'JP, राजेंद्र प्रसाद & 1942'],
  },
  'gs-01': {
    treWeightage: 9,
    treTier: 'must_do',
    expectedTreQuestions: '4–6 Qs',
    titleHi: 'बिहार का प्राचीन इतिहास',
    aiPromptHi: 'क्या आपने मगध साम्राज्य, मौर्य वंश (अशोक), बौद्ध-जैन धर्म और नालंदा-विक्रमशिला विश्वविद्यालय कवर कर लिए?',
    keyTopicsPreview: ['मगध, हर्यंक & मौर्य वंश', 'बौद्ध-जैन संगीतियाँ', 'नालंदा व विक्रमशिला'],
  },
  'gs-04': {
    treWeightage: 9,
    treTier: 'must_do',
    expectedTreQuestions: '4–6 Qs',
    titleHi: 'बिहार का भूगोल एवं नदियाँ',
    aiPromptHi: 'क्या आपने गंगा-कोसी-गंडक-सोन नदियाँ, उत्तर-दक्षिण बिहार मैदान, मिट्टी, 38 जिले और नेपाल सीमा पढ़ लिए?',
    keyTopicsPreview: ['गंगा, कोसी, गंडक, सोन', 'भौतिक विभाजन व मिट्टी', '38 जिले व 9 प्रमंडल'],
  },
  'gs-11': {
    treWeightage: 9,
    treTier: 'must_do',
    expectedTreQuestions: '4–6 Qs',
    titleHi: 'बिहार करंट अफेयर्स (Latest)',
    aiPromptHi: 'क्या आपने बिहार की ताजा योजनाएँ, बजट हाइलाइट्स, प्रमुख नियुक्तियाँ, पुरस्कार और खेल करंट अफेयर्स पढ़ लिए?',
    keyTopicsPreview: ['ताजा सरकारी योजनाएँ', 'बिहार बजट व अवार्ड्स', 'नियुक्तियाँ व इन्फ्रास्ट्रक्चर'],
  },
  'gs-06': {
    treWeightage: 8,
    treTier: 'high_yield',
    expectedTreQuestions: '3–4 Qs',
    titleHi: 'बिहार राजव्यवस्था एवं प्रशासन',
    aiPromptHi: 'क्या आपने बिहार पंचायती राज (50% महिला आरक्षण), विधानमंडल, राज्यपाल और पटना हाईकोर्ट पढ़ लिया?',
    keyTopicsPreview: ['त्रिस्तरीय पंचायती राज', 'विधानसभा/विधान परिषद', 'पटना हाईकोर्ट व BPSC'],
  },
  'gs-05': {
    treWeightage: 8,
    treTier: 'high_yield',
    expectedTreQuestions: '3–4 Qs',
    titleHi: 'बिहार की अर्थव्यवस्था एवं बजट',
    aiPromptHi: 'क्या आपने बिहार आर्थिक सर्वेक्षण, कृषि रोडमैप, मखाना-लीची उत्पादन और प्रमुख उद्योग तैयार कर लिए?',
    keyTopicsPreview: ['आर्थिक सर्वेक्षण व बजट', 'कृषि (धान, मखाना, लीची)', 'उद्योग व योजनाएँ'],
  },
  'gs-12': {
    treWeightage: 8,
    treTier: 'high_yield',
    expectedTreQuestions: '3–4 Qs',
    titleHi: 'बिहार जनगणना 2011 एवं अन्य विविध GS',
    aiPromptHi: 'TRE में जनगणना से पक्के सवाल! क्या आपने साक्षरता दर, लिंगानुपात, जनसंख्या घनत्व और प्रमुख ऐतिहासिक स्थल याद कर लिए?',
    keyTopicsPreview: ['जनगणना 2011 (साक्षरता/घनत्व)', 'प्रमुख जिले व पर्यटन', 'समाज सुधार व प्रशासन'],
  },
  'gs-07': {
    treWeightage: 7,
    treTier: 'core',
    expectedTreQuestions: '2–3 Qs',
    titleHi: 'बिहार कला, संस्कृति एवं विरासत',
    aiPromptHi: 'क्या आपने मधुबनी पेंटिंग, मंजूषा कला, पटना कलम, लोकनृत्य (जट-जटिन, झिझिया) और GI टैग पढ़ लिए?',
    keyTopicsPreview: ['मधुबनी, मंजूषा & पटना कलम', 'लोकनृत्य व छठ-सोनपुर मेला', 'बिहार के GI टैग उत्पाद'],
  },
  'gs-08': {
    treWeightage: 7,
    treTier: 'core',
    expectedTreQuestions: '2–3 Qs',
    titleHi: 'बिहार के प्रमुख व्यक्तित्व',
    aiPromptHi: 'क्या आपने डॉ. राजेंद्र प्रसाद, श्रीकृष्ण सिंह, दिनकर, फणीश्वरनाथ रेणु, आर्यभट्ट और राजकुमार शुक्ल पढ़ लिए?',
    keyTopicsPreview: ['राजेंद्र प्रसाद & श्रीकृष्ण सिंह', 'दिनकर, रेणु & बेनीपुरी', 'आर्यभट्ट & राजकुमार शुक्ल'],
  },
  'gs-10': {
    treWeightage: 7,
    treTier: 'core',
    expectedTreQuestions: '2–3 Qs',
    titleHi: 'बिहार पर्यावरण एवं जैव विविधता',
    aiPromptHi: 'क्या आपने वाल्मीकि टाइगर रिजर्व, कांवर झील/नागी-नकटी रामसर स्थल और बिहार के वन्यजीव अभयारण्य पढ़ लिए?',
    keyTopicsPreview: ['वाल्मीकि टाइगर रिजर्व', 'रामसर आर्द्रभूमि स्थल', 'प्रमुख पक्षी अभयारण्य'],
  },
  'gs-02': {
    treWeightage: 7,
    treTier: 'core',
    expectedTreQuestions: '2–3 Qs',
    titleHi: 'बिहार का मध्यकालीन इतिहास',
    aiPromptHi: 'क्या आपने शेरशाह सूरी (सासाराम प्रशासन), दिल्ली सल्तनत और मुगलकालीन बिहार कवर कर लिया?',
    keyTopicsPreview: ['शेरशाह सूरी व सासाराम', 'दिल्ली सल्तनत व तुर्क काल', 'मुगलकालीन सूबा बिहार'],
  },
  'gs-09': {
    treWeightage: 6,
    treTier: 'standard',
    expectedTreQuestions: '1–2 Qs',
    titleHi: 'बिहार शिक्षा एवं प्रमुख संस्थान',
    aiPromptHi: 'क्या आपने पटना विश्वविद्यालय, प्राचीन-आधुनिक शिक्षण संस्थान और बिहार शिक्षा योजनाएँ देख लीं?',
    keyTopicsPreview: ['पटना व नालंदा विश्वविद्यालय', 'प्रमुख शोध संस्थान', 'छात्रवृत्ति व शिक्षा योजनाएँ'],
  },
};

export function parseDateKeyToLocal(dateKey: string): Date {
  const [y, m, d] = dateKey.split('-').map((n) => parseInt(n, 10));
  return new Date(y || 2026, (m || 1) - 1, d || 1, 0, 0, 0, 0);
}

export function dateToKey(dt: Date): string {
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDaysToDateKey(dateKey: string, deltaDays: number): string {
  const dt = parseDateKeyToLocal(dateKey);
  dt.setDate(dt.getDate() + deltaDays);
  return dateToKey(dt);
}

export function diffDaysBetweenKeys(fromKey: string, toKey: string): number {
  const a = parseDateKeyToLocal(fromKey).getTime();
  const b = parseDateKeyToLocal(toKey).getTime();
  return Math.round((b - a) / 86_400_000);
}

export function formatReadableDate(dateKey: string, todayKey: string): { display: string; short: string } {
  const dt = parseDateKeyToLocal(dateKey);
  const displayBase = dt.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const short = dt.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  });
  if (dateKey === todayKey) return { display: `${displayBase} (आज)`, short: 'आज' };
  const diff = diffDaysBetweenKeys(dateKey, todayKey);
  if (diff === 1) return { display: `${displayBase} (कल)`, short: 'कल' };
  return { display: displayBase, short };
}

export function formatStudyDurationLive(totalSeconds: number): string {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  return `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s`;
}

export function formatStudyDurationShort(totalSeconds: number): string {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (h === 0 && m === 0) return sec > 0 ? `${sec}s` : '0m';
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

export function formatExamDateDisplay(examDateKey: string): string {
  if (examDateKey === OFFICIAL_TRE4_EXAM_DATE) {
    return OFFICIAL_TRE4_WINDOW_LABEL;
  }
  const dt = parseDateKeyToLocal(examDateKey);
  return dt.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export interface MissionEngineInput {
  todayKey: string;
  config: MissionConfig;
  checklistMap: Map<string, MissionChecklistItem>;
  /** Cross-device aggregated study seconds per dateKey (including live ticking seconds today) */
  studySecondsByDate: Map<string, number>;
  todayStudySeconds: number;
  totalStudySeconds: number;
  // Existing CS PDF Bank
  manifest: BookManifest | null;
  questions: Question[];
  questionStates: Map<string, QuestionState>;
  attempts: AttemptRecord[];
  examSessions: ExamSession[];
  chapterStats: Map<string, ChapterStats>;
  subChapterStats: Map<string, SubChapterStats>;
  // Existing Advanced TRE 4.0 CS Bank
  advAttempts: AdvAttemptRecord[];
  advStates: Map<string, AdvQuestionState>;
  advExamSessions: AdvMockSession[];
  advChapterStats: Map<string, AdvChapterStats>;
  // Existing CS Theory
  theoryChapterProgressMap: Map<string, TheoryChapterProgressSummary>;
  // Existing Bihar Special & GS
  gsManifest: BiharGsManifest | null;
  gsAttempts: GsAttemptRecord[];
  gsStates: Map<string, GsQuestionState>;
  gsTheoryProgress: Map<string, GsTheoryProgress>;
  gsMockSessions: GsMockSession[];
  gsSubjectProgressMap: Map<string, GsSubjectProgress>;
}

export interface MissionOverviewMetrics {
  dayNumber: number; // 1..totalDays
  daysRemaining: number;
  totalDays: number;
  startDateKey: string;
  examDateKey: string;
  examDateDisplay: string;
  examSourceNote: string;
  isOfficialExamDate: boolean;
  targetDateKey: string;
  timeProgressPct: number;
  // Live Cross-Device Study Hours
  todayStudySeconds: number;
  totalStudySeconds: number;
  dailyStudyHoursTarget: number;
  todayStudyGoalPct: number;
  avgDailyStudySeconds: number;
  trackedStudyDaysCount: number;
  // Combined Live Readiness
  overallReadinessPct: number;
  csReadinessPct: number;
  gsReadinessPct: number;
  checklistVerifiedPct: number;
  accuracyHealthPct: number;
  // Totals across ALL 3 banks (9,990 MCQs)
  totalPlatformMcqs: number;
  totalUniqueAttempted: number;
  totalUniqueCorrect: number;
  totalUniqueIncorrect: number;
  overallAccuracy: number;
  // Today live totals
  todayTotalAttempts: number;
  todayCsAttempts: number;
  todayGsAttempts: number;
  todayCorrect: number;
  todayIncorrect: number;
  todayAccuracy: number;
  todayGoalPct: number;
  dailyMcqTarget: number;
  dailyCsTarget: number;
  dailyGsTarget: number;
  // Pace & Streak
  activeStudyDays: number;
  currentStreak: number;
  avgDailyLast7: number;
  paceStatus: 'ahead' | 'on_track' | 'behind';
  paceMessageHi: string;
  // Checklist counts
  totalSubjects: number;
  checkedSubjects: number;
  satisfiedSubjects: number;
  weakSubjectsCount: number;
  untouchedHotCount: number;
  // Mocks
  totalMocksCompleted: number;
}

export interface MissionEngineResult {
  overview: MissionOverviewMetrics;
  dailyLogsMap: Map<string, DailyMissionLog>;
  sortedActiveDates: string[];
  recent14Days: DailyMissionLog[];
  hundredDayGrid: Array<{
    dayIndex: number; // 1..totalDays
    dateKey: string;
    totalAttempts: number;
    accuracy: number;
    isToday: boolean;
    isFuture: boolean;
    intensity: 0 | 1 | 2 | 3 | 4;
  }>;
  subjects: MissionSubjectAssessment[];
  csSubjects: MissionSubjectAssessment[];
  gsSubjects: MissionSubjectAssessment[];
  blindSpots: BlindSpotAlert[];
  recommendedFocusKeys: string[];
  studyCoachBrief: AiStudyCoachBrief;
}

function computeSatisfaction(params: {
  checked: boolean;
  attempted: number;
  accuracy: number;
  theoryPct: number;
  treWeightage: number;
  incorrect: number;
}): { status: AiSatisfactionStatus; badge: string; verdictHi: string } {
  const { checked, attempted, accuracy, theoryPct, treWeightage, incorrect } = params;

  if (attempted >= 10 && accuracy < 60) {
    return {
      status: 'not_satisfied',
      badge: 'AI Not Satisfied • Weak',
      verdictHi: checked
        ? `आपने पढ़ा टिक किया है, पर Accuracy सिर्फ ${accuracy}% है (${incorrect} गलत)। ये पार्ट कमजोर हो रहा है — तुरंत Revise करें!`
        : `Accuracy सिर्फ ${accuracy}% (${incorrect} गलत) है। Theory दोबारा पढ़कर कमजोर सवाल रिवाइज करें।`,
    };
  }

  if (attempted >= 10 && accuracy >= 75 && (checked || theoryPct >= 40 || attempted >= 30)) {
    return {
      status: 'satisfied',
      badge: 'AI Satisfied ✓',
      verdictHi: `बढ़िया! AI पूरी तरह संतुष्ट है (${accuracy}% Accuracy, ${attempted} Qs हल)। अब बस हफ्ते में एक बार Revision करें।`,
    };
  }

  if (checked && attempted < 10) {
    return {
      status: 'verify_test',
      badge: 'Verify with MCQs',
      verdictHi: `आपने "पढ़ लिया" टिक कर दिया है (${attempted} MCQs हल)। AI को confirm करने के लिए कम से कम 15 MCQs हल करके टेस्ट दें!`,
    };
  }

  if (attempted > 0 && accuracy < 60) {
    return {
      status: 'not_satisfied',
      badge: 'Weak Start',
      verdictHi: `शुरुआती Accuracy ${accuracy}% (${incorrect} गलत) है — Theory notes पढ़कर दुबारा प्रैक्टिस करें।`,
    };
  }

  if (attempted > 0 && accuracy < 75) {
    return {
      status: 'improving',
      badge: 'Improving',
      verdictHi: `अच्छी प्रगति (${accuracy}% Accuracy, ${attempted} Qs)। 75%+ तक पहुँचने के लिए थोड़ा और प्रैक्टिस करें।`,
    };
  }

  if (attempted >= 10 && accuracy >= 75) {
    return {
      status: 'satisfied',
      badge: 'AI Satisfied ✓',
      verdictHi: `शानदार पकड़ (${accuracy}% Accuracy, ${attempted} Qs)! ऊपर "पढ़ लिया" टिक करके Checklist अपडेट कर सकते हैं।`,
    };
  }

  if (treWeightage >= 8) {
    return {
      status: 'untouched_hot',
      badge: 'TRE Must-Do • Untouched',
      verdictHi: `BPSC TRE 4.0 का High-Weightage चैप्टर अभी छुआ नहीं गया है — इसे आज के टारगेट में जोड़ें!`,
    };
  }

  return {
    status: 'pending',
    badge: 'Pending Study',
    verdictHi: `अभी शुरू नहीं हुआ है। Theory पढ़कर MCQs हल करें और "पढ़ लिया" टिक करें।`,
  };
}

export function computeMissionState(input: MissionEngineInput): MissionEngineResult {
  const {
    todayKey,
    config,
    checklistMap,
    studySecondsByDate,
    todayStudySeconds,
    totalStudySeconds,
    manifest,
    questions,
    questionStates,
    attempts,
    examSessions,
    chapterStats,
    subChapterStats,
    advAttempts,
    advStates,
    advExamSessions,
    advChapterStats,
    theoryChapterProgressMap,
    gsManifest,
    gsAttempts,
    gsStates,
    gsMockSessions,
    gsSubjectProgressMap,
  } = input;

  // Lookup maps for subject labels
  const csNameMap = new Map<string, { name: string; shortName: string }>();
  for (const ch of manifest?.chapters || []) {
    csNameMap.set(ch.id, { name: ch.name, shortName: ch.shortName });
  }
  const gsNameMap = new Map<string, { titleHi: string; shortName: string }>();
  for (const s of gsManifest?.subjects || []) {
    gsNameMap.set(s.subjectId, { titleHi: s.titleHi, shortName: s.shortName });
  }

  // Count Bihar TRE + STET PYQs per CS chapter (live from PDF bank)
  const csTrePyqCounts = new Map<string, { total: number; solved: number }>();
  for (const q of questions) {
    if (!isBiharTreOrStetQuestion(q)) continue;
    const entry = csTrePyqCounts.get(q.chapterId) || { total: 0, solved: 0 };
    entry.total += 1;
    const st = questionStates.get(q.id);
    if (st && st.attemptCount > 0) entry.solved += 1;
    csTrePyqCounts.set(q.chapterId, entry);
  }

  // Track last practiced dateKey per subject across ALL 3 banks
  const lastPracticedBySubject = new Map<string, string>();
  const bumpLastDate = (key: string, dateKey: string) => {
    const prev = lastPracticedBySubject.get(key);
    if (!prev || dateKey > prev) lastPracticedBySubject.set(key, dateKey);
  };

  // === 1. BUILD EXACT DATE-WISE DAILY ACTIVITY LOGS ACROSS ALL 3 BANKS ===
  interface DayAcc {
    totalAttempts: number;
    csAttempts: number;
    gsAttempts: number;
    correct: number;
    incorrect: number;
    mocksCompleted: number;
    subjects: Map<
      string,
      {
        key: string;
        domain: MissionDomain;
        subjectId: string;
        label: string;
        shortLabel: string;
        total: number;
        correct: number;
        incorrect: number;
      }
    >;
  }

  const dayAccMap = new Map<string, DayAcc>();
  const getDayAcc = (dk: string): DayAcc => {
    let acc = dayAccMap.get(dk);
    if (!acc) {
      acc = {
        totalAttempts: 0,
        csAttempts: 0,
        gsAttempts: 0,
        correct: 0,
        incorrect: 0,
        mocksCompleted: 0,
        subjects: new Map(),
      };
      dayAccMap.set(dk, acc);
    }
    return acc;
  };

  const addAttemptToDay = (
    dateKey: string,
    domain: MissionDomain,
    subjectId: string,
    isCorrect: boolean
  ) => {
    if (!dateKey || !/^\d{4}-\d{2}-\d{2}$/.test(dateKey)) return;
    const key = `${domain}:${subjectId}`;
    bumpLastDate(key, dateKey);
    const acc = getDayAcc(dateKey);
    acc.totalAttempts += 1;
    if (domain === 'cs') acc.csAttempts += 1;
    else acc.gsAttempts += 1;
    if (isCorrect) acc.correct += 1;
    else acc.incorrect += 1;

    let sub = acc.subjects.get(key);
    if (!sub) {
      if (domain === 'cs') {
        const meta = csNameMap.get(subjectId);
        sub = {
          key,
          domain,
          subjectId,
          label: meta?.name || `CS Chapter ${subjectId}`,
          shortLabel: meta?.shortName || `CS ${subjectId}`,
          total: 0,
          correct: 0,
          incorrect: 0,
        };
      } else {
        const meta = gsNameMap.get(subjectId);
        sub = {
          key,
          domain,
          subjectId,
          label: meta?.titleHi || subjectId,
          shortLabel: meta?.shortName || subjectId,
          total: 0,
          correct: 0,
          incorrect: 0,
        };
      }
      acc.subjects.set(key, sub);
    }
    sub.total += 1;
    if (isCorrect) sub.correct += 1;
    else sub.incorrect += 1;
  };

  for (const a of attempts) addAttemptToDay(a.dateKey, 'cs', a.chapterId, a.isCorrect);
  for (const a of advAttempts) addAttemptToDay(a.dateKey, 'cs', a.chapterId, a.isCorrect);
  for (const a of gsAttempts) addAttemptToDay(a.dateKey, 'gs', a.subjectId, a.isCorrect);

  // Count completed mock exams on their exact completion date
  const registerMockDate = (ts: number | null | undefined) => {
    if (!ts) return;
    const dk = dateToKey(new Date(ts));
    getDayAcc(dk).mocksCompleted += 1;
  };
  let totalMocksCompleted = 0;
  for (const e of examSessions) {
    if (e.status === 'completed') {
      totalMocksCompleted += 1;
      registerMockDate(e.completedAt || e.startedAt);
    }
  }
  for (const e of advExamSessions) {
    if (e.status === 'completed') {
      totalMocksCompleted += 1;
      registerMockDate(e.completedAt || e.startedAt);
    }
  }
  for (const e of gsMockSessions) {
    if (e.status === 'completed') {
      totalMocksCompleted += 1;
      registerMockDate(e.completedAt || e.startedAt);
    }
  }

  const buildDailyLog = (dateKey: string): DailyMissionLog => {
    const acc = dayAccMap.get(dateKey);
    const studySeconds =
      dateKey === todayKey ? todayStudySeconds : studySecondsByDate.get(dateKey) || 0;
    const { display, short } = formatReadableDate(dateKey, todayKey);
    if (!acc || (acc.totalAttempts === 0 && acc.mocksCompleted === 0)) {
      return {
        dateKey,
        displayDate: display,
        shortDate: short,
        isToday: dateKey === todayKey,
        studySeconds,
        totalAttempts: 0,
        csAttempts: 0,
        gsAttempts: 0,
        correct: 0,
        incorrect: 0,
        accuracy: 0,
        mocksCompleted: 0,
        subjects: [],
        verdict: 'idle',
        verdictTitle: dateKey === todayKey ? 'आज का मिशन शुरू करें' : 'कोई प्रैक्टिस रिकॉर्ड नहीं',
        verdictMessageHi:
          dateKey === todayKey
            ? studySeconds > 0
              ? `आज आपने ${formatStudyDurationShort(studySeconds)} ऐप पर पढ़ा है, पर अभी 0 MCQs हल हुए हैं। लक्ष्य ${config.dailyMcqTarget} MCQs है — नीचे से टेस्ट शुरू करें!`
              : `आज अभी तक 0 प्रश्न हल हुए हैं। लक्ष्य ${config.dailyMcqTarget} MCQs (${config.dailyCsTarget} CS + ${config.dailyGsTarget} Bihar GS) है — नीचे से विषय चुनकर शुरू करें!`
            : studySeconds > 0
              ? `इस तारीख (${display}) को आपने ${formatStudyDurationShort(studySeconds)} पढ़ाई की (0 MCQs)।`
              : `इस तारीख (${display}) को कोई प्रश्न हल नहीं हुआ था।`,
        weakestSubject: null,
        strongestSubject: null,
      };
    }

    const accuracy = acc.totalAttempts > 0 ? Math.round((acc.correct / acc.totalAttempts) * 100) : 0;
    const subjects: SubjectDailyBreakdown[] = [...acc.subjects.values()]
      .map((s) => {
        const subAcc = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
        const verdict: 'strong' | 'moderate' | 'weak' =
          subAcc >= 75 ? 'strong' : subAcc >= 58 ? 'moderate' : 'weak';
        return {
          ...s,
          accuracy: subAcc,
          verdict,
          practiceUrl:
            s.domain === 'cs' ? `/practice/${s.subjectId}` : `/bihar-gs/practice/${s.subjectId}`,
          theoryUrl: s.domain === 'cs' ? `/theory/${s.subjectId}` : `/bihar-gs/theory/${s.subjectId}`,
        };
      })
      .sort((a, b) => b.total - a.total);

    const weakestSubject =
      subjects
        .filter((s) => s.total >= 3)
        .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect)[0] ||
      subjects[subjects.length - 1] ||
      null;
    const strongestSubject =
      subjects
        .filter((s) => s.total >= 3)
        .sort((a, b) => b.accuracy - a.accuracy || b.total - a.total)[0] ||
      subjects[0] ||
      null;

    let verdict: DailyMissionLog['verdict'] = 'on_track';
    let verdictTitle = 'प्रोसेस सही ट्रैक पर है';
    let verdictMessageHi = '';

    if (accuracy < 58 && acc.totalAttempts >= 5) {
      verdict = 'weak_alert';
      verdictTitle = 'कमज़ोर प्रदर्शन अलर्ट (Weak Alert)';
      verdictMessageHi = `${display} को आपने ${acc.totalAttempts} प्रश्न किए (${acc.correct} सही, ${acc.incorrect} गलत — ${accuracy}%)। ${
        weakestSubject
          ? `${weakestSubject.shortLabel} (${weakestSubject.accuracy}%) में सबसे ज्यादा गलतियाँ हुईं — इसे तुरंत रिवाइज करें!`
          : 'गलत सवालों का तुरंत रिविज़न करें!'
      }`;
    } else if (accuracy >= 75 && acc.totalAttempts >= Math.round(config.dailyMcqTarget * 0.75)) {
      verdict = 'excellent';
      verdictTitle = 'शानदार सिलेक्शन पेस! (Strong)';
      verdictMessageHi = `${display} को आपने ${acc.totalAttempts} प्रश्न हल किए (${acc.correct} सही, ${acc.incorrect} गलत — ${accuracy}% Accuracy)। आपका प्रोसेस बहुत मजबूत चल रहा है!`;
    } else if (accuracy >= 70) {
      verdict = 'on_track';
      verdictTitle = 'अच्छी सटीकता, लक्ष्य बढ़ाएँ';
      verdictMessageHi = `${display} को ${acc.totalAttempts} प्रश्न (${acc.correct} सही, ${acc.incorrect} गलत — ${accuracy}%)। पकड़ मजबूत है${
        acc.totalAttempts < config.dailyMcqTarget
          ? `, रोज़ाना ${config.dailyMcqTarget} MCQs का लक्ष्य पूरा करें।`
          : '!'
      }`;
    } else {
      verdict = 'needs_push';
      verdictTitle = 'सुधार की गुंजाइश (Needs Revision)';
      verdictMessageHi = `${display} को ${acc.totalAttempts} प्रश्न किए (${acc.correct} सही, ${acc.incorrect} गलत — ${accuracy}%)। ${
        weakestSubject && weakestSubject.accuracy < 70
          ? `${weakestSubject.shortLabel} (${weakestSubject.accuracy}%) को 75%+ तक लाने के लिए गलत प्रश्न दोहराएँ।`
          : 'गलत प्रश्नों के कॉन्सेप्ट दोबारा पढ़ें।'
      }`;
    }

    return {
      dateKey,
      displayDate: display,
      shortDate: short,
      isToday: dateKey === todayKey,
      studySeconds,
      totalAttempts: acc.totalAttempts,
      csAttempts: acc.csAttempts,
      gsAttempts: acc.gsAttempts,
      correct: acc.correct,
      incorrect: acc.incorrect,
      accuracy,
      mocksCompleted: acc.mocksCompleted,
      subjects,
      verdict,
      verdictTitle,
      verdictMessageHi,
      weakestSubject,
      strongestSubject,
    };
  };

  const dailyLogsMap = new Map<string, DailyMissionLog>();
  // Always ensure Today + all active dates + study-time dates + last 14 days are built
  const allDateKeysSet = new Set<string>([
    todayKey,
    ...dayAccMap.keys(),
    ...studySecondsByDate.keys(),
  ]);
  for (let i = 0; i < 14; i++) {
    allDateKeysSet.add(addDaysToDateKey(todayKey, -i));
  }
  for (const dk of allDateKeysSet) {
    dailyLogsMap.set(dk, buildDailyLog(dk));
  }

  const sortedActiveDates = [...allDateKeysSet]
    .filter(
      (dk) =>
        (dayAccMap.get(dk)?.totalAttempts || 0) > 0 ||
        (dayAccMap.get(dk)?.mocksCompleted || 0) > 0 ||
        (studySecondsByDate.get(dk) || 0) >= 60
    )
    .sort((a, b) => (a < b ? 1 : -1));

  const recent14Days: DailyMissionLog[] = [];
  for (let i = 13; i >= 0; i--) {
    const dk = addDaysToDateKey(todayKey, -i);
    recent14Days.push(dailyLogsMap.get(dk) || buildDailyLog(dk));
  }

  // === 2. BUILD SUBJECT & CHECKLIST ASSESSMENTS (14 CS + 12 BIHAR GS = 26 SUBJECTS) ===
  const csSubjects: MissionSubjectAssessment[] = (manifest?.chapters || []).map((ch) => {
    const key = `cs:${ch.id}`;
    const bp = CS_TRE_BLUEPRINT[ch.id] || {
      treWeightage: 6,
      treTier: 'core' as const,
      expectedTreQuestions: '3–5 Qs',
      titleHi: ch.shortName,
      aiPromptHi: `क्या आपने ${ch.shortName} के सभी महत्वपूर्ण कॉन्सेप्ट पढ़ लिए?`,
      keyTopicsPreview: ch.subChapters.slice(0, 3).map((s) => s.name),
    };
    const pdfStat = chapterStats.get(ch.id);
    const advStat = advChapterStats.get(ch.id);
    const theoryStat = theoryChapterProgressMap.get(ch.id);
    const trePyq = csTrePyqCounts.get(ch.id) || { total: 0, solved: 0 };

    const totalQuestions = (pdfStat?.total || ch.extractedCount) + (advStat?.total || 0);
    const attempted = (pdfStat?.attempted || 0) + (advStat?.attempted || 0);
    const correct = (pdfStat?.correct || 0) + (advStat?.correct || 0);
    const incorrect = (pdfStat?.incorrect || 0) + (advStat?.incorrect || 0);
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const completionPct = totalQuestions > 0 ? Math.round((attempted / totalQuestions) * 100) : 0;

    const theoryTotal = theoryStat?.totalTopics || 0;
    const theoryCompleted = theoryStat?.completedTopics || 0;
    const theoryPct = theoryStat?.completionPct || 0;

    const checkRec = checklistMap.get(key);
    const checked = Boolean(checkRec?.checked);
    const lastDate = lastPracticedBySubject.get(key) || null;
    const daysSinceLast = lastDate ? Math.max(0, diffDaysBetweenKeys(lastDate, todayKey)) : null;

    const sat = computeSatisfaction({
      checked,
      attempted,
      accuracy,
      theoryPct,
      treWeightage: bp.treWeightage,
      incorrect,
    });

    const subItems = ch.subChapters.map((sc) => {
      const scStat = subChapterStats.get(sc.id);
      const itemId = `cs:${ch.id}:${sc.id}`;
      return {
        itemId,
        label: sc.name,
        totalQuestions: scStat?.total || sc.questionCount,
        attempted: scStat?.attempted || 0,
        correct: scStat?.correct || 0,
        incorrect: scStat?.incorrect || 0,
        accuracy: scStat?.accuracy || 0,
        checked: Boolean(checklistMap.get(itemId)?.checked),
        practiceUrl: `/practice/${ch.id}?sub=${encodeURIComponent(sc.id)}`,
      };
    });

    return {
      key,
      domain: 'cs',
      subjectId: ch.id,
      code: `CS ${ch.id}`,
      title: ch.name,
      titleHi: bp.titleHi,
      shortName: ch.shortName,
      treWeightage: bp.treWeightage,
      treTier: bp.treTier,
      expectedTreQuestions: bp.expectedTreQuestions,
      aiPromptHi: bp.aiPromptHi,
      keyTopicsPreview: bp.keyTopicsPreview,
      totalQuestions,
      attempted,
      correct,
      incorrect,
      accuracy,
      completionPct,
      theoryTotal,
      theoryCompleted,
      theoryPct,
      trePyqTotal: trePyq.total,
      trePyqSolved: trePyq.solved,
      lastPracticedDateKey: lastDate,
      daysSinceLastPractice: daysSinceLast,
      checked,
      checkedAt: checkRec?.checkedAt || null,
      satisfaction: sat.status,
      satisfactionBadge: sat.badge,
      aiVerdictHi: sat.verdictHi,
      practiceUrl: `/practice/${ch.id}`,
      trePyqUrl: `/practice/${ch.id}?exam=bihar_tre_stet`,
      weakPracticeUrl: `/practice/${ch.id}?filter=incorrect`,
      theoryUrl: `/theory/${ch.id}`,
      subItems,
    };
  });

  const gsSubjects: MissionSubjectAssessment[] = (gsManifest?.subjects || []).map((subj) => {
    const key = `gs:${subj.subjectId}`;
    const bp = GS_TRE_BLUEPRINT[subj.subjectId] || {
      treWeightage: 7,
      treTier: 'core' as const,
      expectedTreQuestions: '2–4 Qs',
      titleHi: subj.titleHi,
      aiPromptHi: `क्या आपने ${subj.titleHi} के महत्वपूर्ण बिंदु और PYQs कवर कर लिए?`,
      keyTopicsPreview: subj.subchapters.slice(0, 3),
    };
    const prog = gsSubjectProgressMap.get(subj.subjectId);

    const totalQuestions = prog?.totalQuestions || subj.totalQuestions;
    const attempted = prog?.attempted || 0;
    const correct = prog?.correct || 0;
    const incorrect = prog?.incorrect || 0;
    const accuracy = prog?.accuracy || 0;
    const completionPct = prog?.completionPct || 0;

    const theoryTotal = prog?.theorySections || subj.theorySections;
    const theoryCompleted = prog?.theoryCompleted || 0;
    const theoryPct = prog?.theoryPct || 0;

    const checkRec = checklistMap.get(key);
    const checked = Boolean(checkRec?.checked);
    const lastDate = lastPracticedBySubject.get(key) || null;
    const daysSinceLast = lastDate ? Math.max(0, diffDaysBetweenKeys(lastDate, todayKey)) : null;

    const sat = computeSatisfaction({
      checked,
      attempted,
      accuracy,
      theoryPct,
      treWeightage: bp.treWeightage,
      incorrect,
    });

    const subItems = (prog?.subchapters || []).map((sc, idx) => {
      const itemId = `gs:${subj.subjectId}:sub-${idx}`;
      return {
        itemId,
        label: sc.shortLabel || sc.subchapter,
        totalQuestions: sc.totalQuestions,
        attempted: sc.attempted,
        correct: sc.correct,
        incorrect: sc.incorrect,
        accuracy: sc.accuracy,
        checked: Boolean(checklistMap.get(itemId)?.checked),
        practiceUrl: `/bihar-gs/practice/${subj.subjectId}?sub=${encodeURIComponent(sc.subchapter)}`,
      };
    });

    return {
      key,
      domain: 'gs',
      subjectId: subj.subjectId,
      code: `GS ${String(subj.subjectNumber).padStart(2, '0')}`,
      title: subj.titleEn,
      titleHi: subj.titleHi,
      shortName: subj.shortName,
      treWeightage: bp.treWeightage,
      treTier: bp.treTier,
      expectedTreQuestions: bp.expectedTreQuestions,
      aiPromptHi: bp.aiPromptHi,
      keyTopicsPreview: bp.keyTopicsPreview,
      totalQuestions,
      attempted,
      correct,
      incorrect,
      accuracy,
      completionPct,
      theoryTotal,
      theoryCompleted,
      theoryPct,
      trePyqTotal: prog?.pyqCount || subj.pyqCount,
      trePyqSolved: prog?.pyqSolved || 0,
      lastPracticedDateKey: lastDate,
      daysSinceLastPractice: daysSinceLast,
      checked,
      checkedAt: checkRec?.checkedAt || null,
      satisfaction: sat.status,
      satisfactionBadge: sat.badge,
      aiVerdictHi: sat.verdictHi,
      practiceUrl: `/bihar-gs/practice/${subj.subjectId}?tag=TRE%204.0`,
      trePyqUrl: `/bihar-gs/practice/${subj.subjectId}?mode=only_pyq`,
      weakPracticeUrl: `/bihar-gs/practice/${subj.subjectId}?status=incorrect`,
      theoryUrl: `/bihar-gs/theory/${subj.subjectId}`,
      subItems,
    };
  });

  const subjects = [...csSubjects, ...gsSubjects];

  // === 3. BLIND-SPOT RADAR (FORGOTTEN HIGH-YIELD TRE TOPICS + WEAKNESS + DECAY) ===
  const blindSpots: BlindSpotAlert[] = [];

  // A. Weak accuracy alerts (highest urgency)
  const weakList = subjects
    .filter((s) => s.satisfaction === 'not_satisfied')
    .sort((a, b) => a.accuracy - b.accuracy || b.treWeightage - a.treWeightage);
  for (const s of weakList.slice(0, 4)) {
    blindSpots.push({
      id: `weak-${s.key}`,
      domain: s.domain,
      subjectKey: s.key,
      subjectLabel: s.domain === 'gs' ? s.titleHi : s.shortName,
      severity: 'critical',
      category: 'weak_accuracy',
      badge: `${s.accuracy}% Accuracy • ${s.incorrect} गलत`,
      headlineHi: `${s.domain === 'gs' ? s.titleHi : s.shortName} कमज़ोर हो रहा है!`,
      detailHi: s.checked
        ? `आपने इसे पढ़ा टिक किया है, लेकिन ${s.attempted} प्रश्नों में ${s.incorrect} गलत हुए। TRE 4.0 (${s.expectedTreQuestions}) के लिए तुरंत गलत सवाल दोहराएँ।`
        : `${s.attempted} प्रश्नों में Accuracy सिर्फ ${s.accuracy}% है। पहले Theory रिवाइज करें, फिर Incorrect MCQs हल करें।`,
      actionLabel: 'गलत सवाल सुधारें',
      actionUrl: s.weakPracticeUrl,
      secondaryLabel: 'Theory पढ़ें',
      secondaryUrl: s.theoryUrl,
    });
  }

  // B. Forgotten / Untouched High-Yield TRE 4.0 chapters (especially Bihar Special & Must-Do CS!)
  const untouchedHot = subjects
    .filter((s) => s.treWeightage >= 8 && s.attempted < 10 && !s.checked)
    .sort((a, b) => b.treWeightage - a.treWeightage || a.attempted - b.attempted);

  const gsHot = untouchedHot.filter((s) => s.domain === 'gs').slice(0, 3);
  const csHot = untouchedHot.filter((s) => s.domain === 'cs').slice(0, 3);
  for (const s of [...gsHot, ...csHot]) {
    blindSpots.push({
      id: `hot-${s.key}`,
      domain: s.domain,
      subjectKey: s.key,
      subjectLabel: s.domain === 'gs' ? s.titleHi : s.shortName,
      severity: s.treWeightage >= 9 ? 'critical' : 'warning',
      category: 'untouched_tre',
      badge: `TRE 4.0 Must-Do • ${s.expectedTreQuestions}`,
      headlineHi: `ध्यान से न छूटे: ${s.domain === 'gs' ? s.titleHi : s.shortName}`,
      detailHi: `यह चैप्टर TRE 4.0 में बार-बार पूछा जाता है (${s.keyTopicsPreview.join(', ')}) और आपने अभी तक सिर्फ ${s.attempted} Qs हल किए हैं।`,
      actionLabel: s.domain === 'gs' ? 'Bihar PYQs शुरू करें' : 'TRE PYQs शुरू करें',
      actionUrl: s.trePyqUrl,
      secondaryLabel: 'Theory पढ़ें',
      secondaryUrl: s.theoryUrl,
    });
  }

  // C. Ticked as read but never verified with a test
  const unverifiedChecked = subjects
    .filter((s) => s.satisfaction === 'verify_test')
    .sort((a, b) => b.treWeightage - a.treWeightage);
  for (const s of unverifiedChecked.slice(0, 2)) {
    blindSpots.push({
      id: `verify-${s.key}`,
      domain: s.domain,
      subjectKey: s.key,
      subjectLabel: s.domain === 'gs' ? s.titleHi : s.shortName,
      severity: 'opportunity',
      category: 'unchecked_verify',
      badge: 'Ticked • Test Pending',
      headlineHi: `${s.domain === 'gs' ? s.titleHi : s.shortName} का टेस्ट बाकी है`,
      detailHi: `आपने इसे Checklist में टिक किया है, पर अभी ${s.attempted} ही MCQs हल किए हैं — 15 MCQs देकर AI Verification पूरा करें।`,
      actionLabel: 'Verify Test दें',
      actionUrl: s.practiceUrl,
    });
  }

  // D. Revision decay (>7 days untouched on practiced high-yield topic)
  const decaying = subjects
    .filter((s) => s.daysSinceLastPractice !== null && s.daysSinceLastPractice >= 7 && s.treWeightage >= 8)
    .sort((a, b) => (b.daysSinceLastPractice || 0) - (a.daysSinceLastPractice || 0));
  for (const s of decaying.slice(0, 2)) {
    blindSpots.push({
      id: `decay-${s.key}`,
      domain: s.domain,
      subjectKey: s.key,
      subjectLabel: s.domain === 'gs' ? s.titleHi : s.shortName,
      severity: 'warning',
      category: 'revision_decay',
      badge: `${s.daysSinceLastPractice} दिन से रिविज़न नहीं`,
      headlineHi: `${s.domain === 'gs' ? s.titleHi : s.shortName} को Refresh करें`,
      detailHi: `आखिरी बार ${s.daysSinceLastPractice} दिन पहले प्रैक्टिस की थी (${s.accuracy}% Accuracy) — भूलने से पहले 10 सवाल दोहरा लें।`,
      actionLabel: 'Quick Revision',
      actionUrl: s.practiceUrl,
    });
  }

  // === 4. OFFICIAL BPSC TRE 4.0 EXAM COUNTDOWN, STUDY HOURS & SELECTION READINESS ===
  const examDateKey = config.examDateKey || OFFICIAL_TRE4_EXAM_DATE;
  const isOfficialExamDate = examDateKey === OFFICIAL_TRE4_EXAM_DATE;
  const examDateDisplay = formatExamDateDisplay(examDateKey);
  const examSourceNote = isOfficialExamDate
    ? OFFICIAL_TRE4_SOURCE_NOTE
    : 'Custom Target Date (Editable in Settings)';

  const daysRemaining = Math.max(0, diffDaysBetweenKeys(todayKey, examDateKey));
  const totalSpanDays = Math.max(
    1,
    diffDaysBetweenKeys(config.startDateKey, examDateKey) + 1
  );
  const totalDays = Math.max(10, totalSpanDays);
  const rawElapsed = diffDaysBetweenKeys(config.startDateKey, todayKey);
  const dayNumber = Math.min(totalDays, Math.max(1, rawElapsed + 1));
  const targetDateKey = examDateKey;
  const timeProgressPct = Math.min(100, Math.round((dayNumber / totalDays) * 100));

  const dailyStudyHoursTarget = Math.max(1, Math.min(16, config.dailyStudyHoursTarget || 5));
  const dailyStudyTargetSec = dailyStudyHoursTarget * 3600;
  const todayStudyGoalPct = Math.min(100, Math.round((todayStudySeconds / dailyStudyTargetSec) * 100));

  let trackedStudyDaysCount = 0;
  for (const [dk, sec] of studySecondsByDate.entries()) {
    const effective = dk === todayKey ? todayStudySeconds : sec;
    if (effective >= 60) trackedStudyDaysCount += 1;
  }
  if (todayStudySeconds > 0 && trackedStudyDaysCount === 0) trackedStudyDaysCount = 1;
  const avgDailyStudySeconds =
    trackedStudyDaysCount > 0 ? Math.round(totalStudySeconds / trackedStudyDaysCount) : 0;

  // Total unique stats across ALL 3 banks (9,990 MCQs)
  let totalUniqueAttempted = 0;
  let totalUniqueCorrect = 0;
  let totalUniqueIncorrect = 0;
  const countUniqueStates = (
    statesMap: Map<string, { attemptCount: number; latestCorrect: boolean | null }>
  ) => {
    for (const s of statesMap.values()) {
      if (s.attemptCount > 0) {
        totalUniqueAttempted += 1;
        if (s.latestCorrect === true) totalUniqueCorrect += 1;
        else if (s.latestCorrect === false) totalUniqueIncorrect += 1;
      }
    }
  };
  countUniqueStates(questionStates);
  countUniqueStates(advStates);
  countUniqueStates(gsStates);

  const totalPlatformMcqs = subjects.reduce((sum, s) => sum + s.totalQuestions, 0);
  const overallAccuracy =
    totalUniqueAttempted > 0 ? Math.round((totalUniqueCorrect / totalUniqueAttempted) * 100) : 0;

  // Weighted CS Readiness (0..100) & Bihar GS Readiness (0..100)
  const calcDomainReadiness = (list: MissionSubjectAssessment[]): number => {
    if (list.length === 0) return 0;
    let weightSum = 0;
    let scoreSum = 0;
    for (const s of list) {
      weightSum += s.treWeightage;
      // Per-subject mastery blends: practice volume (up to 40 Qs = 100%), accuracy, theory %, checklist tick
      const volumeScore = Math.min(100, Math.round((s.attempted / Math.min(40, Math.max(15, s.totalQuestions))) * 100));
      const accScore = s.attempted >= 5 ? s.accuracy : s.attempted > 0 ? Math.round(s.accuracy * 0.6) : 0;
      const checkBonus = s.checked ? 100 : 0;
      const subjectScore =
        volumeScore * 0.4 + accScore * 0.35 + s.theoryPct * 0.15 + checkBonus * 0.1;
      scoreSum += subjectScore * s.treWeightage;
    }
    return Math.min(100, Math.round(scoreSum / weightSum));
  };

  const csReadinessPct = calcDomainReadiness(csSubjects);
  const gsReadinessPct = calcDomainReadiness(gsSubjects);

  const checkedSubjects = subjects.filter((s) => s.checked).length;
  const satisfiedSubjects = subjects.filter((s) => s.satisfaction === 'satisfied').length;
  const weakSubjectsCount = subjects.filter((s) => s.satisfaction === 'not_satisfied').length;
  const untouchedHotCount = subjects.filter((s) => s.satisfaction === 'untouched_hot').length;

  const checklistVerifiedPct =
    subjects.length > 0
      ? Math.round(((satisfiedSubjects + checkedSubjects * 0.5) / (subjects.length * 1.5)) * 100)
      : 0;

  // Streak across ALL 3 banks combined
  let currentStreak = 0;
  let cursor = todayKey;
  if ((dayAccMap.get(cursor)?.totalAttempts || 0) === 0) {
    cursor = addDaysToDateKey(todayKey, -1);
  }
  while ((dayAccMap.get(cursor)?.totalAttempts || 0) > 0) {
    currentStreak += 1;
    cursor = addDaysToDateKey(cursor, -1);
  }

  // Last 7 days average daily attempts
  let sumLast7 = 0;
  for (let i = 0; i < 7; i++) {
    sumLast7 += dayAccMap.get(addDaysToDateKey(todayKey, -i))?.totalAttempts || 0;
  }
  const avgDailyLast7 = Math.round(sumLast7 / 7);

  const accuracyHealthPct =
    totalUniqueAttempted > 0
      ? Math.min(100, Math.round(overallAccuracy * 0.85 + Math.min(15, currentStreak * 2.5)))
      : 0;

  const overallReadinessPct = Math.min(
    100,
    Math.round(
      csReadinessPct * 0.48 +
        gsReadinessPct * 0.27 +
        checklistVerifiedPct * 0.13 +
        accuracyHealthPct * 0.12
    )
  );

  const todayLog = dailyLogsMap.get(todayKey) || buildDailyLog(todayKey);
  const todayGoalPct = Math.min(
    100,
    Math.round((todayLog.totalAttempts / Math.max(1, config.dailyMcqTarget)) * 100)
  );

  let paceStatus: 'ahead' | 'on_track' | 'behind' = 'on_track';
  let paceMessageHi = '';
  if (avgDailyLast7 >= config.dailyMcqTarget) {
    paceStatus = 'ahead';
    paceMessageHi = `जबरदस्त रफ़्तार! पिछले 7 दिन का औसत ${avgDailyLast7} Qs/दिन है (लक्ष्य ${config.dailyMcqTarget}) — 100-Day मिशन से आगे चल रहे हैं।`;
  } else if (avgDailyLast7 >= Math.round(config.dailyMcqTarget * 0.65) || todayLog.totalAttempts >= config.dailyMcqTarget) {
    paceStatus = 'on_track';
    paceMessageHi = `अच्छी लय! औसत ${avgDailyLast7} Qs/दिन है — रोज़ाना ${config.dailyMcqTarget} Qs बनाए रखने पर सिलेबस समय से पहले पूरा होगा।`;
  } else {
    paceStatus = 'behind';
    paceMessageHi = `स्पीड बढ़ाने की ज़रूरत: 7-दिन का औसत ${avgDailyLast7} Qs/दिन है, जबकि 100-Day TRE 4.0 लक्ष्य के लिए ${config.dailyMcqTarget} Qs/दिन चाहिए।`;
  }

  // Build 100-Day Mission Heatmap Grid
  const hundredDayGrid = Array.from({ length: totalDays }, (_, idx) => {
    const dk = addDaysToDateKey(config.startDateKey, idx);
    const acc = dayAccMap.get(dk);
    const total = acc?.totalAttempts || 0;
    const accuracy = total > 0 ? Math.round(((acc?.correct || 0) / total) * 100) : 0;
    const isFuture = dk > todayKey;
    let intensity: 0 | 1 | 2 | 3 | 4 = 0;
    if (total > 0) {
      if (total >= config.dailyMcqTarget) intensity = 4;
      else if (total >= Math.round(config.dailyMcqTarget * 0.6)) intensity = 3;
      else if (total >= 15) intensity = 2;
      else intensity = 1;
    }
    return {
      dayIndex: idx + 1,
      dateKey: dk,
      totalAttempts: total,
      accuracy,
      isToday: dk === todayKey,
      isFuture,
      intensity,
    };
  });

  // Smart Auto-Plan focus keys: pick top 2 CS (weakest or highest-yield untouched) + top 2 Bihar GS
  const pickRecommended = (list: MissionSubjectAssessment[], count: number): string[] => {
    return [...list]
      .sort((a, b) => {
        const rank = (s: MissionSubjectAssessment) => {
          if (s.satisfaction === 'not_satisfied') return 100 + s.treWeightage;
          if (s.satisfaction === 'untouched_hot') return 80 + s.treWeightage;
          if (s.satisfaction === 'verify_test') return 65 + s.treWeightage;
          if (s.satisfaction === 'improving') return 50 + s.treWeightage;
          if (s.satisfaction === 'pending') return 35 + s.treWeightage;
          return 10 + (s.daysSinceLastPractice || 0);
        };
        return rank(b) - rank(a);
      })
      .slice(0, count)
      .map((s) => s.key);
  };

  const recommendedFocusKeys = [
    ...pickRecommended(csSubjects, 2),
    ...pickRecommended(gsSubjects, 2),
  ];

  // === 5. PROACTIVE AI STUDY HOURS & TIME-BLOCKED ACTION COACH ===
  const recommendedDailyHours =
    daysRemaining <= 45 ? Math.max(dailyStudyHoursTarget, 6) : dailyStudyHoursTarget;
  const recommendedSec = recommendedDailyHours * 3600;
  const remainingSecToday = Math.max(0, recommendedSec - todayStudySeconds);
  const remainingMinutesToday = Math.ceil(remainingSecToday / 60);
  const todayDurStr = formatStudyDurationShort(todayStudySeconds);
  const remainDurStr = formatStudyDurationShort(remainingSecToday);

  let hoursStatus: AiStudyCoachBrief['hoursStatus'] = 'not_enough';
  let statusBadge = 'और पढ़ाई चाहिए';
  let headlineHi = '';
  let detailHi = '';

  if (todayStudySeconds >= recommendedSec && todayLog.totalAttempts >= Math.round(config.dailyMcqTarget * 0.8)) {
    hoursStatus = 'target_met';
    statusBadge = 'आज का लक्ष्य पूरा ✓';
    headlineHi = `शानदार! आज आपने ${todayDurStr} पढ़ाई और ${todayLog.totalAttempts} MCQs पूरे कर लिए`;
    detailHi = `BPSC TRE 4.0 (${examDateDisplay}) में ${daysRemaining} दिन शेष हैं। आज आपका टारगेट (${recommendedDailyHours}h) पूरा हो चुका है — अब हल्का Revision या 1 Quick Mock देकर दिन लॉक करें।`;
  } else if (todayStudySeconds >= recommendedSec * 0.75) {
    hoursStatus = 'almost_there';
    statusBadge = `बस ${remainDurStr} और बाकी`;
    headlineHi = `बहुत करीब हैं! आज ${todayDurStr} पढ़ लिया — बस ${remainDurStr} और पढ़ें`;
    detailHi = `आप आज के ${recommendedDailyHours} घंटे के लक्ष्य के 75%+ पास हैं। नीचे दिए हाई-चांस TRE 4.0 टॉपिक्स को बचे समय में निपटा लें।`;
  } else if (todayStudySeconds >= 3600) {
    hoursStatus = 'not_enough';
    statusBadge = 'Enough नहीं है • और पढ़ें';
    headlineHi = `आपने आज ${todayDurStr} पढ़ा — अच्छा है, पर TRE 4.0 के लिए यह काफी (Enough) नहीं है!`;
    detailHi = `एग्जाम (${examDateDisplay}) में सिर्फ ${daysRemaining} दिन बचे हैं और आपकी Readiness ${overallReadinessPct}% है। सिलेक्शन पक्का करने के लिए आज कम से कम ${remainDurStr} और पढ़ाई करें — नीचे दिया प्लान अभी शुरू करें:`;
  } else {
    hoursStatus = 'not_enough';
    statusBadge = `लक्ष्य: ${recommendedDailyHours} घंटे/दिन`;
    headlineHi = `आज अभी ${todayDurStr} पढ़ाई हुई है — ${daysRemaining} दिन बचे हैं, अभी गियर बदलें!`;
    detailHi = `TRE 4.0 (80 Marks CS + 40 Marks Bihar GS) निकालने के लिए रोज़ाना ${recommendedDailyHours} घंटे और ${config.dailyMcqTarget} MCQs ज़रूरी हैं। अगले 2–3 घंटे में नीचे दिए 3 हाई-चांस चैप्टर कवर करें:`;
  }

  // Pick top 3 concrete time-blocked actions (1: CS High-Chance, 2: Bihar GS High-Chance, 3: Weak Repair / Mock)
  const topCsTarget =
    csSubjects.find((s) => s.satisfaction === 'not_satisfied') ||
    csSubjects
      .filter((s) => s.satisfaction === 'untouched_hot' || s.attempted < 25)
      .sort((a, b) => b.treWeightage - a.treWeightage || a.attempted - b.attempted)[0] ||
    csSubjects[0];

  const topGsTarget =
    gsSubjects.find((s) => s.satisfaction === 'not_satisfied') ||
    gsSubjects
      .filter((s) => s.satisfaction === 'untouched_hot' || s.attempted < 20)
      .sort((a, b) => b.treWeightage - a.treWeightage || a.attempted - b.attempted)[0] ||
    gsSubjects[0];

  const weakRepairSubject =
    subjects
      .filter((s) => s.incorrect >= 5 && s.key !== topCsTarget?.key)
      .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect)[0] || null;

  const actionBlocks: AiActionBlock[] = [];
  if (topCsTarget) {
    const isWeak = topCsTarget.satisfaction === 'not_satisfied';
    actionBlocks.push({
      id: `act-cs-${topCsTarget.key}`,
      stepLabel: 'Step 1 • 60 मिनट',
      domain: 'cs',
      highlightBadge: `🔥 CS High-Chance • ${topCsTarget.expectedTreQuestions}`,
      title: `${topCsTarget.shortName} (${topCsTarget.titleHi})`,
      instructionHi: isWeak
        ? `इसमें आपकी Accuracy सिर्फ ${topCsTarget.accuracy}% (${topCsTarget.incorrect} गलत) है और यह TRE 4.0 के 80-मार्क्स सेक्शन में पक्का आता है! पहले Theory रिवाइज करें, फिर गलत सवाल व 25 TRE PYQs हल करें।`
        : `यह TRE 4.0 Computer Science का सबसे बड़ा स्कोरिंग चैप्टर है (${topCsTarget.expectedTreQuestions})। अगले 1 घंटे में इसके 25–30 PYQs और मुख्य कॉन्सेप्ट पक्के करें।`,
      topicsHint: topCsTarget.keyTopicsPreview.join(' • '),
      primaryActionLabel: isWeak ? `${topCsTarget.incorrect} गलत सुधारें` : 'TRE PYQs शुरू करें',
      primaryActionUrl: isWeak ? topCsTarget.weakPracticeUrl : topCsTarget.trePyqUrl,
      secondaryActionLabel: 'Theory पढ़ें',
      secondaryActionUrl: topCsTarget.theoryUrl,
    });
  }

  if (topGsTarget) {
    const isWeak = topGsTarget.satisfaction === 'not_satisfied';
    actionBlocks.push({
      id: `act-gs-${topGsTarget.key}`,
      stepLabel: 'Step 2 • 45 मिनट',
      domain: 'gs',
      highlightBadge: `⭐ Bihar Special Must-Do • ${topGsTarget.expectedTreQuestions}`,
      title: topGsTarget.titleHi,
      instructionHi: isWeak
        ? `बिहार स्पेशल में यह टॉपिक कमजोर हो रहा है (${topGsTarget.accuracy}% Accuracy)। TRE 4.0 के 40-मार्क्स GS में यहाँ से सीधे सवाल आते हैं — Theory सुनें/पढ़ें और गलत सवाल ठीक करें।`
        : `अभी इसमें सिर्फ ${topGsTarget.attempted} सवाल हुए हैं, जबकि BPSC TRE में हर बार यहाँ से ${topGsTarget.expectedTreQuestions} पूछे जाते हैं! आज इसके 20 Actual PYQs ज़रूर करें।`,
      topicsHint: topGsTarget.keyTopicsPreview.join(' • '),
      primaryActionLabel: 'Actual PYQs हल करें',
      primaryActionUrl: topGsTarget.trePyqUrl,
      secondaryActionLabel: 'Audio Theory पढ़ें',
      secondaryActionUrl: topGsTarget.theoryUrl,
    });
  }

  if (weakRepairSubject) {
    actionBlocks.push({
      id: `act-fix-${weakRepairSubject.key}`,
      stepLabel: 'Step 3 • 30 मिनट',
      domain: weakRepairSubject.domain,
      highlightBadge: `🎯 Score Booster • ${weakRepairSubject.incorrect} गलत बाकी`,
      title: `${weakRepairSubject.domain === 'gs' ? weakRepairSubject.titleHi : weakRepairSubject.shortName} — Mistakes Fix`,
      instructionHi: `इसमें आपके ${weakRepairSubject.incorrect} सवाल गलत हैं (${weakRepairSubject.accuracy}% Accuracy)। अगले 30 मिनट में इन गलत सवालों को दोहराकर नेगेटिव रिस्क खत्म करें।`,
      topicsHint: `वर्तमान: ${weakRepairSubject.correct} सही • ${weakRepairSubject.incorrect} गलत • लक्ष्य: 80%+`,
      primaryActionLabel: `${weakRepairSubject.incorrect} गलत सवाल हल करें`,
      primaryActionUrl: weakRepairSubject.weakPracticeUrl,
      secondaryActionLabel: 'Full Practice',
      secondaryActionUrl: weakRepairSubject.practiceUrl,
    });
  } else {
    actionBlocks.push({
      id: 'act-mock-drill',
      stepLabel: 'Step 3 • 30 मिनट',
      domain: 'mixed',
      highlightBadge: '🏆 Exam Speed & Accuracy',
      title: 'BPSC TRE 4.0 Timed Mock Test',
      instructionHi: `रियल एग्जाम स्पीड बनाने के लिए रोज़ाना या हर दूसरे दिन एक Timed Mock Test दें ताकि ${examDateDisplay} तक एग्ज़ाम प्रेशर आसान लगे।`,
      topicsHint: 'CS (80 Marks) + Bihar Special GS (40 Marks) Timed Practice',
      primaryActionLabel: 'TRE 4.0 CS Mock दें',
      primaryActionUrl: '/tre-mock',
      secondaryActionLabel: 'Bihar GS Mock',
      secondaryActionUrl: '/bihar-gs/mock',
    });
  }

  const studyCoachBrief: AiStudyCoachBrief = {
    hoursStatus,
    statusBadge,
    headlineHi,
    detailHi,
    remainingMinutesToday,
    recommendedDailyHours,
    actionBlocks,
  };

  return {
    overview: {
      dayNumber,
      daysRemaining,
      totalDays,
      startDateKey: config.startDateKey,
      examDateKey,
      examDateDisplay,
      examSourceNote,
      isOfficialExamDate,
      targetDateKey,
      timeProgressPct,
      todayStudySeconds,
      totalStudySeconds,
      dailyStudyHoursTarget,
      todayStudyGoalPct,
      avgDailyStudySeconds,
      trackedStudyDaysCount,
      overallReadinessPct,
      csReadinessPct,
      gsReadinessPct,
      checklistVerifiedPct,
      accuracyHealthPct,
      totalPlatformMcqs,
      totalUniqueAttempted,
      totalUniqueCorrect,
      totalUniqueIncorrect,
      overallAccuracy,
      todayTotalAttempts: todayLog.totalAttempts,
      todayCsAttempts: todayLog.csAttempts,
      todayGsAttempts: todayLog.gsAttempts,
      todayCorrect: todayLog.correct,
      todayIncorrect: todayLog.incorrect,
      todayAccuracy: todayLog.accuracy,
      todayGoalPct,
      dailyMcqTarget: config.dailyMcqTarget,
      dailyCsTarget: config.dailyCsTarget,
      dailyGsTarget: config.dailyGsTarget,
      activeStudyDays: sortedActiveDates.length,
      currentStreak,
      avgDailyLast7,
      paceStatus,
      paceMessageHi,
      totalSubjects: subjects.length,
      checkedSubjects,
      satisfiedSubjects,
      weakSubjectsCount,
      untouchedHotCount,
      totalMocksCompleted,
    },
    dailyLogsMap,
    sortedActiveDates,
    recent14Days,
    hundredDayGrid,
    subjects,
    csSubjects,
    gsSubjects,
    blindSpots,
    recommendedFocusKeys,
    studyCoachBrief,
  };
}

// === PERSONAL AI MENTOR RESPONSE GENERATOR (100% REAL DATA GROUNDED, INSTANT, OFFLINE-SAFE) ===
export function generateAiCoachReply(
  query: string,
  state: MissionEngineResult,
  todayKey: string,
  todayFocusKeys: string[]
): AiCoachResponse {
  const q = query.trim().toLowerCase();
  const { overview, subjects, csSubjects, gsSubjects, blindSpots, dailyLogsMap } = state;
  const todayLog = dailyLogsMap.get(todayKey);

  // 1. Check if user asked about a specific CS or Bihar GS subject by name/keyword
  const matchedSubject = subjects.find((s) => {
    const hay = `${s.code} ${s.title} ${s.titleHi} ${s.shortName} ${s.keyTopicsPreview.join(' ')}`.toLowerCase();
    const tokens = q.split(/\s+/).filter((t) => t.length >= 2);
    if (tokens.length === 0) return false;
    return (
      hay.includes(q) ||
      (q.includes('dbms') && s.subjectId === '07') ||
      (q.includes('dsa') && s.subjectId === '03') ||
      ((q.includes('os') || q.includes('operating')) && s.subjectId === '06') ||
      ((q.includes('network') || q.includes('cn')) && s.subjectId === '08') ||
      ((q.includes('digital') || q.includes('boolean')) && s.subjectId === '01') ||
      ((q.includes('modern') || q.includes('1857') || q.includes('champaran') || q.includes('आधुनिक')) &&
        s.subjectId === 'gs-03') ||
      ((q.includes('ancient') || q.includes('magadha') || q.includes('प्राचीन')) && s.subjectId === 'gs-01') ||
      ((q.includes('geography') || q.includes('river') || q.includes('भूगोल')) && s.subjectId === 'gs-04') ||
      ((q.includes('polity') || q.includes('panchayat') || q.includes('राजव्यवस्था')) && s.subjectId === 'gs-06') ||
      ((q.includes('economy') || q.includes('budget') || q.includes('अर्थव्यवस्था')) && s.subjectId === 'gs-05') ||
      ((q.includes('current') || q.includes('करंट')) && s.subjectId === 'gs-11')
    );
  });

  if (matchedSubject) {
    const name = matchedSubject.domain === 'gs' ? matchedSubject.titleHi : matchedSubject.shortName;
    const isWeak = matchedSubject.satisfaction === 'not_satisfied';
    const isSat = matchedSubject.satisfaction === 'satisfied';
    return {
      id: `coach-subj-${matchedSubject.key}-${Date.now()}`,
      query,
      headline: `${name} — Live AI Diagnosis (${matchedSubject.satisfactionBadge})`,
      summaryHi: matchedSubject.aiVerdictHi,
      bullets: [
        `TRE 4.0 Weightage: ${matchedSubject.expectedTreQuestions} (${matchedSubject.treTier.replace('_', ' ').toUpperCase()})`,
        `Practice Status: ${matchedSubject.attempted}/${matchedSubject.totalQuestions} Qs हल • ${matchedSubject.correct} सही • ${matchedSubject.incorrect} गलत • ${matchedSubject.accuracy}% Accuracy`,
        `Theory Coverage: ${matchedSubject.theoryCompleted}/${matchedSubject.theoryTotal} sections (${matchedSubject.theoryPct}%) • Bihar/TRE PYQs: ${matchedSubject.trePyqSolved}/${matchedSubject.trePyqTotal}`,
        `Key Topics to Master: ${matchedSubject.keyTopicsPreview.join(' • ')}`,
      ],
      actions: [
        {
          label: matchedSubject.incorrect > 0 ? `${matchedSubject.incorrect} गलत सुधारें` : 'Practice शुरू करें',
          url: matchedSubject.incorrect > 0 ? matchedSubject.weakPracticeUrl : matchedSubject.practiceUrl,
          variant: 'primary',
        },
        { label: 'TRE PYQs खोलें', url: matchedSubject.trePyqUrl, variant: 'secondary' },
        { label: 'Theory पढ़ें', url: matchedSubject.theoryUrl, variant: 'secondary' },
      ],
      tone: isWeak ? 'warning' : isSat ? 'positive' : 'info',
    };
  }

  // 2. Bihar Special / GK / GS Blind Spot Check
  if (
    q.includes('bihar') ||
    q.includes('gs') ||
    q.includes('gk') ||
    q.includes('बिहार') ||
    q.includes('छूट') ||
    q.includes('bhul') ||
    q.includes('forget')
  ) {
    const untouchedGs = gsSubjects
      .filter((s) => s.attempted < 15 && s.treWeightage >= 8)
      .sort((a, b) => b.treWeightage - a.treWeightage);
    const weakGs = gsSubjects
      .filter((s) => s.attempted >= 5 && s.accuracy < 65)
      .sort((a, b) => a.accuracy - b.accuracy);
    const primaryTarget = weakGs[0] || untouchedGs[0] || gsSubjects[0];

    return {
      id: `coach-gs-${Date.now()}`,
      query,
      headline: `बिहार स्पेशल & GS Radar — Readiness ${overview.gsReadinessPct}% (40 Marks Section)`,
      summaryHi:
        untouchedGs.length > 0
          ? `आपके ध्यान से ${untouchedGs.length} बड़े TRE 4.0 Bihar Special चैप्टर अभी छूटे हुए हैं — इनमें से सबसे पहले "${untouchedGs[0].titleHi}" (${untouchedGs[0].expectedTreQuestions}) शुरू करें!`
          : weakGs.length > 0
            ? `बिहार स्पेशल में "${weakGs[0].titleHi}" (${weakGs[0].accuracy}% Accuracy) कमजोर पड़ रहा है — इसे आज ही रिवाइज करें।`
            : `बिहार स्पेशल की पकड़ मजबूत है (${overview.gsReadinessPct}% Readiness)! अब TRE PYQ Mocks से स्कोर लॉक करें।`,
      bullets: [
        ...untouchedGs.slice(0, 3).map(
          (s) => `🔥 छूटा हुआ High-Yield: ${s.titleHi} (${s.expectedTreQuestions}) — अभी सिर्फ ${s.attempted} Qs हल`
        ),
        ...weakGs.slice(0, 2).map(
          (s) => `⚠️ कमज़ोर बिहार टॉपिक: ${s.titleHi} — ${s.accuracy}% Accuracy (${s.incorrect} गलत)`
        ),
        `कुल Bihar GS Checklist: ${gsSubjects.filter((s) => s.checked).length}/${gsSubjects.length} पढ़े टिक • ${gsSubjects.filter((s) => s.satisfaction === 'satisfied').length} AI Satisfied`,
      ],
      actions: primaryTarget
        ? [
            { label: `${primaryTarget.shortName} TRE PYQs`, url: primaryTarget.trePyqUrl, variant: 'primary' },
            { label: `${primaryTarget.shortName} Theory`, url: primaryTarget.theoryUrl, variant: 'secondary' },
            { label: 'Bihar GS Progress', url: '/bihar-gs/progress', variant: 'secondary' },
          ]
        : [],
      tone: weakGs.length > 0 || untouchedGs.length > 0 ? 'warning' : 'positive',
    };
  }

  // 3. Weak chapters / mistakes analysis
  if (q.includes('weak') || q.includes('कमजोर') || q.includes('गलत') || q.includes('mistake') || q.includes('wrong')) {
    const weakAll = subjects
      .filter((s) => s.attempted >= 3 && s.accuracy < 70)
      .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);
    const topWeak = weakAll[0];
    return {
      id: `coach-weak-${Date.now()}`,
      query,
      headline:
        weakAll.length > 0
          ? `Weakness Radar: ${weakAll.length} विषय 70% Accuracy से नीचे हैं`
          : `शानदार! अभी कोई भी practiced विषय 70% से नीचे नहीं है`,
      summaryHi: topWeak
        ? `सबसे कमजोर विषय "${topWeak.domain === 'gs' ? topWeak.titleHi : topWeak.shortName}" है (${topWeak.accuracy}% Accuracy, ${topWeak.incorrect} गलत)। सिलेक्शन पक्का करने के लिए पहले इसे 75%+ तक लाएँ।`
        : `आपकी overall accuracy ${overview.overallAccuracy}% है। अब untouched TRE 4.0 High-Yield chapters को कवर करें!`,
      bullets:
        weakAll.length > 0
          ? weakAll.slice(0, 4).map(
              (s) =>
                `🚨 ${s.domain === 'gs' ? s.titleHi : s.shortName}: ${s.accuracy}% (${s.correct} सही / ${s.incorrect} गलत • TRE ${s.expectedTreQuestions})`
            )
          : [
              `Overall Accuracy: ${overview.overallAccuracy}% (${overview.totalUniqueCorrect} सही / ${overview.totalUniqueIncorrect} गलत)`,
              `Untouched Must-Do TRE Chapters: ${overview.untouchedHotCount}`,
            ],
      actions: topWeak
        ? [
            { label: `${topWeak.shortName} गलत सवाल हल करें`, url: topWeak.weakPracticeUrl, variant: 'primary' },
            { label: 'Theory रिवाइज करें', url: topWeak.theoryUrl, variant: 'secondary' },
          ]
        : [{ label: 'Full Mock Test दें', url: '/tre-mock', variant: 'primary' }],
      tone: weakAll.length > 0 ? 'warning' : 'positive',
    };
  }

  // 4. Exam Date, Study Hours & Pace check
  if (
    q.includes('100') ||
    q.includes('pace') ||
    q.includes('score') ||
    q.includes('selection') ||
    q.includes('ready') ||
    q.includes('hour') ||
    q.includes('घंट') ||
    q.includes('time') ||
    q.includes('exam') ||
    q.includes('date') ||
    q.includes('कब')
  ) {
    const brief = state.studyCoachBrief;
    return {
      id: `coach-pace-${Date.now()}`,
      query,
      headline: `Exam: ${overview.examDateDisplay} (${overview.daysRemaining} दिन शेष) • आज: ${formatStudyDurationShort(overview.todayStudySeconds)} / ${brief.recommendedDailyHours}h`,
      summaryHi: `${brief.headlineHi} ${brief.detailHi}`,
      bullets: [
        `आधिकारिक परीक्षा तिथि: ${overview.examDateDisplay} (${overview.examSourceNote}) — ${overview.daysRemaining} दिन शेष`,
        `Study Hours: आज ${formatStudyDurationShort(overview.todayStudySeconds)} • कुल पढ़ाई (All Devices): ${formatStudyDurationShort(overview.totalStudySeconds)} • औसत: ${formatStudyDurationShort(overview.avgDailyStudySeconds)}/दिन`,
        `Readiness: Overall ${overview.overallReadinessPct}% (CS ${overview.csReadinessPct}% • Bihar GS ${overview.gsReadinessPct}%) • Accuracy ${overview.overallAccuracy}%`,
        `Checklist: ${overview.checkedSubjects}/${overview.totalSubjects} पढ़े टिक • ${overview.satisfiedSubjects} पर AI Satisfied ✓`,
      ],
      actions: brief.actionBlocks.slice(0, 2).map((b, i) => ({
        label: b.primaryActionLabel,
        url: b.primaryActionUrl,
        variant: i === 0 ? 'primary' : 'secondary',
      })),
      tone: brief.hoursStatus === 'target_met' ? 'positive' : 'warning',
    };
  }

  // 5. Default: "आज मुझे क्या पढ़ना चाहिए?" (Personalized Today's Battle Plan)
  const focusSubjects = todayFocusKeys
    .map((k) => subjects.find((s) => s.key === k))
    .filter((s): s is MissionSubjectAssessment => Boolean(s));

  const primaryCs =
    focusSubjects.find((s) => s.domain === 'cs') ||
    csSubjects.find((s) => s.satisfaction === 'not_satisfied') ||
    csSubjects.find((s) => s.satisfaction === 'untouched_hot') ||
    csSubjects[0];

  const primaryGs =
    focusSubjects.find((s) => s.domain === 'gs') ||
    gsSubjects.find((s) => s.satisfaction === 'not_satisfied') ||
    gsSubjects.find((s) => s.satisfaction === 'untouched_hot') ||
    gsSubjects[0];

  return {
    id: `coach-today-${Date.now()}`,
    query: query || 'आज मुझे क्या पढ़ना चाहिए?',
    headline: `Day ${overview.dayNumber} — आपका Personal AI Study Plan`,
    summaryHi: `आज (${todayLog?.displayDate || todayKey}) आपने ${overview.dailyMcqTarget} MCQs के लक्ष्य में से ${overview.todayTotalAttempts} हल किए हैं (${overview.todayCorrect} सही, ${overview.todayIncorrect} गलत${overview.todayTotalAttempts > 0 ? ` — ${overview.todayAccuracy}% Accuracy` : ''})। TRE 4.0 (80 CS + 40 GS) के लिए आज का बैलेंस्ड प्लान नीचे है:`,
    bullets: [
      primaryCs
        ? `💻 Computer Science Priority: ${primaryCs.shortName} (${primaryCs.expectedTreQuestions}) — अभी ${primaryCs.attempted} Qs (${primaryCs.accuracy}% Acc) • लक्ष्य: आज 40 MCQs + Theory`
        : '💻 Computer Science: कोई भी High-Yield चैप्टर चुनें',
      primaryGs
        ? `🏛️ Bihar Special Priority: ${primaryGs.titleHi} (${primaryGs.expectedTreQuestions}) — अभी ${primaryGs.attempted} Qs (${primaryGs.accuracy}% Acc) • लक्ष्य: आज 20 PYQs/MCQs`
        : '🏛️ Bihar Special: आधुनिक बिहार या बिहार भूगोल से शुरू करें',
      blindSpots[0]
        ? `🚨 Top Blind-Spot Alert: ${blindSpots[0].headlineHi} (${blindSpots[0].badge})`
        : '✅ कोई Critical Blind-Spot नहीं — Mock Test देकर स्पीड बढ़ाएँ!',
    ],
    actions: [
      ...(primaryCs ? [{ label: `${primaryCs.shortName} Practice`, url: primaryCs.practiceUrl, variant: 'primary' as const }] : []),
      ...(primaryGs ? [{ label: `${primaryGs.shortName} PYQs`, url: primaryGs.trePyqUrl, variant: 'secondary' as const }] : []),
    ],
    tone: overview.todayAccuracy > 0 && overview.todayAccuracy < 60 ? 'warning' : 'info',
  };
}
