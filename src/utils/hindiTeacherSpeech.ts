import type { BiharGsTheoryChapter } from '../types/biharGs';

export type LectureBlockKind =
  | 'overview'
  | 'section_title'
  | 'intro'
  | 'subheading'
  | 'body'
  | 'context'
  | 'causes'
  | 'location'
  | 'date'
  | 'exam_fact'
  | 'confused_fact'
  | 'timeline'
  | 'personality'
  | 'stat'
  | 'summary'
  | 'revision';

export interface LectureSegment {
  segId: string;
  sectionId: string; // 'overview' | 'gs01-sec01' | ... | 'timeline' | 'personalities' | 'stats' | 'summary'
  blockKind: LectureBlockKind;
  rawText: string;
  spokenText: string;
  teacherIntro?: string; // Optional warm teacher transition spoken right before this segment in Teacher Mode
  pauseAfterMs: number;
  pitch: number;
}

export interface RankedVoice {
  voice: SpeechSynthesisVoice;
  label: string;
  tier: 'neural' | 'standard' | 'fallback';
  isHindi: boolean;
}

const ABBREV_PLACEHOLDER = '\uE000';

/**
 * Splits a Hindi/Hinglish text block into crisp, single-sentence / single-line segments
 * so yellow highlighting stays tightly synchronized with the teacher's voice line-by-line
 * and never triggers browser long-utterance timeouts.
 */
export function splitIntoReadableLines(text: string): string[] {
  if (!text || !text.trim()) return [];

  const rawLines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const result: string[] = [];

  for (const line of rawLines) {
    // Protect common Hindi & English abbreviations and decimals so we don't split inside them
    let protectedLine = line
      .replace(/(\d)\.(\d)/g, `$1${ABBREV_PLACEHOLDER}$2`)
      .replace(/(^|\s)(\d{1,2})\.\s/g, `$1$2${ABBREV_PLACEHOLDER} `)
      .replace(/(ई\.पू\.|ई\.|डॉ\.|प्रो\.|पं\.|श्री\.|मो\.|सं\.|उदा\.|लग\.|अनु\.|कि\.मी\.|वर्ग किमी\.|मि\.|सेमी\.|B\.C\.E\.|B\.C\.|A\.D\.|C\.E\.|Dr\.|Prof\.|Mr\.|Mrs\.|St\.|No\.|Vol\.|Art\.|Sec\.|vs\.|etc\.|i\.e\.|e\.g\.|U\.P\.|W\.B\.|M\.P\.|J\.P\.|B\.P\.|K\.K\.|A\.N\.|R\.K\.|C\.R\.|F\.G\.|W\.G\.|G\.T\.|N\.H\.|S\.C\.|S\.T\.)/g, (m) =>
        m.replace(/\./g, ABBREV_PLACEHOLDER)
      )
      // Protect single-letter initials like "J. B." or "R. N."
      .replace(/\b([A-Z])\.\s*/g, `$1${ABBREV_PLACEHOLDER} `);

    // Split after Hindi Purna Viram (।), ?, !, or true English sentence-ending periods
    const parts = protectedLine
      .split(/(?<=[।?!])\s+|(?<=\.)\s+(?=[A-Z\u0900-\u097F*])/u)
      .map((p) => p.replaceAll(ABBREV_PLACEHOLDER, '.').trim())
      .filter(Boolean);

    for (const part of parts) {
      // Gently split overly long sentences (>195 chars) at semicolon/em-dash/comma near midpoint
      if (part.length > 195) {
        const subChunks = splitLongSentence(part, 165);
        result.push(...subChunks);
      } else {
        result.push(part);
      }
    }
  }

  return result;
}

function splitLongSentence(sentence: string, maxLen: number): string[] {
  const chunks: string[] = [];
  let remaining = sentence.trim();

  while (remaining.length > maxLen + 35) {
    const searchWindow = remaining.slice(Math.floor(maxLen * 0.55), Math.min(remaining.length, maxLen + 25));
    const offset = Math.floor(maxLen * 0.55);

    // Prefer splitting at semicolon, em-dash, colon, or comma
    let splitIdx = -1;
    const sepCandidates = ['; ', ' — ', ' – ', ': ', ', '];
    for (const sep of sepCandidates) {
      const idx = searchWindow.lastIndexOf(sep);
      if (idx !== -1) {
        splitIdx = offset + idx + sep.length;
        break;
      }
    }
    if (splitIdx === -1) {
      const spaceIdx = searchWindow.lastIndexOf(' ');
      if (spaceIdx !== -1) splitIdx = offset + spaceIdx + 1;
    }

    if (splitIdx <= 0 || splitIdx >= remaining.length) break;

    const head = remaining.slice(0, splitIdx).trim();
    const tail = remaining.slice(splitIdx).trim();
    // Avoid breaking bold **...** pairs awkwardly across segments if possible
    const boldCount = (head.match(/\*\*/g) || []).length;
    if (boldCount % 2 === 1) {
      const closeBold = remaining.indexOf('**', splitIdx);
      if (closeBold !== -1 && closeBold - splitIdx < 45) {
        const adjusted = closeBold + 2;
        chunks.push(remaining.slice(0, adjusted).trim());
        remaining = remaining.slice(adjusted).trim();
        continue;
      }
    }

    chunks.push(head);
    remaining = tail;
  }

  if (remaining) chunks.push(remaining);
  return chunks;
}

