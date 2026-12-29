import type { TheoryChapterData } from '../types/theory';
import {
  makeSegId,
  splitIntoReadableLines,
  type LectureBlockKind,
  type LectureSegment,
  type RankedVoice,
  type VoiceGenderPref,
} from './hindiTeacherSpeech';

const EN_0_19 = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
  'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen',
];
const EN_TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

function twoDigitToEnglish(n: number): string {
  if (n < 20) return EN_0_19[n];
  const t = Math.floor(n / 10);
  const u = n % 10;
  return u === 0 ? EN_TENS[t] : `${EN_TENS[t]} ${EN_0_19[u]}`;
}

/**
 * Converts CS historical/standard years into natural human spoken English:
 * 1972 -> "nineteen seventy two" (NOT "one thousand nine hundred seventy two"!)
 * 1990 -> "nineteen ninety"
 * 1905 -> "nineteen oh five"
 * 2000 -> "two thousand"
 * 2008 -> "two thousand eight"
 * 2024 -> "twenty twenty four"
 */
export function csYearToNaturalEnglish(year: number): string {
  if (year >= 1900 && year <= 1999) {
    const rem = year % 100;
    if (rem === 0) return 'nineteen hundred';
    if (rem < 10) return `nineteen oh ${EN_0_19[rem]}`;
    return `nineteen ${twoDigitToEnglish(rem)}`;
  }
  if (year >= 2000 && year <= 2009) {
    const rem = year % 100;
    return rem === 0 ? 'two thousand' : `two thousand ${EN_0_19[rem]}`;
  }
  if (year >= 2010 && year <= 2099) {
    return `twenty ${twoDigitToEnglish(year % 100)}`;
  }
  if (year >= 1800 && year <= 1899) {
    const rem = year % 100;
    if (rem === 0) return 'eighteen hundred';
    if (rem < 10) return `eighteen oh ${EN_0_19[rem]}`;
    return `eighteen ${twoDigitToEnglish(rem)}`;
  }
  return String(year);
}

const SUPERSCRIPT_MAP: Record<string, string> = {
  '⁰': '0',
  '¹': '1',
  '²': '2',
  '³': '3',
  '⁴': '4',
  '⁵': '5',
  '⁶': '6',
  '⁷': '7',
  '⁸': '8',
  '⁹': '9',
  '⁻': '-',
  '⁺': '+',
  'ⁿ': 'n',
  'ⁱ': 'i',
  'ᵏ': 'k',
};

const SUBSCRIPT_MAP: Record<string, string> = {
  '₀': '0',
  '₁': '1',
  '₂': '2',
  '₃': '3',
  '₄': '4',
  '₅': '5',
  '₆': '6',
  '₇': '7',
  '₈': '8',
  '₉': '9',
};

function convertUnicodePowers(text: string): string {
  // Replace sequences of superscript chars like 10⁻⁶ or 2¹² or n²
  let s = text.replace(/([A-Za-z0-9)])([⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿⁱᵏ]+)/g, (_m, base: string, sup: string) => {
    const exp = sup
      .split('')
      .map((c) => SUPERSCRIPT_MAP[c] ?? c)
      .join('');
    if (exp === '2') return `${base} squared`;
    if (exp === '3') return `${base} cubed`;
    if (exp.startsWith('-')) return `${base} to the power minus ${exp.slice(1)}`;
    return `${base} to the power ${exp}`;
  });

  // Replace log₂(N) / log₁₀(N)
  s = s.replace(/log([₀₁₂₃₄₅₆₇₈₉]+)/gi, (_m, sub: string) => {
    const b = sub
      .split('')
      .map((c) => SUBSCRIPT_MAP[c] ?? c)
      .join('');
    return `log base ${b} `;
  });

  // Remaining subscripts (e.g. x₁ -> x 1)
  s = s.replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, (sub) => {
    const digits = sub
      .split('')
      .map((c) => SUBSCRIPT_MAP[c] ?? c)
      .join('');
    return ` ${digits}`;
  });

  return s;
}

