import fs from 'node:fs';
import path from 'node:path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';
import { CHAPTERS_MANIFEST } from './chapters-manifest.mjs';
import { convertApsDvToUnicode } from './aps-dv-to-unicode.mjs';
import { convertSymbolText } from './symbol-to-unicode.mjs';

const PDF_PATH = path.resolve('public/source-book.pdf');
const OUT_DIR = path.resolve('public/data');
const CH_DIR = path.join(OUT_DIR, 'chapters');

const SUBSCRIPT_MAP = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎',
  'a': 'ₐ', 'e': 'ₑ', 'i': 'ᵢ', 'j': 'ⱼ', 'k': 'ₖ',
  'm': 'ₘ', 'n': 'ₙ', 'o': 'ₒ', 'p': 'ₚ', 'r': 'ᵣ',
  's': 'ₛ', 't': 'ₜ', 'u': 'ᵤ', 'v': 'ᵥ', 'x': 'ₓ',
};

const SUPERSCRIPT_MAP = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  'n': 'ⁿ', 'i': 'ⁱ', 'k': 'ᵏ', 'x': 'ˣ',
};

function toSubscript(str) {
  let out = '';
  for (const ch of str) {
    if (SUBSCRIPT_MAP[ch]) out += SUBSCRIPT_MAP[ch];
    else return str; // don't partially convert
  }
  return out;
}

function toSuperscript(str) {
  let out = '';
  for (const ch of str) {
    if (SUPERSCRIPT_MAP[ch]) out += SUPERSCRIPT_MAP[ch];
    else return str;
  }
  return out;
}

function multiplyMatrix(m1, m2) {
  return [
    m1[0] * m2[0] + m1[2] * m2[1],
    m1[1] * m2[0] + m1[3] * m2[1],
    m1[0] * m2[2] + m1[2] * m2[3],
    m1[1] * m2[2] + m1[3] * m2[3],
    m1[0] * m2[4] + m1[2] * m2[5] + m1[4],
    m1[1] * m2[4] + m1[3] * m2[5] + m1[5],
  ];
}

// Extract bounding boxes of all painted images on a PDF page
function extractImageBoxes(opList) {
  const stack = [];
  let ctm = [1, 0, 0, 1, 0, 0];
  const boxes = [];
  for (let i = 0; i < opList.fnArray.length; i++) {
    const fn = opList.fnArray[i];
    const args = opList.argsArray[i];
    if (fn === pdfjsLib.OPS.save) {
      stack.push(ctm.slice());
    } else if (fn === pdfjsLib.OPS.restore) {
      if (stack.length > 0) ctm = stack.pop();
    } else if (fn === pdfjsLib.OPS.transform) {
      ctm = multiplyMatrix(ctm, args);
    } else if (
      fn === pdfjsLib.OPS.paintImageXObject ||
      fn === pdfjsLib.OPS.paintInlineImageXObject ||
      fn === pdfjsLib.OPS.paintImageMaskXObject
    ) {
      const w = Math.hypot(ctm[0], ctm[1]);
      const h = Math.hypot(ctm[2], ctm[3]);
      const x = ctm[4];
      const y = ctm[5];
      // Filter out tiny 1px decorative rules/watermarks
      if (w >= 18 && h >= 14) {
        boxes.push({
          x: Math.round(x),
          y: Math.round(y),
          w: Math.round(w),
          h: Math.round(h),
          col: x + w / 2 < 306 ? 0 : 1,
        });
      }
    }
  }
  return boxes;
}

function classifyFont(fontName) {
  const isHindi = /APS-DV|DV-TT|Kruti|Chanakya|Shree/i.test(fontName);
  const isSymbol = /Symbol|MTExtra|Wingdings|Euclid/i.test(fontName);
  const isBold = /Bold/i.test(fontName);
  const isWatermark = /Calibri-Bold/i.test(fontName);
  return { isHindi, isSymbol, isBold, isWatermark };
}

