// Master Builder & Quality Gate for Subject 6 (gs-06):
// Bihar Polity and Administration (बिहार की राजव्यवस्था एवं प्रशासन)
// Outputs:
//   - public/data/bihar-gs/theory/gs-06.json
//   - public/data/bihar-gs/questions/gs-06.json
// Usage: node scripts/bihar-gs-builders/build-gs-06.mjs

import fs from 'node:fs';
import path from 'node:path';
import { writeGsTheory, writeGsQuestions, normalizeHindiStem, GS_QUESTIONS_DIR } from '../bihar-gs-helper.mjs';
import { GS06_OVERVIEW, GS06_SECTIONS_PART1 } from './gs06/theory-part1.mjs';
import { GS06_SECTIONS_PART2, GS06_METADATA } from './gs06/theory-part2.mjs';
import { GS06_PYQS } from './gs06/qs-pyq.mjs';
import { GS06_SUB1_2_QS } from './gs06/qs-sub1-2.mjs';
import { GS06_SUB3_4_QS } from './gs06/qs-sub3-4.mjs';
import { GS06_SUB5_6_ADV_QS } from './gs06/qs-sub5-6-adv.mjs';

const SUBJECT_ID = 'gs-06';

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
const GS06_THEORY = {
  overview: GS06_OVERVIEW,
  sections: [...GS06_SECTIONS_PART1, ...GS06_SECTIONS_PART2],
  ...GS06_METADATA,
};

const theoryPayload = writeGsTheory(SUBJECT_ID, GS06_THEORY);

// 2. Assemble All Question Batches (PYQs first to preserve authentic PYQ precedence)
const allRawQuestions = [
  ...GS06_PYQS,
  ...GS06_SUB1_2_QS,
  ...GS06_SUB3_4_QS,
  ...GS06_SUB5_6_ADV_QS,
];

const builtQuestions = writeGsQuestions(SUBJECT_ID, allRawQuestions);

// 3. Comprehensive Self-Audit & Quality Verification
const errors = [];
const warnings = [];

if (theoryPayload.wordCount < 6000) {
  errors.push(`Theory word count too low: ${theoryPayload.wordCount} (expected >= 6000)`);
}
if (theoryPayload.sections.length !== 6) {
  errors.push(`Theory section count mismatch: ${theoryPayload.sections.length} (expected 6)`);
}
const asciiCount = theoryPayload.sections.filter((s) => s.asciiMapOrDiagram && s.asciiMapOrDiagram.ascii).length;
if (asciiCount < 2) {
  errors.push(`Expected >= 2 ASCII maps/diagrams, got ${asciiCount}`);
}
if (builtQuestions.length < 255) {
  errors.push(`Total unique questions too low: ${builtQuestions.length} (expected >= 255)`);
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

  // Strict near-duplicate audit (>= 0.85 Jaccard)
  const norm = normalizeHindiStem(q.question);
  const toks = tokenSet(norm);
  if (toks.size >= 6) {
    for (const prev of buckets) {
      const j = jaccard(prev.toks, toks);
      if (j >= 0.85) {
        errors.push(`Near-duplicate (${j.toFixed(2)}): ${q.id} <-> ${prev.id}`);
      } else if (j >= 0.75) {
        warnings.push(`High similarity (${j.toFixed(2)}): ${q.id} <-> ${prev.id}`);
      }
    }
    buckets.push({ id: q.id, toks });
  }
}

// Cross-subject exact stem check against any already generated subjects
if (fs.existsSync(GS_QUESTIONS_DIR)) {
  const gs06NormMap = new Map(builtQuestions.map((q) => [normalizeHindiStem(q.question), q.id]));
  for (const file of fs.readdirSync(GS_QUESTIONS_DIR)) {
    if (!file.endsWith('.json') || file === `${SUBJECT_ID}.json`) continue;
    try {
      const otherQs = JSON.parse(fs.readFileSync(path.join(GS_QUESTIONS_DIR, file), 'utf8'));
      for (const oq of otherQs) {
        const onorm = normalizeHindiStem(oq.question);
        if (gs06NormMap.has(onorm)) {
          errors.push(`Cross-subject duplicate stem with ${file} (${oq.id}) <-> ${gs06NormMap.get(onorm)}`);
        }
      }
    } catch {
      // ignore unrelated json errors
    }
  }
}

console.log('\n================ GS-06 AUDIT REPORT ================');
console.log(`Theory Sections  : ${theoryPayload.sections.length} | Words: ${theoryPayload.wordCount} | ASCII Diagrams: ${asciiCount}`);
console.log(
  `Timeline Items   : ${theoryPayload.timeline.length} | Personalities: ${theoryPayload.importantPersonalities.length} | Stats: ${theoryPayload.statistics.length} | Quick Notes: ${theoryPayload.quickRevisionNotes.length}`
);
console.log(
  `Total Unique Qs  : ${builtQuestions.length} (Raw input: ${allRawQuestions.length}, Dups dropped: ${allRawQuestions.length - builtQuestions.length})`
);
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
console.log(`Warnings (0.75+) : ${warnings.length}`);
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
