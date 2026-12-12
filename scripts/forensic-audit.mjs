import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve('public/data');
const manifest = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'manifest.json'), 'utf8'));

const issues = {
  invalidDevanagariHalantMatra: [], // e.g. ्ा, ्ि, ्ी, ्ु, ्ू, ्े, ्ै, ्ो, ्ौ
  strayLegacyHindiChars: [],        // â ä ‚ ¯ ´ ‰ ¤ ⁄ ÿ Ÿ ∞ ≈ Ê ’ Œ œ Ë Ã Ì
  mergedOptionMarkers: [],          // (b), (c), (d) still inside option text
  examLeakedInOption: [],           // DSSSB/HTET/UGC/KVS/Bihar inside option text
  ansLeakedInOption: [],            // Ans. inside option text
  needsReview: [],
  missingExam: [],
  shortQuestion: [],
  emptyOption: [],
  shortExplanation: [],
  unmatchedAnswerInExp: [],
  numberingAnomalies: [],
};

const LEGACY_CHAR_RE = /[âä‚¯´‰¤⁄ÿŸÊŒœËÃÌšÛÚØ«›øæÅÕöÆÇÜÉÂ]/;
const BAD_HALANT_RE = /[\u094D][\u093E-\u094C\u094D]/;
const EXAM_LEAK_RE = /\b(DSSSB|UGC\s*NET|HTET|KVS|NVS|Bihar\s*(?:STET|TRE)|LT\s*Grade|RPSC|CGPSC|UKPSC|EMRS|Haryana\s*PGT)\b/i;

let totalQ = 0;
const badHindiWords = new Map();

for (const ch of manifest.chapters) {
  const qs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'chapters', `ch-${ch.id}.json`), 'utf8'));
  let prevNum = 0;

  for (const q of qs) {
    totalQ++;
    const ref = `Ch${q.chapterId} Q.${q.questionNumber} (p.${q.pdfPage})`;

    if (prevNum > 0 && q.questionNumber !== prevNum + 1) {
      issues.numberingAnomalies.push({ ch: q.chapterId, prev: prevNum, curr: q.questionNumber, page: q.pdfPage });
    }
    prevNum = q.questionNumber;

    if (q.verificationStatus !== 'verified') {
      issues.needsReview.push({
        ref,
        id: q.id,
        reasons: q.reviewReasons,
        optsCount: q.options.length,
        ans: q.correctAnswer,
        qPreview: q.questionText.slice(0, 70),
      });
    }

    if (!q.examName) {
      issues.missingExam.push({ ref, qPreview: q.questionText.slice(0, 60) });
    }

    if (q.questionText.trim().length < 12) {
      issues.shortQuestion.push({ ref, text: q.questionText });
    }

    // Check all text fields for Hindi issues
    const allTexts = [q.questionTextHi, ...q.options.map((o) => o.text), q.explanation];
    let hasBadHalant = false;
    let hasLegacy = false;
    for (const t of allTexts) {
      if (!t) continue;
      if (BAD_HALANT_RE.test(t)) {
        hasBadHalant = true;
        const words = t.match(/\S*[\u094D][\u093E-\u094C\u094D]\S*/g) || [];
        for (const w of words) badHindiWords.set(w, (badHindiWords.get(w) || 0) + 1);
      }
      if (LEGACY_CHAR_RE.test(t)) {
        hasLegacy = true;
        const words = t.match(/\S*[âä‚¯´‰¤⁄ÿŸÊŒœËÃÌšÛÚØ«›øæÅÕöÆÇÜÉÂ]\S*/g) || [];
        for (const w of words) badHindiWords.set(w, (badHindiWords.get(w) || 0) + 1);
      }
    }
    if (hasBadHalant) issues.invalidDevanagariHalantMatra.push(ref);
    if (hasLegacy) issues.strayLegacyHindiChars.push(ref);

    // Check options integrity
    for (const o of q.options) {
      if (!o.text.trim()) issues.emptyOption.push({ ref, opt: o.id });
      if (/\s\([b-e]\)\s/.test(o.text)) {
        issues.mergedOptionMarkers.push({ ref, opt: o.id, text: o.text.slice(0, 90) });
      }
      if (EXAM_LEAK_RE.test(o.text)) {
        issues.examLeakedInOption.push({ ref, opt: o.id, text: o.text.slice(0, 100) });
      }
      if (/\bAns[.,:\s]*\([a-e]\)/i.test(o.text)) {
        issues.ansLeakedInOption.push({ ref, opt: o.id, text: o.text.slice(0, 100) });
      }
    }

    if (q.explanation.trim().length > 0 && q.explanation.trim().length < 10) {
      issues.shortExplanation.push({ ref, exp: q.explanation });
    }
  }
}

console.log(`=== FORENSIC AUDIT SUMMARY (${totalQ} Questions) ===`);
console.log(`1. Numbering anomalies (skips/dups) : ${issues.numberingAnomalies.length}`);
console.log(`2. Needs Review (schema/missing)    : ${issues.needsReview.length}`);
console.log(`3. Invalid Devanagari (् + matra)   : ${issues.invalidDevanagariHalantMatra.length}`);
console.log(`4. Stray legacy APS-DV chars        : ${issues.strayLegacyHindiChars.length}`);
console.log(`5. Merged option markers inside opt : ${issues.mergedOptionMarkers.length}`);
console.log(`6. Exam tag leaked inside option    : ${issues.examLeakedInOption.length}`);
console.log(`7. Ans. leaked inside option        : ${issues.ansLeakedInOption.length}`);
console.log(`8. Empty option text                : ${issues.emptyOption.length}`);
console.log(`9. Missing exam metadata            : ${issues.missingExam.length}`);
console.log(`10. Short question (<12 chars)      : ${issues.shortQuestion.length}`);
console.log(`11. Short explanation (<10 chars)   : ${issues.shortExplanation.length}`);

console.log('\n--- Numbering Anomalies ---');
console.log(issues.numberingAnomalies);

console.log('\n--- All 28 Needs Review Items ---');
for (const x of issues.needsReview) {
  console.log(`  ${x.ref} | ${x.reasons.join(', ')} | opts=${x.optsCount} ans=${x.ans} | ${x.qPreview}`);
}

console.log('\n--- Top 40 Corrupted Hindi Words ---');
const topBad = [...badHindiWords.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40);
for (const [w, cnt] of topBad) {
  console.log(`  ${String(cnt).padStart(4)}x  ${w}`);
}

console.log('\n--- Sample Merged Options ---');
for (const x of issues.mergedOptionMarkers.slice(0, 15)) console.log(' ', x);

console.log('\n--- Sample Exam Leaked In Option ---');
for (const x of issues.examLeakedInOption.slice(0, 15)) console.log(' ', x);

console.log('\n--- Sample Ans Leaked In Option ---');
for (const x of issues.ansLeakedInOption.slice(0, 15)) console.log(' ', x);

console.log('\n--- Sample Empty Options ---');
for (const x of issues.emptyOption.slice(0, 15)) console.log(' ', x);

fs.writeFileSync('scripts/output/forensic-audit.json', JSON.stringify(issues, null, 2), 'utf8');