function cleanEnglishPunct(str) {
  return str
    .replace(/\uF0B7/g, '•')
    .replace(//g, '•')
    .replace(/„/g, '"')
    .replace(/‟/g, '"')
    .replace(/\u00A0/g, ' ')
    .replace(/\u200B/g, '');
}

// Convert all text items on one page into structured lines per column (col 0 = left, col 1 = right)
async function extractPageColumns(doc, pageNum) {
  const page = await doc.getPage(pageNum);
  const opList = await page.getOperatorList();
  const imageBoxes = extractImageBoxes(opList);
  const tc = await page.getTextContent();

  const fontNameCache = new Map();
  const getRealFont = (fid) => {
    if (!fid) return 'Times New Roman';
    if (fontNameCache.has(fid)) return fontNameCache.get(fid);
    let name = fid;
    try {
      const fo = page.commonObjs.get(fid);
      if (fo && fo.name) name = fo.name.replace(/^[A-Z]{6}\+/, '');
    } catch {}
    fontNameCache.set(fid, name);
    return name;
  };

  let printedPage = pageNum;
  const colItems = [[], []];

  for (const it of tc.items) {
    if (!('str' in it) || it.str === '') continue;
    const rawStr = it.str;
    const trimmed = rawStr.trim();
    if (!trimmed) continue;

    const rf = getRealFont(it.fontName);
    const fc = classifyFont(rf);

    const x = it.transform[4];
    const y = it.transform[5];
    const h = Math.abs(it.transform[3]) || Math.abs(it.transform[0]) || 10;
    const w = it.width || 0;

    // Skip watermark
    if (fc.isWatermark && trimmed === '@apna_pdf') continue;
    if (trimmed === '@apna_pdf') continue;

    // Footer check
    if (y < 60) {
      if (x > 260 && x < 350 && /^\d+$/.test(trimmed)) {
        printedPage = parseInt(trimmed, 10);
      }
      continue;
    }

    // Chapter banner check (h >= 24)
    if (h >= 24) continue;

    const col = x < 304 ? 0 : 1;
    colItems[col].push({
      rawStr,
      x,
      y,
      w,
      h,
      font: rf,
      ...fc,
    });
  }

  const buildLines = (items, col) => {
    // Sort by y descending, then x ascending
    items.sort((a, b) => b.y - a.y || a.x - b.x);
    const lines = [];

    for (const it of items) {
      // Find existing line whose baseline y is within tolerance
      // Allow slightly larger tolerance for small sub/superscripts (h <= 7.5)
      const tol = it.h <= 7.5 ? 5.2 : 3.6;
      let target = null;
      let bestDist = Infinity;
      for (const ln of lines) {
        const dist = Math.abs(ln.baseY - it.y);
        if (dist <= tol && dist < bestDist) {
          // Ensure it's not a separate line when item is normal size
          if (it.h > 7.5 && dist > 3.6) continue;
          target = ln;
          bestDist = dist;
        }
      }
      if (!target) {
        target = { baseY: it.y, maxH: it.h, col, page: pageNum, runs: [] };
        lines.push(target);
      } else {
        if (it.h > target.maxH) {
          target.baseY = it.y;
          target.maxH = it.h;
        }
      }
      target.runs.push(it);
    }

    // Sort lines top to bottom
    lines.sort((a, b) => b.baseY - a.baseY);

    return lines.map((ln) => {
      ln.runs.sort((a, b) => a.x - b.x);

      // Assemble text with smart gap spacing + font conversion
      let fullText = '';
      let boldChars = 0;
      let totalChars = 0;
      let hindiChars = 0;
      let latinChars = 0;
      let firstRunBold = ln.runs[0]?.isBold || false;
      let maxH = ln.maxH;

      // Also merge consecutive APS-DV runs on the same line before converting Hindi
      // so short-i (ef) or reph (&) split across two PDF runs still reorders properly!
      const mergedRuns = [];
      for (const r of ln.runs) {
        const prev = mergedRuns[mergedRuns.length - 1];
        if (prev && prev.isHindi && r.isHindi) {
          const gap = r.x - (prev.x + prev.w);
          const sep = gap > 1.8 ? ' ' : '';
          prev.rawStr += sep + r.rawStr;
          prev.w = Math.max(prev.w, r.x + r.w - prev.x);
          prev.isBold = prev.isBold || r.isBold;
        } else {
          mergedRuns.push({ ...r });
        }
      }

      let prevEnd = null;
      let prevWasHindi = false;
      for (let i = 0; i < mergedRuns.length; i++) {
        const r = mergedRuns[i];
        let seg = r.rawStr;

        if (r.isHindi) {
          seg = convertApsDvToUnicode(seg);
        } else if (r.isSymbol) {
          seg = convertSymbolText(seg, r.font);
        } else {
          seg = cleanEnglishPunct(convertSymbolText(seg, ''));
          // Check subscript / superscript for small runs
          if (r.h <= 7.5 && ln.maxH >= 9) {
            const dy = r.y - ln.baseY;
            const tr = seg.trim();
            if (tr.length > 0 && tr.length <= 6) {
              if (dy <= -1.3) seg = toSubscript(tr);
              else if (dy >= 2.2) seg = toSuperscript(tr);
            }
          }
        }

        if (prevEnd !== null) {
          const gap = r.x - prevEnd;
          const fontSwitch = prevWasHindi !== r.isHindi;
          // Use 2.35pt gap threshold for same-font English runs to prevent mid-word kerning splits like "o ctal", "Whi ch", "<s tyle>"
          const gapThreshold = !fontSwitch && !r.isHindi && !r.isSymbol ? 2.35 : 1.75;
          const needSpace =
            (gap > gapThreshold || (fontSwitch && gap > 0.5)) &&
            !fullText.endsWith(' ') &&
            !seg.startsWith(' ');
          if (needSpace) fullText += ' ';
        }
        fullText += seg;
        prevEnd = r.x + r.w;
        prevWasHindi = r.isHindi;

        const nonSpace = seg.replace(/\s+/g, '');
        totalChars += nonSpace.length;
        if (r.isBold) boldChars += nonSpace.length;
        for (const ch of nonSpace) {
          const code = ch.charCodeAt(0);
          if (code >= 0x0900 && code <= 0x097F) hindiChars++;
          else if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) latinChars++;
        }
      }

      const text = fullText.replace(/[ \t]{2,}/g, ' ').trim();
      const minX = ln.runs[0]?.x ?? 0;
      const maxX = Math.max(...ln.runs.map((r) => r.x + r.w));
      const isBold = totalChars > 0 ? boldChars / totalChars >= 0.55 : false;
      const isMostlyHindi = hindiChars > 0 && hindiChars >= latinChars * 0.6;
      const hasHindi = hindiChars >= 2;

      return {
        page: pageNum,
        printedPage,
        col,
        y: Math.round(ln.baseY * 10) / 10,
        minX: Math.round(minX * 10) / 10,
        maxX: Math.round(maxX * 10) / 10,
        h: Math.round(maxH * 10) / 10,
        isBold,
        firstRunBold,
        isMostlyHindi,
        hasHindi,
        text,
        runs: mergedRuns.map((r) => ({
          x: Math.round(r.x * 10) / 10,
          w: Math.round(r.w * 10) / 10,
          isBold: r.isBold,
          isHindi: r.isHindi,
          text: r.isHindi
            ? convertApsDvToUnicode(r.rawStr)
            : r.isSymbol
              ? convertSymbolText(r.rawStr, r.font)
              : cleanEnglishPunct(convertSymbolText(r.rawStr, '')),
        })),
      };
    }).filter((l) => l.text.length > 0);
  };

  return {
    page: pageNum,
    printedPage,
    imageBoxes,
    left: buildLines(colItems[0], 0),
    right: buildLines(colItems[1], 1),
  };
}

