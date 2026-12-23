// Master Builder & Strict Quality Gate for Subject 12 (gs-12):
// Other Important Bihar General Studies (अन्य महत्वपूर्ण बिहार सामान्य अध्ययन)
// Covers: Census 2011 & Caste Survey 2023, 8 Tourism Circuits & Heritage Cities,
//         Social Reform Movements & Newspapers/Books, Official State Symbols, Transport, Sports & Misc.
// Outputs:
//   - public/data/bihar-gs/theory/gs-12.json
//   - public/data/bihar-gs/questions/gs-12.json
// Usage: node scripts/bihar-gs-builders/build-gs-12.mjs

import fs from 'node:fs';
import path from 'node:path';
import { writeGsTheory, writeGsQuestions, normalizeHindiStem, GS_QUESTIONS_DIR } from '../bihar-gs-helper.mjs';
import { BIHAR_GS_SUBJECTS } from '../bihar-gs-subjects.mjs';
import { GS12_OVERVIEW, GS12_SECTIONS_PART1 } from './gs12/theory-part1.mjs';
import { GS12_SECTIONS_PART2, GS12_METADATA } from './gs12/theory-part2.mjs';
import { GS12_PYQS } from './gs12/qs-pyq.mjs';
import { GS12_SUB1_CENSUS_CASTE_QS } from './gs12/qs-sub1-census-caste.mjs';
import { GS12_SUB2_TOURISM_HERITAGE_QS } from './gs12/qs-sub2-tourism-heritage.mjs';
import { GS12_SUB3_REFORM_PRESS_QS } from './gs12/qs-sub3-reform-press.mjs';
import { GS12_SUB4_TRANSPORT_SYMBOLS_SPORTS_QS } from './gs12/qs-sub4-transport-symbols-sports.mjs';

const SUBJECT_ID = 'gs-12';
const SUBJECT_META = BIHAR_GS_SUBJECTS.find((s) => s.subjectId === SUBJECT_ID);
const VALID_SUBCHAPTERS = new Set(SUBJECT_META.subchapters);

const MATH_FORBIDDEN_RE =
  /\b(quadratic equation|trigonometry|logarithm|compound interest|simple interest|profit and loss|lcm and hcf|mensuration|probability distribution)\b|चक्रवृद्धि ब्याज|साधारण ब्याज|त्रिकोणमिति|द्विघात समीकरण/i;

function tokenSet(normStem) {
  return new Set(normStem.split(' ').filter((w) => w.length >= 3));
}

function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
}

// 1. Assemble & Write Comprehensive Hindi Theory
const GS12_THEORY = {
  overview: GS12_OVERVIEW,
  sections: [...GS12_SECTIONS_PART1, ...GS12_SECTIONS_PART2],
  ...GS12_METADATA,
};

const theoryPayload = writeGsTheory(SUBJECT_ID, GS12_THEORY);

// 2. Assemble All Question Batches (PYQs first to preserve authentic PYQ precedence)
const allRawQuestions = [
  ...GS12_PYQS,
  ...GS12_SUB1_CENSUS_CASTE_QS,
  ...GS12_SUB2_TOURISM_HERITAGE_QS,
  ...GS12_SUB3_REFORM_PRESS_QS,
  ...GS12_SUB4_TRANSPORT_SYMBOLS_SPORTS_QS,
];

const builtQuestions = writeGsQuestions(SUBJECT_ID, allRawQuestions);

// 3. Comprehensive Self-Audit & Cross-Subject Quality Verification
const errors = [];
const warnings = [];

