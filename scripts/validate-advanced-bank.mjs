import fs from 'node:fs';
import path from 'node:path';
import { CHAPTERS_MANIFEST } from './chapters-manifest.mjs';

const ADV_DIR = path.resolve('public/data/advanced');

const VALID_ANSWERS = new Set(['A', 'B', 'C', 'D']);
const VALID_DIFFS = new Set(['Easy', 'Moderate', 'Difficult']);
const VALID_CATS = new Set(['PYQ', 'Textbook-Based', 'Conceptual', 'Application-Based', 'Expected Examination']);
const VALID_PRIOS = new Set(['High', 'Medium', 'Low']);

function normalizeStem(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[^a-z0-9\u0900-\u097f\s+\-*/=<>()[\]{}]/g, '')
    .trim();
}

export function validateAll() {
  fs.mkdirSync(ADV_DIR, { recursive: true });

  const globalIds = new Set();
  const globalStems = new Set();
  const errors = [];
  const manifestChapters = [];
  let totalQuestions = 0;

  for (const ch of CHAPTERS_MANIFEST) {
    const filePath = path.join(ADV_DIR, `adv-ch-${ch.id}.json`);
    if (!fs.existsSync(filePath)) {
      errors.push(`Missing file: adv-ch-${ch.id}.json`);
      continue;
    }

    const qs = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (!Array.isArray(qs)) {
      errors.push(`Ch ${ch.id}: JSON is not an array`);
      continue;
    }
    if (qs.length !== 200) {
      errors.push(`Ch ${ch.id}: expected 200 questions, got ${qs.length}`);
    }

    const diffCounts = { Easy: 0, Moderate: 0, Difficult: 0 };
    const prioCounts = { High: 0, Medium: 0, Low: 0 };
    const catCounts = {};
    const ansCounts = { A: 0, B: 0, C: 0, D: 0 };
    const subCounts = {};
    const conceptCounts = {};
    let chErrors = 0;

    for (let idx = 0; idx < qs.length; idx++) {
      const q = qs[idx];
      const loc = `Ch${ch.id}[${idx}] (${q?.id || 'no-id'})`;

      if (!q.id || typeof q.id !== 'string') {
        errors.push(`${loc}: missing id`);
        chErrors++;
      } else if (globalIds.has(q.id)) {
        errors.push(`${loc}: duplicate id ${q.id}`);
        chErrors++;
      } else {
        globalIds.add(q.id);
      }

      const norm = normalizeStem(q.questionText);
      if (norm.length < 15) {
        errors.push(`${loc}: short/empty questionText`);
        chErrors++;
      } else if (globalStems.has(norm)) {
        errors.push(`${loc}: duplicate questionText "${q.questionText.slice(0, 60)}"`);
        chErrors++;
      } else {
        globalStems.add(norm);
      }

      if (!Array.isArray(q.options) || q.options.length !== 4) {
        errors.push(`${loc}: must have exactly 4 options`);
        chErrors++;
      } else {
        const optTexts = new Set();
        const ids = q.options.map((o) => o.id).join('');
        if (ids !== 'ABCD') {
          errors.push(`${loc}: option ids must be A,B,C,D (got ${ids})`);
          chErrors++;
        }
        for (const o of q.options) {
          const ot = String(o.text || '').trim();
          if (!ot) {
            errors.push(`${loc}: empty option ${o.id}`);
            chErrors++;
          }
          const normOt = ot.replace(/\s+/g, ' ');
          if (optTexts.has(normOt)) {
            errors.push(`${loc}: duplicate option text "${ot}"`);
            chErrors++;
          }
          optTexts.add(normOt);
        }
      }

      if (!VALID_ANSWERS.has(q.correctAnswer)) {
        errors.push(`${loc}: invalid correctAnswer "${q.correctAnswer}"`);
        chErrors++;
      } else {
        ansCounts[q.correctAnswer]++;
      }

      if (!q.explanation || q.explanation.trim().length < 25) {
        errors.push(`${loc}: missing/too-short explanation`);
        chErrors++;
      }
      if (!q.wrongOptionNotes || typeof q.wrongOptionNotes !== 'object') {
        errors.push(`${loc}: missing wrongOptionNotes`);
        chErrors++;
      } else {
        for (const k of ['A', 'B', 'C', 'D']) {
          if (!q.wrongOptionNotes[k] || String(q.wrongOptionNotes[k]).trim().length < 8) {
            errors.push(`${loc}: missing wrongOptionNotes.${k}`);
            chErrors++;
          }
        }
      }
      if (!q.conceptSummary || q.conceptSummary.trim().length < 15) {
        errors.push(`${loc}: missing conceptSummary`);
        chErrors++;
      }
      if (!VALID_DIFFS.has(q.difficulty)) {
        errors.push(`${loc}: invalid difficulty "${q.difficulty}"`);
        chErrors++;
      } else {
        diffCounts[q.difficulty]++;
      }
      if (!VALID_CATS.has(q.category)) {
        errors.push(`${loc}: invalid category "${q.category}"`);
        chErrors++;
      } else {
        catCounts[q.category] = (catCounts[q.category] || 0) + 1;
      }
      if (!VALID_PRIOS.has(q.priority)) {
        errors.push(`${loc}: invalid priority "${q.priority}"`);
        chErrors++;
      } else {
        prioCounts[q.priority]++;
      }
      if (!q.sourceReference || !q.conceptTag || !q.subChapter) {
        errors.push(`${loc}: missing sourceReference / conceptTag / subChapter`);
        chErrors++;
      }

      subCounts[q.subChapter] = (subCounts[q.subChapter] || 0) + 1;
      conceptCounts[q.conceptTag] = (conceptCounts[q.conceptTag] || 0) + 1;
    }

    totalQuestions += qs.length;
    manifestChapters.push({
      id: ch.id,
      name: ch.name,
      shortName: ch.shortName,
      questionCount: qs.length,
      dataFile: `/data/advanced/adv-ch-${ch.id}.json`,
      difficultyBreakdown: diffCounts,
      priorityBreakdown: prioCounts,
      categoryBreakdown: catCounts,
      answerDistribution: ansCounts,
      subChapterCount: Object.keys(subCounts).length,
      conceptCount: Object.keys(conceptCounts).length,
      subChapters: Object.entries(subCounts).map(([name, count]) => ({ name, count })),
      validationErrors: chErrors,
    });

    console.log(
      `Ch ${ch.id} (${ch.shortName}): ${qs.length} Qs | Diff E:${diffCounts.Easy}/M:${diffCounts.Moderate}/D:${diffCounts.Difficult} | Prio H:${prioCounts.High}/M:${prioCounts.Medium}/L:${prioCounts.Low} | Ans A:${ansCounts.A}/B:${ansCounts.B}/C:${ansCounts.C}/D:${ansCounts.D} | Errors: ${chErrors}`
    );
  }

  const advManifest = {
    title: 'Bihar TRE 4.0 Computer Science — Advanced Question Bank (200 Qs / Chapter)',
    targetExam: 'BPSC Bihar TRE 4.0 PGT Computer Science (Class 11–12)',
    generatedAt: new Date().toISOString(),
    totalChapters: manifestChapters.length,
    totalQuestions,
    validationStatus: errors.length === 0 && totalQuestions === 2800 ? 'passed' : 'issues_found',
    totalErrors: errors.length,
    chapters: manifestChapters,
  };

  fs.writeFileSync(path.join(ADV_DIR, 'manifest.json'), JSON.stringify(advManifest, null, 2), 'utf8');
  console.log('\n==================================================');
  console.log(`TOTAL ADVANCED QUESTIONS: ${totalQuestions} / 2800`);
  console.log(`VALIDATION ERRORS       : ${errors.length}`);
  if (errors.length > 0) {
    console.log('First 25 errors:');
    for (const e of errors.slice(0, 25)) console.log('  -', e);
  }
  console.log('==================================================');
  if (errors.length > 0) process.exit(1);
}

validateAll();
