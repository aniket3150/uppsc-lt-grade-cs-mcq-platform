// Builder for Subject 11 (gs-11): Bihar Current Affairs (2025–2026) / बिहार समसामयिकी (2025–2026)
// Generates:
//   - public/data/bihar-gs/theory/gs-11.json
//   - public/data/bihar-gs/questions/gs-11.json
// Enforces:
//   1. Exact 5 subchapters matching BIHAR_GS_SUBJECTS (gs-11)
//   2. Theory wordCount >= 6,500 Hindi words + 2 ASCII diagrams + 4-status Project Matrix
//   3. 230–250 unique verified Hindi MCQs, ZERO Mathematics
//   4. Every CURRENT_AFFAIRS Q has exact event_date & source_title
//   5. Every SC4 infrastructure/development project Q has valid project_status (Proposed|Approved|Ongoing|Completed)
//   6. Strict PYQ authenticity: ACTUAL_PYQ has 4-digit year <= 2024 & 'BPSC Official Question Paper' (never 2025–26!)
//   7. Balanced A/B/C/D answer placement
//   8. ZERO intra-subject exact/near-duplicates AND ZERO cross-subject collisions against gs-01..gs-10 (and gs-12)

import fs from 'node:fs';
import path from 'node:path';
import { writeGsTheory, writeGsQuestions, normalizeHindiStem, GS_QUESTIONS_DIR } from '../bihar-gs-helper.mjs';
import { GS11_SUBCHAPTERS, GS11_SUBCHAPTER_LIST } from './gs11/constants.mjs';
import { GS11_OVERVIEW, GS11_SECTIONS_PART1 } from './gs11/theory-part1.mjs';
import { GS11_SECTIONS_PART2, GS11_METADATA } from './gs11/theory-part2.mjs';
import { GS11_PYQS } from './gs11/mcq-pyqs.mjs';
import { GS11_BATCH1 } from './gs11/mcq-batch1-polity-budget.mjs';
import { GS11_BATCH2 } from './gs11/mcq-batch2-schemes-policies.mjs';
import { GS11_BATCH3 } from './gs11/mcq-batch3-infra-projects.mjs';
import { GS11_BATCH4 } from './gs11/mcq-batch4-sports-awards-national.mjs';

const theoryPayload = {
  overview: GS11_OVERVIEW,
  sections: [...GS11_SECTIONS_PART1, ...GS11_SECTIONS_PART2],
  ...GS11_METADATA,
};

const writtenTheory = writeGsTheory('gs-11', theoryPayload);

const rawQuestions = [
  ...GS11_PYQS,
  ...GS11_BATCH1,
  ...GS11_BATCH2,
  ...GS11_BATCH3,
  ...GS11_BATCH4,
];

// Deterministic balanced A/B/C/D option placement for non-keepOrder items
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
  const seed = fnv32(`gs-11:${idx}:${q.question}`);
  const minCount = Math.min(...slotCounts);
  const candidates = [0, 1, 2, 3].filter((s) => slotCounts[s] === minCount);
  const targetSlot = candidates[seed % candidates.length];
  slotCounts[targetSlot]++;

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

const writtenQuestions = writeGsQuestions('gs-11', balancedQuestions);

// =========================================================================
// COMPREHENSIVE QUALITY, AUTHENTICITY & CROSS-SUBJECT AUDIT
// =========================================================================
const VALID_PROJECT_STATUS = new Set(['Proposed', 'Approved', 'Ongoing', 'Completed']);
const MATH_FORBIDDEN_RE =
  /(?:चक्रवृद्धि ब्याज|साधारण ब्याज|लघुत्तम समापवर्त्य|महत्तम समापवर्तक|त्रिभुज का क्षेत्रफल|वृत्त की त्रिज्या|हल कीजिए|द्विघात समीकरण|त्रिकोणमिति|लाभ-हानि प्रतिशत ज्ञात)/i;

function tokenSet(normStem) {
  return new Set(normStem.split(' ').filter((w) => w.length >= 3));
}
function jaccard(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const w of a) if (b.has(w)) inter++;
  return inter / (a.size + b.size - inter);
}

