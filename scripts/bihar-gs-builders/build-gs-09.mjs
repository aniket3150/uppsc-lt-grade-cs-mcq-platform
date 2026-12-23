// Master Builder & Quality Gate for Subject 9 (gs-09):
// Bihar Education and Institutions (बिहार की शिक्षा एवं प्रमुख संस्थान)
// HIGH-PRIORITY SUBJECT FOR BPSC AEDO & BPSC TRE 4.0
// Outputs:
//   - public/data/bihar-gs/theory/gs-09.json
//   - public/data/bihar-gs/questions/gs-09.json
// Usage: node scripts/bihar-gs-builders/build-gs-09.mjs

import fs from 'node:fs';
import path from 'node:path';
import { writeGsTheory, writeGsQuestions, normalizeHindiStem, GS_QUESTIONS_DIR } from '../bihar-gs-helper.mjs';
import { BIHAR_GS_SUBJECTS } from '../bihar-gs-subjects.mjs';
import { GS09_OVERVIEW, GS09_SECTIONS_PART1 } from './gs09/theory-part1.mjs';
import { GS09_SECTIONS_PART2, GS09_METADATA } from './gs09/theory-part2.mjs';
import { GS09_PYQS } from './gs09/qs-pyq.mjs';
import { GS09_SUB1_ANCIENT_QS } from './gs09/qs-sub1-ancient.mjs';
import { GS09_SUB2_MODERN_UNIV_QS } from './gs09/qs-sub2-modern-univ.mjs';
import { GS09_SUB3_INSTITUTES_QS } from './gs09/qs-sub3-institutes.mjs';
import { GS09_SUB4_SCHEMES_AEDO_QS } from './gs09/qs-sub4-schemes-aedo-adv.mjs';

const SUBJECT_ID = 'gs-09';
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
const GS09_THEORY = {
  overview: GS09_OVERVIEW,
  sections: [...GS09_SECTIONS_PART1, ...GS09_SECTIONS_PART2],
  ...GS09_METADATA,
};

const theoryPayload = writeGsTheory(SUBJECT_ID, GS09_THEORY);

// 2. Assemble All Question Batches (PYQs first to preserve authentic PYQ precedence)
const allRawQuestions = [
  ...GS09_PYQS,
  ...GS09_SUB1_ANCIENT_QS,
  ...GS09_SUB2_MODERN_UNIV_QS,
  ...GS09_SUB3_INSTITUTES_QS,
  ...GS09_SUB4_SCHEMES_AEDO_QS,
];

const builtQuestions = writeGsQuestions(SUBJECT_ID, allRawQuestions);

// 3. Comprehensive Self-Audit & Quality Verification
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
  errors.push(`Expected >= 2 ASCII maps/diagrams, got ${asciiCount}`);
}
if (theoryPayload.timeline.length < 20) {
  errors.push(`Timeline too short: ${theoryPayload.timeline.length} (expected >= 20)`);
}
if (theoryPayload.importantPersonalities.length < 12) {
  errors.push(`Personalities too few: ${theoryPayload.importantPersonalities.length} (expected >= 12)`);
}
if (theoryPayload.quickRevisionNotes.length < 20) {
  errors.push(`Quick revision notes too few: ${theoryPayload.quickRevisionNotes.length} (expected >= 20)`);
}
if (builtQuestions.length < 230) {
  errors.push(`Total unique questions too low: ${builtQuestions.length} (expected >= 230)`);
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
    buckets.push({ id: q.id, norm, toks });
  }
}

// Cross-subject exact AND near-duplicate (>= 0.85 Jaccard) check against all other subjects
if (fs.existsSync(GS_QUESTIONS_DIR)) {
  const gs09NormMap = new Map(builtQuestions.map((q) => [normalizeHindiStem(q.question), q.id]));
  for (const file of fs.readdirSync(GS_QUESTIONS_DIR)) {
    if (!file.endsWith('.json') || file === `${SUBJECT_ID}.json`) continue;
    try {
      const otherQs = JSON.parse(fs.readFileSync(path.join(GS_QUESTIONS_DIR, file), 'utf8'));
      for (const oq of otherQs) {
        const onorm = normalizeHindiStem(oq.question);
        if (gs09NormMap.has(onorm)) {
          errors.push(`Cross-subject exact duplicate with ${file} (${oq.id}) <-> ${gs09NormMap.get(onorm)}`);
        }
        const otoks = tokenSet(onorm);
        if (otoks.size >= 6) {
          for (const b of buckets) {
            const j = jaccard(b.toks, otoks);
            if (j >= 0.85) {
              errors.push(`Cross-subject near-duplicate (${j.toFixed(2)}) with ${file} (${oq.id}) <-> ${b.id}`);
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

console.log('\n================ GS-09 AUDIT REPORT ================');
console.log(`Theory Sections  : ${theoryPayload.sections.length} | Words: ${theoryPayload.wordCount} | Tables: ${tableCount} | ASCII Diagrams: ${asciiCount}`);
console.log(
  `Timeline Items   : ${theoryPayload.timeline.length} | Personalities: ${theoryPayload.importantPersonalities.length} | Stats: ${theoryPayload.statistics.length} | Quick Notes: ${theoryPayload.quickRevisionNotes.length} | Refs: ${theoryPayload.references.length}`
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