if (theoryPayload.wordCount < 6500) {
  errors.push(`Theory word count too low: ${theoryPayload.wordCount} (expected >= 6500)`);
}
if (theoryPayload.sections.length !== 4) {
  errors.push(`Theory section count mismatch: ${theoryPayload.sections.length} (expected 4)`);
}
for (let i = 0; i < SUBJECT_META.subchapters.length; i++) {
  const expectedSub = SUBJECT_META.subchapters[i];
  const actualSub = theoryPayload.sections[i]?.subchapter;
  if (actualSub !== expectedSub) {
    errors.push(`Section ${i + 1} subchapter mismatch: "${actualSub}" !== "${expectedSub}"`);
  }
}
const asciiCount = theoryPayload.sections.filter((s) => s.asciiMapOrDiagram && s.asciiMapOrDiagram.ascii).length;
if (asciiCount < 2) {
  errors.push(`Expected >= 2 ASCII maps/diagrams (with title & ascii), got ${asciiCount}`);
}
if (theoryPayload.timeline.length < 20) {
  errors.push(`Timeline too short: ${theoryPayload.timeline.length} (expected >= 20)`);
}
for (let i = 0; i < theoryPayload.timeline.length; i++) {
  const t = theoryPayload.timeline[i];
  if (!t.period || !t.event || !t.significance) {
    errors.push(`Timeline[${i}] missing period/event/significance`);
  }
}
if (theoryPayload.importantPersonalities.length < 12) {
  errors.push(`Personalities too few: ${theoryPayload.importantPersonalities.length} (expected >= 12)`);
}
if (theoryPayload.quickRevisionNotes.length < 22) {
  errors.push(`Quick revision notes too few: ${theoryPayload.quickRevisionNotes.length} (expected >= 22)`);
}
if (builtQuestions.length < 250) {
  errors.push(`Total unique questions too low: ${builtQuestions.length} (expected >= 250)`);
}
if (allRawQuestions.length !== builtQuestions.length) {
  errors.push(`Duplicate raw questions detected and dropped: ${allRawQuestions.length - builtQuestions.length}`);
}

const catCounts = {};
const formatCounts = {};
const diffCounts = {};
const subCounts = {};
const ansCounts = { A: 0, B: 0, C: 0, D: 0 };
const tagCounts = {};
const buckets = [];

for (const q of builtQuestions) {
  catCounts[q.question_type] = (catCounts[q.question_type] || 0) + 1;
  formatCounts[q.question_format] = (formatCounts[q.question_format] || 0) + 1;
  diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
  subCounts[q.subchapter] = (subCounts[q.subchapter] || 0) + 1;
  ansCounts[q.correct_answer]++;
  for (const t of q.exam_tags) tagCounts[t] = (tagCounts[t] || 0) + 1;

  if (!VALID_SUBCHAPTERS.has(q.subchapter)) {
    errors.push(`${q.id}: invalid subchapter "${q.subchapter}"`);
  }
  if (MATH_FORBIDDEN_RE.test(q.question)) {
    errors.push(`${q.id}: forbidden mathematics content detected`);
  }
  if (!q.explanation || q.explanation.length < 40) {
    errors.push(`${q.id}: explanation too short (${q.explanation?.length || 0} chars)`);
  }
  if (!q.background_info || q.background_info.length < 15) {
    errors.push(`${q.id}: background_info missing or too short`);
  }
  if (!q.source_title || q.source_title.length < 5) {
    errors.push(`${q.id}: source_title missing`);
  }
  const optSet = new Set(q.options.map((o) => o.text.trim().toLowerCase()));
  if (optSet.size !== 4) {
    errors.push(`${q.id}: duplicate or missing options`);
  }
  if (q.question_type === 'ACTUAL_PYQ' && (!q.exam_name || !/^\d{4}$/.test(String(q.exam_year)))) {
    errors.push(`${q.id}: ACTUAL_PYQ missing verified exam_name/exam_year`);
  }
  if (q.question_type === 'MEMORY_BASED_PYQ' && q.exam_year !== null) {
    errors.push(`${q.id}: MEMORY_BASED_PYQ must have exam_year: null`);
  }

  // Strict intra-subject near-duplicate audit (>= 0.85 Jaccard)
  const norm = normalizeHindiStem(q.question);
  const toks = tokenSet(norm);
  if (toks.size >= 6) {
    for (const prev of buckets) {
      const j = jaccard(prev.toks, toks);
      if (j >= 0.85) {
        errors.push(`Intra near-duplicate (${j.toFixed(2)}): ${q.id} <-> ${prev.id}`);
      } else if (j >= 0.75) {
        warnings.push(`Intra high similarity (${j.toFixed(2)}): ${q.id} <-> ${prev.id}`);
      }
    }
    buckets.push({ id: q.id, norm, toks, q: q.question });
  }
}

