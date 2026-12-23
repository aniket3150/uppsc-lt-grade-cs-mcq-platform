// Builder for Subject 10 (gs-10): Bihar Environment and Biodiversity (बिहार का पर्यावरण एवं जैव विविधता)
// Generates:
//   - public/data/bihar-gs/theory/gs-10.json
//   - public/data/bihar-gs/questions/gs-10.json

import fs from 'node:fs';
import path from 'node:path';
import { writeGsTheory, writeGsQuestions, normalizeHindiStem, GS_QUESTIONS_DIR } from '../bihar-gs-helper.mjs';
import { GS10_OVERVIEW, GS10_THEORY_PART1, GS10_SUBCHAPTERS } from './gs10/theory-part1.mjs';
import { GS10_THEORY_PART2, GS10_METADATA } from './gs10/theory-part2.mjs';
import { GS10_PYQS } from './gs10/mcq-pyqs.mjs';
import { GS10_BATCH1 } from './gs10/mcq-batch1-vtr-sanctuaries-isfr.mjs';
import { GS10_BATCH2 } from './gs10/mcq-batch2-wetlands-ramsar.mjs';
import { GS10_BATCH3 } from './gs10/mcq-batch3-birds-dolphin-biodiv.mjs';
import { GS10_BATCH4 } from './gs10/mcq-batch4-challenges-conservation.mjs';

const theoryPayload = {
  overview: GS10_OVERVIEW,
  sections: [...GS10_THEORY_PART1, ...GS10_THEORY_PART2],
  ...GS10_METADATA,
};

const writtenTheory = writeGsTheory('gs-10', theoryPayload);

const rawQuestions = [
  ...GS10_PYQS,
  ...GS10_BATCH1,
  ...GS10_BATCH2,
  ...GS10_BATCH3,
  ...GS10_BATCH4,
];

const writtenQuestions = writeGsQuestions('gs-10', rawQuestions);

// --- Built-in Comprehensive Quality Audit ---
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

// Collect stems from all OTHER existing subjects (gs-01..gs-09, gs-11..gs-12) to prevent cross-subject duplicates
const otherStems = new Map();
const otherTokenBuckets = [];
if (fs.existsSync(GS_QUESTIONS_DIR)) {
  for (const file of fs.readdirSync(GS_QUESTIONS_DIR)) {
    if (!file.endsWith('.json') || file === 'gs-10.json') continue;
    try {
      const arr = JSON.parse(fs.readFileSync(path.join(GS_QUESTIONS_DIR, file), 'utf8'));
      for (const q of arr) {
        const ns = normalizeHindiStem(q.question);
        otherStems.set(ns, `${file}:${q.id}`);
        const toks = tokenSet(ns);
        if (toks.size >= 6) {
          otherTokenBuckets.push({ ref: `${file}:${q.id}`, toks, q: q.question });
        }
      }
    } catch {
      // ignore unreadable
    }
  }
}

const byType = {};
const byFormat = {};
const byDiff = {};
const byAns = { A: 0, B: 0, C: 0, D: 0 };
const bySub = {};
const byTag = {};
const buckets = [];
const nearDups = [];
const crossNearDups = [];
const errors = [];

// Verify all 4 subchapters present in theory
if (writtenTheory.sections.length !== 4) {
  errors.push(`Expected 4 theory sections, got ${writtenTheory.sections.length}`);
}
for (let i = 0; i < GS10_SUBCHAPTERS.length; i++) {
  if (writtenTheory.sections[i]?.subchapter !== GS10_SUBCHAPTERS[i]) {
    errors.push(`Theory section ${i + 1} subchapter mismatch`);
  }
}
if (writtenTheory.wordCount < 6500) {
  errors.push(`Theory wordCount ${writtenTheory.wordCount} is below 6,500 minimum`);
}
if (writtenQuestions.length < 230) {
  errors.push(`Unique question count ${writtenQuestions.length} is below 230 minimum`);
}