// Collect stems from ALL OTHER existing subjects (gs-01..gs-10, gs-12) for cross-subject collision guard
const otherStems = new Map();
const otherTokenBuckets = [];
let otherFilesChecked = 0;
if (fs.existsSync(GS_QUESTIONS_DIR)) {
  for (const file of fs.readdirSync(GS_QUESTIONS_DIR)) {
    if (!file.endsWith('.json') || file === 'gs-11.json') continue;
    try {
      const arr = JSON.parse(fs.readFileSync(path.join(GS_QUESTIONS_DIR, file), 'utf8'));
      otherFilesChecked++;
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
const byProjStatus = {};
const buckets = [];
const nearDups = [];
const crossNearDups = [];
const errors = [];

const exactDupCount = rawQuestions.length - writtenQuestions.length;
if (exactDupCount > 0) {
  errors.push(`Found ${exactDupCount} exact duplicate question(s) inside gs-11 raw input!`);
}

// Theory audits
if (writtenTheory.sections.length !== 5) {
  errors.push(`Expected 5 theory sections, got ${writtenTheory.sections.length}`);
}
for (let i = 0; i < GS11_SUBCHAPTER_LIST.length; i++) {
  if (writtenTheory.sections[i]?.subchapter !== GS11_SUBCHAPTER_LIST[i]) {
    errors.push(`Theory section ${i + 1} subchapter mismatch`);
  }
}
if (writtenTheory.wordCount < 6500) {
  errors.push(`Theory wordCount ${writtenTheory.wordCount} is below 6,500 minimum`);
}
const diagramCount = writtenTheory.sections.filter((s) => s.asciiMapOrDiagram).length;
if (diagramCount < 2) {
  errors.push(`Expected >= 2 ASCII diagrams in theory, got ${diagramCount}`);
}
if (writtenTheory.timeline.length < 24) {
  errors.push(`Expected >= 24 timeline entries, got ${writtenTheory.timeline.length}`);
}
if (writtenTheory.importantPersonalities.length < 14) {
  errors.push(`Expected >= 14 importantPersonalities, got ${writtenTheory.importantPersonalities.length}`);
}
if (writtenTheory.statistics.length < 14) {
  errors.push(`Expected >= 14 statistics, got ${writtenTheory.statistics.length}`);
}
if (writtenTheory.quickRevisionNotes.length < 22) {
  errors.push(`Expected >= 22 quickRevisionNotes, got ${writtenTheory.quickRevisionNotes.length}`);
}

// Question count audit
if (writtenQuestions.length < 230 || writtenQuestions.length > 255) {
  errors.push(`Unique question count ${writtenQuestions.length} outside target 230–250 range`);
}

for (const q of writtenQuestions) {
  byType[q.question_type] = (byType[q.question_type] || 0) + 1;
  byFormat[q.question_format] = (byFormat[q.question_format] || 0) + 1;
  byDiff[q.difficulty] = (byDiff[q.difficulty] || 0) + 1;
  byAns[q.correct_answer] = (byAns[q.correct_answer] || 0) + 1;
  bySub[q.subchapter] = (bySub[q.subchapter] || 0) + 1;
  if (q.project_status) {
    byProjStatus[q.project_status] = (byProjStatus[q.project_status] || 0) + 1;
  }
  for (const tg of q.exam_tags || []) {
    byTag[tg] = (byTag[tg] || 0) + 1;
  }

  if (!GS11_SUBCHAPTER_LIST.includes(q.subchapter)) {
    errors.push(`${q.id}: invalid subchapter "${q.subchapter}"`);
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

  // Current affairs strict metadata gate
  if (q.question_type === 'CURRENT_AFFAIRS') {
    if (!q.event_date || !/^\d{4}-\d{2}(-\d{2})?$/.test(q.event_date)) {
      errors.push(`${q.id}: CURRENT_AFFAIRS missing valid event_date (got "${q.event_date}")`);
    }
  }

  // SC4 infrastructure/development project status gate
  if (q.subchapter === GS11_SUBCHAPTERS.SC4) {
    if (!q.project_status || !VALID_PROJECT_STATUS.has(q.project_status)) {
      errors.push(`${q.id}: SC4 infrastructure Q missing valid project_status (got "${q.project_status}")`);
    }
  } else if (q.project_status && !VALID_PROJECT_STATUS.has(q.project_status)) {
    errors.push(`${q.id}: invalid project_status "${q.project_status}"`);
  }

  // Strict PYQ Authenticity Gate (never allow 2025/2026 event as ACTUAL_PYQ!)
  if (q.question_type === 'ACTUAL_PYQ') {
    if (!q.exam_year || !/^\d{4}$/.test(q.exam_year) || Number(q.exam_year) > 2024) {
      errors.push(`${q.id}: ACTUAL_PYQ must have verified historical exam_year <= 2024 (got "${q.exam_year}")`);
    }
    if (q.source_title !== 'BPSC Official Question Paper') {
      errors.push(`${q.id}: ACTUAL_PYQ must have source_title "BPSC Official Question Paper"`);
    }
  }

  // Distinct options gate
  const seenOpt = new Set();
  for (const o of q.options) {
    const t = o.text.trim().toLowerCase();
    if (!t || seenOpt.has(t)) errors.push(`${q.id}: invalid/duplicate option "${o.text}"`);
    seenOpt.add(t);
  }

  // Exact cross-subject duplicate check
  const norm = normalizeHindiStem(q.question);
  if (otherStems.has(norm)) {
    errors.push(`${q.id}: exact cross-subject duplicate with ${otherStems.get(norm)}`);
  }

  // Near-duplicate check (intra + cross-subject)
  const toks = tokenSet(norm);
  if (toks.size >= 6) {
    for (const prev of buckets) {
      const sim = jaccard(prev.toks, toks);
      if (Math.abs(prev.toks.size - toks.size) <= 2 && sim >= 0.85) {
        nearDups.push({
          a: prev.id,
          b: q.id,
          sim: sim.toFixed(2),
          qa: prev.q.slice(0, 75),
          qb: q.question.slice(0, 75),
        });
        break;
      }
    }
    buckets.push({ id: q.id, toks, q: q.question });

    for (const other of otherTokenBuckets) {
      const sim = jaccard(other.toks, toks);
      if (Math.abs(other.toks.size - toks.size) <= 2 && sim >= 0.85) {
        crossNearDups.push({
          ref: other.ref,
          b: q.id,
          sim: sim.toFixed(2),
          qa: other.q.slice(0, 75),
          qb: q.question.slice(0, 75),
        });
        break;
      }
    }
  }
}

const requiredTypes = [
  'ACTUAL_PYQ',
  'ADAPTED_PYQ',
  'CURRENT_AFFAIRS',
  'EXPECTED_PRACTICE',
  'RESEARCH_BASED_NEW',
  'CONCEPTUAL',
  'ADVANCED',
  'PYQ_BASED_NEW',
];
for (const rt of requiredTypes) {
  if (!byType[rt]) errors.push(`Missing required question_type: ${rt}`);
}

console.log('\n=== GS-11 (BIHAR CURRENT AFFAIRS 2025–2026) COMPREHENSIVE AUDIT REPORT ===');
console.log(`Theory Sections        : ${writtenTheory.sections.length} (expected 5)`);
console.log(`Theory WordCount       : ${writtenTheory.wordCount} (target >= 6,500)`);
console.log(`ASCII Diagrams         : ${diagramCount} (target >= 2)`);
console.log(`Timeline Events        : ${writtenTheory.timeline.length} (target >= 24)`);
console.log(`Personalities          : ${writtenTheory.importantPersonalities.length} (target >= 14)`);
console.log(`Statistics             : ${writtenTheory.statistics.length} (target >= 14)`);
console.log(`Quick Notes            : ${writtenTheory.quickRevisionNotes.length} (target >= 22)`);
console.log(`Total Raw Input        : ${rawQuestions.length}`);
console.log(`Total Unique Qs        : ${writtenQuestions.length} (Exact Dups Skipped: ${exactDupCount})`);
console.log(`Cross-Subject Checked  : ${otherFilesChecked} existing subject files (${otherStems.size} stems)`);
console.log('By Type                :', JSON.stringify(byType));
console.log('By Format              :', JSON.stringify(byFormat));
console.log('By Difficulty          :', JSON.stringify(byDiff));
console.log('By Answer Key          :', JSON.stringify(byAns));
console.log('By Project Status      :', JSON.stringify(byProjStatus));
console.log('By Exam Tags           :', JSON.stringify(byTag));
console.log('By Subchapter          :', JSON.stringify(bySub, null, 2));
console.log(`Intra Near-Dups >=0.85 : ${nearDups.length}`);
for (const nd of nearDups) {
  console.log(`  WARN ${nd.a} <-> ${nd.b} (sim=${nd.sim}): "${nd.qa}" vs "${nd.qb}"`);
}
console.log(`Cross Near-Dups >=0.85 : ${crossNearDups.length}`);
for (const nd of crossNearDups) {
  console.log(`  XWARN ${nd.ref} <-> ${nd.b} (sim=${nd.sim}): "${nd.qa}" vs "${nd.qb}"`);
}
console.log(`Validation Errors      : ${errors.length}`);
for (const e of errors) console.log('  ERR:', e);

if (errors.length > 0 || nearDups.length > 0 || crossNearDups.length > 0) {
  process.exit(1);
}
console.log('=== ALL GS-11 QUALITY, AUTHENTICITY & CROSS-SUBJECT GATES PASSED WITH 0 ERRORS! ===');
