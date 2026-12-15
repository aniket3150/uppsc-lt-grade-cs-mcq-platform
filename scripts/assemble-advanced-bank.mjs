// Universal assembler for the Bihar TRE 4.0 Advanced Question Bank.
// Loads every authored part file in scripts/adv-builders, normalizes raw makeQ-input
// objects and pre-built makeQ outputs alike, removes duplicates / invalid items
// (never fabricating anything), renumbers deterministically, and writes
// public/data/advanced/adv-ch-XX.json (only real authored questions, capped at 200).
//
// Usage: node scripts/assemble-advanced-bank.mjs [--dry]

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { makeQ } from './advanced-bank-helper.mjs';
import { CHAPTERS_MANIFEST } from './chapters-manifest.mjs';

const DRY = process.argv.includes('--dry');
const BUILDERS_DIR = path.resolve('scripts/adv-builders');
const OUT_DIR = path.resolve('public/data/advanced');
const TARGET = 200;

const ALLOWED_CATS = new Set(['Textbook-Based', 'Conceptual', 'Application-Based', 'Expected Examination']);
const ALLOWED_DIFFS = new Set(['Easy', 'Moderate', 'Difficult']);
const ALLOWED_PRIOS = new Set(['High', 'Medium', 'Low']);

// Ordered part files per chapter (order = question order)
const CHAPTER_PARTS = {
  '01': ['ch01-conceptual-a.mjs', 'ch01-conceptual-b.mjs', 'ch01-numericals.mjs', 'ch01-extra.mjs'],
  '02': ['ch02-conceptual-a.mjs', 'ch02-conceptual-b.mjs', 'ch02-numericals-a.mjs', 'ch02-extra.mjs'],
  '03': ['ch03-part1.mjs', 'ch03-part2.mjs', 'ch03-extra.mjs'],
  '04': ['ch04-part1.mjs', 'ch04-part2.mjs', 'ch04-extra.mjs'],
  '05': ['ch05-part1.mjs', 'ch05-part2.mjs', 'ch05-extra.mjs'],
  '06': ['ch06-part1.mjs', 'ch06-part2.mjs', 'ch06-extra.mjs'],
  '07': ['ch07-part1.mjs', 'ch07-part2.mjs', 'ch07-extra.mjs'],
  '08': ['ch08-part1.mjs', 'ch08-part2.mjs', 'ch08-extra.mjs'],
  '09': ['ch09-part1.mjs', 'ch09-part2.mjs', 'ch09-numericals.mjs', 'ch09-extra.mjs'],
  '10': ['ch10-part1.mjs', 'ch10-part2.mjs', 'ch10-verified.mjs', 'ch10-extra.mjs'],
  '11': ['ch11-data-part1.mjs', 'ch11-data-part2.mjs', 'ch11-data-difficult.mjs', 'ch11-extra.mjs'],
  '12': ['ch12-data-part1.mjs', 'ch12-data-part2.mjs', 'ch12-extra.mjs'],
  '13': ['ch13-part1.mjs', 'ch13-part2.mjs', 'ch13-extra.mjs'],
  '14': ['ch14-part1.mjs', 'ch14-part2.mjs', 'ch14-extra.mjs'],
};

export function normalizeStem(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^a-z0-9\u0900-\u097f\s+\-*/=<>()[\]{}]/g, '')
    .trim();
}

function normOpt(t) {
  // Case-SENSITIVE comparison: code outputs like "Data science" vs "Data Science" are distinct answers.
  return String(t || '').replace(/\s+/g, ' ').trim();
}

async function loadPartItems(file) {
  const full = path.join(BUILDERS_DIR, file);
  if (!fs.existsSync(full)) return null;
  const mod = await import(pathToFileURL(full).href);
  const items = [];
  for (const [, val] of Object.entries(mod)) {
    if (Array.isArray(val)) items.push(...val);
    else if (typeof val === 'function') {
      const res = await val();
      if (Array.isArray(res)) items.push(...res);
    }
  }
  return items;
}

// Convert raw or pre-built item to a canonical makeQ output; returns {q} or {error}
function canonicalize(item, chapter, qNum) {
  try {
    if (item && Array.isArray(item.options) && item.correctAnswer) {
      // Already built by makeQ: re-stamp chapter metadata + numbering only.
      return {
        q: {
          ...item,
          id: `adv-ch${chapter.id}-q${String(qNum).padStart(3, '0')}`,
          chapterId: chapter.id,
          chapterName: chapter.name,
          questionNumber: qNum,
          examRelevance: 'Bihar TRE 4.0 PGT CS (Class 11–12)',
          verificationStatus: 'verified',
        },
      };
    }
    const q = makeQ({
      ...item,
      chapterId: chapter.id,
      chapterName: chapter.name,
      questionNumber: qNum,
      examRelevance: 'Bihar TRE 4.0 PGT CS (Class 11–12)',
    });
    return { q };
  } catch (e) {
    return { error: e.message };
  }
}