/**
 * Transforms Computer Science textbook English + Hinglish text (containing formulas, Big-O,
 * C/C++/SQL syntax, markdown, Unicode math, and years) into smooth, natural human teacher speech.
 * Guarantees ZERO markdown stars (* / **), ZERO raw backticks, and ZERO raw LaTeX backslashes!
 */
export function prepareSpokenCsText(raw: string, smoothMode = true): string {
  if (!raw) return '';

  // Step 1: Strip headings, list markers, LaTeX delimiters, emojis, and ALL markdown stars/backticks
  let s = raw
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^\s*[-•▪▸◦*]+\s+/gm, '')
    .replace(/^\s*\d{1,2}\.\s+/, '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/`+/g, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*+/g, '')
    .replace(/_{2,}/g, '')
    .replace(/\$\$([^$]+)\$\$/g, '$1')
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/[▪▸◦•★☆✓✅⚠️💡🎧📌🔹🔸🎯]/g, ' ');

  // Step 2: LaTeX commands -> crisp spoken words
  s = s
    .replace(/\\log_2/gi, 'log base 2 ')
    .replace(/\\log_\{?(\d+)\}?/gi, 'log base $1 ')
    .replace(/\\log/gi, 'log ')
    .replace(/\\times/gi, ' times ')
    .replace(/\\cdot/gi, ' times ')
    .replace(/\\div/gi, ' divided by ')
    .replace(/\\le(?:q)?\b/gi, ' less than or equal to ')
    .replace(/\\ge(?:q)?\b/gi, ' greater than or equal to ')
    .replace(/\\ne(?:q)?\b/gi, ' not equal to ')
    .replace(/\\approx\b/gi, ' approximately ')
    .replace(/\\infty\b/gi, ' infinity ')
    .replace(/\\sum/gi, ' summation ')
    .replace(/\\in\b/gi, ' belongs to ')
    .replace(/\\subset(?:eq)?\b/gi, ' subset of ')
    .replace(/\\cup\b/gi, ' union ')
    .replace(/\\cap\b/gi, ' intersection ')
    .replace(/\\rightarrow|\\to\b/gi, ' to ')
    .replace(/\\leftrightarrow/gi, ' to and from ')
    .replace(/\\lfloor/gi, ' floor of ')
    .replace(/\\rfloor/gi, ' ')
    .replace(/\\lceil/gi, ' ceiling of ')
    .replace(/\\rceil/gi, ' ')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1 divided by $2')
    .replace(/\\sqrt\{([^}]+)\}/g, 'square root of $1')
    .replace(/\\Theta\b/g, 'Theta')
    .replace(/\\Omega\b/g, 'Omega')
    .replace(/\\alpha\b/g, 'alpha')
    .replace(/\\beta\b/g, 'beta')
    .replace(/\\gamma\b/g, 'gamma')
    .replace(/\\lambda\b/g, 'lambda')
    .replace(/\\mu\b/g, 'mu')
    .replace(/\\[a-zA-Z]+/g, ' ');

  // Step 3: Programming & CS-specific tokens
  s = s
    .replace(/\bC\+\+/g, 'C plus plus')
    .replace(/\bC#/g, 'C sharp')
    .replace(/#include\b/gi, 'hash include')
    .replace(/#define\b/gi, 'hash define')
    .replace(/#ifdef\b/gi, 'hash if def')
    .replace(/#ifndef\b/gi, 'hash if not def')
    .replace(/#endif\b/gi, 'hash end if')
    .replace(/\bO\(\s*1\s*\)/g, 'Big O of 1')
    .replace(/\bO\(\s*n\s*log\s*n\s*\)/gi, 'Big O of n log n')
    .replace(/\bO\(\s*log\s*n\s*\)/gi, 'Big O of log n')
    .replace(/\bO\(\s*n(?:\^2|²)\s*\)/gi, 'Big O of n squared')
    .replace(/\bO\(\s*n(?:\^3|³)\s*\)/gi, 'Big O of n cubed')
    .replace(/\bO\(\s*2\^n\s*\)/gi, 'Big O of 2 to the power n')
    .replace(/\bO\(([^()]{1,24})\)/g, 'Big O of $1')
    .replace(/Θ\(([^()]{1,24})\)/g, 'Theta of $1')
    .replace(/Ω\(([^()]{1,24})\)/g, 'Omega of $1')
    .replace(/\blog_2\b|\blog2\b/gi, 'log base 2')
    .replace(/\blog_10\b|\blog10\b/gi, 'log base 10')
    .replace(/\b(\w+)\.(exe|obj|cpp|css|html|sql|txt|pdf|json|java|py|js|ts|c|h|o|i|s)\b/gi, '$1 dot $2')
    .replace(/(^|\s)\.(exe|obj|cpp|css|html|sql|c|h|o|i|s)\b/gi, '$1dot $2')
    .replace(/\b([0-9A-Fa-f.]+)\)_(\d+|[a-zA-Z])\b/g, '$1 in base $2')
    .replace(/\b(\d+(?:\.\d+)?)_(\d+)\b/g, '$1 in base $2');

  // Step 4: Unicode powers, subscripts, and math/CS operators
  s = convertUnicodePowers(s)
    .replace(/([A-Za-z0-9)])\^\{([^}]+)\}/g, '$1 to the power $2')
    .replace(/([A-Za-z0-9)])\^(-?\d+|[a-zA-Z])/g, (_m, b: string, e: string) => {
      if (e === '2') return `${b} squared`;
      if (e === '3') return `${b} cubed`;
      if (e.startsWith('-')) return `${b} to the power minus ${e.slice(1)}`;
      return `${b} to the power ${e}`;
    })
    .replace(/⌊([^⌋]+)⌋/g, 'floor of $1')
    .replace(/⌈([^⌉]+)⌉/g, 'ceiling of $1')
    .replace(/\bfloor\(([^)]+)\)/gi, 'floor of $1')
    .replace(/\bceil(?:ing)?\(([^)]+)\)/gi, 'ceiling of $1')
    .replace(/Σ/g, 'summation ')
    .replace(/∈/g, ' belongs to ')
    .replace(/∉/g, ' does not belong to ')
    .replace(/≠|!=/g, ' not equal to ')
    .replace(/≤|<=/g, ' less than or equal to ')
    .replace(/≥|>=/g, ' greater than or equal to ')
    .replace(/==/g, ' double equals ')
    .replace(/&&/g, ' logical AND ')
    .replace(/\|\|/g, ' logical OR ')
    .replace(/<->|↔/g, ' and ')
    .replace(/->|→|⇒/g, ' to ')
    .replace(/←/g, ' gets ')
    .replace(/<<|«/g, ' left shift ')
    .replace(/>>|»/g, ' right shift ')
    .replace(/≈/g, ' approximately equal to ')
    .replace(/∞/g, ' infinity ')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/·/g, ' ')
    .replace(/\s*&\s*/g, ' and ')
    .replace(/\s*\+\s*/g, ' plus ')
    .replace(/%/g, ' percent');

  // Step 5: Time & hardware units (only when immediately after a number)
  s = s
    .replace(/(\d)\s*μs\b/g, '$1 microseconds')
    .replace(/(\d)\s*ns\b/g, '$1 nanoseconds')
    .replace(/(\d)\s*ps\b/g, '$1 picoseconds')
    .replace(/(\d)\s*fs\b/g, '$1 femtoseconds')
    .replace(/(\d)\s*ms\b/g, '$1 milliseconds')
    .replace(/(\d)\s*GHz\b/gi, '$1 gigahertz')
    .replace(/(\d)\s*MHz\b/gi, '$1 megahertz')
    .replace(/(\d)\s*KHz\b/gi, '$1 kilohertz')
    .replace(/(\d)\s*TB\b/g, '$1 terabytes')
    .replace(/(\d)\s*GB\b/g, '$1 gigabytes')
    .replace(/(\d)\s*MB\b/g, '$1 megabytes')
    .replace(/(\d)\s*KB\b/g, '$1 kilobytes')
    .replace(/(\d)\s*Mbps\b/gi, '$1 megabits per second')
    .replace(/(\d)\s*Gbps\b/gi, '$1 gigabits per second');

  // Step 6: Natural CS years (1940..2029) -> "nineteen seventy two", "twenty twenty four"
  // Avoid converting power-of-2 memory counts like 1024, 2048, 4096!
  s = s.replace(/(?<![\d.,_])(19\d{2}|20[0-2]\d)(?![\d.,_])/g, (_m, yStr: string) => {
    const y = Number(yStr);
    if (y === 2048) return yStr;
    return csYearToNaturalEnglish(y);
  });

  // Step 7: Smooth conversational cleanup (no robotic slashes, pipes, or stray punctuation)
  if (smoothMode) {
    s = s
      .replace(/\bPDF FAQ:\s*/gi, 'Exam important question: ')
      .replace(/\be\.g\.,?\s*/gi, 'for example, ')
      .replace(/\bi\.e\.,?\s*/gi, 'that is, ')
      .replace(/\bvs\.?\s+/gi, 'versus ')
      .replace(/\betc\./gi, 'and so on')
      .replace(/\s*\/\s*/g, ' or ');
  }

  s = s
    .replace(/\s*:\s*/g, ', ')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s*\|\s*/g, ', ')
    .replace(/[{}\[\]()<>~^\\*#_"'“”‘’]/g, ' ')
    .replace(/\s*,\s*,+/g, ', ')
    .replace(/\s+([,?!.])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return s;
}

// Natural, warm Indian CS Professor lead-ins (subtle & conversational, never repetitive!)
const CS_TEACHER_LEADS: Partial<Record<LectureBlockKind, string[]>> = {
  overview: ['Welcome students! Let us understand this Computer Science chapter clearly, step by step.'],
  section_title: [
    'Now let us study the next important topic,',
    'Moving on to our next core concept,',
    'Pay close attention to this next topic,',
  ],
  intro: ['First, let us understand the big picture here.'],
  subheading: [
    'Now let us look closely at',
    'Next, let us understand',
    'Let us break down',
  ],
  exam_fact: ['Important exam point! Questions in UPPSC LT Grade and Bihar TRE frequently come from here.'],
  confused_fact: ['Careful here! Many students make a mistake on this exact point in the exam.'],
  table: ['Let us compare these clearly row by row so you never mix them up.'],
  summary: ['Let us quickly review our learning checklist for this chapter.'],
  revision: ['Finally, remember these high-yield quick-reference facts for the exam.'],
};

function pickCsLead(kind: LectureBlockKind, counter: number): string | undefined {
  const pool = CS_TEACHER_LEADS[kind];
  if (!pool || pool.length === 0) return undefined;
  return pool[counter % pool.length];
}

export function buildCsChapterLectureScript(chapter: TheoryChapterData): LectureSegment[] {
  const segments: LectureSegment[] = [];
  let subheadingCounter = 0;
  let topicCounter = 0;

  const pushLines = (
    sectionId: string,
    blockKey: string,
    text: string,
    blockKind: LectureBlockKind,
    options?: {
      firstLineLead?: string;
      isMajorTransition?: boolean;
      pitch?: number;
    }
  ) => {
    const lines = splitIntoReadableLines(text);
    lines.forEach((raw, idx) => {
      const spokenText = prepareSpokenCsText(raw, false);
      const smoothSpokenText = prepareSpokenCsText(raw, true);
      if (!spokenText) return;
      segments.push({
        segId: makeSegId(sectionId, blockKey, idx),
        sectionId,
        blockKind,
        rawText: raw.replace(/\*+/g, '').replace(/`+/g, ''),
        spokenText,
        smoothSpokenText: smoothSpokenText || spokenText,
        teacherIntro: idx === 0 ? options?.firstLineLead : undefined,
        isMajorTransition: Boolean(idx === 0 && options?.isMajorTransition),
        pitch: options?.pitch ?? 0.99,
      });
    });
  };

  // 1. Chapter Hero Overview
  if (chapter.overview) {
    pushLines('overview', 'overview', chapter.overview, 'overview', {
      firstLineLead: pickCsLead('overview', 0),
      isMajorTransition: true,
    });
  }

  // 2. All Subchapters -> Topics
  for (const sc of chapter.subChapters) {
    for (const topic of sc.topics) {
      const tid = topic.topicId;

      // Topic Title
      pushLines(tid, 'title', topic.title, 'section_title', {
        firstLineLead: pickCsLead('section_title', topicCounter++),
        isMajorTransition: true,
        pitch: 1.0,
      });

      // Summary Intro
      if (topic.summaryIntro) {
        pushLines(tid, 'intro', topic.summaryIntro, 'intro', {
          firstLineLead: pickCsLead('intro', 0),
        });
      }

      // Core Definitions (English + Hinglish)
      topic.definitions.forEach((def, dIdx) => {
        pushLines(tid, `def-term-${dIdx}`, def.term, 'subheading', {
          firstLineLead: dIdx === 0 ? 'Let us start with the core definitions.' : undefined,
          isMajorTransition: dIdx === 0,
        });
        pushLines(tid, `def-en-${dIdx}`, def.englishDefinition, 'body');
        if (def.hinglishExplanation) {
          pushLines(tid, `def-hi-${dIdx}`, def.hinglishExplanation, 'context');
        }
      });

      // Detailed Textbook Explanation
      const paras = topic.detailedContent.split(/\n\n+/);
      paras.forEach((para, pIdx) => {
        const trimmed = para.trim();
        if (!trimmed) return;
        if (trimmed.startsWith('### ')) {
          pushLines(tid, `p-${pIdx}`, trimmed.slice(4), 'subheading', {
            firstLineLead: pickCsLead('subheading', subheadingCounter++),
            isMajorTransition: true,
            pitch: 1.0,
          });
        } else {
          pushLines(tid, `p-${pIdx}`, trimmed, 'body');
        }
      });

      // Formulas & Rules
      topic.formulas.forEach((f, fIdx) => {
        const combined = [
          `${f.name}.`,
          f.formula,
          f.derivationOrNote,
          f.example ? `Example: ${f.example}` : '',
        ]
          .filter(Boolean)
          .join(' ');
        pushLines(tid, `form-${fIdx}`, combined, 'body', {
          firstLineLead: fIdx === 0 ? 'Now let us note the important formulas and rules.' : undefined,
          isMajorTransition: fIdx === 0,
        });
      });

      // Diagrams (speak Title + Caption — NEVER robotically read raw ASCII art lines!)
      topic.diagrams.forEach((d, dIdx) => {
        const desc = d.caption ? `${d.title}. ${d.caption}` : d.title;
        pushLines(tid, `diag-${dIdx}`, desc, 'context', {
          firstLineLead: dIdx === 0 ? 'Look at this architecture diagram on your screen.' : undefined,
          isMajorTransition: dIdx === 0,
        });
      });

      // Comparison & Reference Tables (row by row)
      topic.tables.forEach((tb, tIdx) => {
        tb.rows.forEach((row, rIdx) => {
          const pairs = row
            .map((cell, ci) => {
              const header = tb.headers[ci] ? `${tb.headers[ci]}: ` : '';
              return ci === 0 ? cell : `${header}${cell}`;
            })
            .filter(Boolean)
            .join(', ');
          if (!pairs.trim()) return;
          pushLines(tid, `tb-${tIdx}-r-${rIdx}`, pairs, 'table', {
            firstLineLead:
              rIdx === 0 ? `${pickCsLead('table', 0)} ${prepareSpokenCsText(tb.title, true)}.` : undefined,
            isMajorTransition: rIdx === 0,
          });
        });
      });

      // Code Snippets (speak Title + Explanation + Output — natural professor walk-through!)
      topic.codeSnippets.forEach((c, cIdx) => {
        const desc = [
          `${c.title} in ${c.language}.`,
          c.explanation,
          c.output ? `Expected output: ${c.output}` : '',
        ]
          .filter(Boolean)
          .join(' ');
        pushLines(tid, `code-${cIdx}`, desc, 'body', {
          firstLineLead: cIdx === 0 ? 'Let us trace this verified code example together.' : undefined,
          isMajorTransition: cIdx === 0,
        });
      });

      // Step-by-Step Worked Examples
      topic.workedExamples.forEach((ex, eIdx) => {
        pushLines(tid, `ex-prob-${eIdx}`, `${ex.title}. Problem: ${ex.problem}`, 'body', {
          firstLineLead: eIdx === 0 ? 'Let us solve a worked example step by step.' : undefined,
          isMajorTransition: eIdx === 0,
        });
        ex.steps.forEach((step, sIdx) => {
          pushLines(tid, `ex-${eIdx}-st-${sIdx}`, step, 'body');
        });
        if (ex.finalAnswer) {
          pushLines(tid, `ex-ans-${eIdx}`, `Final Answer: ${ex.finalAnswer}`, 'exam_fact');
        }
      });

      // Key Points
      topic.keyPoints.forEach((kp, kIdx) => {
        pushLines(tid, `kp-${kIdx}`, kp, 'body', {
          firstLineLead: kIdx === 0 ? 'Here are the key facts and rules to lock in.' : undefined,
          isMajorTransition: kIdx === 0,
        });
      });

      // High-Yield Exam Tips
      topic.examTips.forEach((tip, eIdx) => {
        pushLines(tid, `tip-${eIdx}`, tip, 'exam_fact', {
          firstLineLead: eIdx === 0 ? pickCsLead('exam_fact', 0) : undefined,
          isMajorTransition: eIdx === 0,
        });
      });

      // Misconceptions & Special Cases
      const traps = [...topic.commonMisconceptions, ...topic.exceptionsAndSpecialCases];
      traps.forEach((item, mIdx) => {
        pushLines(tid, `trap-${mIdx}`, item, 'confused_fact', {
          firstLineLead: mIdx === 0 ? pickCsLead('confused_fact', 0) : undefined,
          isMajorTransition: mIdx === 0,
        });
      });
    }
  }

  // 3. Chapter Learning Checklist
  chapter.learningChecklist.forEach((item, idx) => {
    pushLines('checklist', `chk-${idx}`, item, 'summary', {
      firstLineLead: idx === 0 ? pickCsLead('summary', 0) : undefined,
      isMajorTransition: idx === 0,
    });
  });

  // 4. Important Concepts to Remember
  chapter.importantConceptsToRemember.forEach((item, idx) => {
    pushLines('remember', `rem-${idx}`, `${item.title}. ${item.detail}`, 'revision', {
      firstLineLead: idx === 0 ? pickCsLead('revision', 0) : undefined,
      isMajorTransition: idx === 0,
    });
  });

  return segments;
}

const CS_MALE_RE =
  /\b(prabhat|ravi|rishi|aarav|madhur|hemant|guy|andrew|brian|ryan|christopher|steffan|roger|eric|davis|daniel|george|mark|david|male|man|en-in-.*-b|en-in-.*-c|en-us-.*-d)\b/i;
const CS_FEMALE_RE =
  /\b(neerja|heera|veena|aditi|kavya|swara|aria|jenny|ava|emma|sonia|libby|samantha|zira|female|woman)\b/i;

function detectCsVoiceGender(v: SpeechSynthesisVoice): 'male' | 'female' | 'unknown' {
  const name = v.name || '';
  if (CS_MALE_RE.test(name)) return 'male';
  if (CS_FEMALE_RE.test(name)) return 'female';
  return 'unknown';
}

/**
 * Ranks browser voices specifically for Computer Science English + Hinglish lectures:
 * #1 Microsoft Prabhat Online (Natural) - English (India)  <-- Ultra-human Indian Male CS Professor!
 * #2 Natural Male English voices (Guy / Andrew / Brian / Ryan / Google UK English Male)
 * #3 Standard Indian English Male (Ravi / Rishi)
 * #4 Natural Indian English (Neerja) / Google US English
 */
export function rankCsTeacherVoices(
  voices: SpeechSynthesisVoice[],
  genderPref: VoiceGenderPref = 'male'
): RankedVoice[] {
  const scored = voices.map((v) => {
    const name = v.name || '';
    const lang = (v.lang || '').toLowerCase();
    const isIndianEn = lang === 'en-in' || /english\s*\(india\)/i.test(name);
    const isEnglish = lang.startsWith('en');
    const isHindi = lang.startsWith('hi') || /hindi|हिन्दी/i.test(name);
    const isNatural = /natural|neural|online|google\s*(uk|us)/i.test(name);
    const gender = detectCsVoiceGender(v);

    let score = 0;
    let tier: RankedVoice['tier'] = 'fallback';

    if (isIndianEn && /prabhat.*natural|prabhat.*online/i.test(name)) {
      score = 1350;
      tier = 'neural';
    } else if (isIndianEn && isNatural && gender === 'male') {
      score = 1280;
      tier = 'neural';
    } else if (isEnglish && isNatural && gender === 'male') {
      score = 1180;
      tier = 'neural';
    } else if (isIndianEn && gender === 'male') {
      score = 1100;
      tier = 'standard';
    } else if (isIndianEn && isNatural) {
      score = 1040;
      tier = 'neural';
    } else if (isEnglish && isNatural) {
      score = 960;
      tier = 'neural';
    } else if (isEnglish && gender === 'male') {
      score = 900;
      tier = 'standard';
    } else if (isEnglish) {
      score = 780;
      tier = 'standard';
    } else if (isHindi && isNatural && gender === 'male') {
      score = 620;
      tier = 'fallback';
    } else {
      score = 40;
      tier = 'fallback';
    }

    if (isEnglish) {
      if (genderPref === 'male' && gender === 'male') score += 220;
      if (genderPref === 'female' && gender === 'female') score += 250;
    }

    const cleanName = name
      .replace(/Microsoft\s+/i, '')
      .replace(/\s*\(Natural\)/i, '')
      .trim();

    const genderTag = gender === 'male' ? 'Male' : gender === 'female' ? 'Female' : '';
    const tierTag = tier === 'neural' ? '★ Natural' : isIndianEn ? 'Indian EN' : v.lang;
    const label = `${cleanName} (${[genderTag, tierTag].filter(Boolean).join(' · ')})`;

    return {
      voice: v,
      label,
      tier,
      gender,
      isHindi: isIndianEn || isEnglish,
      score,
    };
  });

  const relevant = scored.filter((s) => s.score >= 500).sort((a, b) => b.score - a.score);
  const chosen = relevant.length > 0 ? relevant : scored.sort((a, b) => b.score - a.score).slice(0, 8);

  return chosen.map(({ voice, label, tier, gender, isHindi }) => ({
    voice,
    label,
    tier,
    gender,
    isHindi,
  }));
}
