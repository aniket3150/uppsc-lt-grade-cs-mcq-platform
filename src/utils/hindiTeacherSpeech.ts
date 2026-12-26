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
  | 'table'
  | 'timeline'
  | 'personality'
  | 'stat'
  | 'summary'
  | 'revision';

export type VoiceGenderPref = 'male' | 'female' | 'all';

export interface LectureSegment {
  segId: string;
  sectionId: string; // 'overview' | 'gs01-sec01' | ... | 'timeline' | 'personalities' | 'stats' | 'summary'
  blockKind: LectureBlockKind;
  rawText: string;
  spokenText: string;
  smoothSpokenText: string; // Extra-flowing Hindi speech without jarring parenthetical English interruptions
  teacherIntro?: string;
  isMajorTransition: boolean; // True only at section/subheading starts (normal lines flow seamlessly with 0ms gap!)
  pitch: number;
}

export interface RankedVoice {
  voice: SpeechSynthesisVoice;
  label: string;
  tier: 'neural' | 'standard' | 'fallback';
  gender: 'male' | 'female' | 'unknown';
  isHindi: boolean;
}

const ABBREV_PLACEHOLDER = '\uE000';

/**
 * Splits a Hindi/Hinglish text block into crisp, natural single-sentence / single-line segments
 * so yellow highlighting stays tightly synchronized with the teacher's voice line-by-line
 * while maintaining seamless continuous speech flow.
 */
