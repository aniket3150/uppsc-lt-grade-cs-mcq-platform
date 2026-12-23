// Builder for Subject 3 (gs-03): Modern History of Bihar (बिहार का आधुनिक इतिहास)
// Generates:
//   - public/data/bihar-gs/theory/gs-03.json
//   - public/data/bihar-gs/questions/gs-03.json

import { writeGsTheory, writeGsQuestions, normalizeHindiStem } from '../bihar-gs-helper.mjs';
import { GS03_OVERVIEW, GS03_SECTIONS_PART1 } from './gs03/theory-part1.mjs';
import {
  GS03_SECTIONS_PART2,
  GS03_TIMELINE,
  GS03_PERSONALITIES,
  GS03_STATISTICS,
  GS03_CHAPTER_SUMMARY,
  GS03_QUICK_REVISION_NOTES,
  GS03_REFERENCES,
} from './gs03/theory-part2.mjs';
import { GS03_PYQS } from './gs03/q-pyqs.mjs';
import { GS03_SUB1_2 } from './gs03/q-sub1-2.mjs';
import { GS03_SUB3_4 } from './gs03/q-sub3-4.mjs';
import { GS03_SUB5_6_7 } from './gs03/q-sub5-6-7.mjs';

const theoryPayload = writeGsTheory('gs-03', {
  overview: GS03_OVERVIEW,
  sections: [...GS03_SECTIONS_PART1, ...GS03_SECTIONS_PART2],
  timeline: GS03_TIMELINE,
  importantPersonalities: GS03_PERSONALITIES,
  statistics: GS03_STATISTICS,
  chapterSummary: GS03_CHAPTER_SUMMARY,
  quickRevisionNotes: GS03_QUICK_REVISION_NOTES,
  references: GS03_REFERENCES,
});

const allRawQuestions = [...GS03_PYQS, ...GS03_SUB1_2, ...GS03_SUB3_4, ...GS03_SUB5_6_7];
const builtQuestions = writeGsQuestions('gs-03', allRawQuestions);

// Self-Audit matching validate-bihar-gs.mjs rules
const catCounts = {};
const formatCounts = {};
const diffCounts = {};
const ansCounts = { A: 0, B: 0, C: 0, D: 0 };
const subCounts = {};
const tagCounts = {};
const tokenBuckets = [];
const nearDups = [];
const errors = [];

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

for (const q of builtQuestions) {
  catCounts[q.question_type] = (catCounts[q.question_type] || 0) + 1;
  formatCounts[q.question_format] = (formatCounts[q.question_format] || 0) + 1;
  diffCounts[q.difficulty] = (diffCounts[q.difficulty] || 0) + 1;
  ansCounts[q.correct_answer] = (ansCounts[q.correct_answer] || 0) + 1;
  subCounts[q.subchapter] = (subCounts[q.subchapter] || 0) + 1;
  for (const t of q.exam_tags) tagCounts[t] = (tagCounts[t] || 0) + 1;

  if (MATH_FORBIDDEN_RE.test(q.question)) {
    errors.push(`${q.id}: forbidden math content`);
  }
  const seenOpt = new Set();
  for (const o of q.options) {
    const t = String(o.text || '').trim().toLowerCase();
    if (!t) errors.push(`${q.id}: empty option ${o.id}`);
    if (seenOpt.has(t)) errors.push(`${q.id}: duplicate option "${o.text}"`);
    seenOpt.add(t);
  }
  if (!q.explanation || q.explanation.trim().length < 25) {
    errors.push(`${q.id}: explanation too short`);
  }

  const norm = normalizeHindiStem(q.question);
  const toks = tokenSet(norm);
  if (toks.size >= 6) {
    for (const prev of tokenBuckets) {
      if (Math.abs(prev.toks.size - toks.size) <= 2 && jaccard(prev.toks, toks) >= 0.85) {
        nearDups.push(`${q.id} <-> ${prev.id} (J=${jaccard(prev.toks, toks).toFixed(2)}): "${q.question.slice(0, 60)}"`);
      }
    }
    tokenBuckets.push({ id: q.id, toks });
  }
}

console.log('\n=== GS-03 (Modern History of Bihar) SELF-AUDIT ===');
console.log(`Theory Sections  : ${theoryPayload.sections.length}`);
console.log(`Theory Words     : ${theoryPayload.wordCount}`);
console.log(`Timeline Events  : ${theoryPayload.timeline.length}`);
console.log(`Personalities    : ${theoryPayload.importantPersonalities.length}`);
console.log(`Statistics       : ${theoryPayload.statistics.length}`);
console.log(`Quick Notes      : ${theoryPayload.quickRevisionNotes.length}`);
console.log(`Raw Qs Supplied  : ${allRawQuestions.length}`);
console.log(`Unique Qs Written: ${builtQuestions.length}`);
console.log('Category Breakdown:', catCounts);
console.log('Format Breakdown  :', formatCounts);
console.log('Difficulty        :', diffCounts);
console.log('Answer Key Balance:', ansCounts);
console.log('Exam Tags         :', tagCounts);
console.log('Subchapter Counts :', subCounts);
console.log(`Audit Errors      : ${errors.length}`);
console.log(`Near-Dups (>=0.85): ${nearDups.length}`);
if (nearDups.length > 0) {
  for (const nd of nearDups) console.log('  NEAR-DUP:', nd);
}
if (errors.length > 0) {
  for (const e of errors) console.log('  ERROR:', e);
  process.exit(1);
}
