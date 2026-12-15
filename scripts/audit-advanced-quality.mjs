import fs from 'node:fs';

let total = 0;
let pyq = 0;
let mojibake = 0;
let latex = 0;
let mdBold = 0;
let codeFence = 0;
let inlineCode = 0;
const latexExamples = [];
const mojiExamples = [];

for (let i = 1; i <= 14; i++) {
  const id = String(i).padStart(2, '0');
  const qs = JSON.parse(fs.readFileSync(`public/data/advanced/adv-ch-${id}.json`, 'utf8'));
  total += qs.length;
  for (const q of qs) {
    if (q.category === 'PYQ') pyq++;
    const blob = JSON.stringify(q);
    if (/\u00e2\u20ac|\u00c3\u2014|\u00e2\u2020|\u00e2\u02c6/.test(blob)) {
      mojibake++;
      if (mojiExamples.length < 5) mojiExamples.push(`${q.id}: ${q.questionText.slice(0, 80)}`);
    }
    const text = `${q.questionText}\n${q.explanation}`;
    if (/\$[^$\s].*?\$/s.test(text) || /\\text\{|\\times|\\log_/.test(text)) {
      latex++;
      if (latexExamples.length < 3) latexExamples.push(`${q.id}: ${q.explanation.slice(0, 110)}`);
    }
    if (/\*\*[^*]+\*\*/.test(text)) mdBold++;
    if (/```/.test(q.questionText)) codeFence++;
    if (/`[^`]+`/.test(text)) inlineCode++;
  }
}

console.log({ total, pyq, mojibake, latex, mdBold, codeFence, inlineCode });
if (mojiExamples.length) console.log('Mojibake samples:', mojiExamples);
if (latexExamples.length) console.log('LaTeX samples:', latexExamples);
