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
  smoothSpokenText: string; // Extra-flowing natural Indian Hindi without markdown stars, robotic dates, or English interruptions
  teacherIntro?: string;
  isMajorTransition: boolean;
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

// Exact spoken Indian Hindi words for 0–99 (used for natural years like 1914 -> "उन्नीस सौ चौदह")
const HINDI_0_99: readonly string[] = [
  'शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ',
  'दस', 'ग्यारह', 'बारह', 'तेरह', 'चौदह', 'पंद्रह', 'सोलह', 'सत्रह', 'अठारह', 'उन्नीस',
  'बीस', 'इक्कीस', 'बाईस', 'तेईस', 'चौबीस', 'पच्चीस', 'छब्बीस', 'सत्ताईस', 'अट्ठाईस', 'उनतीस',
  'तीस', 'इकतीस', 'बत्तीस', 'तैंतीस', 'चौंतीस', 'पैंतीस', 'छत्तीस', 'सैंतीस', 'अड़तीस', 'उनतालीस',
  'चालीस', 'इकतालीस', 'बयालीस', 'तैंतालीस', 'चवालीस', 'पैंतालीस', 'छियालीस', 'सैंतालीस', 'अड़तालीस', 'उनचास',
  'पचास', 'इक्यावन', 'बावन', 'तिरपन', 'चौवन', 'पचपन', 'छप्पन', 'सत्तावन', 'अट्ठावन', 'उनसठ',
  'साठ', 'इकसठ', 'बासठ', 'तिरसठ', 'चौंसठ', 'पैंसठ', 'छियासठ', 'सड़सठ', 'अड़सठ', 'उनहत्तर',
  'सत्तर', 'इकहत्तर', 'बहत्तर', 'तिहत्तर', 'चौहत्तर', 'पचहत्तर', 'छिहत्तर', 'सतहत्तर', 'अठहत्तर', 'उनासी',
  'अस्सी', 'इक्यासी', 'बयासी', 'तिरासी', 'चौरासी', 'पचासी', 'छियासी', 'सत्तासी', 'अट्ठासी', 'नवासी',
  'नब्बे', 'इक्यानवे', 'बानवे', 'तिरानवे', 'चौरानवे', 'पचानवे', 'छियानवे', 'सत्तानवे', 'अट्ठानवे', 'निन्यानवे',
];

/**
 * Converts a year or historical number into natural spoken Indian Hindi:
 * - 1914 -> "उन्नीस सौ चौदह" (NOT "एक हज़ार नौ सौ चौदह"!)
 * - 1857 -> "अठारह सौ सत्तावन"
 * - 1900 -> "उन्नीस सौ"
 * - 1905 -> "उन्नीस सौ पाँच"
 * - 2024 -> "दो हज़ार चौबीस"
 * - 2000 -> "दो हज़ार"
 * - 1000 -> "एक हज़ार"
 * - 2500 -> "दो हज़ार पाँच सौ"
 * - 544  -> "पाँच सौ चवालीस"
 */
export function numberToNaturalHindi(num: number): string {
  if (!Number.isInteger(num) || num < 0) return String(num);
  if (num < 100) return HINDI_0_99[num];

  // 100..999 (e.g. 544 -> "पाँच सौ चवालीस", 322 -> "तीन सौ बाईस", 600 -> "छह सौ")
  if (num < 1000) {
    const h = Math.floor(num / 100);
    const rem = num % 100;
    return rem === 0 ? `${HINDI_0_99[h]} सौ` : `${HINDI_0_99[h]} सौ ${HINDI_0_99[rem]}`;
  }

  // 1000..1099 (e.g. 1000 -> "एक हज़ार", 1025 -> "एक हज़ार पच्चीस")
  if (num < 1100) {
    const rem = num % 100;
    return rem === 0 ? 'एक हज़ार' : `एक हज़ार ${HINDI_0_99[rem]}`;
  }

  // 1100..1999 (Natural Indian Hindi century-style: 1914 -> "उन्नीस सौ चौदह", 1857 -> "अठारह सौ सत्तावन")
  if (num <= 1999) {
    const centuries = Math.floor(num / 100); // 11..19
    const rem = num % 100;
    return rem === 0
      ? `${HINDI_0_99[centuries]} सौ`
      : `${HINDI_0_99[centuries]} सौ ${HINDI_0_99[rem]}`;
  }

  // 2000..2099 (Modern years: 2024 -> "दो हज़ार चौबीस", 2000 -> "दो हज़ार")
  if (num <= 2099) {
    const rem = num % 100;
    return rem === 0 ? 'दो हज़ार' : `दो हज़ार ${HINDI_0_99[rem]}`;
  }

  // 2100..9999 (e.g. 2500 -> "दो हज़ार पाँच सौ")
  if (num <= 9999) {
    const th = Math.floor(num / 1000);
    const rem = num % 1000;
    if (rem === 0) return `${HINDI_0_99[th]} हज़ार`;
    return `${HINDI_0_99[th]} हज़ार ${numberToNaturalHindi(rem)}`;
  }

  return String(num);
}

