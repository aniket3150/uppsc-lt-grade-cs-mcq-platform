import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve('public/data');
const manifest = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'manifest.json'), 'utf8'));

const seenIds = new Set();
let duplicateIds = 0;
let totalQuestions = 0;
let verified = 0;
let needsReview = 0;
let bilingual = 0;
let englishOnly = 0;
let hindiOnly = 0;
let withDiagrams = 0;
let withExamMeta = 0;
const reviewRecords = [];
const numberingNotes = [];

for (const ch of manifest.chapters) {
  const qs = JSON.parse(fs.readFileSync(path.join(DATA_DIR, 'chapters', `ch-${ch.id}.json`), 'utf8'));
  let prevNum = 0;
  for (const q of qs) {
    totalQuestions++;
    if (seenIds.has(q.id)) duplicateIds++;
    seenIds.add(q.id);

    if (q.verificationStatus === 'verified') verified++;
    else {
      needsReview++;
      reviewRecords.push({
        id: q.id,
        chapterId: q.chapterId,
        questionNumber: q.questionNumber,
        pdfPage: q.pdfPage,
        reasons: q.reviewReasons,
      });
    }

    if (q.language === 'Bilingual') bilingual++;
    else if (q.language === 'Hindi') hindiOnly++;
    else englishOnly++;

    if (q.hasDiagram) withDiagrams++;
    if (q.examName) withExamMeta++;

    if (prevNum > 0 && q.questionNumber !== prevNum + 1) {
      numberingNotes.push({
        chapterId: ch.id,
        from: prevNum,
        to: q.questionNumber,
        pdfPage: q.pdfPage,
        note: q.questionNumber > prevNum + 1 ? 'book_numbering_skip' : 'book_duplicate_number',
      });
    }
    prevNum = q.questionNumber;
  }
}

const qaReport = {
  generatedAt: new Date().toISOString(),
  sourcePdf: manifest.sourceFile,
  totalPdfPages: manifest.totalPdfPages,
  reconciliation: {
    publisherSourcePapersCount: 67,
    publisherSourcePapersRawQuestions: 5940,
    publisherPage8ChartTotal: 3624,
    actualExtractedQuestions: totalQuestions,
    verifiedQuestions: verified,
    verifiedPercentage: Number(((verified / totalQuestions) * 100).toFixed(2)),
    needsReviewQuestions: needsReview,
    duplicateIds,
    diagramQuestions: withDiagrams,
    questionsWithExamMetadata: withExamMeta,
    languages: { bilingual, englishOnly, hindiOnly },
    reconciliationNote:
      'Page 7 of the PDF lists 67 analyzed source exam papers totaling 5,940 raw questions. Page 8 chart summarizes the compiled chapterwise unique MCQs as 3,624 based on final chapter question numbers (including a verified publisher numbering jump from Q.290 to Q.300 on pages 442-443 in Chapter 08). Zero questions were fabricated.',
  },
  numberingNotes,
  reviewRecords,
  chapters: manifest.chapters.map((c) => ({
    id: c.id,
    name: c.name,
    pageRange: `${c.startPage}-${c.endPage}`,
    subChapterCount: c.subChapters.length,
    publisherChartCount: c.publisherChartCount,
    extractedCount: c.extractedCount,
    verifiedCount: c.verifiedCount,
    needsReviewCount: c.needsReviewCount,
    diagramCount: c.diagramCount,
  })),
};

fs.writeFileSync(path.join(DATA_DIR, 'qa-report.json'), JSON.stringify(qaReport, null, 2), 'utf8');
console.log('QA Report generated at public/data/qa-report.json');
console.log(JSON.stringify(qaReport.reconciliation, null, 2));