// Parse exam tag string into structured fields
function parseExamMeta(rawExamLines) {
  const raw = rawExamLines
    .map((s) => s.trim())
    .filter(Boolean)
    .join(' | ')
    .replace(/\s+/g, ' ')
    .trim();

  if (!raw) {
    return { examRaw: '', examName: '', examYear: '', shift: '' };
  }

  // Extract primary exam name
  const knownExams = [
    [/DSSSB\s+PGT\s*C\.?S\.?/i, 'DSSSB PGT CS'],
    [/DSSSB\s+TGT\s*C\.?S\.?/i, 'DSSSB TGT CS'],
    [/DSSSB/i, 'DSSSB'],
    [/UGC\s*NET/i, 'UGC NET CS'],
    [/LT\s*Grade/i, 'UPPSC LT Grade CS'],
    [/UPPSC/i, 'UPPSC'],
    [/KVS\s*PGT/i, 'KVS PGT CS'],
    [/KVS/i, 'KVS'],
    [/NVS\s*PGT/i, 'NVS PGT CS'],
    [/NVS/i, 'NVS'],
    [/Bihar\s*TRE\s*3\.0/i, 'Bihar TRE 3.0'],
    [/Bihar\s*TRE\s*2\.0/i, 'Bihar TRE 2.0'],
    [/Bihar\s*TRE\s*1\.0/i, 'Bihar TRE 1.0'],
    [/Bihar\s*TRE/i, 'Bihar TRE'],
    [/Bihar\s*STET/i, 'Bihar STET CS'],
    [/BPSC/i, 'BPSC'],
    [/HTET\s*PGT/i, 'HTET PGT CS'],
    [/HTET/i, 'HTET'],
    [/Haryana\s*PGT/i, 'Haryana PGT CS'],
    [/HPSC/i, 'HPSC'],
    [/RPSC/i, 'RPSC CS'],
    [/UKPSC/i, 'UKPSC CS'],
    [/CGPSC/i, 'CGPSC CS'],
    [/EMRS\s*PGT/i, 'EMRS PGT CS'],
    [/EMRS/i, 'EMRS'],
    [/GATE/i, 'GATE'],
    [/ISRO/i, 'ISRO'],
    [/NIELIT/i, 'NIELIT'],
    [/UPPCL/i, 'UPPCL'],
    [/AWES/i, 'AWES'],
    [/STET/i, 'STET'],
  ];

  let examName = '';
  for (const [re, label] of knownExams) {
    if (re.test(raw)) {
      examName = label;
      break;
    }
  }
  if (!examName) {
    // Fallback: text before the first date/year
    examName = raw.replace(/\d{2}\.\d{2}\.\d{4}.*/, '').replace(/\b(19|20)\d{2}\b.*/, '').trim() || raw;
  }

  // Extract year (4-digit year 1995..2026)
  const yearMatch = raw.match(/\b(199\d|20[0-2]\d)\b/);
  const examYear = yearMatch ? yearMatch[1] : '';

  // Extract shift or paper
  let shift = '';
  const shiftMatch = raw.match(/\(?\s*(Shift[-\s]*[I123V]+|Paper[-\s]*[I123V]+|Set[-\s]*[A-D]|Male\/Female|Male|Female)\s*\)?/i);
  if (shiftMatch) {
    shift = shiftMatch[1].replace(/\s+/g, '-');
  }

  return { examRaw: raw, examName, examYear, shift };
}

const EXAM_LINE_RE = /\b(DSSSB|UGC\s*NET|HTET|KVS|NVS|Bihar\s*(?:STET|TRE)|LT\s*Grade|RPSC|CGPSC|UKPSC|EMRS|Haryana|HPSC|BPSC|UPPSC|GATE|ISRO|NIELIT|UPPCL|AWES|PGT|TGT|Paper-I+|Shift-I+|June-\d{4}|Dec(?:ember)?-\d{4}|Aug(?:ust)?-\d{4}|Nov(?:ember)?-\d{4})\b/i;