/**
 * Converts Devanagari digits (०-९) to ASCII digits (0-9) for consistent normalization.
 */
function devanagariDigitsToAscii(text: string): string {
  return text.replace(/[\u0966-\u096F]/g, (ch) => String(ch.charCodeAt(0) - 0x0966));
}

/**
 * Normalizes years, historical date ranges, BCE/CE years, and common numbers
 * into fluent spoken Indian Hindi so the AI NEVER reads "1914" as "एक हज़ार नौ सौ चौदह".
 */
export function normalizeHindiYearsAndNumbers(input: string): string {
  let s = devanagariDigitsToAscii(input);

  // 1. Year/number ranges first: e.g., "1914-1918", "1914–18", "2024-25", "544–492", "2500–1300"
  s = s.replace(
    /(?<![\d.,])(\d{3,4})\s*[–—-]\s*(\d{2,4})(?![\d.,])/g,
    (_m, aStr: string, bStr: string) => {
      const a = Number(aStr);
      const b = Number(bStr);
      if (a >= 100 && a <= 3000 && b >= 1 && b <= 3000) {
        return `${numberToNaturalHindi(a)} से ${numberToNaturalHindi(b)}`;
      }
      return `${aStr} से ${bStr}`;
    }
  );

  // 2. Standalone 4-digit years / numbers (1000–2999) without commas or decimals:
  //    1914 -> "उन्नीस सौ चौदह", 1857 -> "अठारह सौ सत्तावन", 2024 -> "दो हज़ार चौबीस"
  s = s.replace(/(?<![\d.,])(1\d{3}|2\d{3})(?![\d.,])/g, (_m, yStr: string) => {
    const y = Number(yStr);
    if (y >= 1000 && y <= 2999) {
      return numberToNaturalHindi(y);
    }
    return yStr;
  });

  // 3. Historical 3-digit years explicitly paired with BCE/CE markers ("544 ईसा पूर्व", "499 ईस्वी")
  s = s.replace(
    /(?<![\d.,])([1-9]\d{2})(?=\s*(?:ईसा पूर्व|ईस्वी|ई\.पू\.|ई\.|सदी|शताब्दी))/g,
    (_m, nStr: string) => numberToNaturalHindi(Number(nStr))
  );

  // 4. Short 1–2 digit day numbers before Hindi/English month names ("15 अगस्त", "22 मार्च", "10 अप्रैल")
  s = s.replace(
    /(?<![\d.,])([1-3]?\d)(?=\s+(?:जनवरी|फरवरी|फ़रवरी|मार्च|अप्रैल|मई|जून|जुलाई|अगस्त|सितंबर|सितम्बर|अक्टूबर|अक्तूबर|नवंबर|नवम्बर|दिसंबर|दिसम्बर))/g,
    (_m, dStr: string) => {
      const d = Number(dStr);
      return d >= 1 && d <= 31 ? numberToNaturalHindi(d) : dStr;
    }
  );

  // 5. Decimals like "4.0" or "7.84" -> "चार दशमलव शून्य" / "सात दशमलव आठ चार"
  s = s.replace(/(?<![\d.])(\d{1,2})\.(\d{1,2})(?![\d.])/g, (_m, whole: string, frac: string) => {
    const w = Number(whole);
    const wWord = w <= 99 ? HINDI_0_99[w] : whole;
    if (frac === '0') return wWord; // e.g., "TRE 4.0" -> "टीआरई चार" (natural spoken Hindi!)
    const fWords = frac
      .split('')
      .map((d) => HINDI_0_99[Number(d)] || d)
      .join(' ');
    return `${wWord} दशमलव ${fWords}`;
  });

  // 6. Roman numerals immediately after Hindi words ("कुमारगुप्त I" -> "कुमारगुप्त प्रथम")
  s = s
    .replace(/([\u0900-\u097F])\s+I(?=$|[\s,।.;:?!)\]])/g, '$1 प्रथम')
    .replace(/([\u0900-\u097F])\s+II(?=$|[\s,।.;:?!)\]])/g, '$1 द्वितीय')
    .replace(/([\u0900-\u097F])\s+III(?=$|[\s,।.;:?!)\]])/g, '$1 तृतीय')
    .replace(/([\u0900-\u097F])\s+IV(?=$|[\s,।.;:?!)\]])/g, '$1 चतुर्थ');

  return s;
}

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
 * Cleans ALL markdown symbols (** / * / # / _ / ` / ~ / ^ / | / < / > / emojis),
 * converts years & ranges into natural spoken Indian Hindi (1914 -> "उन्नीस सौ चौदह"),
 * and removes bracketed English glosses in smoothHindi mode so the teacher sounds 100% human.
 */
export function prepareSpokenHindi(raw: string, smoothHindi = true): string {
  if (!raw) return '';

  // Step 1: Strip ALL markdown & formatting tokens unconditionally (NEVER allow "*" or "**" to survive!)
  let s = raw
    .replace(/^#{1,6}\s*/gm, '')
    .replace(/^\s*[-•▪▸◦*]+\s+/gm, '')
    .replace(/^\s*\d{1,2}\.\s+/, '')
    .replace(/\*+/g, '') // Strips matched AND unmatched **, *, *** completely!
    .replace(/_{2,}/g, '')
    .replace(/`+/g, '')
    .replace(/\$([^$]+)\$/g, '$1')
    .replace(/[#~^\\<>▪▸◦•★☆✓✅⚠️💡🎧📌🔹🔸]/g, ' ');

  // Step 2: In Smooth Flow mode, strip redundant purely-English parenthetical glosses after Hindi words
  // e.g., "स्थायी बंदोबस्त (Permanent Settlement)" -> "स्थायी बंदोबस्त"
  // Keep numeric/year parentheses like "(1917)" or "(544-492 ई.पू.)" intact!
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

  // Step 3: Abbreviations & units
  s = s
    .replace(/ई\.पू\./g, 'ईसा पूर्व')
    .replace(/ई\./g, 'ईस्वी')
    .replace(/डॉ\./g, 'डॉक्टर ')
    .replace(/प्रो\./g, 'प्रोफेसर ')
    .replace(/पं\./g, 'पंडित ')
    .replace(/लग\./g, 'लगभग ')
    .replace(/कि\.मी\.|वर्ग किमी\.?|km²/gi, (m) =>
      m.includes('वर्ग') || m.includes('²') ? 'वर्ग किलोमीटर' : 'किलोमीटर'
    )
    .replace(/sq\.?\s*km/gi, 'वर्ग किलोमीटर')
    .replace(/°\s*C\b/g, ' डिग्री सेल्सियस')
    .replace(/₹\s*/g, 'रुपये ')
    .replace(/%/g, ' प्रतिशत')
    .replace(/\s*&\s*/g, ' और ')
    .replace(/\s*\+\s*/g, ' और ')
    .replace(/\s*×\s*/g, ' गुणा ')
    .replace(/\s*→\s*/g, ' से ')
    .replace(/\s*↔\s*/g, ' और ');

  // Step 4: Convert years (1914 -> "उन्नीस सौ चौदह"), ranges (544-492 -> "पाँच सौ चवालीस से चार सौ बानवे"),
  // decimals, and Roman numerals BEFORE stripping punctuation!
  s = normalizeHindiYearsAndNumbers(s);

  // Step 5: Smooth punctuation & remove any remaining stray symbols
  s = s
    .replace(/\s*:\s*/g, ', ')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s*\|\s*/g, ', ')
    .replace(/\s*\/\s*/g, ' या ')
    .replace(/[()[\]{}"'“”‘’*#_~^\\<>]/g, ' ')
    .replace(/\s*,\s*,+/g, ', ')
    .replace(/\s+([,।?!.])/g, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return s;
}

// Expressive, warm Indian Male BPSC Professor conversational lead-ins
const MALE_TEACHER_LEADS: Partial<Record<LectureBlockKind, string[]>> = {
  overview: ['नमस्कार दोस्तों! आइए आज बड़े आसान और स्पष्ट तरीके से इस अध्याय को समझते हैं।'],
  section_title: [
    'तो चलिए दोस्तों, अब अगला महत्वपूर्ण खंड ध्यान से समझते हैं,',
    'अब आइए विस्तार से बात करते हैं अगले अहम विषय पर,',
    'ध्यान दीजिए विद्यार्थियों, अब हमारा अगला मुख्य टॉपिक है,',
  ],
  intro: ['सबसे पहले इसकी मूल बात आराम से समझिए।'],
  subheading: [
    'अब यहाँ एक बहुत ज़रूरी बात समझिए,',
    'आगे बढ़ते हैं अगले मुख्य बिंदु पर,',
    'इस हिस्से को खास तौर पर ध्यान से सुनिए,',
  ],
  context: ['इसके पीछे की कहानी और मुख्य अवधारणा को ऐसे समझिए।'],
  causes: ['आखिर ऐसा हुआ क्यों, और इसके परिणाम क्या निकले? आइए जानते हैं।'],
  location: ['परीक्षा की दृष्टि से ये प्रमुख स्थान ज़रूर याद रखिएगा।'],
  date: ['अब ये महत्वपूर्ण तिथियाँ क्रम से ध्यान में बैठा लीजिए।'],
  exam_fact: ['दोस्तों, इस हिस्से पर पूरा ध्यान दीजिए, बीपीएससी में यहीं से सीधा सवाल बनता है!'],
  confused_fact: ['रुकिए! यहाँ बहुत से विद्यार्थी परीक्षा में गलती कर बैठते हैं, आइए इस भ्रम को अभी साफ कर लेते हैं।'],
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
        rawText: raw.replace(/\*+/g, ''),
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
            firstLineLead: ri === 0 ? `${pickLead('table', 0)} ${prepareSpokenHindi(tb.title, true)}।` : undefined,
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
  if (/google\s*हिन्दी/i.test(name) && !/male|पुरुष/i.test(name)) return 'female';
  return 'unknown';
}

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