// Cross-subject exact AND near-duplicate (>= 0.85 Jaccard) check against ALL other existing gs-*.json files
const checkedOtherFiles = [];
if (fs.existsSync(GS_QUESTIONS_DIR)) {
  const gs12NormMap = new Map(builtQuestions.map((q) => [normalizeHindiStem(q.question), q.id]));
  for (const file of fs.readdirSync(GS_QUESTIONS_DIR).sort()) {
    if (!file.endsWith('.json') || file === `${SUBJECT_ID}.json`) continue;
    checkedOtherFiles.push(file);
    try {
      const otherQs = JSON.parse(fs.readFileSync(path.join(GS_QUESTIONS_DIR, file), 'utf8'));
      for (const oq of otherQs) {
        const onorm = normalizeHindiStem(oq.question);
        if (gs12NormMap.has(onorm)) {
          errors.push(`Cross-subject exact duplicate with ${file} (${oq.id}) <-> ${gs12NormMap.get(onorm)}`);
        }
        const otoks = tokenSet(onorm);
        if (otoks.size >= 6) {
          for (const b of buckets) {
            const j = jaccard(b.toks, otoks);
            if (j >= 0.85) {
              errors.push(
                `Cross-subject near-duplicate (${j.toFixed(2)}) with ${file} (${oq.id}) <-> ${b.id}: "${b.q.slice(0, 60)}"`
              );
            } else if (j >= 0.78) {
              warnings.push(`Cross high similarity (${j.toFixed(2)}) with ${file} (${oq.id}) <-> ${b.id}`);
            }
          }
        }
      }
    } catch {
      // ignore unrelated json errors
    }
  }
}

const tableCount = theoryPayload.sections.reduce((acc, s) => acc + (s.tables?.length || 0), 0);

console.log('\n================ GS-12 AUDIT REPORT ================');
console.log(`Theory Sections  : ${theoryPayload.sections.length} | Words: ${theoryPayload.wordCount} | Tables: ${tableCount} | ASCII Diagrams: ${asciiCount}`);
console.log(
  `Timeline Items   : ${theoryPayload.timeline.length} | Personalities: ${theoryPayload.importantPersonalities.length} | Stats: ${theoryPayload.statistics.length} | Quick Notes: ${theoryPayload.quickRevisionNotes.length} | Refs: ${theoryPayload.references.length}`
);
console.log(
  `Total Unique Qs  : ${builtQuestions.length} (Raw input: ${allRawQuestions.length}, Dups dropped: ${allRawQuestions.length - builtQuestions.length})`
);
console.log(`Cross-Checked vs : ${checkedOtherFiles.join(', ')}`);
console.log('Categories       :', JSON.stringify(catCounts));
console.log('Formats          :', JSON.stringify(formatCounts));
console.log('Difficulty       :', JSON.stringify(diffCounts));
console.log('Answer Keys      :', JSON.stringify(ansCounts));
console.log('Exam Tags        :', JSON.stringify(tagCounts));
console.log('Subchapters      :');
for (const [k, v] of Object.entries(subCounts)) {
  console.log(`  - ${v} Qs | ${k}`);
}
console.log(`Errors           : ${errors.length}`);
console.log(`Warnings         : ${warnings.length}`);
if (errors.length > 0) {
  console.log('Error details:');
  for (const e of errors) console.log('  [ERROR]', e);
}
if (warnings.length > 0) {
  console.log('Warning details:');
  for (const w of warnings) console.log('  [WARN]', w);
}
console.log('====================================================\n');

if (errors.length > 0) {
  process.exit(1);
}
