import assert from 'node:assert/strict';
import { makeQ, writeChapterJson } from '../advanced-bank-helper.mjs';
import { buildCh13Part1 } from './ch13-part1.mjs';
import { buildCh13Part2 } from './ch13-part2.mjs';
import { buildCh14Part1 } from './ch14-part1.mjs';
import { buildCh14Part2 } from './ch14-part2.mjs';

// Ensure makeQ is imported & available
assert.equal(typeof makeQ, 'function');

const ALLOWED_CATEGORIES = new Set([
  'Textbook-Based',
  'Conceptual',
  'Application-Based',
  'Expected Examination',
]);
const ALLOWED_DIFFS = new Set(['Easy', 'Moderate', 'Difficult']);
const ALLOWED_PRIOS = new Set(['High', 'Medium', 'Low']);
const VALID_ANS = new Set(['A', 'B', 'C', 'D']);

function normalizeStem(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^a-z0-9\u0900-\u097f\s+\-*/=<>()[\]{}]/g, '')
    .trim();
}

function validateChapter(chId, qs, globalStems, globalIds) {
  assert.equal(qs.length, 200, `Ch ${chId}: expected 200 questions, got ${qs.length}`);

  const diffCounts = { Easy: 0, Moderate: 0, Difficult: 0 };
  const prioCounts = { High: 0, Medium: 0, Low: 0 };
  const catCounts = {};
  const ansCounts = { A: 0, B: 0, C: 0, D: 0 };
  const subCounts = {};

  for (let i = 0; i < qs.length; i++) {
    const q = qs[i];
    const loc = `Ch${chId} Q${i + 1} (${q.id})`;

    assert.equal(q.chapterId, chId, `${loc}: chapterId mismatch`);
    assert.equal(q.questionNumber, i + 1, `${loc}: questionNumber mismatch`);
    assert.ok(!globalIds.has(q.id), `${loc}: duplicate id`);
    globalIds.add(q.id);

    const norm = normalizeStem(q.questionText);
    assert.ok(norm.length >= 15, `${loc}: short questionText`);
    assert.ok(!globalStems.has(norm), `${loc}: duplicate questionText "${q.questionText.slice(0, 60)}"`);
    globalStems.add(norm);

    assert.equal(q.options.length, 4, `${loc}: must have 4 options`);
    assert.equal(q.options.map((o) => o.id).join(''), 'ABCD', `${loc}: option ids must be ABCD`);
    const optSet = new Set();
    for (const o of q.options) {
      const t = String(o.text || '').trim();
      assert.ok(t.length > 0, `${loc}: empty option ${o.id}`);
      const lt = t.toLowerCase();
      assert.ok(!optSet.has(lt), `${loc}: duplicate option "${t}"`);
      optSet.add(lt);
    }

    assert.ok(VALID_ANS.has(q.correctAnswer), `${loc}: invalid answer`);
    ansCounts[q.correctAnswer]++;

    assert.ok(q.explanation && q.explanation.trim().length >= 25, `${loc}: short explanation`);
    assert.ok(q.conceptSummary && q.conceptSummary.trim().length >= 15, `${loc}: short conceptSummary`);
    assert.ok(q.example && q.example.trim().length >= 10, `${loc}: short/empty example`);
    assert.ok(q.sourceReference && q.sourceReference.trim().length >= 5, `${loc}: missing sourceReference`);
    assert.ok(q.conceptTag && q.conceptTag.trim().length >= 3, `${loc}: missing conceptTag`);
    assert.ok(q.subChapter && q.subChapter.trim().length >= 3, `${loc}: missing subChapter`);

    for (const k of ['A', 'B', 'C', 'D']) {
      assert.ok(
        q.wrongOptionNotes?.[k] && String(q.wrongOptionNotes[k]).trim().length >= 8,
        `${loc}: short wrongOptionNotes.${k}`
      );
    }

    assert.ok(ALLOWED_DIFFS.has(q.difficulty), `${loc}: invalid difficulty ${q.difficulty}`);
    diffCounts[q.difficulty]++;

    assert.ok(ALLOWED_CATEGORIES.has(q.category), `${loc}: disallowed category "${q.category}" (PYQ forbidden!)`);
    catCounts[q.category] = (catCounts[q.category] || 0) + 1;

    assert.ok(ALLOWED_PRIOS.has(q.priority), `${loc}: invalid priority ${q.priority}`);
    prioCounts[q.priority]++;

    subCounts[q.subChapter] = (subCounts[q.subChapter] || 0) + 1;
  }

  return { diffCounts, prioCounts, catCounts, ansCounts, subCounts };
}

const ch13 = [...buildCh13Part1(), ...buildCh13Part2()];
const ch14 = [...buildCh14Part1(), ...buildCh14Part2()];

const globalStems = new Set();
const globalIds = new Set();

const stats13 = validateChapter('13', ch13, globalStems, globalIds);
const stats14 = validateChapter('14', ch14, globalStems, globalIds);

writeChapterJson('13', ch13);
writeChapterJson('14', ch14);

console.log('\n=== CHAPTER 13 (Computer Graphics) SUMMARY ===');
console.log('Total Questions :', ch13.length);
console.log('Difficulty      :', stats13.diffCounts);
console.log('Priority        :', stats13.prioCounts);
console.log('Category        :', stats13.catCounts);
console.log('Answer Dist     :', stats13.ansCounts);
console.log('Subchapters     :', stats13.subCounts);

console.log('\n=== CHAPTER 14 (Miscellaneous) SUMMARY ===');
console.log('Total Questions :', ch14.length);
console.log('Difficulty      :', stats14.diffCounts);
console.log('Priority        :', stats14.prioCounts);
console.log('Category        :', stats14.catCounts);
console.log('Answer Dist     :', stats14.ansCounts);
console.log('Subchapters     :', stats14.subCounts);
console.log('\nALL 400 QUESTIONS PASSED STRICT VALIDATION WITH 0 DUPLICATES AND 0 ERRORS!');
