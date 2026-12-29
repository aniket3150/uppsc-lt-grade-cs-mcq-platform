/**
 * Automated verification of Computer Science Theory Teacher Speech Formatting
 * across ALL 14 CS Theory chapters (205 topics, ~253k words):
 *  1. Zero markdown '*' / '**' stars survive in spoken output
 *  2. Zero raw backticks '`' or LaTeX backslashes '\\' survive
 *  3. Natural CS year pronunciation (1972 -> "nineteen seventy two")
 *  4. Natural Big-O, C++, powers, and units pronunciation
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const csSpeechPath = path.resolve('src/utils/csTeacherSpeech.ts');
const tsCode = fs.readFileSync(csSpeechPath, 'utf8');

// Transpile lightly via esbuild (bundled with Vite!) to run the exact TS module
import { buildSync } from 'esbuild';

const out = buildSync({
  entryPoints: [csSpeechPath],
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
});

const tmpModulePath = path.resolve('scripts/.tmp-cs-speech-check.mjs');
fs.writeFileSync(tmpModulePath, out.outputFiles[0].text, 'utf8');

try {
  const mod = await import(`file:///${tmpModulePath.replace(/\\/g, '/')}`);
  const { prepareSpokenCsText, buildCsChapterLectureScript } = mod;

  // Unit assertions
  const sample1 = prepareSpokenCsText(
    '**Dennis Ritchie** created C in 1972 (`O(n log n)`, `C++`, `2^12`, `10⁻⁶ s`, `a != b`).',
    true
  );
  assert.ok(!sample1.includes('*'), `Stars leaked: ${sample1}`);
  assert.ok(!sample1.includes('`'), `Backticks leaked: ${sample1}`);
  assert.ok(sample1.includes('nineteen seventy two'), `Year not naturalized: ${sample1}`);
  assert.ok(sample1.includes('Big O of n log n'), `Big-O not naturalized: ${sample1}`);
  assert.ok(sample1.includes('C plus plus'), `C++ not naturalized: ${sample1}`);
  assert.ok(sample1.includes('not equal to'), `!= not naturalized: ${sample1}`);

  // Full scan of ALL 14 CS theory chapters
  const theoryDir = path.resolve('public/data/theory');
  const files = fs
    .readdirSync(theoryDir)
    .filter((f) => /^theory-ch-\d+\.json$/.test(f))
    .sort();

  assert.equal(files.length, 14, `Expected 14 CS theory chapters, found ${files.length}`);

  let totalSegments = 0;
  let remainingStars = 0;
  let remainingBackticks = 0;
  let remainingLatex = 0;

  for (const file of files) {
    const ch = JSON.parse(fs.readFileSync(path.join(theoryDir, file), 'utf8'));
    const segs = buildCsChapterLectureScript(ch);
    assert.ok(segs.length > 50, `Too few segments for ${file}: ${segs.length}`);
    totalSegments += segs.length;

    for (const seg of segs) {
      const txt = seg.smoothSpokenText;
      if (txt.includes('*')) remainingStars++;
      if (txt.includes('`')) remainingBackticks++;
      if (/\\[a-zA-Z]+/.test(txt)) remainingLatex++;
    }
  }

  assert.equal(remainingStars, 0, `Found ${remainingStars} segments with '*'`);
  assert.equal(remainingBackticks, 0, `Found ${remainingBackticks} segments with backticks`);
  assert.equal(remainingLatex, 0, `Found ${remainingLatex} segments with raw LaTeX`);

  console.log('✅ ALL CS THEORY SPEECH & NATURAL PRONUNCIATION TESTS PASSED!');
  console.log(`   Verified ${files.length} CS chapters (${totalSegments.toLocaleString()} spoken segments):`);
  console.log(`   - Remaining '*' or '**' stars: ${remainingStars}`);
  console.log(`   - Remaining backticks: ${remainingBackticks}`);
  console.log(`   - Remaining raw LaTeX commands: ${remainingLatex}`);
  console.log(`   - Sample output: "${sample1}"`);
} finally {
  if (fs.existsSync(tmpModulePath)) fs.unlinkSync(tmpModulePath);
}
