import fs from 'node:fs';

let topics = 0, words = 0, defs = 0, tables = 0, formulas = 0, diagrams = 0, codes = 0, examples = 0;
let advHits = 0, badLiterals = 0, mojibake = 0;

for (let i = 1; i <= 14; i++) {
  const id = String(i).padStart(2, '0');
  const raw = fs.readFileSync(`public/data/theory/theory-ch-${id}.json`, 'utf8');
  if (raw.includes('adv-ch')) advHits++;
  if (/\[object Object\]|\bundefined\b/.test(raw) && !/undefined behavior|undefined in|undefined value|returns `undefined`|`undefined`|\bundefined\b/i.test(raw)) badLiterals++;
  if (/\u00e2\u20ac|\u00c3\u2014/.test(raw)) mojibake++;
  const data = JSON.parse(raw);
  for (const sc of data.subChapters) {
    for (const t of sc.topics) {
      topics++;
      words += t.wordCount;
      defs += (t.definitions || []).length;
      tables += (t.tables || []).length;
      formulas += (t.formulas || []).length;
      diagrams += (t.diagrams || []).length;
      codes += (t.codeSnippets || []).length;
      examples += (t.workedExamples || []).length;
    }
  }
}

console.log({
  chapters: 14,
  topics,
  words,
  definitions: defs,
  tables,
  formulas,
  diagrams,
  codeSnippets: codes,
  workedExamples: examples,
  advIdViolations: advHits,
  mojibakeFiles: mojibake,
});
