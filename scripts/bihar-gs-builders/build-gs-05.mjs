// Builder for Subject 5 (gs-05): Bihar Economy (बिहार की अर्थव्यवस्था)
// HIGH PRIORITY FOR BPSC AEDO PRELIMS & COMMON FOR TRE 4.0
// Generates:
//   - public/data/bihar-gs/theory/gs-05.json
//   - public/data/bihar-gs/questions/gs-05.json

import { writeGsTheory, writeGsQuestions, normalizeHindiStem } from '../bihar-gs-helper.mjs';
import { GS05_SUBCHAPTERS } from './gs05/constants.mjs';
import { GS05_OVERVIEW, GS05_SECTIONS_PART1 } from './gs05/theory-part1.mjs';
import {
  GS05_SECTIONS_PART2,
  GS05_TIMELINE,
  GS05_PERSONALITIES,
  GS05_STATISTICS,
  GS05_CHAPTER_SUMMARY,
  GS05_QUICK_NOTES,
  GS05_REFERENCES,
} from './gs05/theory-part2.mjs';
import { GS05_PYQS } from './gs05/mcq-pyqs.mjs';
import { GS05_BATCH1 } from './gs05/mcq-batch1-hist-agri.mjs';
import { GS05_BATCH2 } from './gs05/mcq-batch2-ind-infra.mjs';
import { GS05_BATCH3 } from './gs05/mcq-batch3-budget-schemes.mjs';

const theoryPayload = {
  overview: GS05_OVERVIEW,
  sections: [...GS05_SECTIONS_PART1, ...GS05_SECTIONS_PART2],
  timeline: GS05_TIMELINE,
  importantPersonalities: GS05_PERSONALITIES,
  statistics: GS05_STATISTICS,
  chapterSummary: GS05_CHAPTER_SUMMARY,
  quickRevisionNotes: GS05_QUICK_NOTES,
  references: GS05_REFERENCES,
};

const writtenTheory = writeGsTheory('gs-05', theoryPayload);

const rawQuestions = [
  ...GS05_PYQS,
  ...GS05_BATCH1,
  ...GS05_BATCH2,
  ...GS05_BATCH3,
];

// Deterministic balanced A/B/C/D option placement for non-keepOrder items
// (Eliminates LCG low-bit correlation while keeping keepOrder items untouched)
function fnv32(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const slotCounts = [0, 0, 0, 0];
for (const q of rawQuestions) {
  if (q.keepOrder && typeof q.correctIndex === 'number') {
    slotCounts[q.correctIndex]++;
  }
}

const balancedQuestions = rawQuestions.map((q, idx) => {
  if (q.keepOrder && Array.isArray(q.options) && typeof q.correctIndex === 'number') {
    return q;
  }
  const seed = fnv32(`gs-05:${idx}:${q.question}`);
  // Deterministically pick among slots with minimum count
  const minCount = Math.min(...slotCounts);
  const candidates = [0, 1, 2, 3].filter((s) => slotCounts[s] === minCount);
  const targetSlot = candidates[seed % candidates.length];
  slotCounts[targetSlot]++;

  // Deterministically shuffle the 3 distractors
  const d = [...q.distractors];
  const p = (seed >>> 8) % 6;
  const perms = [
    [0, 1, 2],
    [0, 2, 1],
    [1, 0, 2],
    [1, 2, 0],
    [2, 0, 1],
    [2, 1, 0],
  ];
  const shuffledD = perms[p].map((i) => d[i]);
  const options = [];
  let di = 0;
  for (let s = 0; s < 4; s++) {
    options.push(s === targetSlot ? q.correctText : shuffledD[di++]);
  }
  return {
    ...q,
    options,
    correctIndex: targetSlot,
    keepOrder: true,
  };
});

const writtenQuestions = writeGsQuestions('gs-05', balancedQuestions);

// =========================================================================
// COMPREHENSIVE QUALITY & AUTHENTICITY AUDIT
// =========================================================================
function tokenSet(normStem) {
  return new Set(normStem.split(' ').filter((w) => w.length >= 3));
}
function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
}

const validSubs = new Set(Object.values(GS05_SUBCHAPTERS));
const requiredNonPyqTypes = [
  'PYQ_BASED_NEW',
  'RESEARCH_BASED_NEW',
  'CONCEPTUAL',
  'ADVANCED',
  'CURRENT_AFFAIRS',
  'EXPECTED_PRACTICE',
];
const requiredFormats = [
  'Factual',
  'Conceptual',
  'Location-Based',
  'Map-Based',
  'Statement-Based',
  'Match the Following',
  'Assertion-Reason',
  'Chronology',
  'Analytical',
  'Current Affairs',
  'PYQ-Conceptual',
];

const mathRegex = /(?:चक्रवृद्धि ब्याज|साधारण ब्याज|लघुत्तम समापवर्त्य|महत्तम समापवर्तक|त्रिभुज का क्षेत्रफल|वृत्त की त्रिज्या|हल कीजिए|ज्ञात कीजिए:\s*\d+\s*[\+\-\*\/x]|समीकरण का मान|अनुपात और समानुपात|लाभ-हानि प्रतिशत ज्ञात)/i;

const byType = {};
const byFormat = {};
const byDiff = {};
const byAns = { A: 0, B: 0, C: 0, D: 0 };
const bySub = {};
const byTag = {};
const buckets = [];
const nearDups = [];
const errors = [];