for (const q of writtenQuestions) {
  byType[q.question_type] = (byType[q.question_type] || 0) + 1;
  byFormat[q.question_format] = (byFormat[q.question_format] || 0) + 1;
  byDiff[q.difficulty] = (byDiff[q.difficulty] || 0) + 1;
  byAns[q.correct_answer] = (byAns[q.correct_answer] || 0) + 1;
  bySub[q.subchapter] = (bySub[q.subchapter] || 0) + 1;
  for (const tg of q.exam_tags || []) {
    byTag[tg] = (byTag[tg] || 0) + 1;
  }

  if (!GS10_SUBCHAPTERS.includes(q.subchapter)) {
    errors.push(`${q.id}: unknown subchapter "${q.subchapter}"`);
  }
  if (!q.explanation || q.explanation.trim().length < 25) {
    errors.push(`${q.id}: explanation too short`);
  }
  if (!q.background_info || q.background_info.trim().length < 15) {
    errors.push(`${q.id}: background_info missing or too short`);
  }
  if (!q.source_title || q.source_title.trim().length < 5) {
    errors.push(`${q.id}: source_title missing or too short`);
  }
  if (MATH_FORBIDDEN_RE.test(q.question)) {
    errors.push(`${q.id}: forbidden mathematics content`);
  }

  const seenOpt = new Set();
  for (const o of q.options) {
    const t = o.text.trim().toLowerCase();
    if (!t || seenOpt.has(t)) errors.push(`${q.id}: invalid/duplicate option "${o.text}"`);
    seenOpt.add(t);
  }

  const norm = normalizeHindiStem(q.question);
  if (otherStems.has(norm)) {
    errors.push(`${q.id}: exact cross-subject duplicate with ${otherStems.get(norm)}`);
  }

  const toks = tokenSet(norm);
  if (toks.size >= 6) {
    for (const prev of buckets) {
      const sim = jaccard(prev.toks, toks);
      if (Math.abs(prev.toks.size - toks.size) <= 2 && sim >= 0.85) {
        nearDups.push({ a: prev.id, b: q.id, sim: sim.toFixed(2), qa: prev.q.slice(0, 75), qb: q.question.slice(0, 75) });
        break;
      }
    }
    buckets.push({ id: q.id, toks, q: q.question });

    for (const other of otherTokenBuckets) {
      const sim = jaccard(other.toks, toks);
      if (Math.abs(other.toks.size - toks.size) <= 2 && sim >= 0.85) {
        crossNearDups.push({ ref: other.ref, b: q.id, sim: sim.toFixed(2), qa: other.q.slice(0, 75), qb: q.question.slice(0, 75) });
        break;
      }
    }
  }
}

console.log('\n=== GS-10 (BIHAR ENVIRONMENT & BIODIVERSITY) AUDIT REPORT ===');
console.log(`Theory Sections       : ${writtenTheory.sections.length}`);
console.log(`Theory WordCount      : ${writtenTheory.wordCount}`);
console.log(`Total Raw Input       : ${rawQuestions.length}`);
console.log(`Total Unique Qs       : ${writtenQuestions.length}`);
console.log('By Type               :', JSON.stringify(byType));
console.log('By Format             :', JSON.stringify(byFormat));
console.log('By Difficulty         :', JSON.stringify(byDiff));
console.log('By Answer Key         :', JSON.stringify(byAns));
console.log('By Exam Tag           :', JSON.stringify(byTag));
console.log('By Subchapter         :', JSON.stringify(bySub, null, 2));
console.log(`Intra Near-Dups >=0.85: ${nearDups.length}`);
for (const nd of nearDups) {
  console.log(`  WARN ${nd.a} <-> ${nd.b} (sim=${nd.sim}): "${nd.qa}" vs "${nd.qb}"`);
}
console.log(`Cross Near-Dups >=0.85: ${crossNearDups.length}`);
for (const nd of crossNearDups) {
  console.log(`  XWARN ${nd.ref} <-> ${nd.b} (sim=${nd.sim}): "${nd.qa}" vs "${nd.qb}"`);
}
console.log(`Validation Errors     : ${errors.length}`);
for (const e of errors) {
  console.log('  ERR:', e);
}
if (errors.length > 0 || nearDups.length > 0 || crossNearDups.length > 0) {
  process.exit(1);
}
console.log('=== GS-10 BUILD & AUDIT PASSED WITH 0 ERRORS ===');
