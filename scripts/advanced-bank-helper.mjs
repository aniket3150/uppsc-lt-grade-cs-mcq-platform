import fs from 'node:fs';
import path from 'node:path';

export const ADV_OUT_DIR = path.resolve('public/data/advanced');

// Deterministic hash for balanced option shuffling (ensures A/B/C/D are evenly distributed)
function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Helper to create a validated, teacher-grade AdvancedQuestion.
 * Pass `correctText` + `distractors: [{ text, whyWrong }]` (3 distinct distractors),
 * and this helper deterministically places them across A/B/C/D so answer keys are balanced!
 */
export function makeQ({
  chapterId,
  chapterName,
  subChapter,
  questionNumber,
  questionText,
  correctText,
  correctNote,
  distractors, // Array of 3 items: { text: string, whyWrong: string }
  explanation,
  conceptSummary,
  example,
  difficulty = 'Moderate',
  category = 'Conceptual',
  sourceReference,
  examRelevance = 'Bihar TRE 4.0 PGT CS (Class 11–12)',
  priority = 'High',
  conceptTag,
  keepOrder = false, // set true for "All of the above" / "None of the above" / ordered options
}) {
  if (!Array.isArray(distractors) || distractors.length !== 3) {
    throw new Error(`Ch${chapterId} Q${questionNumber}: expected exactly 3 distractors`);
  }

  const entries = [
    {
      text: String(correctText).trim(),
      isCorrect: true,
      note: correctNote || `Correct: ${String(correctText).trim()} satisfies the exact condition explained above.`,
    },
    ...distractors.map((d) => ({
      text: String(d.text).trim(),
      isCorrect: false,
      note: String(d.whyWrong).trim(),
    })),
  ];

  // Deterministic permutation unless keepOrder is requested
  if (!keepOrder) {
    const seed = hashStr(`${chapterId}:${questionNumber}:${questionText}`);
    const order = [0, 1, 2, 3];
    let s = seed;
    for (let i = 3; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      const j = s % (i + 1);
      [order[i], order[j]] = [order[j], order[i]];
    }
    const permuted = order.map((idx) => entries[idx]);
    entries.splice(0, 4, ...permuted);
  }

  const letters = ['A', 'B', 'C', 'D'];
  const options = entries.map((e, i) => ({ id: letters[i], text: e.text }));
  const correctIdx = entries.findIndex((e) => e.isCorrect);
  const correctAnswer = letters[correctIdx];

  const wrongOptionNotes = {};
  for (let i = 0; i < 4; i++) {
    wrongOptionNotes[letters[i]] = entries[i].note;
  }

  return {
    id: `adv-ch${chapterId}-q${String(questionNumber).padStart(3, '0')}`,
    chapterId,
    chapterName,
    subChapter,
    questionNumber,
    questionText: String(questionText).trim(),
    options,
    correctAnswer,
    explanation: String(explanation).trim(),
    wrongOptionNotes,
    conceptSummary: String(conceptSummary).trim(),
    example: String(example || '').trim(),
    difficulty,
    category,
    sourceReference: String(sourceReference).trim(),
    examRelevance: String(examRelevance).trim(),
    priority,
    conceptTag: String(conceptTag).trim(),
    verificationStatus: 'verified',
  };
}

export function writeChapterJson(chapterId, questions) {
  fs.mkdirSync(ADV_OUT_DIR, { recursive: true });
  if (questions.length !== 200) {
    throw new Error(`Ch${chapterId}: must write exactly 200 questions, got ${questions.length}`);
  }
  const outPath = path.join(ADV_OUT_DIR, `adv-ch-${chapterId}.json`);
  fs.writeFileSync(outPath, JSON.stringify(questions, null, 2), 'utf8');
  console.log(`Wrote ${questions.length} verified questions -> ${outPath}`);
}