const exactDupCount = rawQuestions.length - writtenQuestions.length;
if (exactDupCount > 0) {
  errors.push(`Found ${exactDupCount} exact duplicate question(s) in raw input!`);
}

for (const q of writtenQuestions) {
  byType[q.question_type] = (byType[q.question_type] || 0) + 1;
  byFormat[q.question_format] = (byFormat[q.question_format] || 0) + 1;
  byDiff[q.difficulty] = (byDiff[q.difficulty] || 0) + 1;
  byAns[q.correct_answer] = (byAns[q.correct_answer] || 0) + 1;
  bySub[q.subchapter] = (bySub[q.subchapter] || 0) + 1;
  for (const tag of q.exam_tags || []) {
    byTag[tag] = (byTag[tag] || 0) + 1;
  }

  if (!validSubs.has(q.subchapter)) {
    errors.push(`${q.id}: invalid subchapter "${q.subchapter}"`);
  }
  if (!q.explanation || q.explanation.trim().length < 25) {
    errors.push(`${q.id}: explanation too short`);
  }
  if (!q.background_info || q.background_info.trim().length < 15) {
    errors.push(`${q.id}: background_info missing or too short`);
  }
  if (mathRegex.test(q.question)) {
    errors.push(`${q.id}: flagged as potential Mathematics calculation question`);
  }
  if (q.question_type === 'ACTUAL_PYQ') {
    if (!q.exam_year || !/^\d{4}$/.test(q.exam_year) || q.source_title !== 'BPSC Official Question Paper') {
      errors.push(`${q.id}: ACTUAL_PYQ authenticity violation`);
    }
  }
  if (q.question_type === 'MEMORY_BASED_PYQ' && q.exam_year !== null) {
    errors.push(`${q.id}: MEMORY_BASED_PYQ must have exam_year: null`);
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
        nearDups.push({
          a: prev.id,
          b: q.id,
          sim: sim.toFixed(2),
          qa: prev.q.slice(0, 70),
          qb: q.question.slice(0, 70),
        });
        break;
      }
    }
    buckets.push({ id: q.id, toks, q: q.question });
  }
}

for (const rt of requiredNonPyqTypes) {
  if (!byType[rt]) errors.push(`Missing required question_type: ${rt}`);
}
for (const rf of requiredFormats) {
  if (!byFormat[rf]) errors.push(`Missing required question_format: ${rf}`);
}
if (nearDups.length > 0) {
  errors.push(`Found ${nearDups.length} near-duplicate pair(s) >= 0.85`);
}
if (writtenTheory.sections.length !== 6) {
  errors.push(`Expected 6 theory sections, got ${writtenTheory.sections.length}`);
}
if (writtenTheory.wordCount < 8000) {
  errors.push(`Theory wordCount ${writtenTheory.wordCount} < 8000`);
}
if (writtenQuestions.length < 270 || writtenQuestions.length > 290) {
  errors.push(`Unique questions ${writtenQuestions.length} outside 270–290 target range`);
}

const part2Diagrams = GS05_SECTIONS_PART2.filter((s) => s.asciiMapOrDiagram).length;
const totalDiagrams = writtenTheory.sections.filter((s) => s.asciiMapOrDiagram).length;
const part2Tables = GS05_SECTIONS_PART2.reduce((acc, s) => acc + (s.tables?.length || 0), 0);

console.log('\n=== GS-05 (BIHAR ECONOMY) COMPREHENSIVE AUDIT REPORT ===');
console.log(`Theory Sections     : ${writtenTheory.sections.length} (expected 6)`);
console.log(`Theory WordCount    : ${writtenTheory.wordCount} (target >= 8000)`);
console.log(`Timeline Items      : ${writtenTheory.timeline.length} (target >= 18)`);
console.log(`Personalities       : ${writtenTheory.importantPersonalities.length} (target >= 10)`);
console.log(`Statistics          : ${writtenTheory.statistics.length} (target >= 12)`);
console.log(`Quick Notes         : ${writtenTheory.quickRevisionNotes.length} (target >= 20)`);
console.log(`ASCII Diagrams      : ${totalDiagrams} total (Part 2: ${part2Diagrams})`);
console.log(`Part 2 Tables       : ${part2Tables}`);
console.log(`Total Raw Input     : ${rawQuestions.length}`);
console.log(`Total Unique Qs     : ${writtenQuestions.length} (Exact Dups Skipped: ${exactDupCount})`);
console.log('By Type             :', JSON.stringify(byType));
console.log('By Format           :', JSON.stringify(byFormat));
console.log('By Difficulty       :', JSON.stringify(byDiff));
console.log('By Answer Key       :', JSON.stringify(byAns));
console.log('By Exam Tags        :', JSON.stringify(byTag));
console.log('By Subchapter       :', JSON.stringify(bySub, null, 2));
console.log(`Near-Dups (>=0.85)  : ${nearDups.length}`);
for (const nd of nearDups) {
  console.log(`  WARN [${nd.sim}] ${nd.a} vs ${nd.b}: "${nd.qa}" <-> "${nd.qb}"`);
}
console.log(`Audit Errors        : ${errors.length}`);
for (const e of errors) console.log('  ERR:', e);

if (errors.length > 0) {
  process.exit(1);
}
console.log('ALL GS-05 QUALITY GATES PASSED WITH 0 ERRORS!');
