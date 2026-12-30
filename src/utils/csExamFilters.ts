import type { Question } from '../types';

export type CsExamPreset =
  | ''
  | 'bihar_tre_stet'
  | 'bpsc_tre'
  | 'bpsc_tre_1'
  | 'bpsc_tre_2'
  | 'bpsc_tre_3'
  | 'bihar_stet';

export const BIHAR_PRESET_LABELS: Record<Exclude<CsExamPreset, ''>, string> = {
  bihar_tre_stet: 'Bihar TRE + STET (Mix)',
  bpsc_tre: 'BPSC TRE (1.0 / 2.0 / 3.0)',
  bpsc_tre_1: 'BPSC TRE 1.0',
  bpsc_tre_2: 'BPSC TRE 2.0',
  bpsc_tre_3: 'BPSC TRE 3.0',
  bihar_stet: 'Bihar STET CS',
};

const TRE_ANY_RE = /\btre\b|tre[-\s]?[123]|bpsc\s*tre|bihar\s*tre/i;
const TRE_1_RE = /\btre\s*1(?:\.0)?\b/i;
const TRE_2_RE = /\btre\s*2(?:\.0)?\b/i;
const TRE_3_RE = /\btre\s*3(?:\.0)?\b/i;
const STET_RE = /\bstet\b|bihar\s*stet/i;

function combinedExamString(q: Question): string {
  return `${q.examName || ''} | ${q.examRaw || ''}`;
}

export function isBpscTreQuestion(q: Question): boolean {
  const c = combinedExamString(q);
  return TRE_ANY_RE.test(c) || (q.examName || '').trim().toUpperCase() === 'BPSC';
}

export function isBiharStetQuestion(q: Question): boolean {
  const c = combinedExamString(q);
  return STET_RE.test(c);
}

export function isBiharTreOrStetQuestion(q: Question): boolean {
  return isBpscTreQuestion(q) || isBiharStetQuestion(q);
}

export function getBpscTreVersion(q: Question): '1.0' | '2.0' | '3.0' | null {
  const c = combinedExamString(q);
  if (TRE_3_RE.test(c)) return '3.0';
  if (TRE_2_RE.test(c)) return '2.0';
  if (TRE_1_RE.test(c)) return '1.0';
  return null;
}

/**
 * Unified exam filter matcher for CS PDF Question Bank.
 * Supports both smart Bihar presets (catching multi-exam questions in `examRaw` too!)
 * and exact single exam names (e.g., "UGC NET CS", "DSSSB TGT CS", "KVS PGT CS").
 */
export function matchesCsExamFilter(q: Question, examFilter: string): boolean {
  if (!examFilter || examFilter === 'all') return true;
  switch (examFilter) {
    case 'bihar_tre_stet':
      return isBiharTreOrStetQuestion(q);
    case 'bpsc_tre':
      return isBpscTreQuestion(q);
    case 'bpsc_tre_1':
      return isBpscTreQuestion(q) && TRE_1_RE.test(combinedExamString(q));
    case 'bpsc_tre_2':
      return isBpscTreQuestion(q) && TRE_2_RE.test(combinedExamString(q));
    case 'bpsc_tre_3':
      return isBpscTreQuestion(q) && TRE_3_RE.test(combinedExamString(q));
    case 'bihar_stet':
      return isBiharStetQuestion(q);
    default: {
      if (q.examName === examFilter) return true;
      // Also catch multi-exam examRaw mentions cleanly
      return Boolean(q.examRaw && q.examRaw.toLowerCase().includes(examFilter.toLowerCase()));
    }
  }
}

export interface BiharExamTagBadge {
  kind: 'tre' | 'stet';
  shortLabel: string; // e.g., "TRE 3.0", "TRE 2.0", "TRE 1.0", "STET"
  fullLabel: string; // e.g., "BPSC TRE 3.0 (2024)", "Bihar STET (2023)"
}

/**
 * Returns crisp Bihar TRE / STET badge metadata for any matching CS PDF question
 * so the user immediately sees which exact TRE/STET exam each question number came from.
 */
export function getBiharExamBadge(q: Question): BiharExamTagBadge | null {
  const isTre = isBpscTreQuestion(q);
  const isStet = isBiharStetQuestion(q);
  if (!isTre && !isStet) return null;

  if (isTre) {
    const ver = getBpscTreVersion(q);
    const shortLabel = ver ? `TRE ${ver}` : 'BPSC TRE';
    const yearSuffix = q.examYear ? ` (${q.examYear})` : '';
    return {
      kind: 'tre',
      shortLabel,
      fullLabel: `BPSC ${shortLabel}${yearSuffix}`,
    };
  }

  const yearSuffix = q.examYear ? ` (${q.examYear})` : '';
  return {
    kind: 'stet',
    shortLabel: 'Bihar STET',
    fullLabel: `Bihar STET${yearSuffix}`,
  };
}

export interface ChapterBiharCounts {
  total: number;
  biharMix: number; // BPSC TRE (1/2/3) + Bihar STET combined
  treTotal: number;
  tre1: number;
  tre2: number;
  tre3: number;
  stetTotal: number;
}

export function computeBiharExamCounts(questions: Question[]): ChapterBiharCounts {
  const counts: ChapterBiharCounts = {
    total: questions.length,
    biharMix: 0,
    treTotal: 0,
    tre1: 0,
    tre2: 0,
    tre3: 0,
    stetTotal: 0,
  };
  for (const q of questions) {
    const isTre = isBpscTreQuestion(q);
    const isStet = isBiharStetQuestion(q);
    if (isTre || isStet) counts.biharMix++;
    if (isTre) {
      counts.treTotal++;
      const v = getBpscTreVersion(q);
      if (v === '1.0') counts.tre1++;
      else if (v === '2.0') counts.tre2++;
      else if (v === '3.0') counts.tre3++;
    }
    if (isStet) counts.stetTotal++;
  }
  return counts;
}