function isExamLine(line) {
  if (!line.isBold && !line.firstRunBold) return false;
  if (/^Ans\.?\s*\(/i.test(line.text)) return false;
  if (/^\([a-e]\)/i.test(line.text)) return false;
  if (EXAM_LINE_RE.test(line.text)) return true;
  // Right-aligned bold line containing a 4-digit year
  const isRightAligned = (line.col === 0 && line.minX > 125) || (line.col === 1 && line.minX > 360);
  if (isRightAligned && /\b20[0-2]\d\b/.test(line.text) && line.text.length < 70) return true;
  return false;
}

// Parse options from a line (handles 1 option, 2 options on same line like "(a) 5211 (b) Excess-3",
// tight layouts like "Pulse code modulation(b) Pulse stretcher", AND image-only options like "(a) (b)").
// Uses non-consuming lookahead (?=\s|$) so adjacent "(a) (b)" BOTH match!
// STRICTLY LOWERCASE (a)..(e) so UPPERCASE UGC NET statement labels (A), (B), (C), (D) are NEVER mistaken for options!
function splitOptionMarkers(text) {
  const re = /(?:^|\s|(?<=[a-zA-Z0-9\u0900-\u097F.,?/)])(?=\([b-e]\)(?:\s|$)))\(([a-e])\)(?=\s|$)/g;
  const matches = [];
  let m;
  while ((m = re.exec(text)) !== null) {
    const leadingSpace = m[0].startsWith(' ') || m[0].startsWith('\t') ? 1 : 0;
    const labelStart = m.index + leadingSpace;
    if (leadingSpace === 0 && labelStart > 0) {
      const before = text.slice(Math.max(0, labelStart - 4), labelStart);
      if (/^[a-zA-Z]$/.test(before.trim()) || /\s[a-zA-Z]$/.test(before)) {
        continue;
      }
    }
    // Skip any whitespace right after "(x)"
    let contentStart = m.index + m[0].length;
    while (contentStart < text.length && /\s/.test(text[contentStart])) contentStart++;
    matches.push({
      id: m[1].toUpperCase(),
      labelStart,
      contentStart,
    });
  }
  return matches;
}

