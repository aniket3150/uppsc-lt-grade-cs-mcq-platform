import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  ChevronDown,
  ChevronRight,
  PlayCircle,
  Shuffle,
  ClipboardCheck,
  FileText,
  BookOpen,
  Filter,
  CheckCircle2,
  XCircle,
  Bookmark,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  computeBiharExamCounts,
  isBiharStetQuestion,
  isBiharTreOrStetQuestion,
  isBpscTreQuestion,
  type ChapterBiharCounts,
  type CsExamPreset,
} from '../utils/csExamFilters';
import type { QuestionFilterType } from '../types';

const FILTER_OPTIONS: Array<{ value: QuestionFilterType; label: string }> = [
  { value: 'all', label: 'All Questions' },
  { value: 'unattempted', label: 'Unattempted' },
  { value: 'attempted', label: 'Attempted' },
  { value: 'correct', label: 'Correct' },
  { value: 'incorrect', label: 'Incorrect' },
  { value: 'bookmarked', label: 'Bookmarked' },
  { value: 'needs_revision', label: 'Needs Revision' },
];

export const ChaptersPage: React.FC = () => {
  const { manifest, questions, questionStates, chapterStats, subChapterStats, openPdfPage } = useApp();
  const navigate = useNavigate();

  const [expanded, setExpanded] = useState<Record<string, boolean>>({ '01': true });
  const [selectedFilter, setSelectedFilter] = useState<QuestionFilterType>('all');
  const [selectedExamPreset, setSelectedExamPreset] = useState<CsExamPreset>('');
  const [randomOrder, setRandomOrder] = useState(false);

  const chapterBiharStats = useMemo(() => {
    const map = new Map<
      string,
      ChapterBiharCounts & { biharMixDone: number; treDone: number; stetDone: number }
    >();
    const byChapter = new Map<string, typeof questions>();
    for (const q of questions) {
      const arr = byChapter.get(q.chapterId);
      if (arr) arr.push(q);
      else byChapter.set(q.chapterId, [q]);
    }
    for (const [chId, list] of byChapter.entries()) {
      const base = computeBiharExamCounts(list);
      let biharMixDone = 0;
      let treDone = 0;
      let stetDone = 0;
      for (const q of list) {
        const st = questionStates.get(q.id);
        if (!st || st.attemptCount === 0) continue;
        if (isBiharTreOrStetQuestion(q)) biharMixDone++;
        if (isBpscTreQuestion(q)) treDone++;
        if (isBiharStetQuestion(q)) stetDone++;
      }
      map.set(chId, { ...base, biharMixDone, treDone, stetDone });
    }
    return map;
  }, [questions, questionStates]);

  const toggleExpand = (chId: string) => {
    setExpanded((prev) => ({ ...prev, [chId]: !prev[chId] }));
  };

  const openPractice = (chapterId: string, subChapterId?: string, examOverride?: CsExamPreset) => {
    const params = new URLSearchParams();
    if (subChapterId) params.set('sub', subChapterId);
    if (selectedFilter !== 'all') params.set('filter', selectedFilter);
    const activeExam = examOverride !== undefined ? examOverride : selectedExamPreset;
    if (activeExam) params.set('exam', activeExam);
    if (randomOrder) params.set('random', '1');
    const qStr = params.toString();
    navigate(`/practice/${chapterId}${qStr ? `?${qStr}` : ''}`);
  };

  const openChapterTest = (chapterId: string, subChapterId?: string) => {
    const params = new URLSearchParams();
    params.set('chapter', chapterId);
    if (subChapterId) params.set('sub', subChapterId);
    navigate(`/exam?${params.toString()}`);
  };

  return (
    <div className="space-y-6">
      {/* Header + Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Chapters & Subchapters
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Original 14-chapter UPPSC LT Grade structure with all 113 extracted subchapters preserved in PDF order.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-2 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 rounded-xl px-3 py-2 text-xs">
            <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <select
              value={selectedExamPreset}
              onChange={(e) => setSelectedExamPreset(e.target.value as CsExamPreset)}
              className="bg-transparent font-bold text-amber-950 dark:text-amber-200 focus:outline-none cursor-pointer"
              aria-label="Filter chapters by Bihar TRE or STET exam"
            >
              <option value="" className="bg-white dark:bg-slate-900">All Exams (Full Book)</option>
              <option value="bihar_tre_stet" className="bg-white dark:bg-slate-900">★ Bihar TRE + STET (Mix)</option>
              <option value="bpsc_tre" className="bg-white dark:bg-slate-900">BPSC TRE (1.0 / 2.0 / 3.0)</option>
              <option value="bihar_stet" className="bg-white dark:bg-slate-900">Bihar STET CS Only</option>
            </select>
          </div>

          <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 text-xs">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value as QuestionFilterType)}
              className="bg-transparent font-medium text-slate-700 dark:text-slate-200 focus:outline-none cursor-pointer"
            >
              {FILTER_OPTIONS.map((f) => (
                <option key={f.value} value={f.value} className="bg-white dark:bg-slate-900">
                  {f.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setRandomOrder((r) => !r)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              randomOrder
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-400'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            {randomOrder ? 'Random Order: ON' : 'PDF Sequence Order'}
          </button>
        </div>
      </div>

      {/* Chapter Cards */}
      <div className="space-y-4">
        {manifest?.chapters.map((ch) => {
          const st = chapterStats.get(ch.id);
          const bStat = chapterBiharStats.get(ch.id);
          const isOpen = !!expanded[ch.id];

          return (
            <div
              key={ch.id}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden"
            >
              {/* Chapter Header Row */}
              <div className="p-4 sm:p-5">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div
                    onClick={() => toggleExpand(ch.id)}
                    className="flex items-start gap-3.5 cursor-pointer flex-1 min-w-0"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#0F1E3D] dark:bg-blue-950 text-white font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm">
                      {ch.id}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                          {ch.name}
                        </h2>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                          Pages {ch.startPage}–{ch.endPage}
                        </span>
                      </div>

                      {/* Live stats row */}
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-slate-700 dark:text-slate-200">
                          {st?.total || ch.extractedCount} Qs
                        </span>
                        <span>Attempted: {st?.attempted || 0}</span>
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {st?.correct || 0}
                        </span>
                        <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400">
                          <XCircle className="w-3.5 h-3.5" /> {st?.incorrect || 0}
                        </span>
                        <span>Remaining: {st?.unattempted ?? ch.extractedCount}</span>
                        {st && st.bookmarked > 0 && (
                          <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400">
                            <Bookmark className="w-3.5 h-3.5" /> {st.bookmarked}
                          </span>
                        )}
                        <span className="font-semibold text-blue-600 dark:text-blue-400">
                          Accuracy: {st?.accuracy || 0}%
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-2.5 flex items-center gap-3">
                        <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-500 transition-all duration-300"
                            style={{ width: `${st?.progressPct || 0}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-600 dark:text-slate-300 w-10 text-right">
                          {st?.progressPct || 0}%
                        </span>
                      </div>

                      {/* Dedicated Per-Chapter Bihar TRE + STET PYQ Section (1-tap!) */}
                      {bStat && bStat.biharMix > 0 && (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-1.5"
                        >
                          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-800 dark:text-amber-300 mr-1">
                            <Award className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                            Bihar PYQs:
                          </span>
                          <button
                            type="button"
                            onClick={() => openPractice(ch.id, undefined, 'bihar_tre_stet')}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-100 dark:bg-amber-950/60 hover:bg-amber-400 text-amber-950 dark:text-amber-200 hover:text-slate-950 border border-amber-300 dark:border-amber-700 text-[11px] font-extrabold transition cursor-pointer"
                            title={`${ch.shortName} — BPSC TRE (1.0/2.0/3.0) + Bihar STET सभी प्रश्न`}
                          >
                            ★ Bihar TRE + STET ({bStat.biharMixDone}/{bStat.biharMix})
                          </button>
                          {bStat.treTotal > 0 && (
                            <button
                              type="button"
                              onClick={() => openPractice(ch.id, undefined, 'bpsc_tre')}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-600 text-blue-800 dark:text-blue-200 hover:text-white border border-blue-200 dark:border-blue-800 text-[11px] font-bold transition cursor-pointer"
                              title={`TRE 1.0: ${bStat.tre1} · TRE 2.0: ${bStat.tre2} · TRE 3.0: ${bStat.tre3}`}
                            >
                              BPSC TRE 1/2/3 ({bStat.treDone}/{bStat.treTotal})
                            </button>
                          )}
                          {bStat.stetTotal > 0 && (
                            <button
                              type="button"
                              onClick={() => openPractice(ch.id, undefined, 'bihar_stet')}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-600 text-indigo-800 dark:text-indigo-200 hover:text-white border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold transition cursor-pointer"
                            >
                              Bihar STET ({bStat.stetDone}/{bStat.stetTotal})
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      onClick={() => openPractice(ch.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition shadow-xs cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4" /> Practice Chapter
                    </button>
                    <button
                      onClick={() => openChapterTest(ch.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 text-xs font-semibold transition cursor-pointer"
                    >
                      <ClipboardCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Test
                    </button>
                    <button
                      onClick={() => openPdfPage(ch.startPage)}
                      className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition cursor-pointer"
                      title={`View Original PDF Page ${ch.startPage}`}
                    >
                      <FileText className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => toggleExpand(ch.id)}
                      className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-300 transition cursor-pointer"
                    >
                      {ch.subChapters.length} Topics
                      {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Subchapters List */}
              {isOpen && (
                <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/40 p-4 sm:p-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {ch.subChapters.map((sc) => {
                      const scStat = subChapterStats.get(sc.id);
                      const qCount = scStat?.total ?? sc.questionCount;
                      return (
                        <div
                          key={sc.id}
                          className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <span className="text-[11px] font-bold uppercase px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 shrink-0">
                                ({sc.roman})
                              </span>
                              <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                                {sc.name}
                              </p>
                            </div>
                            <div className="mt-1.5 flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-400">
                              <span>{qCount} Qs</span>
                              <span>p.{sc.startPage}</span>
                              {scStat && scStat.attempted > 0 && (
                                <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                                  {scStat.attempted}/{qCount} • {scStat.accuracy}% acc
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => openPractice(ch.id, sc.id)}
                              disabled={qCount === 0}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-600 text-blue-700 dark:text-blue-300 hover:text-white text-xs font-semibold transition disabled:opacity-40 cursor-pointer"
                            >
                              <BookOpen className="w-3.5 h-3.5" /> Practice
                            </button>
                            <button
                              onClick={() => openChapterTest(ch.id, sc.id)}
                              disabled={qCount === 0}
                              className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-emerald-600 text-slate-600 dark:text-slate-300 hover:text-white transition disabled:opacity-40 cursor-pointer"
                              title="Start subchapter test"
                            >
                              <ClipboardCheck className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
