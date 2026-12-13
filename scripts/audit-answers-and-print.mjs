import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve('public/data');
const manifest = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'manifest.json'), 'utf8'));

const answerMismatches = [];
const multiAnsMarkers = [];
const brokenSpaceSamples = [];
const flattenedCodeOrLists = [];
const rawPdfAnsCheck = [];
let brokenSpaceCount = 0;
let flattenedCount = 0;

// Common mid-word broken space patterns from PDF kerning (e.g. "o ctal", "tran slation", "Whi ch", "equival ent")
const BROKEN_WORD_RE = /\b(?:Whi ch|o ctal|tran slation|equival ent|dist ributed|sec tion|s tyle|pro gram|com puter|func tion|algor ithm|memo ry|net work|data base|oper ating|sys tem|lang uage|num ber|bin ary|dec imal|hex adecimal|arch itecture|inst ruction|reg ister|pro cess|var iable|point er|arr ay|str ing|tab le|que ry|pac ket|pro tocol|rou ter|swi tch|ser ver|cli ent|bro wser|soft ware|hard ware|in terface|mo del|de sign|te sting|se curity)\b/i;

for (const ch of manifest.chapters) {
  const qs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'chapters', `ch-${ch.id}.json`), 'utf8'));

  for (const q of qs) {
    const ref = `Ch${q.chapterId} Q.${q.questionNumber} (p.${q.pdfPage})`;

    // 1. Check if explanation explicitly concludes a DIFFERENT option than correctAnswer
    // Match phrases like "correct option is (c)", "option (d) is correct", "answer is (b)", "Hence (a) is correct", "Ans. (b)"
    const exp = q.explanation || '';
    const conclusionPatterns = [
      /(?:correct\s+(?:answer|option)|answer|option)\s+(?:is|will\s+be)\s*[:\-–]?\s*(?:option\s*)?\(([a-e])\)/gi,
      /(?:so|hence|therefore)[,\s]+(?:the\s+)?(?:correct\s+)?(?:answer|option)\s+(?:is\s+)?\(([a-e])\)/gi,
      /\boption\s*\(([a-e])\)\s+(?:is\s+)?(?:correct|right|true)\b/gi,
    ];

    const concludedLetters = new Set();
    for (const re of conclusionPatterns) {
      let m;
      while ((m = re.exec(exp)) !== null) {
        concludedLetters.add(m[1].toUpperCase());
      }
    }
    if (concludedLetters.size === 1) {
      const only = [...concludedLetters][0];
      if (q.correctAnswer && q.correctAnswer !== '*' && only !== q.correctAnswer) {
        answerMismatches.push({
          ref,
          id: q.id,
          extractedAns: q.correctAnswer,
          expSays: only,
          qPreview: q.questionTextEn.slice(0, 75),
          expTail: exp.slice(-140).replace(/\n/g, ' '),
        });
      }
    }

    // 2. Check if explanation contains another "Ans. (x)" inside it (meaning a question boundary might have been missed!)
    const innerAns = exp.match(/(?:^|\n)Ans[.,;:]?\s*[:\-–]?\s*\([a-eA-E\*]\)/g);
    if (innerAns && innerAns.length > 0) {
      multiAnsMarkers.push({
        ref,
        innerCount: innerAns.length,
        matches: innerAns.map((s) => s.trim()),
        expPreview: exp.slice(0, 120).replace(/\n/g, ' '),
      });
    }

    // 3. Check broken mid-word spaces
    const fullText = [q.questionTextEn, ...q.options.map((o) => o.text), exp].join(' ');
    if (BROKEN_WORD_RE.test(fullText)) {
      brokenSpaceCount++;
      if (brokenSpaceSamples.length < 25) {
        const hit = fullText.match(BROKEN_WORD_RE)?.[0];
        brokenSpaceSamples.push({ ref, hit, snippet: fullText.slice(Math.max(0, fullText.indexOf(hit) - 20), fullText.indexOf(hit) + 40) });
      }
    }

    // 4. Check flattened multi-statement or code questions
    const qEn = q.questionTextEn || '';
    const hasCodeOrStatements =
      (/\b(Statement\s*I|Statement\s*II|List[\s\-]*I|List[\s\-]*II|\(A\).*\(B\)|#include|int\s+main|void\s+main|printf\s*\(|SELECT\s+.+\s+FROM)\b/.test(qEn)) &&
      !qEn.includes('\n');
    if (hasCodeOrStatements) {
      flattenedCount++;
      if (flattenedCodeOrLists.length < 20) {
        flattenedCodeOrLists.push({ ref, qEn: qEn.slice(0, 140) });
      }
    }

    // 5. Check missing / invalid correctAnswer
    if (!q.correctAnswer || (q.correctAnswer !== '*' && !q.options.some((o) => o.id === q.correctAnswer))) {
      rawPdfAnsCheck.push({ ref, ans: q.correctAnswer, opts: q.options.map((o) => o.id), qPreview: q.questionTextEn.slice(0, 70) });
    }
  }
}

console.log('=== DEEP ANSWER & PRINT QUALITY AUDIT ===');
console.log(`1. Answer vs Explanation mismatches  : ${answerMismatches.length}`);
console.log(`2. Inner "Ans." inside explanation   : ${multiAnsMarkers.length}`);
console.log(`3. Invalid/missing correctAnswer     : ${rawPdfAnsCheck.length}`);
console.log(`4. Questions with broken-word spaces : ${brokenSpaceCount}`);
console.log(`5. Flattened code/statement stems    : ${flattenedCount}`);

console.log('\n--- Answer vs Explanation Mismatches (first 30) ---');
for (const x of answerMismatches.slice(0, 30)) {
  console.log(`  ${x.ref} | extracted=(${x.extractedAns}) vs expSays=(${x.expSays}) | ${x.qPreview}`);
  console.log(`      expTail: ${x.expTail}`);
}

console.log('\n--- Inner Ans. Markers (MISSED QUESTION BOUNDARIES!) ---');
for (const x of multiAnsMarkers) {
  console.log(`  ${x.ref} | ${x.matches.join(', ')} | ${x.expPreview}`);
}

console.log('\n--- Invalid/Missing correctAnswer ---');
for (const x of rawPdfAnsCheck) console.log(' ', x);

console.log('\n--- Sample Broken-Word Spaces ---');
for (const x of brokenSpaceSamples.slice(0, 15)) console.log(' ', x);

fs.writeFileSync('scripts/output/answer-print-audit.json', JSON.stringify({
  answerMismatches,
  multiAnsMarkers,
  rawPdfAnsCheck,
  brokenSpaceCount,
  flattenedCount,
}, null, 2), 'utf8');