// Preserve clean line breaks in English question stems for code blocks, SQL, Statement I/II, List-I/II, and (A)-(D) lists
function formatQuestionEnLines(lines) {
  if (lines.length === 0) return '';
  const NEWLINE_BEFORE_RE = /^(?:Statement\s*[I123V]+|Assertion|Reason|List[\s\-]*[I12]|Column[\s\-]*[I12]|Codes?\s*:|Choose\s+the\s+correct|Select\s+the\s+correct|Match\s+List|In\s+light\s+of|\([A-E]\)\s|[A-E]\.\s|[I12345V]+\.\s|\([i1-5v]+\)\s|#include|int\s+|void\s+|char\s+|float\s+|double\s+|struct\s+|class\s+|public\s+|private\s+|static\s+|for\s*\(|while\s*\(|if\s*\(|else\b|return\b|printf\s*\(|scanf\s*\(|cout\s*<<|cin\s*>>|SELECT\b|FROM\b|WHERE\b|CREATE\b|INSERT\b|UPDATE\b|DELETE\b|ALTER\b|GROUP\s+BY|ORDER\s+BY|\{|\})/i;
  const CODE_END_RE = /[;{}]$/;

  let out = lines[0].trim();
  for (let i = 1; i < lines.length; i++) {
    const prev = lines[i - 1].trim();
    const curr = lines[i].trim();
    if (!curr) continue;
    if (NEWLINE_BEFORE_RE.test(curr) || CODE_END_RE.test(prev)) {
      out += '\n' + curr;
    } else {
      out += ' ' + curr;
    }
  }
  return out.replace(/[ \t]{2,}/g, ' ').replace(/\n /g, '\n').trim();
}

// Check if line is a subchapter heading in current chapter
function matchSubchapterHeading(line, chapter, currentSubIdx) {
  if (line.h < 12.5) return null;
  if (!line.isBold && !line.firstRunBold) return null;
  // Look ahead in chapter.subChapters near this page
  for (let i = currentSubIdx; i < chapter.subChapters.length; i++) {
    const sc = chapter.subChapters[i];
    if (Math.abs(sc.startPage - line.page) <= 1 && sc.col === line.col) {
      // Check Roman numeral marker at start of line: "(i)", "(ii)", "(xv i i)", "i ", "i i "
      const compact = line.text.replace(/\s+/g, '').toLowerCase();
      const roman = sc.roman.toLowerCase();
      if (
        compact.startsWith(`(${roman})`) ||
        new RegExp(`^${roman.split('').join('\\s*')}\\b`, 'i').test(line.text)
      ) {
        return i;
      }
    }
  }
  return null;
}

async function extractAll() {
  const startTime = Date.now();
  fs.mkdirSync(CH_DIR, { recursive: true });

  const data = new Uint8Array(fs.readFileSync(PDF_PATH));
  const doc = await pdfjsLib.getDocument({
    data,
    useSystemFonts: true,
    disableFontFace: true,
    verbosity: 0,
  }).promise;

  const manifest = {
    sourceFile: 'UPPSC LT Grade COMPUTER SCIENCE Chapterwise Solved Papers.pdf',
    totalPdfPages: doc.numPages,
    publisherSourcePapersTotal: 5940,
    publisherChapterwiseChartTotal: 3624,
    extractedAt: new Date().toISOString(),
    totalExtractedQuestions: 0,
    totalVerifiedQuestions: 0,
    totalNeedsReviewQuestions: 0,
    totalDiagramQuestions: 0,
    chapters: [],
    exams: {},
    years: {},
  };

  const usedIds = new Set();

  for (const ch of CHAPTERS_MANIFEST) {
    console.log(`Extracting Chapter ${ch.id}: ${ch.name} (Pages ${ch.startPage}-${ch.endPage})...`);

    const allLines = [];
    const pageImagesMap = new Map();

    for (let p = ch.startPage; p <= ch.endPage; p++) {
      const pageData = await extractPageColumns(doc, p);
      pageImagesMap.set(p, pageData.imageBoxes);
      for (const ln of pageData.left) allLines.push(ln);
      for (const ln of pageData.right) allLines.push(ln);
    }

    const questions = [];
    let currentSubIdx = 0;
    let currentQ = null;
    let state = 'idle'; // 'idle' | 'question' | 'options' | 'exam' | 'explanation'
    let activeOptionId = null;
    let lastQNum = 0;
    let skipSubheadingContinuationUntilY = null;
    let skipSubheadingCol = null;
    let skipSubheadingPage = null;

    const finalizeQuestion = () => {
      if (!currentQ) return;

      // Build clean question text (preserve code blocks, statements, lists, and separate English & Hindi cleanly)
      const qEn = formatQuestionEnLines(currentQ.qEnLines);
      const qHi = currentQ.qHiLines.join(' ').replace(/\s+/g, ' ').trim();
      let questionText = qEn;
      let language = 'English';
      if (qEn && qHi) {
        questionText = `${qEn}\n${qHi}`;
        language = 'Bilingual';
      } else if (qHi && !qEn) {
        questionText = qHi;
        language = 'Hindi';
      }

      // Build ordered options array (label diagram-only options cleanly instead of leaving empty strings)
      // Fallback: if 0 lowercase options were found, check if the question used uppercase (A)/(B)/(C)/(D) options (e.g. Ch09 Q23-24)
      if (Object.keys(currentQ.optionsMap).length === 0 && currentQ.qEnLines.length > 0) {
        const joinedEn = currentQ.qEnLines.join('\n');
        if (/(?:^|\n|\s)\(A\)\s+/m.test(joinedEn) && /(?:^|\n|\s)\(B\)\s+/m.test(joinedEn) && !/Choose the correct/i.test(joinedEn)) {
          const splitIdx = joinedEn.search(/(?:^|\n|\s)\(A\)\s+/m);
          const stemPart = joinedEn.slice(0, splitIdx).trim();
          const optPart = joinedEn.slice(splitIdx).trim();
          const reUpper = /(?:^|\s)\(([A-E])\)(?=\s|$)/g;
          const hits = [];
          let hm;
          while ((hm = reUpper.exec(optPart)) !== null) {
            let cs = hm.index + hm[0].length;
            while (cs < optPart.length && /\s/.test(optPart[cs])) cs++;
            hits.push({ id: hm[1], start: hm.index + (hm[0].startsWith('(') ? 0 : 1), content: cs });
          }
          if (hits.length >= 4) {
            currentQ.qEnLines = [stemPart];
            for (let k = 0; k < hits.length; k++) {
              const end = k + 1 < hits.length ? hits[k + 1].start : optPart.length;
              let val = optPart.slice(hits[k].content, end).trim();
              // Strip trailing exam tag if it got attached to last uppercase option
              if (k === hits.length - 1 && EXAM_LINE_RE.test(val)) {
                const em = val.match(new RegExp(`(.*?)\\s+(${EXAM_LINE_RE.source}.*)$`, 'i'));
                if (em && em[1].trim()) {
                  val = em[1].trim();
                  currentQ.examLines.push(em[2].trim());
                }
              }
              currentQ.optionsMap[hits[k].id] = val;
            }
          }
        }
      }

      const optionOrder = ['A', 'B', 'C', 'D', 'E'];
      const rawOptions = [];
      for (const oid of optionOrder) {
        if (currentQ.optionsMap[oid] !== undefined) {
          rawOptions.push({
            id: oid,
            text: currentQ.optionsMap[oid].replace(/\s+/g, ' ').trim(),
          });
        }
      }

      // Check if any image box falls within this question's page/col/y-span
      let hasDiagram = false;
      const diagramBoxes = [];
      for (const span of currentQ.spans) {
        const imgs = pageImagesMap.get(span.page) || [];
        for (const img of imgs) {
          if (img.col === span.col) {
            const imgTop = img.y + img.h;
            const imgBot = img.y;
            // Overlap with generous 25pt margin around question span
            if (imgTop >= span.minY - 25 && imgBot <= span.maxY + 25) {
              hasDiagram = true;
              diagramBoxes.push({ page: span.page, ...img });
            }
          }
        }
      }

      // If an option's text is empty (diagram or stacked-vector math fraction option), label cleanly and link to PDF page
      const options = rawOptions.map((o) => {
        if (!o.text) {
          hasDiagram = true;
          return { ...o, text: `[Diagram / Formula Option ${o.id} — View PDF Page ${currentQ.pdfPage}]` };
        }
        return o;
      });

      // Parse exam metadata
      const examMeta = parseExamMeta(currentQ.examLines);

      // Build explanation preserving line breaks for math/code/bullets
      const explanation = currentQ.expLines
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
        .join('\n')
        .trim();

      // Verification & QA check
      const reviewReasons = [];
      if (!questionText || questionText.length < 4) reviewReasons.push('empty_or_short_question');
      if (options.length < 4) reviewReasons.push(`only_${options.length}_options`);
      if (!currentQ.correctAnswer) reviewReasons.push('missing_correct_answer');
      else if (
        currentQ.correctAnswer !== '*' &&
        !options.some((o) => o.id === currentQ.correctAnswer)
      ) {
        reviewReasons.push('answer_not_in_options');
      }
      if (!explanation) reviewReasons.push('empty_explanation');

      // Deterministic permanent ID (never shifts if other chapters change!)
      let baseId = `ch${ch.id}-q${String(currentQ.questionNumber).padStart(4, '0')}`;
      let finalId = baseId;
      let dupIdx = 2;
      while (usedIds.has(finalId)) {
        finalId = `${baseId}-p${currentQ.pdfPage}-${dupIdx}`;
        dupIdx++;
      }
      usedIds.add(finalId);

      const qRecord = {
        id: finalId,
        chapterId: ch.id,
        chapterName: ch.name,
        subChapterId: currentQ.subChapterId,
        subChapter: currentQ.subChapter,
        questionNumber: currentQ.questionNumber,
        pdfPage: currentQ.pdfPage,
        printedPage: currentQ.printedPage,
        examName: examMeta.examName,
        examYear: examMeta.examYear,
        shift: examMeta.shift,
        examRaw: examMeta.examRaw,
        questionText,
        questionTextEn: qEn,
        questionTextHi: qHi,
        language,
        options,
        correctAnswer: currentQ.correctAnswer || '',
        explanation,
        hasDiagram,
        questionImage: hasDiagram ? `pdf-page:${currentQ.pdfPage}` : null,
        verificationStatus: reviewReasons.length === 0 ? 'verified' : 'needs_review',
        reviewReasons,
      };

      questions.push(qRecord);
      currentQ = null;
      activeOptionId = null;
    };

    const recordSpan = (line) => {
      if (!currentQ) return;
      let sp = currentQ.spans.find((s) => s.page === line.page && s.col === line.col);
      if (!sp) {
        sp = { page: line.page, col: line.col, minY: line.y, maxY: line.y };
        currentQ.spans.push(sp);
      } else {
        sp.minY = Math.min(sp.minY, line.y);
        sp.maxY = Math.max(sp.maxY, line.y);
      }
    };

    for (let li = 0; li < allLines.length; li++) {
      const line = allLines[li];

      // 1. Check subchapter heading
      const matchedSubIdx = matchSubchapterHeading(line, ch, currentSubIdx);
      if (matchedSubIdx !== null) {
        // Close previous question if we're already in explanation (or exam)
        if (currentQ && (state === 'explanation' || state === 'exam')) {
          finalizeQuestion();
          state = 'idle';
        }
        currentSubIdx = matchedSubIdx;
        skipSubheadingPage = line.page;
        skipSubheadingCol = line.col;
        skipSubheadingContinuationUntilY = line.y - 65;
        continue;
      }

      // Skip wrapped continuation lines of subchapter heading (h >= 12.5 bold right below heading)
      if (
        skipSubheadingPage === line.page &&
        skipSubheadingCol === line.col &&
        line.h >= 12.5 &&
        line.y >= skipSubheadingContinuationUntilY &&
        !/^\d+\s*\./.test(line.text)
      ) {
        continue;
      } else if (skipSubheadingPage !== null && (line.h < 12.5 || line.page !== skipSubheadingPage || line.col !== skipSubheadingCol)) {
        skipSubheadingPage = null;
      }

      // Also update subchapter fallback if page strictly passed next subchapter's startPage
      while (
        currentSubIdx + 1 < ch.subChapters.length &&
        line.page > ch.subChapters[currentSubIdx + 1].startPage &&
        state !== 'question' &&
        state !== 'options'
      ) {
        currentSubIdx++;
      }

      // 2. Check for NEW QUESTION START (also handles rare publisher typo like "1 20 ." on p.241 when lastQNum === 19)
      const atLeftMargin =
        (line.col === 0 && line.minX < 84) ||
        (line.col === 1 && line.minX >= 304 && line.minX < 322);
      const qNumMatch =
        (lastQNum === 19 && ch.id === '05' ? line.text.match(/^1\s*(20)\s*(\.)\s*(.*)$/) : null) ||
        line.text.match(/^(\d{1,4})\s*(\.)?\s*(.*)$/);
      const isNextSequential =
        qNumMatch &&
        (() => {
          const n = parseInt(qNumMatch[1], 10);
          const hasDot = Boolean(qNumMatch[2]);
          if (n === 0) return false;
          // If dot is missing (e.g. "82" alone on a line), require exact next sequential number (lastQNum + 1) and bold
          if (!hasDot) {
            return n === lastQNum + 1 && line.firstRunBold && (qNumMatch[3].trim() === '' || line.isBold);
          }
          // Inside an already started question/options (not explanation yet), only break if truly next sequential number
          if (state === 'question' || state === 'options') {
            return n === lastQNum + 1 && line.firstRunBold && line.isBold;
          }
          // At start of chapter or during explanation/idle
          if (lastQNum === 0) return n >= 1 && n <= 15 && line.firstRunBold;
          // Question numbers strictly increase within each chapter (1..N); allow small gap up to +20 for rare book typos (like Ch08 290->300)
          if (
            line.firstRunBold &&
            ((n >= lastQNum + 1 && n <= lastQNum + 20) ||
              (n === lastQNum && state === 'explanation' && line.isBold))
          ) {
            return true;
          }
          // Lookahead recovery for rare publisher numbering typos inside explanation state (e.g., "47." instead of "247." on p.366, "162." instead of "192." on p.426, "114." on p.624, repeated "37." on p.330)
          // Require n >= 10 (excludes explanation bullet points "1.", "2.", "3.") and stop lookahead if another question starts first!
          if (state === 'explanation' && hasDot && n >= 10 && line.firstRunBold && line.isBold) {
            let sawOptA = false;
            let sawAns = false;
            for (let look = li + 1; look < Math.min(allLines.length, li + 28); look++) {
              const ln = allLines[look];
              const lt = ln.text;
              const atM = (ln.col === 0 && ln.minX < 84) || (ln.col === 1 && ln.minX >= 304 && ln.minX < 322);
              const nextQHit = atM && ln.firstRunBold && ln.isBold && lt.match(/^(\d{1,4})\s*\./);
              if (nextQHit) {
                const nn = parseInt(nextQHit[1], 10);
                if (nn >= lastQNum + 1 && nn <= lastQNum + 20) break;
              }
              if (/^\(a\)(?:\s|$)/.test(lt)) sawOptA = true;
              if (sawOptA && /^Ans[.,;:]?\s*[:\-–]?\s*[\(\[]?[a-eA-E\*]/i.test(lt)) {
                sawAns = true;
                break;
              }
            }
            if (sawOptA && sawAns) return true;
          }
          return false;
        })();

      if (atLeftMargin && isNextSequential) {
        // Double check it's not a numbered bullet inside an explanation like "1. First step..."
        // In this book, question lines are BOLD (both number and question text!), whereas explanation steps are regular!
        const nextLine = allLines[li + 1];
        const restAfterNum = (qNumMatch[3] || '').trim();
        const looksLikeQuestion =
          line.isBold ||
          (line.firstRunBold && restAfterNum.length === 0) ||
          (line.firstRunBold && nextLine && nextLine.isBold && !/^Ans[.,;:\s]/i.test(nextLine.text));

        if (looksLikeQuestion) {
          finalizeQuestion();
          const qNum = parseInt(qNumMatch[1], 10);
          // Only advance lastQNum monotonically (don't regress lastQNum on a misprinted book number like "47." between 246 and 248!)
          if (qNum > lastQNum && qNum <= lastQNum + 25) {
            lastQNum = qNum;
          } else if (lastQNum === 0) {
            lastQNum = qNum;
          }
          const sc = ch.subChapters[currentSubIdx] || ch.subChapters[0];
          currentQ = {
            questionNumber: qNum,
            pdfPage: line.page,
            printedPage: line.printedPage,
            subChapterId: sc.id,
            subChapter: sc.name,
            qEnLines: [],
            qHiLines: [],
            optionsMap: {},
            examLines: [],
            correctAnswer: '',
            expLines: [],
            spans: [],
          };
          state = 'question';
          activeOptionId = null;
          recordSpan(line);

          if (restAfterNum) {
            if (line.isMostlyHindi) currentQ.qHiLines.push(restAfterNum);
            else currentQ.qEnLines.push(restAfterNum);
          }
          continue;
        }
      }

      if (!currentQ) continue;
      recordSpan(line);

      // 3. Check for "Ans. (x) :", "Ans, (c)", "Ans : ( b )", "Ans: (c) :", "Ans (a) :" marker
      const ansMatch = line.text.match(/^Ans[.,;:]?\s*[:\-–]?\s*[\(\[]?\s*([a-eA-E\*](?:\s*[,&\/]\s*[a-eA-E])?)\s*[\)\]]?\s*[:\-–.,]?\s*(.*)$/i);
      if (ansMatch && (line.firstRunBold || line.isBold || state === 'exam' || state === 'options') && state !== 'explanation') {
        const rawAns = ansMatch[1].trim().toUpperCase();
        // If single letter A-E or *, store directly; if multi like "A, B" keep first
        currentQ.correctAnswer = /^[A-E\*]$/.test(rawAns) ? rawAns : rawAns.charAt(0);
        const restExp = ansMatch[2].trim();
        if (restExp) currentQ.expLines.push(restExp);
        state = 'explanation';
        activeOptionId = null;
        continue;
      }

      // 4. Handle state transitions
      if (state === 'question' || state === 'options') {
        // Check for option markers (a), (b), (c), (d), (e)
        const optHits = splitOptionMarkers(line.text);
        let validOptHits = [];
        if (state === 'question') {
          // Enter options state if line starts with (a), and KEEP ALL options on that line (e.g., "(a) ... (b) ...")!
          if (optHits.length > 0 && optHits[0].id === 'A' && optHits[0].labelStart <= 2) {
            validOptHits = optHits;
          }
        } else {
          const expectedIds = ['A', 'B', 'C', 'D', 'E'];
          validOptHits = optHits.filter((h) => expectedIds.includes(h.id));
        }

        if (validOptHits.length > 0 && !(state === 'question' && line.isBold && validOptHits[0].id !== 'A')) {
          // Ensure we didn't mis-trigger on "(a)" inside bold question text unless line starts with (a) in regular font or has (b) too
          const isRealOptionLine =
            state === 'options' ||
            !line.isBold ||
            validOptHits.length >= 2 ||
            (validOptHits[0].id === 'A' && line.minX >= 90);

          if (isRealOptionLine) {
            state = 'options';
            // If text existed before first option marker on the same line, append to previous active option
            if (validOptHits[0].labelStart > 0 && activeOptionId) {
              const prefix = line.text.slice(0, validOptHits[0].labelStart).trim();
              if (prefix) {
                currentQ.optionsMap[activeOptionId] =
                  (currentQ.optionsMap[activeOptionId] || '') + ' ' + prefix;
              }
            }
            for (let k = 0; k < validOptHits.length; k++) {
              const hit = validOptHits[k];
              const end = k + 1 < validOptHits.length ? validOptHits[k + 1].labelStart : line.text.length;
              const val = line.text.slice(hit.contentStart, end).trim();
              if (currentQ.optionsMap[hit.id] === undefined) {
                currentQ.optionsMap[hit.id] = val;
              } else if (val) {
                currentQ.optionsMap[hit.id] += ' ' + val;
              }
              activeOptionId = hit.id;
            }
            continue;
          }
        }

        // In options state, check if this line is the Exam Name / Year line
        if (state === 'options' && isExamLine(line)) {
          currentQ.examLines.push(line.text);
          state = 'exam';
          activeOptionId = null;
          continue;
        }

        if (state === 'question') {
          if (line.isMostlyHindi) currentQ.qHiLines.push(line.text);
          else currentQ.qEnLines.push(line.text);
        } else if (state === 'options') {
          if (activeOptionId) {
            currentQ.optionsMap[activeOptionId] =
              (currentQ.optionsMap[activeOptionId] || '') + ' ' + line.text;
          }
        }
        continue;
      }

      if (state === 'exam') {
        if (isExamLine(line)) {
          currentQ.examLines.push(line.text);
        } else {
          // Sometimes an answer line has unusual format like "Ans (b):" or no bold
          const looseAns = line.text.match(/^Ans[.,;:]?\s*[:\-–]?\s*[\(\[]?\s*([a-eA-E\*])\s*[\)\]]?\s*[:\-–.,]?\s*(.*)$/i);
          if (looseAns) {
            currentQ.correctAnswer = looseAns[1].toUpperCase();
            if (looseAns[2].trim()) currentQ.expLines.push(looseAns[2].trim());
            state = 'explanation';
          } else {
            currentQ.examLines.push(line.text);
          }
        }
        continue;
      }

      if (state === 'explanation') {
        currentQ.expLines.push(line.text);
      }
    }

    // Finalize last question in chapter
    finalizeQuestion();

    // Write chapter JSON
    const chFile = path.join(CH_DIR, `ch-${ch.id}.json`);
    fs.writeFileSync(chFile, JSON.stringify(questions, null, 2), 'utf8');

    // Compute chapter stats
    const verifiedCount = questions.filter((q) => q.verificationStatus === 'verified').length;
    const reviewCount = questions.length - verifiedCount;
    const diagramCount = questions.filter((q) => q.hasDiagram).length;

    const subStats = ch.subChapters.map((sc) => ({
      id: sc.id,
      roman: sc.roman,
      name: sc.name,
      startPage: sc.startPage,
      questionCount: questions.filter((q) => q.subChapterId === sc.id).length,
    }));

    for (const q of questions) {
      if (q.examName) manifest.exams[q.examName] = (manifest.exams[q.examName] || 0) + 1;
      if (q.examYear) manifest.years[q.examYear] = (manifest.years[q.examYear] || 0) + 1;
    }

    manifest.totalExtractedQuestions += questions.length;
    manifest.totalVerifiedQuestions += verifiedCount;
    manifest.totalNeedsReviewQuestions += reviewCount;
    manifest.totalDiagramQuestions += diagramCount;

    manifest.chapters.push({
      id: ch.id,
      name: ch.name,
      shortName: ch.shortName,
      startPage: ch.startPage,
      endPage: ch.endPage,
      processedPages: ch.endPage - ch.startPage + 1,
      publisherChartCount: ch.publisherChartCount,
      extractedCount: questions.length,
      verifiedCount,
      needsReviewCount: reviewCount,
      diagramCount,
      deltaFromChart: questions.length - ch.publisherChartCount,
      status: 'extracted',
      dataFile: `/data/chapters/ch-${ch.id}.json`,
      subChapters: subStats,
    });

    console.log(
      `  -> Ch ${ch.id}: extracted=${questions.length} (chart=${ch.publisherChartCount}, diff=${questions.length - ch.publisherChartCount}), verified=${verifiedCount}, review=${reviewCount}, diagrams=${diagramCount}`
    );
  }

  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n==================================================');
  console.log(`EXTRACTION COMPLETE in ${elapsed}s`);
  console.log(`Total Extracted Questions : ${manifest.totalExtractedQuestions}`);
  console.log(`Publisher Chart Target    : ${manifest.publisherChapterwiseChartTotal} (from 67 papers = 5,940 raw Qs)`);
  console.log(`Verified Questions        : ${manifest.totalVerifiedQuestions}`);
  console.log(`Needs Review Questions    : ${manifest.totalNeedsReviewQuestions}`);
  console.log(`Diagram Questions         : ${manifest.totalDiagramQuestions}`);
  console.log('==================================================');
}

extractAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
