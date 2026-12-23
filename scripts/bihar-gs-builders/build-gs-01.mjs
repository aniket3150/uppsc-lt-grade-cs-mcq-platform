// Master Builder & Quality Gate for Subject 1 (gs-01): Ancient History of Bihar (बिहार का प्राचीन इतिहास)
// Outputs:
//   - public/data/bihar-gs/theory/gs-01.json
//   - public/data/bihar-gs/questions/gs-01.json
// Usage: node scripts/bihar-gs-builders/build-gs-01.mjs

import { writeGsTheory, writeGsQuestions, normalizeHindiStem } from '../bihar-gs-helper.mjs';
import { GS01_THEORY } from './gs01/theory.mjs';
import { GS01_PYQS } from './gs01/qs-pyq.mjs';
import { GS01_PART1_MAGADHA_DYNASTIES } from './gs01/qs-part1-magadha-dynasties.mjs';
import { GS01_PART2_MAURYA_VAJJI } from './gs01/qs-part2-maurya-vajji.mjs';
import { GS01_PART3_BUDDHISM_JAINISM_UNIV } from './gs01/qs-part3-buddhism-jainism-univ.mjs';
import { GS01_PART4_GUPTA_PALA_ADVANCED } from './gs01/qs-part4-gupta-pala-advanced.mjs';

const SUBJECT_ID = 'gs-01';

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

// 1. Write Comprehensive Hindi Theory
const theoryPayload = writeGsTheory(SUBJECT_ID, GS01_THEORY);

// 2. Assemble All Question Batches (PYQs first to preserve authentic PYQ precedence)
const allRawQuestions = [
  ...GS01_PYQS,
  ...GS01_PART1_MAGADHA_DYNASTIES,
  ...GS01_PART2_MAURYA_VAJJI,
  ...GS01_PART3_BUDDHISM_JAINISM_UNIV,
  ...GS01_PART4_GUPTA_PALA_ADVANCED,
];

const builtQuestions = writeGsQuestions(SUBJECT_ID, allRawQuestions);

// 3. Comprehensive Self-Audit & Quality Verification
const errors = [];
const warnings = [];

if (theoryPayload.wordCount < 4000) {
  errors.push(`Theory word count too low: ${theoryPayload.wordCount} (expected >= 4000)`);
}
if (theoryPayload.sections.length !== 7) {
  errors.push(`Theory section count mismatch: ${theoryPayload.sections.length} (expected 7)`);
}
const asciiCount = theoryPayload.sections.filter((s) => s.asciiMapOrDiagram && s.asciiMapOrDiagram.ascii).length;
if (asciiCount < 2) {
  errors.push(`Expected >= 2 ASCII maps/diagrams, got ${asciiCount}`);
}
if (builtQuestions.length < 320) {
  errors.push(`Total unique questions too low: ${builtQuestions.length} (expected >= 320)`);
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
  const optSet = new Set(q.options.map((o) => o.text.trim().toLowerCase()));
  if (optSet.size !== 4) {
    errors.push(`${q.id}: duplicate or missing options`);
  }
  if (q.question_type === 'ACTUAL_PYQ' && (!q.exam_name || !/^\d{4}$/.test(String(q.exam_year)))) {
    errors.push(`${q.id}: ACTUAL_PYQ missing verified exam_name/exam_year`);
  }

  // Near-duplicate audit (>= 0.85 Jaccard warning; >= 0.90 validator threshold)
  const norm = normalizeHindiStem(q.question);
  const toks = tokenSet(norm);
  if (toks.size >= 6) {
    for (const prev of buckets) {
      const j = jaccard(prev.toks, toks);
      if (j >= 0.85) {
        warnings.push(`Near-duplicate (${j.toFixed(2)}): ${q.id} <-> ${prev.id}`);
      }
    }
    buckets.push({ id: q.id, toks });
  }
}

console.log('\n================ GS-01 AUDIT REPORT ================');
console.log(`Theory Sections  : ${theoryPayload.sections.length} | Words: ${theoryPayload.wordCount} | ASCII Maps: ${asciiCount}`);
console.log(`Timeline Items   : ${theoryPayload.timeline.length} | Personalities: ${theoryPayload.importantPersonalities.length} | Stats: ${theoryPayload.statistics.length} | Quick Notes: ${theoryPayload.quickRevisionNotes.length}`);
console.log(`Total Unique Qs  : ${builtQuestions.length} (Raw input: ${allRawQuestions.length}, Dups dropped: ${allRawQuestions.length - builtQuestions.length})`);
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
console.log(`Near-Dup Warns   : ${warnings.length}`);
if (warnings.length > 0) {
  for (const w of warnings) console.log('  [WARN]', w);
}
if (errors.length > 0) {
  for (const e of errors) console.log('  [ERR]', e);
  process.exit(1);
}
console.log('====================================================');