/**
 * Cleans markdown and technical abbreviations into smooth, natural spoken Hindi
 * so the voice sounds like an experienced classroom teacher instead of a raw text reader.
 */
export function prepareSpokenHindi(raw: string): string {
  if (!raw) return '';

  return raw
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^[-•*]\s+/gm, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/ई\.पू\./g, 'ईसा पूर्व')
    .replace(/ई\./g, 'ईस्वी')
    .replace(/डॉ\./g, 'डॉक्टर ')
    .replace(/प्रो\./g, 'प्रोफेसर ')
    .replace(/पं\./g, 'पंडित ')
    .replace(/कि\.मी\.|वर्ग किमी/g, (m) => (m.includes('वर्ग') ? 'वर्ग किलोमीटर' : 'किलोमीटर'))
    .replace(/sq\.?\s*km/gi, 'वर्ग किलोमीटर')
    .replace(/₹\s*/g, 'रुपये ')
    .replace(/~+/g, 'लगभग ')
    .replace(/%/g, ' प्रतिशत')
    .replace(/\s*→\s*/g, ' से ')
    .replace(/\s*↔\s*/g, ' और ')
    .replace(/(\d{2,4})\s*[–-]\s*(\d{2,4})/g, '$1 से $2')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s*\|\s*/g, ', ')
    .replace(/\s*\/\s*/g, ' या ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

const TEACHER_LEADS: Partial<Record<LectureBlockKind, string[]>> = {
  overview: ['नमस्ते विद्यार्थियों! आइए आज के इस महत्वपूर्ण अध्याय का परिचय समझते हैं।'],
  section_title: [
    'आइए अब अगले महत्वपूर्ण विषय को विस्तार से समझते हैं —',
    'चलिए अब इस प्रमुख खंड को ध्यान से समझिए —',
    'अब आइए विस्तार से पढ़ते हैं —',
  ],
  intro: ['सबसे पहले इसका मुख्य सार ध्यान से सुनिए।'],
  subheading: [
    'अब अगला महत्वपूर्ण बिंदु समझिए —',
    'इस पर विशेष ध्यान दीजिए —',
    'आइए अब समझते हैं —',
  ],
  context: ['इसके पीछे की ऐतिहासिक पृष्ठभूमि और अवधारणा को ऐसे समझिए।'],
  causes: ['अब जानिए इसके मुख्य कारण और परिणाम क्या हुए।'],
  location: ['परीक्षा की दृष्टि से ये प्रमुख स्थल जरूर याद रखिए।'],
  date: ['अब महत्वपूर्ण तिथियाँ क्रम से ध्यान से सुनिए।'],
  exam_fact: ['ध्यान दीजिए! बीपीएससी परीक्षा में बार-बार पूछे जाने वाले महत्वपूर्ण तथ्य सुनिए।'],
  confused_fact: ['सावधान! यहाँ छात्र अक्सर गलती करते हैं — इस भ्रम को अभी साफ कर लीजिए।'],
  timeline: ['आइए अब इस अध्याय की प्रमुख घटनाओं का कालक्रम दोहराते हैं।'],
  personality: ['अब बिहार से जुड़े प्रमुख व्यक्तित्वों के बारे में जानिए।'],
  stat: ['परीक्षा के लिए ये प्रमाणित आधिकारिक आँकड़े जरूर याद रखिए।'],
  summary: ['चलिए अब पूरे अध्याय का सारांश संक्षेप में समझते हैं।'],
  revision: ['अंत में त्वरित रिवीजन के सबसे महत्वपूर्ण बिंदु सुनिए।'],
};

function pickLead(kind: LectureBlockKind, counter: number): string | undefined {
  const pool = TEACHER_LEADS[kind];
  if (!pool || pool.length === 0) return undefined;
  return pool[counter % pool.length];
}

export function makeSegId(sectionId: string, blockKey: string, lineIdx: number): string {
  return `${sectionId}::${blockKey}::${lineIdx}`;
}

/**
 * Builds the complete deterministic lecture playlist for an entire Bihar GS theory chapter.
 * Every segment ID matches the exact <SyncedSpeechText /> DOM spans for 100% live yellow sync.
 */
export function buildChapterLectureScript(chapter: BiharGsTheoryChapter): LectureSegment[] {
  const segments: LectureSegment[] = [];
  let subheadingCounter = 0;

  const pushLines = (
    sectionId: string,
    blockKey: string,
    text: string,
    blockKind: LectureBlockKind,
    options?: {
      firstLineLead?: string;
      pauseAfterMs?: number;
      pitch?: number;
    }
  ) => {
    const lines = splitIntoReadableLines(text);
    lines.forEach((raw, idx) => {
      const spoken = prepareSpokenHindi(raw);
      if (!spoken) return;
      segments.push({
        segId: makeSegId(sectionId, blockKey, idx),
        sectionId,
        blockKind,
        rawText: raw,
        spokenText: spoken,
        teacherIntro: idx === 0 ? options?.firstLineLead : undefined,
        pauseAfterMs: options?.pauseAfterMs ?? 320,
        pitch: options?.pitch ?? 1.0,
      });
    });
  };

  // 1. Overview
  pushLines('overview', 'overview', chapter.overview, 'overview', {
    firstLineLead: pickLead('overview', 0),
    pauseAfterMs: 360,
  });

  // 2. All Detailed Sections
  chapter.sections.forEach((sec, sIdx) => {
    // Section Title
    pushLines(sec.sectionId, 'title', sec.title, 'section_title', {
      firstLineLead: pickLead('section_title', sIdx),
      pauseAfterMs: 520,
      pitch: 1.03,
    });

    // Introduction
    pushLines(sec.sectionId, 'intro', sec.introduction, 'intro', {
      firstLineLead: pickLead('intro', 0),
      pauseAfterMs: 360,
    });

    // Detailed Explanation paragraphs & ### subheadings
    const paras = sec.detailedExplanation.split(/\n\n+/);
    paras.forEach((para, pIdx) => {
      const tr = para.trim();
      if (!tr) return;
      if (tr.startsWith('### ')) {
        pushLines(sec.sectionId, `p-${pIdx}`, tr.slice(4), 'subheading', {
          firstLineLead: pickLead('subheading', subheadingCounter++),
          pauseAfterMs: 460,
          pitch: 1.03,
        });
      } else {
        pushLines(sec.sectionId, `p-${pIdx}`, tr, 'body', { pauseAfterMs: 320 });
      }
    });

    // Historical / Conceptual Context
    if (sec.historicalOrConceptualContext) {
      pushLines(sec.sectionId, 'context', sec.historicalOrConceptualContext, 'context', {
        firstLineLead: pickLead('context', 0),
        pauseAfterMs: 360,
      });
    }

    // Causes & Consequences
    if (sec.causesAndConsequences) {
      pushLines(sec.sectionId, 'causes', sec.causesAndConsequences, 'causes', {
        firstLineLead: pickLead('causes', 0),
        pauseAfterMs: 360,
      });
    }

    // Key Locations
    if (sec.keyLocations && sec.keyLocations.length > 0) {
      sec.keyLocations.forEach((loc, i) => {
        pushLines(sec.sectionId, `loc-${i}`, loc, 'location', {
          firstLineLead: i === 0 ? pickLead('location', 0) : undefined,
          pauseAfterMs: 300,
        });
      });
    }

    // Important Dates
    if (sec.importantDates && sec.importantDates.length > 0) {
      sec.importantDates.forEach((d, i) => {
        pushLines(sec.sectionId, `date-${i}`, d, 'date', {
          firstLineLead: i === 0 ? pickLead('date', 0) : undefined,
          pauseAfterMs: 300,
        });
      });
    }

    // Exam Facts
    if (sec.examFacts && sec.examFacts.length > 0) {
      sec.examFacts.forEach((f, i) => {
        pushLines(sec.sectionId, `fact-${i}`, f, 'exam_fact', {
          firstLineLead: i === 0 ? pickLead('exam_fact', 0) : undefined,
          pauseAfterMs: 340,
          pitch: 1.02,
        });
      });
    }

    // Frequently Confused Facts
    if (sec.frequentlyConfusedFacts && sec.frequentlyConfusedFacts.length > 0) {
      sec.frequentlyConfusedFacts.forEach((f, i) => {
        pushLines(sec.sectionId, `conf-${i}`, f, 'confused_fact', {
          firstLineLead: i === 0 ? pickLead('confused_fact', 0) : undefined,
          pauseAfterMs: 360,
          pitch: 1.02,
        });
      });
    }
  });

  // 3. Timeline
  if (chapter.timeline && chapter.timeline.length > 0) {
    chapter.timeline.forEach((t, i) => {
      const combined = `${t.period} — ${t.event}: ${t.significance}`;
      pushLines('timeline', `tl-${i}`, combined, 'timeline', {
        firstLineLead: i === 0 ? pickLead('timeline', 0) : undefined,
        pauseAfterMs: 320,
      });
    });
  }

  // 4. Important Personalities
  if (chapter.importantPersonalities && chapter.importantPersonalities.length > 0) {
    chapter.importantPersonalities.forEach((p, i) => {
      const combined = `${p.name} (${p.role}): ${p.keyFacts}`;
      pushLines('personalities', `per-${i}`, combined, 'personality', {
        firstLineLead: i === 0 ? pickLead('personality', 0) : undefined,
        pauseAfterMs: 340,
      });
    });
  }

  // 5. Verified Statistics
  if (chapter.statistics && chapter.statistics.length > 0) {
    chapter.statistics.forEach((st, i) => {
      const combined = `${st.metric}: ${st.value} (${st.referenceYear})`;
      pushLines('stats', `st-${i}`, combined, 'stat', {
        firstLineLead: i === 0 ? pickLead('stat', 0) : undefined,
        pauseAfterMs: 320,
      });
    });
  }

  // 6. Chapter Summary & Quick Revision Notes
  if (chapter.chapterSummary) {
    pushLines('summary', 'sum', chapter.chapterSummary, 'summary', {
      firstLineLead: pickLead('summary', 0),
      pauseAfterMs: 360,
    });
  }
  if (chapter.quickRevisionNotes && chapter.quickRevisionNotes.length > 0) {
    chapter.quickRevisionNotes.forEach((n, i) => {
      pushLines('summary', `rev-${i}`, n, 'revision', {
        firstLineLead: i === 0 ? pickLead('revision', 0) : undefined,
        pauseAfterMs: 300,
      });
    });
  }

  return segments;
}

/**
 * Ranks available browser/OS voices so human-like Neural/Online Hindi voices
 * (Microsoft Swara/Madhur Natural, Google हिन्दी, Apple Lekha) always rank #1.
 */
export function rankHindiTeacherVoices(voices: SpeechSynthesisVoice[]): RankedVoice[] {
  const scored = voices.map((v) => {
    const name = v.name || '';
    const lang = (v.lang || '').toLowerCase();
    const isHindi = lang.startsWith('hi') || /hindi|हिन्दी/i.test(name);
    const isIndianEn = lang === 'en-in' || /india/i.test(name);
    const isNatural = /natural|neural|online|google\s*हिन्दी|swara|madhur/i.test(name);

    let score = 0;
    let tier: RankedVoice['tier'] = 'fallback';

    if (isHindi && /swara.*natural|madhur.*natural/i.test(name)) {
      score = 1000;
      tier = 'neural';
    } else if (isHindi && /google/i.test(name)) {
      score = 950;
      tier = 'neural';
    } else if (isHindi && isNatural) {
      score = 920;
      tier = 'neural';
    } else if (isHindi && /lekha|neel|swara|madhur/i.test(name)) {
      score = 860;
      tier = 'neural';
    } else if (isHindi) {
      score = 780;
      tier = 'standard';
    } else if (isIndianEn && isNatural) {
      score = 450;
      tier = 'fallback';
    } else if (isIndianEn) {
      score = 350;
      tier = 'fallback';
    } else {
      score = 50;
      tier = 'fallback';
    }

    // Prefer Swara / Madhur / Google slightly cleanly
    if (/madhur/i.test(name)) score += 10;
    if (/swara/i.test(name)) score += 8;

    const cleanName = name
      .replace(/Microsoft\s+/i, '')
      .replace(/\s+-\s+Hindi\s*\(India\)/i, '')
      .replace(/\s*\(Natural\)/i, '')
      .trim();

    const badge = tier === 'neural' ? ' ★ Natural' : isHindi ? ' (Hindi)' : ` (${v.lang})`;

    return {
      voice: v,
      label: `${cleanName}${badge}`,
      tier,
      isHindi,
      score,
    };
  });

  // Keep all Hindi voices + top Indian English fallbacks (never clutter dropdown with 60 irrelevant languages)
  const filtered = scored
    .filter((s) => s.score >= 300)
    .sort((a, b) => b.score - a.score);

  if (filtered.length > 0) {
    return filtered.map(({ voice, label, tier, isHindi }) => ({ voice, label, tier, isHindi }));
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(({ voice, label, tier, isHindi }) => ({ voice, label, tier, isHindi }));
}