export function splitIntoReadableLines(text: string): string[] {
  if (!text || !text.trim()) return [];

  const rawLines = text
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const result: string[] = [];

  for (const line of rawLines) {
    let protectedLine = line
      .replace(/(\d)\.(\d)/g, `$1${ABBREV_PLACEHOLDER}$2`)
      .replace(/(^|\s)(\d{1,2})\.\s/g, `$1$2${ABBREV_PLACEHOLDER} `)
      .replace(
        /(ई\.पू\.|ई\.|डॉ\.|प्रो\.|पं\.|श्री\.|मो\.|सं\.|उदा\.|लग\.|अनु\.|कि\.मी\.|वर्ग किमी\.|मि\.|सेमी\.|B\.C\.E\.|B\.C\.|A\.D\.|C\.E\.|Dr\.|Prof\.|Mr\.|Mrs\.|St\.|No\.|Vol\.|Art\.|Sec\.|vs\.|etc\.|i\.e\.|e\.g\.|U\.P\.|W\.B\.|M\.P\.|J\.P\.|B\.P\.|K\.K\.|A\.N\.|R\.K\.|C\.R\.|F\.G\.|W\.G\.|G\.T\.|N\.H\.|S\.C\.|S\.T\.)/g,
        (m) => m.replace(/\./g, ABBREV_PLACEHOLDER)
      )
      .replace(/\b([A-Z])\.\s*/g, `$1${ABBREV_PLACEHOLDER} `);

    const parts = protectedLine
      .split(/(?<=[।?!])\s+|(?<=\.)\s+(?=[A-Z\u0900-\u097F*])/u)
      .map((p) => p.replaceAll(ABBREV_PLACEHOLDER, '.').trim())
      .filter(Boolean);

    for (const part of parts) {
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
    const offset = Math.floor(maxLen * 0.55);
    const searchWindow = remaining.slice(offset, Math.min(remaining.length, maxLen + 25));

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
 * Cleans markdown, technical symbols, and (in smoothHindi mode) redundant English bracket
 * glosses after Hindi phrases so the male professor speaks in effortless, unbroken Hindi flow.
 */
export function prepareSpokenHindi(raw: string, smoothHindi = true): string {
  if (!raw) return '';

  let s = raw
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^[-•*]\s+/gm, '')
    .replace(/^\d{1,2}\.\s+/, '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\$([^$]+)\$/g, '$1');

  // In Smooth Flow mode, remove purely English translation glosses in parentheses right after Hindi words
  // e.g., "स्थायी बंदोबस्त (Permanent Settlement)" -> "स्थायी बंदोबस्त" (eliminates jarring Hindi-to-English TTS hiccups!)
  // Keep numeric/year/acronym parentheses like "(1917)", "(BPSC)", "(243)" intact!
  if (smoothHindi) {
    s = s
      .replace(/([\u0900-\u097F])\s*\([A-Za-z][A-Za-z\s,&\-/'’]{3,}\)/g, '$1')
      .replace(/\bBPSC\b/g, 'बीपीएससी')
      .replace(/\bTRE\b/g, 'टीआरई')
      .replace(/\bAEDO\b/g, 'एईडीओ')
      .replace(/\bSTET\b/g, 'एसटीईटी')
      .replace(/\bUNESCO\b/g, 'यूनेस्को')
      .replace(/\bSCERT\b/g, 'एससीईआरटी')
      .replace(/\bNCERT\b/g, 'एनसीईआरटी')
      .replace(/\bGSDP\b/g, 'जीएसडीपी')
      .replace(/\bGDP\b/g, 'जीडीपी')
      .replace(/\bISFR\b/g, 'आईएसएफआर')
      .replace(/\bNITI\b/g, 'नीति')
      .replace(/\bRBI\b/g, 'आरबीआई')
      .replace(/\bASI\b/g, 'एएसआई')
      .replace(/\bGI\b/g, 'जीआई')
      .replace(/\bNH-?(\d+)/g, 'राष्ट्रीय राजमार्ग $1')
      .replace(/\bB\.?C\.?E\.?\b/g, 'ईसा पूर्व')
      .replace(/\bB\.?C\.?\b/g, 'ईसा पूर्व')
      .replace(/\bA\.?D\.?\b/g, 'ईस्वी')
      .replace(/\bC\.?E\.?\b/g, 'ईस्वी');
  }

  s = s
    .replace(/ई\.पू\./g, 'ईसा पूर्व')
    .replace(/ई\./g, 'ईस्वी')
    .replace(/डॉ\./g, 'डॉक्टर ')
    .replace(/प्रो\./g, 'प्रोफेसर ')
    .replace(/पं\./g, 'पंडित ')
    .replace(/लग\./g, 'लगभग ')
    .replace(/कि\.मी\.|वर्ग किमी/g, (m) => (m.includes('वर्ग') ? 'वर्ग किलोमीटर' : 'किलोमीटर'))
    .replace(/sq\.?\s*km/gi, 'वर्ग किलोमीटर')
    .replace(/₹\s*/g, 'रुपये ')
    .replace(/~+/g, 'लगभग ')
    .replace(/%/g, ' प्रतिशत')
    .replace(/\s*→\s*/g, ' से ')
    .replace(/\s*↔\s*/g, ' और ')
    .replace(/(\d{2,4})\s*[–-]\s*(\d{2,4})/g, '$1 से $2')
    .replace(/\s*:\s*/g, ', ')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s*\|\s*/g, ', ')
    .replace(/\s*\/\s*/g, ' या ')
    .replace(/[()[\]]/g, ' ')
    .replace(/\s*,\s*,+/g, ', ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return s;
}

// Expressive, warm Indian Male BPSC Professor conversational lead-ins
const MALE_TEACHER_LEADS: Partial<Record<LectureBlockKind, string[]>> = {
  overview: ['नमस्कार दोस्तों! आइए आज बड़े आसान और स्पष्ट तरीके से इस अध्याय को समझते हैं।'],
  section_title: [
    'तो चलिए दोस्तों, अब अगला महत्वपूर्ण खंड ध्यान से समझते हैं —',
    'अब आइए विस्तार से बात करते हैं अगले अहम विषय पर —',
    'ध्यान दीजिए विद्यार्थियों, अब हमारा अगला मुख्य टॉपिक है —',
  ],
  intro: ['सबसे पहले इसकी मूल बात आराम से समझिए।'],
  subheading: [
    'अब यहाँ एक बहुत ज़रूरी बात समझिए —',
    'आगे बढ़ते हैं अगले मुख्य बिंदु पर —',
    'इस हिस्से को खास तौर पर ध्यान से सुनिए —',
  ],
  context: ['इसके पीछे की कहानी और मुख्य अवधारणा को ऐसे समझिए।'],
  causes: ['आखिर ऐसा हुआ क्यों, और इसके परिणाम क्या निकले? आइए जानते हैं।'],
  location: ['परीक्षा की दृष्टि से ये प्रमुख स्थान ज़रूर याद रखिएगा।'],
  date: ['अब ये महत्वपूर्ण तिथियाँ क्रम से ध्यान में बैठा लीजिए।'],
  exam_fact: ['दोस्तों, इस हिस्से पर पूरा ध्यान दीजिए — बीपीएससी में यहीं से सीधा सवाल बनता है!'],
  confused_fact: ['रुकिए! यहाँ बहुत से विद्यार्थी परीक्षा में गलती कर बैठते हैं — आइए इस भ्रम को अभी साफ कर लेते हैं।'],
  table: ['अब आइए इस तुलनात्मक तालिका को क्रम से समझते हैं ताकि अंतर बिल्कुल स्पष्ट हो जाए।'],
  timeline: ['चलिए अब इस अध्याय की प्रमुख घटनाओं का कालक्रम एक साथ दोहराते हैं।'],
  personality: ['अब बिहार के प्रमुख व्यक्तित्वों के योगदान को समझते हैं।'],
  stat: ['अब परीक्षा के लिए सबसे ज़रूरी प्रमाणित आँकड़े ध्यान से सुनिए।'],
  summary: ['शाबाश! चलिए अब पूरे अध्याय का सारांश संक्षेप में दोहरा लेते हैं।'],
  revision: ['अंत में तेज़ रिवीजन के सबसे महत्वपूर्ण बिंदु सुनिए।'],
};

function pickLead(kind: LectureBlockKind, counter: number): string | undefined {
  const pool = MALE_TEACHER_LEADS[kind];
  if (!pool || pool.length === 0) return undefined;
  return pool[counter % pool.length];
}

export function makeSegId(sectionId: string, blockKey: string, lineIdx: number): string {
  return `${sectionId}::${blockKey}::${lineIdx}`;
}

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
      isMajorTransition?: boolean;
      pitch?: number;
    }
  ) => {
    const lines = splitIntoReadableLines(text);
    lines.forEach((raw, idx) => {
      const spokenText = prepareSpokenHindi(raw, false);
      const smoothSpokenText = prepareSpokenHindi(raw, true);
      if (!spokenText) return;
      segments.push({
        segId: makeSegId(sectionId, blockKey, idx),
        sectionId,
        blockKind,
        rawText: raw,
        spokenText,
        smoothSpokenText: smoothSpokenText || spokenText,
        teacherIntro: idx === 0 ? options?.firstLineLead : undefined,
        isMajorTransition: Boolean(idx === 0 && options?.isMajorTransition),
        pitch: options?.pitch ?? 0.96,
      });
    });
  };

  // 1. Overview
  pushLines('overview', 'overview', chapter.overview, 'overview', {
    firstLineLead: pickLead('overview', 0),
    isMajorTransition: true,
  });

  // 2. All Detailed Sections
  chapter.sections.forEach((sec, sIdx) => {
    pushLines(sec.sectionId, 'title', sec.title, 'section_title', {
      firstLineLead: pickLead('section_title', sIdx),
      isMajorTransition: true,
      pitch: 0.99,
    });

    pushLines(sec.sectionId, 'intro', sec.introduction, 'intro', {
      firstLineLead: pickLead('intro', 0),
    });

    const paras = sec.detailedExplanation.split(/\n\n+/);
    paras.forEach((para, pIdx) => {
      const tr = para.trim();
      if (!tr) return;
      if (tr.startsWith('### ')) {
        pushLines(sec.sectionId, `p-${pIdx}`, tr.slice(4), 'subheading', {
          firstLineLead: pickLead('subheading', subheadingCounter++),
          isMajorTransition: true,
          pitch: 0.99,
        });
      } else {
        pushLines(sec.sectionId, `p-${pIdx}`, tr, 'body');
      }
    });

    if (sec.historicalOrConceptualContext) {
      pushLines(sec.sectionId, 'context', sec.historicalOrConceptualContext, 'context', {
        firstLineLead: pickLead('context', 0),
        isMajorTransition: true,
      });
    }

    if (sec.causesAndConsequences) {
      pushLines(sec.sectionId, 'causes', sec.causesAndConsequences, 'causes', {
        firstLineLead: pickLead('causes', 0),
        isMajorTransition: true,
      });
    }

    if (sec.keyLocations && sec.keyLocations.length > 0) {
      sec.keyLocations.forEach((loc, i) => {
        pushLines(sec.sectionId, `loc-${i}`, loc, 'location', {
          firstLineLead: i === 0 ? pickLead('location', 0) : undefined,
          isMajorTransition: i === 0,
        });
      });
    }

    if (sec.importantDates && sec.importantDates.length > 0) {
      sec.importantDates.forEach((d, i) => {
        pushLines(sec.sectionId, `date-${i}`, d, 'date', {
          firstLineLead: i === 0 ? pickLead('date', 0) : undefined,
          isMajorTransition: i === 0,
        });
      });
    }

    if (sec.tables && sec.tables.length > 0) {
      sec.tables.forEach((tb, tIdx) => {
        tb.rows.forEach((row, ri) => {
          const pairs = row
            .map((cell, ci) => {
              const header = tb.headers[ci] ? `${tb.headers[ci]} ` : '';
              return ci === 0 ? cell : `${header}${cell}`;
            })
            .filter(Boolean)
            .join(', ');
          if (!pairs.trim()) return;
          pushLines(sec.sectionId, `tb-${tIdx}-r-${ri}`, pairs, 'table', {
            firstLineLead: ri === 0 ? `${pickLead('table', 0)} ${tb.title}।` : undefined,
            isMajorTransition: ri === 0,
            pitch: 0.96,
          });
        });
      });
    }

    if (sec.examFacts && sec.examFacts.length > 0) {
      sec.examFacts.forEach((f, i) => {
        pushLines(sec.sectionId, `fact-${i}`, f, 'exam_fact', {
          firstLineLead: i === 0 ? pickLead('exam_fact', 0) : undefined,
          isMajorTransition: i === 0,
          pitch: 0.98,
        });
      });
    }

    if (sec.frequentlyConfusedFacts && sec.frequentlyConfusedFacts.length > 0) {
      sec.frequentlyConfusedFacts.forEach((f, i) => {
        pushLines(sec.sectionId, `conf-${i}`, f, 'confused_fact', {
          firstLineLead: i === 0 ? pickLead('confused_fact', 0) : undefined,
          isMajorTransition: i === 0,
          pitch: 0.98,
        });
      });
    }
  });

  // 3. Timeline
  if (chapter.timeline && chapter.timeline.length > 0) {
    chapter.timeline.forEach((t, i) => {
      const combined = `${t.period} में ${t.event}, ${t.significance}`;
      pushLines('timeline', `tl-${i}`, combined, 'timeline', {
        firstLineLead: i === 0 ? pickLead('timeline', 0) : undefined,
        isMajorTransition: i === 0,
      });
    });
  }

  // 4. Important Personalities
  if (chapter.importantPersonalities && chapter.importantPersonalities.length > 0) {
    chapter.importantPersonalities.forEach((p, i) => {
      const combined = `${p.name}, ${p.role}, ${p.keyFacts}`;
      pushLines('personalities', `per-${i}`, combined, 'personality', {
        firstLineLead: i === 0 ? pickLead('personality', 0) : undefined,
        isMajorTransition: i === 0,
      });
    });
  }

  // 5. Verified Statistics
  if (chapter.statistics && chapter.statistics.length > 0) {
    chapter.statistics.forEach((st, i) => {
      const combined = `${st.metric} का मान ${st.value} है, संदर्भ वर्ष ${st.referenceYear}`;
      pushLines('stats', `st-${i}`, combined, 'stat', {
        firstLineLead: i === 0 ? pickLead('stat', 0) : undefined,
        isMajorTransition: i === 0,
      });
    });
  }

  // 6. Chapter Summary & Quick Revision Notes
  if (chapter.chapterSummary) {
    pushLines('summary', 'sum', chapter.chapterSummary, 'summary', {
      firstLineLead: pickLead('summary', 0),
      isMajorTransition: true,
    });
  }
  if (chapter.quickRevisionNotes && chapter.quickRevisionNotes.length > 0) {
    chapter.quickRevisionNotes.forEach((n, i) => {
      pushLines('summary', `rev-${i}`, n, 'revision', {
        firstLineLead: i === 0 ? pickLead('revision', 0) : undefined,
        isMajorTransition: i === 0,
      });
    });
  }

  return segments;
}

const MALE_VOICE_RE = /\b(madhur|hemant|prabhat|neel|rishi|ravi|arvind|shubh|amol|male|man|hindi.*male|hi-in-.*-b|hi-in-.*-c|david|mark|daniel|guy)\b/i;
const FEMALE_VOICE_RE = /\b(swara|kalpana|lekha|heera|neerja|veena|aditi|kavya|female|woman|zira|samantha)\b/i;

function detectVoiceGender(v: SpeechSynthesisVoice): 'male' | 'female' | 'unknown' {
  const name = v.name || '';
  if (MALE_VOICE_RE.test(name)) return 'male';
  if (FEMALE_VOICE_RE.test(name)) return 'female';
  // Chrome's default "Google हिन्दी" without gender label is female
  if (/google\s*हिन्दी/i.test(name) && !/male|पुरुष/i.test(name)) return 'female';
  return 'unknown';
}

/**
 * Ranks available browser/OS voices with strict MALE Hindi Neural preference by default:
 * 1. Microsoft Madhur Online (Natural) - Hindi (India) [True Human Male Neural!]
 * 2. Any Natural/Neural Male Hindi voice
 * 3. Microsoft Hemant / Apple Neel (Standard Male Hindi)
 * 4. Google हिन्दी / Swara (kept strictly ahead of English-only voices so Devanagari is ALWAYS pronounced accurately!)
 * 5. Indian English Male (Prabhat / Rishi / Ravi) only if zero Hindi voices exist.
 */
export function rankHindiTeacherVoices(
  voices: SpeechSynthesisVoice[],
  genderPref: VoiceGenderPref = 'male'
): RankedVoice[] {
  const scored = voices.map((v) => {
    const name = v.name || '';
    const lang = (v.lang || '').toLowerCase();
    const isHindi = lang.startsWith('hi') || /hindi|हिन्दी/i.test(name);
    const isIndianEn = lang === 'en-in' || /india/i.test(name);
    const isNatural = /natural|neural|online|google\s*हिन्दी|madhur|swara/i.test(name);
    const gender = detectVoiceGender(v);

    let score = 0;
    let tier: RankedVoice['tier'] = 'fallback';

    if (isHindi && /madhur.*natural|madhur.*online/i.test(name)) {
      score = 1200;
      tier = 'neural';
    } else if (isHindi && isNatural && gender === 'male') {
      score = 1150;
      tier = 'neural';
    } else if (isHindi && gender === 'male') {
      score = 1040;
      tier = 'standard';
    } else if (isHindi && /swara.*natural|swara.*online/i.test(name)) {
      score = 960;
      tier = 'neural';
    } else if (isHindi && /google/i.test(name)) {
      score = 940;
      tier = 'neural';
    } else if (isHindi && isNatural) {
      score = 910;
      tier = 'neural';
    } else if (isHindi) {
      score = 820;
      tier = 'standard';
    } else if (isIndianEn && isNatural && gender === 'male') {
      score = 520;
      tier = 'fallback';
    } else if (isIndianEn && gender === 'male') {
      score = 430;
      tier = 'fallback';
    } else if (isIndianEn) {
      score = 350;
      tier = 'fallback';
    } else {
      score = 40;
      tier = 'fallback';
    }

    // Apply gender preference boost cleanly while NEVER putting an English-only voice ahead of a true Hindi voice!
    if (isHindi) {
      if (genderPref === 'male' && gender === 'male') score += 200;
      if (genderPref === 'female' && gender === 'female') score += 250;
    }

    const cleanName = name
      .replace(/Microsoft\s+/i, '')
      .replace(/\s+-\s+Hindi\s*\(India\)/i, '')
      .replace(/\s*\(Natural\)/i, '')
      .trim();

    const genderTag = gender === 'male' ? 'Male' : gender === 'female' ? 'Female' : '';
    const tierTag = tier === 'neural' ? '★ Natural' : isHindi ? 'Hindi' : v.lang;
    const label = `${cleanName} (${[genderTag, tierTag].filter(Boolean).join(' · ')})`;

    return {
      voice: v,
      label,
      tier,
      gender,
      isHindi,
      score,
    };
  });

  const relevant = scored.filter((s) => s.score >= 300).sort((a, b) => b.score - a.score);
  const chosen = relevant.length > 0 ? relevant : scored.sort((a, b) => b.score - a.score).slice(0, 6);

  return chosen.map(({ voice, label, tier, gender, isHindi }) => ({
    voice,
    label,
    tier,
    gender,
    isHindi,
  }));
}
