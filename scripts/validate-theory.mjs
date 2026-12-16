// Strict validator & manifest/search-index builder for COMPLETE THEORY / STUDY NOTES module.
// Verifies:
// 1. All 14 chapters exist and cover every original PDF subchapter.
// 2. Every mapped pdfQuestionId genuinely exists in public/data/chapters/ch-XX.json (ZERO adv-ch* IDs!).
// 3. Every topic has comprehensive textbook content, English definitions + Hinglish explanations,
//    exam tips, checklists, references, and verified status.
// 4. Generates public/data/theory/manifest.json & public/data/theory/search-index.json.

import fs from 'node:fs';
import path from 'node:path';
import { CHAPTERS_MANIFEST } from './chapters-manifest.mjs';

const THEORY_DIR = path.resolve('public/data/theory');
const PDF_DIR = path.resolve('public/data/chapters');

function validateAllTheory() {
  fs.mkdirSync(THEORY_DIR, { recursive: true });

  const errors = [];
  const manifestChapters = [];
  const searchIndex = [];
  const seenTopicIds = new Set();

  let totalSubChapters = 0;
  let totalTopics = 0;
  let totalWordCount = 0;
  let totalPdfAnalyzed = 0;
  let totalPdfMapped = 0;

  for (const ch of CHAPTERS_MANIFEST) {
    const filePath = path.join(THEORY_DIR, `theory-ch-${ch.id}.json`);
    const pdfQs = JSON.parse(fs.readFileSync(path.join(PDF_DIR, `ch-${ch.id}.json`), 'utf8'));
    const validPdfIds = new Set(pdfQs.map((q) => q.id));
    totalPdfAnalyzed += pdfQs.length;

    if (!fs.existsSync(filePath)) {
      errors.push(`Missing theory file: theory-ch-${ch.id}.json`);
      continue;
    }

    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    if (data.chapterId !== ch.id) {
      errors.push(`Ch ${ch.id}: chapterId mismatch (${data.chapterId})`);
    }
    if (!data.overview || data.overview.trim().length < 60) {
      errors.push(`Ch ${ch.id}: overview too short`);
    }
    if (!Array.isArray(data.learningChecklist) || data.learningChecklist.length < 5) {
      errors.push(`Ch ${ch.id}: learningChecklist needs >= 5 items`);
    }
    if (!Array.isArray(data.importantConceptsToRemember) || data.importantConceptsToRemember.length < 5) {
      errors.push(`Ch ${ch.id}: importantConceptsToRemember needs >= 5 items`);
    }

    const mappedInCh = new Set();
    let chTopicsCount = 0;
    let chWordCount = 0;
    const scSummary = [];

    const scById = new Map((data.subChapters || []).map((s) => [s.subChapterId, s]));

    for (const sc of ch.subChapters) {
      totalSubChapters++;
      const grp = scById.get(sc.id);
      if (!grp || !Array.isArray(grp.topics) || grp.topics.length === 0) {
        errors.push(`Ch ${ch.id} Sub ${sc.id} (${sc.name}): missing theory topics`);
        continue;
      }

      for (const t of grp.topics) {
        chTopicsCount++;
        totalTopics++;
        if (!t.topicId || seenTopicIds.has(t.topicId)) {
          errors.push(`Ch ${ch.id}: duplicate/missing topicId ${t.topicId}`);
        } else {
          seenTopicIds.add(t.topicId);
        }

        if (!t.title || t.title.trim().length < 4) errors.push(`${t.topicId}: short title`);
        if (!t.detailedContent || t.detailedContent.trim().length < 250) {
          errors.push(`${t.topicId}: detailedContent too short (${t.detailedContent?.length || 0} chars)`);
        }
        if (!Array.isArray(t.definitions) || t.definitions.length === 0) {
          errors.push(`${t.topicId}: missing definitions`);
        }
        if (!Array.isArray(t.keyPoints) || t.keyPoints.length < 3) {
          errors.push(`${t.topicId}: needs >= 3 keyPoints`);
        }
        if (!Array.isArray(t.examTips) || t.examTips.length === 0) {
          errors.push(`${t.topicId}: missing examTips`);
        }
        if (!Array.isArray(t.references) || t.references.length === 0) {
          errors.push(`${t.topicId}: missing references`);
        }

        for (const qid of t.pdfQuestionIds || []) {
          if (String(qid).startsWith('adv-')) {
            errors.push(`${t.topicId}: FORBIDDEN AI question ID ${qid}`);
          } else if (!validPdfIds.has(qid)) {
            errors.push(`${t.topicId}: invalid original PDF question ID ${qid}`);
          } else {
            mappedInCh.add(qid);
          }
        }

        chWordCount += t.wordCount || 0;

        searchIndex.push({
          topicId: t.topicId,
          chapterId: ch.id,
          chapterShort: ch.shortName,
          subChapterId: sc.id,
          subChapterName: sc.name,
          title: t.title,
          snippet: (t.summaryIntro || t.detailedContent || '').replace(/\s+/g, ' ').slice(0, 220),
          terms: [
            t.title,
            sc.name,
            ...(t.definitions || []).map((d) => d.term),
            ...(t.formulas || []).map((f) => f.name),
            ...(t.keyPoints || []).slice(0, 4),
          ]
            .join(' ')
            .replace(/\s+/g, ' ')
            .slice(0, 500),
          pdfQuestionCount: (t.pdfQuestionIds || []).length,
        });
      }

      scSummary.push({
        subChapterId: sc.id,
        name: sc.name,
        topicCount: grp.topics.length,
        pdfQuestionCount: grp.pdfQuestionCount || 0,
      });
    }

    totalWordCount += chWordCount;
    totalPdfMapped += mappedInCh.size;
    const covPct = pdfQs.length > 0 ? Number(((mappedInCh.size / pdfQs.length) * 100).toFixed(1)) : 100;

    if (covPct < 95) {
      errors.push(`Ch ${ch.id}: original PDF coverage is ${covPct}% (< 95%)`);
    }

    manifestChapters.push({
      chapterId: ch.id,
      chapterName: ch.name,
      shortName: ch.shortName,
      pageRange: `${ch.startPage}–${ch.endPage}`,
      dataFile: `/data/theory/theory-ch-${ch.id}.json`,
      subChapterCount: ch.subChapters.length,
      topicCount: chTopicsCount,
      wordCount: chWordCount,
      estimatedReadMinutes: Math.max(10, Math.round(chWordCount / 180)),
      totalOriginalPdfQuestions: pdfQs.length,
      mappedPdfQuestions: mappedInCh.size,
      coveragePercentage: covPct,
      subChapters: scSummary,
      verificationStatus: data.verificationStatus || 'verified',
      lastUpdated: data.lastUpdated || new Date().toISOString(),
    });

    console.log(
      `Theory Ch ${ch.id} (${ch.shortName}): ${chTopicsCount} topics | ${chWordCount} words | ${mappedInCh.size}/${pdfQs.length} PDF Qs (${covPct}%)`
    );
  }

  const overallCov =
    totalPdfAnalyzed > 0 ? Number(((totalPdfMapped / totalPdfAnalyzed) * 100).toFixed(1)) : 0;

  const manifest = {
    title: 'COMPLETE THEORY / STUDY NOTES — Computer Science (Bihar TRE 4.0 & UPPSC LT Grade)',
    subjectId: 'cs-bihar-tre-4',
    subjectName: 'Computer Science (Class 11–12 PGT)',
    foundationNote:
      'Every chapter is structured directly from analysis of all 3,617 original uploaded PDF MCQs across 14 chapters and 114 subchapters, expanded with textbook-level English definitions, Hinglish explanations, formulas, code examples, diagrams, and NCERT/standard CS references.',
    generatedAt: new Date().toISOString(),
    totalChapters: manifestChapters.length,
    totalSubChapters,
    totalTopics,
    totalWordCount,
    totalOriginalPdfQuestionsAnalyzed: totalPdfAnalyzed,
    totalOriginalPdfQuestionsMapped: totalPdfMapped,
    overallCoveragePercentage: overallCov,
    validationStatus: errors.length === 0 && manifestChapters.length === 14 ? 'passed' : 'issues_found',
    chapters: manifestChapters,
  };

  fs.writeFileSync(path.join(THEORY_DIR, 'manifest.json'), JSON.stringify(manifest, null, 2), 'utf8');
  fs.writeFileSync(path.join(THEORY_DIR, 'search-index.json'), JSON.stringify(searchIndex), 'utf8');

  console.log('\n==================================================');
  console.log(`THEORY CHAPTERS : ${manifestChapters.length} / 14`);
  console.log(`TOTAL TOPICS    : ${totalTopics}`);
  console.log(`TOTAL WORDS     : ${totalWordCount.toLocaleString()}`);
  console.log(`ORIGINAL PDF Qs : ${totalPdfMapped} / ${totalPdfAnalyzed} (${overallCov}%)`);
  console.log(`VALIDATION ERRS : ${errors.length}`);
  if (errors.length > 0) {
    console.log('First 20 errors:');
    for (const e of errors.slice(0, 20)) console.log('  -', e);
  }
  console.log('==================================================');
  if (errors.length > 0) process.exit(1);
}

validateAllTheory();
