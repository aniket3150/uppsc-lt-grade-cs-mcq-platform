// Builder for Subject 4 (gs-04): Bihar Geography (बिहार का भूगोल)
// Generates:
//   - public/data/bihar-gs/theory/gs-04.json
//   - public/data/bihar-gs/questions/gs-04.json

import { writeGsTheory, writeGsQuestions, normalizeHindiStem } from '../bihar-gs-helper.mjs';
import { GS04_OVERVIEW, GS04_THEORY_PART1 } from './gs04/theory-part1.mjs';
import { GS04_THEORY_PART2, GS04_METADATA } from './gs04/theory-part2.mjs';
import { GS04_PYQS } from './gs04/mcq-pyqs.mjs';
import { GS04_BATCH1 } from './gs04/mcq-batch1-borders-physical.mjs';
import { GS04_BATCH2 } from './gs04/mcq-batch2-districts-divisions.mjs';
import { GS04_BATCH3 } from './gs04/mcq-batch3-rivers-climate.mjs';
import { GS04_BATCH4 } from './gs04/mcq-batch4-agro-forests-minerals.mjs';
import { GS04_BATCH5 } from './gs04/mcq-batch5-advanced-map-statement.mjs';

const theoryPayload = {
  overview: GS04_OVERVIEW,
  sections: [...GS04_THEORY_PART1, ...GS04_THEORY_PART2],
  ...GS04_METADATA,
};

const writtenTheory = writeGsTheory('gs-04', theoryPayload);

const rawQuestions = [
  ...GS04_PYQS,
  ...GS04_BATCH1,
  ...GS04_BATCH2,
  ...GS04_BATCH3,
  ...GS04_BATCH4,
  ...GS04_BATCH5,
];

const writtenQuestions = writeGsQuestions('gs-04', rawQuestions);

// --- Built-in Comprehensive Quality Audit ---
function tokenSet(normStem) {
  return new Set(normStem.split(' ').filter((w) => w.length >= 3));
}
function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
}

const byType = {};
const byFormat = {};
const byDiff = {};
const byAns = { A: 0, B: 0, C: 0, D: 0 };
const bySub = {};
const buckets = [];
const nearDups = [];
const errors = [];

for (const q of writtenQuestions) {
  byType[q.question_type] = (byType[q.question_type] || 0) + 1;
  byFormat[q.question_format] = (byFormat[q.question_format] || 0) + 1;
  byDiff[q.difficulty] = (byDiff[q.difficulty] || 0) + 1;
  byAns[q.correct_answer] = (byAns[q.correct_answer] || 0) + 1;
  bySub[q.subchapter] = (bySub[q.subchapter] || 0) + 1;

  if (!q.explanation || q.explanation.trim().length < 25) {
    errors.push(`${q.id}: explanation too short`);
  }
  if (!q.background_info || q.background_info.trim().length < 15) {
    errors.push(`${q.id}: background_info missing or too short`);
  }
  const seenOpt = new Set();
  for (const o of q.options) {
    const t = o.text.trim().toLowerCase();
    if (!t || seenOpt.has(t)) errors.push(`${q.id}: invalid/duplicate option "${o.text}"`);
    seenOpt.add(t);
  }

  const norm = normalizeHindiStem(q.question);
  const toks = tokenSet(norm);
  if (toks.size >= 6) {
    for (const prev of buckets) {
      const sim = jaccard(prev.toks, toks);
      if (Math.abs(prev.toks.size - toks.size) <= 2 && sim >= 0.85) {
        nearDups.push({ a: prev.id, b: q.id, sim: sim.toFixed(2), qa: prev.q.slice(0, 60), qb: q.question.slice(0, 60) });
        break;
      }
    }
    buckets.push({ id: q.id, toks, q: q.question });
  }
}

console.log('\n=== GS-04 (BIHAR GEOGRAPHY) AUDIT REPORT ===');
console.log(`Theory Sections  : ${writtenTheory.sections.length}`);
console.log(`Theory WordCount : ${writtenTheory.wordCount}`);
console.log(`Total Raw Input  : ${rawQuestions.length}`);
console.log(`Total Unique Qs  : ${writtenQuestions.length}`);
console.log('By Type          :', JSON.stringify(byType));
console.log('By Format        :', JSON.stringify(byFormat));
console.log('By Difficulty    :', JSON.stringify(byDiff));
console.log('By Answer Key    :', JSON.stringify(byAns));
console.log('By Subchapter    :', JSON.stringify(bySub, null, 2));
console.log(`Near-Dups (>=0.85): ${nearDups.length}`);
for (const nd of nearDups) {
  console.log(`  WARN [${nd.sim}] ${nd.a} vs ${nd.b}: "${nd.qa}" <-> "${nd.qb}"`);
}
console.log(`Errors           : ${errors.length}`);
for (const e of errors) console.log('  ERR:', e);

if (writtenTheory.wordCount < 4500) {
  console.error(`FAIL: Theory wordCount ${writtenTheory.wordCount} < 4500`);
  process.exit(1);
}
if (writtenQuestions.length < 340) {
  console.error(`FAIL: Unique questions ${writtenQuestions.length} < 340`);
  process.exit(1);
}
if (errors.length > 0) {
  process.exit(1);
}
console.log('ALL GS-04 QUALITY GATES PASSED!');
