// Step 1–4 of Theory Module Generation:
// Thoroughly analyzes ALL 3,617 ORIGINAL PDF MCQs in public/data/chapters/ch-01.json..ch-14.json
// (NEVER touching AI-generated questions in public/data/advanced/) and generates
// chapter-by-chapter & subchapter-by-subchapter concept digests + PDF question ID maps.

import fs from 'node:fs';
import path from 'node:path';
import { CHAPTERS_MANIFEST } from './chapters-manifest.mjs';

const CHAPTERS_DIR = path.resolve('public/data/chapters');
const OUT_DIR = path.resolve('scripts/theory-pdf-analysis');
fs.mkdirSync(OUT_DIR, { recursive: true });

const STOP = new Set([
  'the','is','are','was','were','in','of','to','a','an','for','on','with','that','this','which','what',
  'from','by','as','at','or','and','be','it','not','can','have','has','used','following','given','one',
  'two','into','between','how','many','when','if','then','than','their','there','where','does','do',
  'true','false','statement','statements','correct','incorrect','option','options','answer','question',
  'using','called','known','refers','means','about','among','below','above','all','none','both','only',
  'each','more','most','also','other','such','will','would','should','must','may','value','number',
  'type','types','system','data','computer','code','program','function','time','memory','process',
]);

function extractKeyTerms(text) {
  const counts = new Map();
  const matches = String(text || '').match(/\b[A-Za-z][A-Za-z0-9+#._/-]{1,28}\b/g) || [];
  for (const raw of matches) {
    const clean = raw.replace(/^[._/-]+|[._/-]+$/g, '');
    if (clean.length < 2) continue;
    const low = clean.toLowerCase();
    if (STOP.has(low) || /^\d+$/.test(low)) continue;
    counts.set(clean, (counts.get(clean) || 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 45)
    .map(([term, freq]) => ({ term, freq }));
}

const summary = [];
let grandTotal = 0;

for (const ch of CHAPTERS_MANIFEST) {
  const filePath = path.join(CHAPTERS_DIR, `ch-${ch.id}.json`);
  const qs = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  grandTotal += qs.length;

  const bySub = new Map();
  for (const sc of ch.subChapters) {
    bySub.set(sc.id, {
      subChapterId: sc.id,
      roman: sc.roman,
      name: sc.name,
      startPage: sc.startPage,
      questionCount: 0,
      questionIds: [],
      topTerms: [],
      questions: [],
    });
  }

  for (const q of qs) {
    const scId = q.subChapterId || ch.subChapters[0].id;
    if (!bySub.has(scId)) {
      bySub.set(scId, {
        subChapterId: scId,
        roman: '',
        name: q.subChapter || 'General',
        startPage: q.pdfPage || ch.startPage,
        questionCount: 0,
        questionIds: [],
        topTerms: [],
        questions: [],
      });
    }
    const bucket = bySub.get(scId);
    const correctOpt = (q.options || []).find((o) => o.id === q.correctAnswer);
    const stemEn = (q.questionTextEn || q.questionText || '').replace(/\s+/g, ' ').trim();
    const expSnippet = (q.explanation || '').replace(/\s+/g, ' ').trim();

    bucket.questionCount++;
    bucket.questionIds.push(q.id);
    bucket.questions.push({
      id: q.id,
      qNum: q.questionNumber,
      pdfPage: q.pdfPage,
      exam: `${q.examName || ''} ${q.examYear || ''}`.trim(),
      stem: stemEn.slice(0, 220),
      options: (q.options || []).map((o) => `${o.id}:${String(o.text || '').replace(/\s+/g, ' ').slice(0, 65)}`),
      ans: q.correctAnswer,
      ansText: correctOpt ? String(correctOpt.text || '').replace(/\s+/g, ' ').slice(0, 120) : '',
      exp: expSnippet.slice(0, 240),
    });
  }

  const subChapters = [...bySub.values()].map((sc) => {
    const allText = sc.questions.map((x) => `${x.stem} ${x.ansText} ${x.exp}`).join(' ');
    sc.topTerms = extractKeyTerms(allText);
    return sc;
  });

  const digest = {
    chapterId: ch.id,
    chapterName: ch.name,
    shortName: ch.shortName,
    pageRange: `${ch.startPage}-${ch.endPage}`,
    totalOriginalPdfQuestions: qs.length,
    subChapterCount: subChapters.length,
    allQuestionIds: qs.map((q) => q.id),
    subChapters,
  };

  fs.writeFileSync(path.join(OUT_DIR, `ch-${ch.id}-digest.json`), JSON.stringify(digest, null, 2), 'utf8');

  summary.push({
    chapterId: ch.id,
    shortName: ch.shortName,
    totalPdfQs: qs.length,
    subChapters: subChapters.map((s) => ({
      id: s.subChapterId,
      name: s.name,
      count: s.questionCount,
      sampleTerms: s.topTerms.slice(0, 8).map((t) => t.term),
    })),
  });
}

fs.writeFileSync(path.join(OUT_DIR, 'summary.json'), JSON.stringify({ grandTotal, chapters: summary }, null, 2), 'utf8');

console.log(`Analyzed ALL ${grandTotal} original PDF MCQs across ${summary.length} chapters:`);
for (const c of summary) {
  console.log(`  Ch ${c.chapterId} (${c.shortName}): ${c.totalPdfQs} PDF Qs | ${c.subChapters.length} subchapters`);
}