function validateQ(q) {
  const errs = [];
  if (normalizeStem(q.questionText).length < 15) errs.push('short questionText');
  if (!Array.isArray(q.options) || q.options.length !== 4) errs.push('needs 4 options');
  else {
    const seen = new Set();
    for (const o of q.options) {
      const t = normOpt(o.text);
      if (!t) errs.push(`empty option ${o.id}`);
      if (seen.has(t)) errs.push(`duplicate option "${t}"`);
      seen.add(t);
    }
    const correctOpt = q.options.find((o) => o.id === q.correctAnswer);
    if (!correctOpt) errs.push('invalid correctAnswer');
  }
  if (!q.explanation || q.explanation.trim().length < 25) errs.push('short explanation');
  if (!q.conceptSummary || q.conceptSummary.trim().length < 15) errs.push('short conceptSummary');
  if (!q.example || q.example.trim().length < 10) errs.push('short example');
  if (!q.sourceReference || q.sourceReference.trim().length < 5) errs.push('missing sourceReference');
  if (!q.conceptTag || q.conceptTag.trim().length < 3) errs.push('missing conceptTag');
  if (!q.subChapter || q.subChapter.trim().length < 3) errs.push('missing subChapter');
  for (const k of ['A', 'B', 'C', 'D']) {
    if (!q.wrongOptionNotes?.[k] || String(q.wrongOptionNotes[k]).trim().length < 8) errs.push(`short note ${k}`);
  }
  if (!ALLOWED_DIFFS.has(q.difficulty)) errs.push(`bad difficulty ${q.difficulty}`);
  if (!ALLOWED_CATS.has(q.category)) errs.push(`bad category ${q.category}`);
  if (!ALLOWED_PRIOS.has(q.priority)) errs.push(`bad priority ${q.priority}`);
  return errs;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const globalStems = new Set();
  const report = [];
  let grand = 0;

  for (const chapter of CHAPTERS_MANIFEST) {
    const parts = CHAPTER_PARTS[chapter.id] || [];
    const raw = [];
    const loadErrors = [];
    for (const p of parts) {
      try {
        const items = await loadPartItems(p);
        if (items) raw.push(...items.map((it) => ({ it, src: p })));
      } catch (e) {
        loadErrors.push(`${p}: ${e.message.split('\n')[0]}`);
      }
    }

    const accepted = [];
    const rejected = [];
    let dupCount = 0;
    for (const { it, src } of raw) {
      const res = canonicalize(it, chapter, accepted.length + 1);
      if (res.error) {
        rejected.push(`${src}: ${res.error}`);
        continue;
      }
      const errs = validateQ(res.q);
      if (errs.length) {
        rejected.push(`${src}: "${String(res.q.questionText).slice(0, 50)}" -> ${errs.join('; ')}`);
        continue;
      }
      const stem = normalizeStem(res.q.questionText);
      if (globalStems.has(stem)) {
        dupCount++;
        continue;
      }
      if (accepted.length >= TARGET) continue; // never exceed 200
      globalStems.add(stem);
      accepted.push(res.q);
    }

    grand += accepted.length;
    report.push({
      id: chapter.id,
      name: chapter.shortName,
      raw: raw.length,
      accepted: accepted.length,
      shortfall: Math.max(0, TARGET - accepted.length),
      duplicatesRemoved: dupCount,
      rejected,
      loadErrors,
    });

    if (!DRY && accepted.length > 0) {
      fs.writeFileSync(path.join(OUT_DIR, `adv-ch-${chapter.id}.json`), JSON.stringify(accepted, null, 2), 'utf8');
    }
  }

  console.log('\nCh | Raw | Accepted | Shortfall | Dups | Rejected | LoadErr');
  for (const r of report) {
    console.log(
      `${r.id} | ${r.raw} | ${r.accepted} | ${r.shortfall} | ${r.duplicatesRemoved} | ${r.rejected.length} | ${r.loadErrors.length}  (${r.name})`
    );
  }
  console.log(`TOTAL ACCEPTED: ${grand} / ${TARGET * CHAPTERS_MANIFEST.length}`);
  for (const r of report) {
    for (const e of r.loadErrors) console.log(`  [LOAD ${r.id}] ${e}`);
    for (const e of r.rejected.slice(0, 15)) console.log(`  [REJECT ${r.id}] ${e}`);
  }
  fs.writeFileSync(
    path.resolve('scripts/adv-builders/assembly-report.json'),
    JSON.stringify(report, null, 2),
    'utf8'
  );
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
