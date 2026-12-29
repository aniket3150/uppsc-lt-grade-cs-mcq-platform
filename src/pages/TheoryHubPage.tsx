import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpenCheck,
  Search,
  Bookmark,
  CheckCircle2,
  Clock,
  FileText,
  ArrowRight,
  Headphones,
  Sparkles,
  BookMarked,
  Layers,
  X,
} from 'lucide-react';
import { useTheory } from '../context/TheoryContext';

export const TheoryHubPage: React.FC = () => {
  const {
    theoryLoading,
    theoryManifest,
    searchIndex,
    progressMap,
    theorySettings,
    chapterProgressMap,
    overallStats,
  } = useTheory();

  const [query, setQuery] = useState('');
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const tokens = q.split(/\s+/).filter(Boolean);
    return searchIndex
      .filter((entry) => {
        const hay = `${entry.title} ${entry.subChapterName} ${entry.chapterShort} ${entry.terms} ${entry.snippet}`.toLowerCase();
        return tokens.every((tk) => hay.includes(tk));
      })
      .slice(0, 30);
  }, [query, searchIndex]);

  const bookmarkedTopics = useMemo(() => {
    const bmIds = new Set(
      [...progressMap.values()].filter((p) => p.isBookmarked).map((p) => p.topicId)
    );
    return searchIndex.filter((entry) => bmIds.has(entry.topicId));
  }, [progressMap, searchIndex]);

  if (theoryLoading) {
    return (
      <div className="py-20 text-center space-y-3 text-slate-500 dark:text-slate-400">
        <BookOpenCheck className="w-8 h-8 text-blue-600 mx-auto animate-pulse" />
        <p className="text-sm font-medium">Loading Complete Theory &amp; Study Notes...</p>
      </div>
    );
  }

  const lastRead = theorySettings.lastRead;

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] via-[#162D5E] to-[#1D4ED8] text-white p-6 shadow-lg border border-blue-900/40">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/12 text-blue-100 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Textbook-Level Study Module • Grounded in All {overallStats.totalPdfAnalyzed.toLocaleString()} Original PDF MCQs
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              COMPLETE THEORY / STUDY NOTES
            </h1>
            <p className="text-sm text-blue-100/90 max-w-2xl leading-relaxed">
              Master every chapter conceptually first — with English academic definitions, intuitive Hinglish
              explanations, verified code traces, formulas, comparison tables, and diagrams — then solve your
              Original PDF MCQs with full confidence.
            </p>
          </div>

          {lastRead && (
            <Link
              to={`/theory/${lastRead.chapterId}?topic=${lastRead.topicId}`}
              className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white text-[#0F1E3D] hover:bg-blue-50 transition shadow-md shrink-0 max-w-xs"
            >
              <BookMarked className="w-5 h-5 text-blue-600 shrink-0" />
              <div className="min-w-0 text-left">
                <p className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                  Continue Reading
                </p>
                <p className="text-xs font-extrabold truncate">
                  Ch {lastRead.chapterId}: {lastRead.topicTitle}
                </p>
              </div>
              <ArrowRight className="w-4 h-4 text-blue-600 shrink-0" />
            </Link>
          )}
        </div>

        {/* Overall Reading KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/15">
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
              Chapters &amp; Topics
            </p>
            <p className="text-2xl font-extrabold mt-0.5">
              {overallStats.totalChapters}
              <span className="text-sm font-medium text-blue-200"> Ch · {overallStats.totalTopics} Topics</span>
            </p>
            <p className="text-xs text-blue-200 mt-0.5">
              {overallStats.totalSubChapters} original subchapters
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
              Reading Progress
            </p>
            <p className="text-2xl font-extrabold text-emerald-300 mt-0.5">
              {overallStats.completionPct}%
            </p>
            <p className="text-xs text-blue-200 mt-0.5">
              {overallStats.completedTopics}/{overallStats.totalTopics} topics completed
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
              Original PDF Coverage
            </p>
            <p className="text-2xl font-extrabold text-amber-300 mt-0.5">
              {overallStats.totalPdfCovered.toLocaleString()}
              <span className="text-sm font-medium text-blue-200">/{overallStats.totalPdfAnalyzed.toLocaleString()}</span>
            </p>
            <p className="text-xs text-blue-200 mt-0.5">
              Original PDF MCQs mapped to theory
            </p>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5">
            <p className="text-[11px] uppercase tracking-wider text-blue-200 font-semibold">
              Depth &amp; Bookmarks
            </p>
            <p className="text-2xl font-extrabold mt-0.5">
              {(overallStats.totalWordCount / 1000).toFixed(1)}k
              <span className="text-sm font-medium text-blue-200"> words</span>
            </p>
            <p className="text-xs text-blue-200 mt-0.5">
              {overallStats.bookmarkedTopics} bookmarked topics
            </p>
          </div>
        </div>
      </div>

      {/* Global Search & Bookmarks Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search across all 14 chapters of theory notes (e.g. K-Map, Deadlock, BCNF, TCP, Python, Automata)..."
            className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowBookmarksOnly((v) => !v)}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition cursor-pointer shrink-0 ${
            showBookmarksOnly
              ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
              : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-amber-400'
          }`}
        >
          <Bookmark className="w-4 h-4" fill={showBookmarksOnly ? 'currentColor' : 'none'} />
          Bookmarked Topics ({bookmarkedTopics.length})
        </button>
      </div>

      {/* Live Search Results */}
      {query.trim().length > 0 && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Search Results ({searchResults.length})
            </h2>
            <span className="text-xs text-slate-500">Showing top matches across all chapters</span>
          </div>
          {searchResults.length === 0 ? (
            <p className="text-sm text-slate-500 py-4 text-center">
              No theory topics matched &ldquo;{query}&rdquo;. Try shorter CS keywords.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {searchResults.map((res) => (
                <Link
                  key={res.topicId}
                  to={`/theory/${res.chapterId}?topic=${res.topicId}`}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 hover:bg-blue-50/40 dark:hover:bg-blue-950/30 transition space-y-1"
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-blue-700 dark:text-blue-400">
                    <span className="truncate">
                      Ch {res.chapterId} ({res.chapterShort}) → {res.subChapterName}
                    </span>
                    <span className="shrink-0 text-slate-400">{res.pdfQuestionCount} PDF Qs</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{res.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{res.snippet}</p>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Bookmarked Topics Drawer */}
      {showBookmarksOnly && (
        <div className="rounded-2xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/60 p-5 space-y-3">
          <h2 className="text-base font-bold text-amber-950 dark:text-amber-200 flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-amber-600" fill="currentColor" />
            My Bookmarked Theory Topics ({bookmarkedTopics.length})
          </h2>
          {bookmarkedTopics.length === 0 ? (
            <p className="text-sm text-amber-800/80 dark:text-amber-300/80">
              No bookmarked topics yet. Click the bookmark button on any theory topic while studying to save it here.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {bookmarkedTopics.map((bm) => (
                <Link
                  key={bm.topicId}
                  to={`/theory/${bm.chapterId}?topic=${bm.topicId}`}
                  className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-800 hover:border-amber-500 transition flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400 truncate">
                      Ch {bm.chapterId} · {bm.subChapterName}
                    </p>
                    <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{bm.title}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-amber-600 shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Recommended Study Workflow Strip */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex flex-wrap items-center gap-2 text-slate-700 dark:text-slate-300">
          <span className="font-extrabold text-[#0F1E3D] dark:text-blue-300 uppercase tracking-wider">
            Study Flow:
          </span>
          <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-bold">
            1. Read Complete Theory
          </span>
          <span>→</span>
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold">
            2. Master Formulas &amp; Checklist
          </span>
          <span>→</span>
          <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-bold">
            3. Solve Original PDF MCQs
          </span>
          <span>→</span>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-bold">
            4. Drill Advanced Bank (200/Ch)
          </span>
        </div>
      </div>

      {/* All 14 Chapter Theory Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {(theoryManifest?.chapters || []).map((ch) => {
          const prog = chapterProgressMap.get(ch.chapterId);
          const done = prog?.completedTopics || 0;
          const pct = prog?.completionPct || 0;
          const bmCount = prog?.bookmarkedTopics || 0;

          return (
            <div
              key={ch.chapterId}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:border-blue-400 dark:hover:border-blue-600 transition flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-xl bg-[#0F1E3D] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
                      {ch.chapterId}
                    </span>
                    <div className="min-w-0">
                      <h2 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                        {ch.chapterName}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Book Pages {ch.pageRange} · {ch.subChapterCount} Original Subchapters
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold shrink-0">
                    {ch.coveragePercentage}% PDF
                  </span>
                </div>

                {/* Metrics Row */}
                <div className="flex flex-wrap gap-3 text-xs text-slate-600 dark:text-slate-300">
                  <span className="inline-flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-blue-600" />
                    <strong>{ch.topicCount}</strong> Topics
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5 text-indigo-600" />
                    <strong>{ch.wordCount.toLocaleString()}</strong> words
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />~{ch.estimatedReadMinutes} min
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    {ch.mappedPdfQuestions}/{ch.totalOriginalPdfQuestions} PDF Qs
                  </span>
                </div>

                {/* Reading Progress Bar */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-semibold text-slate-500 dark:text-slate-400">
                      Reading Progress: {done}/{ch.topicCount} topics
                      {bmCount > 0 ? ` · ${bmCount} bookmarked` : ''}
                    </span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">{pct}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                <div className="flex flex-wrap items-center gap-2">
                  <Link
                    to={`/theory/${ch.chapterId}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-xs"
                  >
                    <BookOpenCheck className="w-4 h-4" />
                    {done > 0 && done < ch.topicCount ? 'Continue Theory' : 'Read Theory'}
                  </Link>
                  <Link
                    to={`/theory/${ch.chapterId}?audio=1`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-100 dark:bg-amber-950/60 hover:bg-yellow-400 text-amber-950 dark:text-amber-200 hover:text-slate-950 border border-amber-300 dark:border-amber-800 text-xs font-extrabold transition"
                    title="CS शिक्षक ऑडियो लेक्चर सुनें"
                  >
                    <Headphones className="w-3.5 h-3.5" />
                    Audio
                  </Link>
                </div>
                <Link
                  to={`/practice/${ch.chapterId}`}
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 inline-flex items-center gap-1"
                >
                  Original PDF MCQs <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
