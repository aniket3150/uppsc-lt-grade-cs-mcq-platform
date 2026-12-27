// Automated regression test for Natural Spoken Hindi normalization across all 12 Bihar GS theory chapters.
// Verifies:
// 1. Years like 1914 -> "उन्नीस सौ चौदह" (NEVER "एक हज़ार नौ सौ चौदह"!)
// 2. Date ranges like 1914-1918, 1914-18, 2024-25, 544-492 ई.पू. convert cleanly
// 3. ZERO asterisks (* / **) or markdown/formatting characters survive in any spoken segment across all 12 chapters!

import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

// Dynamically transpile/load the TS logic using esbuild or Node native TS stripping (Node 22.6+ supports TS!)
const mod = await import(new URL('../src/utils/hindiTeacherSpeech.ts', import.meta.url).href);
const { numberToNaturalHindi, prepareSpokenHindi, buildChapterLectureScript } = mod;

// 1. Direct Natural Indian Hindi Year Assertions
assert.equal(numberToNaturalHindi(1914), 'उन्नीस सौ चौदह', '1914 must be उन्नीस सौ चौदह');
assert.equal(numberToNaturalHindi(1917), 'उन्नीस सौ सत्रह', '1917 must be उन्नीस सौ सत्रह');
assert.equal(numberToNaturalHindi(1857), 'अठारह सौ सत्तावन', '1857 must be अठारह सौ सत्तावन');
assert.equal(numberToNaturalHindi(1764), 'सत्रह सौ चौंसठ', '1764 must be सत्रह सौ चौंसठ');
assert.equal(numberToNaturalHindi(1900), 'उन्नीस सौ', '1900 must be उन्नीस सौ');
assert.equal(numberToNaturalHindi(1905), 'उन्नीस सौ पाँच', '1905 must be उन्नीस सौ पाँच');
assert.equal(numberToNaturalHindi(1947), 'उन्नीस सौ सैंतालीस', '1947 must be उन्नीस सौ सैंतालीस');
assert.equal(numberToNaturalHindi(2024), 'दो हज़ार चौबीस', '2024 must be दो हज़ार चौबीस');
assert.equal(numberToNaturalHindi(2000), 'दो हज़ार', '2000 must be दो हज़ार');
assert.equal(numberToNaturalHindi(1540), 'पंद्रह सौ चालीस', '1540 must be पंद्रह सौ चालीस');
assert.equal(numberToNaturalHindi(544), 'पाँच सौ चवालीस', '544 must be पाँच सौ चवालीस');

// 2. Full Sentence & Stray Asterisk / Symbol Assertions
const s1 = prepareSpokenHindi('**1914 में प्रथम विश्व युद्ध (First World War) शुरू हुआ और 1917 में चंपारण सत्याग्रह हुआ।**', true);
assert.ok(!s1.includes('*'), `Must have ZERO asterisks, got: ${s1}`);
assert.ok(s1.includes('उन्नीस सौ चौदह'), `1914 missing natural Hindi in: ${s1}`);
assert.ok(s1.includes('उन्नीस सौ सत्रह'), `1917 missing natural Hindi in: ${s1}`);
assert.ok(!s1.includes('First World War'), `English gloss should be stripped in smooth mode: ${s1}`);

// Unmatched split-bold asterisks (the exact bug when a bold block splits across two lines!)
const s2 = prepareSpokenHindi('**2. वैदिक साहित्य में 1857-1859 और 2024-25 का उल्लेख मिलता है।', true);
assert.ok(!s2.includes('*'), `Unmatched opening ** must be stripped: ${s2}`);
assert.ok(s2.includes('अठारह सौ सत्तावन से अठारह सौ उनसठ'), `Range 1857-1859 failed: ${s2}`);
assert.ok(s2.includes('दो हज़ार चौबीस से पच्चीस'), `Range 2024-25 failed: ${s2}`);

const s3 = prepareSpokenHindi('अंतिम वाक्य में ** बंद होता है और BPSC TRE 4.0 के लिए 544–492 ई.पू. महत्वपूर्ण है।**', true);
assert.ok(!s3.includes('*'), `Unmatched closing ** must be stripped: ${s3}`);
assert.ok(s3.includes('बीपीएससी टीआरई चार'), `BPSC TRE 4.0 phonetic smoothing failed: ${s3}`);
assert.ok(s3.includes('पाँच सौ चवालीस से चार सौ बानवे ईसा पूर्व'), `BCE range failed: ${s3}`);

// 3. Exhaustive Audit Across ALL 12 Real Bihar GS Theory Chapters
const theoryDir = path.join(rootDir, 'public', 'data', 'bihar-gs', 'theory');
const files = fs.readdirSync(theoryDir).filter((f) => f.endsWith('.json') && f !== 'manifest.json');
assert.equal(files.length, 12, 'Expected 12 Bihar GS theory chapters');

let totalSegments = 0;
let badStarCount = 0;
let badSymbolCount = 0;
let unconverted19xxCount = 0;

for (const file of files) {
  const chapter = JSON.parse(fs.readFileSync(path.join(theoryDir, file), 'utf8'));
  const segs = buildChapterLectureScript(chapter);
  assert.ok(segs.length > 50, `${file} should produce lecture segments`);
  totalSegments += segs.length;

  for (const seg of segs) {
    for (const field of [seg.spokenText, seg.smoothSpokenText, seg.teacherIntro || '']) {
      if (field.includes('*')) badStarCount++;
      if (/[#~^\\<>|]/.test(field)) badSymbolCount++;
      if (/(?<![\d.,])(1[1-9]\d{2}|20\d{2})(?![\d.,])/.test(field)) {
        unconverted19xxCount++;
      }
    }
  }
}

assert.equal(badStarCount, 0, `Found ${badStarCount} segments still containing '*'`);
assert.equal(badSymbolCount, 0, `Found ${badSymbolCount} segments still containing raw markdown symbols`);
assert.equal(unconverted19xxCount, 0, `Found ${unconverted19xxCount} segments with unconverted 4-digit years (1100-2099)`);

console.log(`✅ ALL HINDI SPEECH & YEAR PRONUNCIATION TESTS PASSED!`);
console.log(`   Verified ${files.length} Bihar GS chapters (${totalSegments} spoken segments):`);
console.log(`   - Remaining '*' or '**' stars: 0`);
console.log(`   - Remaining raw markdown symbols: 0`);
console.log(`   - Unconverted 4-digit years (1100–2099): 0`);
console.log(`   - Sample 1914 output: "${s1}"`);
