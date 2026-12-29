import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  AlertTriangle,
  Headphones,
  Lightbulb,
  ListTree,
  Pause,
  Play,
  Search,
  Sparkles,
  FileCheck2,
  Table as TableIcon,
  Code2,
  Calculator,
  GitBranch,
  Volume2,
  X,
  CheckSquare,
  Layers,
} from 'lucide-react';
import { useTheory } from '../context/TheoryContext';
import { RichMathText } from '../components/RichMathText';
import { SyntaxCodeBlock } from '../components/SyntaxCodeBlock';
import { SyncedSpeechText } from '../components/SyncedSpeechText';
import { AudioTeacherBar } from '../components/AudioTeacherBar';
import { useCsTeacherAudio } from '../hooks/useHindiTeacherAudio';
import type { TheoryChapterData, TheoryTopic } from '../types/theory';

export const TheoryChapterPage: React.FC = () => {
  const { chapterId = '01' } = useParams<{ chapterId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    theoryManifest,
    progressMap,
    loadChapterTheory,
    toggleTopicCompleted,
    toggleTopicBookmarked,
    markLastRead,
  } = useTheory();

  const [chapter, setChapter] = useState<TheoryChapterData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSubId, setSelectedSubId] = useState<string>('ALL');
  const [inChapterQuery, setInChapterQuery] = useState('');
  const [collapsedTopics, setCollapsedTopics] = useState<Set<string>>(new Set());
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [desktopTocHidden, setDesktopTocHidden] = useState<boolean>(() => {
    try {
      return localStorage.getItem('csprep_theory_toc_hidden') === '1';
    } catch {
      return false;
    }
  });

  const toggleDesktopToc = () => {
    setDesktopTocHidden((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('csprep_theory_toc_hidden', next ? '1' : '0');
      } catch {
        // ignore
      }
      return next;
    });
  };

  const requestedTopicId = searchParams.get('topic');
  const audioRequested = searchParams.get('audio') === '1';

  const ensureTopicExpanded = useCallback((topicId: string) => {
    setCollapsedTopics((prev) => {
      if (!prev.has(topicId)) return prev;
      const next = new Set(prev);
      next.delete(topicId);
      return next;
    });
  }, []);

  const audio = useCsTeacherAudio(chapter, ensureTopicExpanded);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedSubId('ALL');
    setInChapterQuery('');
    loadChapterTheory(chapterId).then((data) => {
      if (!active) return;
      setChapter(data);
      // Expand only the requested topic (or first topic) by default so 15k–28k-word chapters render instantaneously on desktop & mobile!
      if (data) {
        const allIds = data.subChapters.flatMap((sc) => sc.topics.map((t) => t.topicId));
        const activeId =
          requestedTopicId && allIds.includes(requestedTopicId) ? requestedTopicId : allIds[0];
        const initialCollapsed = new Set(allIds.filter((id) => id !== activeId));
        setCollapsedTopics(initialCollapsed);
      } else {
        setCollapsedTopics(new Set());
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [chapterId, loadChapterTheory]);

  // Flat ordered topic list for Prev/Next navigation
  const allTopicsFlat = useMemo<TheoryTopic[]>(() => {
    if (!chapter) return [];
    return chapter.subChapters.flatMap((sc) => sc.topics);
  }, [chapter]);

  // Scroll to requested ?topic=xxx when loaded
  useEffect(() => {
    if (!chapter || !requestedTopicId) return;
    const match = allTopicsFlat.find((t) => t.topicId === requestedTopicId);
    if (!match) return;
    setCollapsedTopics((prev) => {
      const next = new Set(prev);
      next.delete(requestedTopicId);
      return next;
    });
    window.setTimeout(() => {
      const el = document.getElementById(`topic-${requestedTopicId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  }, [chapter, requestedTopicId, allTopicsFlat]);

  // Filtered subchapters & topics
  const visibleSubChapters = useMemo(() => {
    if (!chapter) return [];
    const q = inChapterQuery.trim().toLowerCase();
    return chapter.subChapters
      .filter((sc) => selectedSubId === 'ALL' || sc.subChapterId === selectedSubId)
      .map((sc) => {
        if (!q) return sc;
        const matchingTopics = sc.topics.filter((t) => {
          const hay = [
            t.title,
            t.summaryIntro,
            t.detailedContent,
            ...(t.definitions || []).map((d) => `${d.term} ${d.englishDefinition} ${d.hinglishExplanation}`),
            ...(t.keyPoints || []),
            ...(t.examTips || []),
            ...(t.formulas || []).map((f) => `${f.name} ${f.formula}`),
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(q);
        });
        return { ...sc, topics: matchingTopics };
      })
      .filter((sc) => sc.topics.length > 0);
  }, [chapter, selectedSubId, inChapterQuery]);

  const chapterCompletedCount = useMemo(() => {
    let count = 0;
    for (const t of allTopicsFlat) {
      if (progressMap.get(t.topicId)?.isCompleted) count++;
    }
    return count;
  }, [allTopicsFlat, progressMap]);

  const progressPct =
    allTopicsFlat.length > 0 ? Math.round((chapterCompletedCount / allTopicsFlat.length) * 100) : 0;

  const toggleCollapse = (topicId: string) => {
    setCollapsedTopics((prev) => {
      const next = new Set(prev);
      if (next.has(topicId)) next.delete(topicId);
      else next.add(topicId);
      return next;
    });
  };

  const expandAll = () => setCollapsedTopics(new Set());
  const collapseAll = () => setCollapsedTopics(new Set(allTopicsFlat.map((t) => t.topicId)));

  const jumpToTopic = (topic: TheoryTopic) => {
    setSelectedSubId('ALL');
    setInChapterQuery('');
    setCollapsedTopics((prev) => {
      const next = new Set(prev);
      next.delete(topic.topicId);
      return next;
    });
    setSearchParams({ topic: topic.topicId }, { replace: true });
    setMobileTocOpen(false);
    markLastRead({
      chapterId: topic.chapterId,
      subChapterId: topic.subChapterId,
      topicId: topic.topicId,
      topicTitle: topic.title,
      updatedAt: Date.now(),
    });
    window.setTimeout(() => {
      const el = document.getElementById(`topic-${topic.topicId}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleMarkCompleted = async (topic: TheoryTopic) => {
    await toggleTopicCompleted({
      topicId: topic.topicId,
      chapterId: topic.chapterId,
      subChapterId: topic.subChapterId,
    });
    await markLastRead({
      chapterId: topic.chapterId,
      subChapterId: topic.subChapterId,
      topicId: topic.topicId,
      topicTitle: topic.title,
      updatedAt: Date.now(),
    });
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3 text-slate-500">
        <BookOpen className="w-8 h-8 text-blue-600 mx-auto animate-pulse" />
        <p className="text-sm font-medium">Loading Chapter {chapterId} Study Notes...</p>
      </div>
    );
  }

  if (!chapter) {
    return (
      <div className="py-20 text-center space-y-3">
        <p className="text-slate-600 dark:text-slate-300 font-semibold">
          Theory notes for Chapter {chapterId} not found.
        </p>
        <Link to="/theory" className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold">
          Back to Theory Hub
        </Link>
      </div>
    );
  }

  const chapterIndex = (theoryManifest?.chapters || []).findIndex((c) => c.chapterId === chapter.chapterId);
  const prevChapter = chapterIndex > 0 ? theoryManifest?.chapters[chapterIndex - 1] : null;
  const nextChapter =
    theoryManifest && chapterIndex >= 0 && chapterIndex < theoryManifest.chapters.length - 1
      ? theoryManifest.chapters[chapterIndex + 1]
      : null;

  const renderTocList = () => (
    <div className="space-y-3">
      {chapter.subChapters.map((sc) => (
        <div key={sc.subChapterId} className="space-y-1">
          <button
            onClick={() => {
              setSelectedSubId(sc.subChapterId);
              setMobileTocOpen(false);
            }}
            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${
              selectedSubId === sc.subChapterId
                ? 'bg-blue-600 text-white'
                : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {sc.roman ? `${sc.roman}. ` : ''}
            {sc.name}
          </button>
          <div className="pl-2.5 space-y-0.5 border-l-2 border-slate-200 dark:border-slate-800 ml-2">
            {sc.topics.map((t) => {
              const p = progressMap.get(t.topicId);
              return (
                <button
                  key={t.topicId}
                  onClick={() => jumpToTopic(t)}
                  className="w-full text-left px-2 py-1 rounded-md text-[11px] text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-950/30 flex items-center justify-between gap-1.5 transition cursor-pointer"
                >
                  <span className="truncate">{t.title}</span>
                  <span className="flex items-center gap-1 shrink-0">
                    {p?.isBookmarked && <Bookmark className="w-3 h-3 text-amber-500" fill="currentColor" />}
                    {p?.isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
        <a
          href="#chapter-checklist"
          onClick={() => setMobileTocOpen(false)}
          className="block px-2.5 py-1.5 rounded-lg text-xs font-bold text-indigo-700 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/40"
        >
          ✓ Chapter Learning Checklist
        </a>
        <a
          href="#chapter-remember"
          onClick={() => setMobileTocOpen(false)}
          className="block px-2.5 py-1.5 rounded-lg text-xs font-bold text-amber-700 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40"
        >
          ★ Important Concepts to Remember
        </a>
        <a
          href="#chapter-pdf-coverage"
          onClick={() => setMobileTocOpen(false)}
          className="block px-2.5 py-1.5 rounded-lg text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/40"
        >
          ◉ Original PDF Question Coverage
        </a>
      </div>
    </div>
  );

  return (
    <div className={`space-y-4 sm:space-y-5 min-w-0 max-w-full ${audio.isVisible ? 'pb-36 lg:pb-28' : ''}`}>
      {/* Top Reading Bar — non-sticky on mobile/tablet to preserve reading viewport, sticky on desktop */}
      <div className="lg:sticky lg:top-0 z-20 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-3 sm:p-3.5 shadow-sm space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Link
              to="/theory"
              className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white text-xs font-bold transition shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Theory Hub
            </Link>
            <select
              value={chapter.chapterId}
              onChange={(e) => navigate(`/theory/${e.target.value}`)}
              className="flex-1 min-w-0 sm:flex-none sm:max-w-xs min-h-[38px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-100 cursor-pointer truncate"
            >
              {(theoryManifest?.chapters || []).map((c) => (
                <option key={c.chapterId} value={c.chapterId}>
                  Ch {c.chapterId}: {c.shortName}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {audio.supported && (
              <button
                type="button"
                onClick={() =>
                  audio.isPlaying
                    ? audio.togglePlayPause()
                    : audio.isVisible
                      ? audio.togglePlayPause()
                      : audio.playFromIndex(0)
                }
                className={`inline-flex items-center justify-center gap-1.5 min-h-[38px] px-3 rounded-xl text-xs font-extrabold transition cursor-pointer shadow-xs ${
                  audio.isPlaying
                    ? 'bg-yellow-400 hover:bg-yellow-300 text-slate-950 ring-2 ring-yellow-500/60'
                    : 'bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-600 hover:to-yellow-500 text-slate-950'
                }`}
                title="Human CS Professor Audio Lecture सुनें (पीली लाइन सिंक के साथ)"
              >
                {audio.isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Headphones className="w-3.5 h-3.5" />}
                <span>{audio.isPlaying ? 'रोकें (Pause)' : 'शिक्षक ऑडियो'}</span>
              </button>
            )}
            <button
              onClick={() => setMobileTocOpen(true)}
              className="xl:hidden inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold cursor-pointer"
            >
              <ListTree className="w-3.5 h-3.5" /> Contents
            </button>
            <button
              onClick={toggleDesktopToc}
              className="hidden xl:inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-bold hover:bg-blue-100 dark:hover:bg-blue-900/60 transition cursor-pointer"
              title={desktopTocHidden ? 'Show Table of Contents' : 'Hide Table of Contents'}
            >
              <ListTree className="w-3.5 h-3.5" />
              {desktopTocHidden ? 'Show TOC' : 'Hide TOC'}
            </button>
            <button
              onClick={expandAll}
              className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Collapse All
            </button>
            <Link
              to={`/practice/${chapter.chapterId}`}
              className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
            >
              Solve PDF MCQs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Reading Progress Bar */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 shrink-0">
            {chapterCompletedCount}/{allTopicsFlat.length} topics ({progressPct}%)
          </span>
        </div>
      </div>

      {/* Main Layout: Left Sticky TOC (xl, toggleable) + Right Textbook Reading Canvas */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Desktop Table of Contents */}
        {!desktopTocHidden && (
          <aside className="hidden xl:block xl:col-span-3 sticky top-28 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs max-h-[78vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <ListTree className="w-4 h-4 text-blue-600" /> Table of Contents
              </h2>
              {selectedSubId !== 'ALL' && (
                <button
                  onClick={() => setSelectedSubId('ALL')}
                  className="text-[11px] font-bold text-blue-600 hover:underline cursor-pointer"
                >
                  Show All
                </button>
              )}
            </div>
            {renderTocList()}
          </aside>
        )}

        {/* Textbook Content Column */}
        <div className={`${desktopTocHidden ? 'xl:col-span-12 max-w-4xl mx-auto w-full' : 'xl:col-span-9'} space-y-6 min-w-0`}>
          {/* Chapter Hero & Overview */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] to-[#1E3A8A] text-white p-6 shadow-md space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-bold">
                  Chapter {chapter.chapterId}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15">
                  Book Pages {chapter.pageRange}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/25 text-emerald-200 font-bold">
                  {chapter.originalPdfCoverage.mappedPdfQuestions}/
                  {chapter.originalPdfCoverage.totalOriginalPdfQuestions} Original PDF MCQs Covered (
                  {chapter.originalPdfCoverage.coveragePercentage}%)
                </span>
              </div>
              {audio.supported && (
                <button
                  type="button"
                  onClick={() =>
                    audio.isPlaying && audio.activeSectionId === 'overview'
                      ? audio.togglePlayPause()
                      : audio.playFromIndex(0)
                  }
                  className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 rounded-xl bg-yellow-400 hover:bg-yellow-300 text-slate-950 text-xs font-extrabold shadow-md cursor-pointer transition ${
                    audioRequested && !audio.isVisible ? 'ring-4 ring-yellow-300/60 animate-pulse' : ''
                  }`}
                >
                  {audio.isPlaying && audio.activeSectionId === 'overview' ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                  <span>
                    {audio.isPlaying && audio.activeSectionId === 'overview'
                      ? 'प्रोफेसर व्याख्या चल रही है...'
                      : '🎧 CS शिक्षक ऑडियो लेक्चर शुरू करें'}
                  </span>
                </button>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{chapter.chapterName}</h1>
            <p className="text-sm text-blue-100/95 leading-relaxed">
              <SyncedSpeechText
                text={chapter.overview}
                sectionId="overview"
                blockKey="overview"
                activeSegId={audio.activeSegId}
                onSelectSegment={audio.playSegmentById}
              />
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-blue-200">
              <div className="flex flex-wrap gap-4">
                <span className="inline-flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" /> {chapter.subChapters.length} Subchapters · {chapter.totalTopics} Topics
                </span>
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> {chapter.totalWordCount.toLocaleString()} Words
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> ~{chapter.estimatedReadMinutes} min study time
                </span>
              </div>
              <span className="text-[11px] text-yellow-200/95 font-medium">
                💡 किसी भी लाइन पर टैप करके वहीं से सुनें — सक्रिय लाइन पीली होती जाएगी
              </span>
            </div>
          </div>

          {/* Subchapter Filter & In-Chapter Search */}
          <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 flex flex-col sm:flex-row gap-3">
            <select
              value={selectedSubId}
              onChange={(e) => {
                const nextSub = e.target.value;
                setSelectedSubId(nextSub);
                if (nextSub !== 'ALL' && chapter) {
                  const sc = chapter.subChapters.find((s) => s.subChapterId === nextSub);
                  const firstId = sc?.topics[0]?.topicId;
                  if (firstId) {
                    setCollapsedTopics((prev) => {
                      const next = new Set(prev);
                      next.delete(firstId);
                      return next;
                    });
                  }
                }
              }}
              className="sm:max-w-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              <option value="ALL">All Subchapters ({chapter.subChapters.length})</option>
              {chapter.subChapters.map((sc) => (
                <option key={sc.subChapterId} value={sc.subChapterId}>
                  {sc.roman ? `${sc.roman}. ` : ''}
                  {sc.name} ({sc.topics.length} topics)
                </option>
              ))}
            </select>

            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={inChapterQuery}
                onChange={(e) => setInChapterQuery(e.target.value)}
                placeholder="Search inside this chapter's definitions, formulas, code, or exam tips..."
                className="w-full pl-9 pr-8 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {inChapterQuery && (
                <button
                  onClick={() => setInChapterQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Subchapters & Expandable Textbook Topics */}
          {visibleSubChapters.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-10 text-center text-sm text-slate-500">
              No topics match &ldquo;{inChapterQuery}&rdquo; in this chapter.
            </div>
          ) : (
            visibleSubChapters.map((sc) => (
              <section key={sc.subChapterId} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b-2 border-blue-600/20 dark:border-blue-500/30">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      Subchapter {sc.subChapterId} {sc.roman ? `(${sc.roman})` : ''}
                    </span>
                    <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">{sc.name}</h2>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-600 dark:text-slate-300">
                    {sc.coveredPdfQuestionCount}/{sc.pdfQuestionCount} Original PDF MCQs mapped
                  </span>
                </div>

                {sc.topics.map((topic) => {
                  const flatIdx = allTopicsFlat.findIndex((x) => x.topicId === topic.topicId);
                  const prevTopic = flatIdx > 0 ? allTopicsFlat[flatIdx - 1] : null;
                  const nextTopic = flatIdx >= 0 && flatIdx < allTopicsFlat.length - 1 ? allTopicsFlat[flatIdx + 1] : null;
                  const isCollapsed = !inChapterQuery.trim() && collapsedTopics.has(topic.topicId);
                  const prog = progressMap.get(topic.topicId);
                  const isTopicSpeaking = audio.isPlaying && audio.activeSectionId === topic.topicId;

                  return (
                    <article
                      key={topic.topicId}
                      id={`topic-${topic.topicId}`}
                      className={`scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border shadow-xs overflow-hidden transition ${
                        isTopicSpeaking
                          ? 'border-yellow-400 dark:border-yellow-500 ring-2 ring-yellow-300/60 dark:ring-yellow-500/30'
                          : 'border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {/* Topic Header */}
                      <div className="p-4 sm:p-5 bg-slate-50/80 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                        <button
                          onClick={() => toggleCollapse(topic.topicId)}
                          className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                        >
                          <span className="mt-1 p-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 shrink-0">
                            {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              <span className="text-blue-700 dark:text-blue-400 font-bold">
                                Topic {flatIdx + 1}/{allTopicsFlat.length}
                              </span>
                              <span>·</span>
                              <span>{topic.wordCount.toLocaleString()} words</span>
                              <span>·</span>
                              <span>~{topic.estimatedReadMinutes} min</span>
                              {topic.pdfQuestionIds.length > 0 && (
                                <>
                                  <span>·</span>
                                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                                    Covers {topic.pdfQuestionIds.length} Original PDF Qs
                                  </span>
                                </>
                              )}
                            </div>
                            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mt-0.5 leading-snug">
                              <span
                                data-speech-seg={`${topic.topicId}::title::0`}
                                data-speech-active={audio.activeSegId === `${topic.topicId}::title::0` ? 'true' : undefined}
                                className={
                                  audio.activeSegId === `${topic.topicId}::title::0`
                                    ? 'bg-yellow-300/95 dark:bg-yellow-400/35 text-slate-950 dark:text-yellow-50 px-1 rounded-md ring-2 ring-yellow-500/80'
                                    : ''
                                }
                              >
                                {topic.title}
                              </span>
                            </h3>
                          </div>
                        </button>

                        <div className="flex flex-wrap items-center gap-2 shrink-0">
                          {audio.supported && (
                            <button
                              type="button"
                              onClick={() =>
                                isTopicSpeaking ? audio.togglePlayPause() : audio.playSection(topic.topicId)
                              }
                              className={`inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                                isTopicSpeaking
                                  ? 'bg-yellow-400 text-slate-950 ring-2 ring-yellow-500/70'
                                  : 'bg-amber-100 dark:bg-amber-950/60 hover:bg-yellow-400 text-amber-950 dark:text-amber-200 hover:text-slate-950 border border-amber-300 dark:border-amber-800'
                              }`}
                              title="इस टॉपिक को CS शिक्षक की आवाज़ में सुनें"
                            >
                              {isTopicSpeaking ? <Pause className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                              <span>{isTopicSpeaking ? 'रोकें' : 'सुनें'}</span>
                            </button>
                          )}
                          <button
                            onClick={() =>
                              toggleTopicBookmarked({
                                topicId: topic.topicId,
                                chapterId: topic.chapterId,
                                subChapterId: topic.subChapterId,
                              })
                            }
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border text-xs font-bold transition cursor-pointer ${
                              prog?.isBookmarked
                                ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-400 text-amber-700 dark:text-amber-300'
                                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                            }`}
                            title="Bookmark this topic"
                          >
                            <Bookmark className="w-3.5 h-3.5" fill={prog?.isBookmarked ? 'currentColor' : 'none'} />
                            {prog?.isBookmarked ? 'Saved' : 'Bookmark'}
                          </button>

                          <button
                            onClick={() => handleMarkCompleted(topic)}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                              prog?.isCompleted
                                ? 'bg-emerald-600 text-white'
                                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500'
                            }`}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            {prog?.isCompleted ? 'Completed' : 'Mark Done'}
                          </button>
                        </div>
                      </div>

                      {/* Topic Expanded Body */}
                      {!isCollapsed && (
                        <div className="p-5 sm:p-7 space-y-6 text-[15px] leading-[1.8] text-slate-800 dark:text-slate-200">
                          {/* Intro Summary */}
                          {topic.summaryIntro && (
                            <p className="text-base text-slate-700 dark:text-slate-200 font-medium bg-blue-50/60 dark:bg-blue-950/25 border-l-4 border-blue-600 px-4 py-3 rounded-r-xl">
                              <SyncedSpeechText
                                text={topic.summaryIntro}
                                sectionId={topic.topicId}
                                blockKey="intro"
                                activeSegId={audio.activeSegId}
                                onSelectSegment={audio.playSegmentById}
                              />
                            </p>
                          )}

                          {/* Highlighted Definitions (English + Hinglish) */}
                          {topic.definitions.length > 0 && (
                            <div className="space-y-3">
                              <h4 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                                <BookOpen className="w-4 h-4" /> Core Definitions (English + Easy Hinglish)
                              </h4>
                              <div className="grid grid-cols-1 gap-3">
                                {topic.definitions.map((def, idx) => (
                                  <div
                                    key={idx}
                                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5"
                                  >
                                    <p className="text-sm font-extrabold text-[#0F1E3D] dark:text-blue-300">
                                      <SyncedSpeechText
                                        text={def.term}
                                        sectionId={topic.topicId}
                                        blockKey={`def-term-${idx}`}
                                        activeSegId={audio.activeSegId}
                                        onSelectSegment={audio.playSegmentById}
                                      />
                                    </p>
                                    <p className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed">
                                      <strong className="text-xs uppercase text-slate-500 mr-1.5">Definition:</strong>
                                      <SyncedSpeechText
                                        text={def.englishDefinition}
                                        sectionId={topic.topicId}
                                        blockKey={`def-en-${idx}`}
                                        activeSegId={audio.activeSegId}
                                        onSelectSegment={audio.playSegmentById}
                                      />
                                    </p>
                                    <p className="text-sm text-indigo-950 dark:text-indigo-200 leading-relaxed">
                                      <strong className="text-xs uppercase text-indigo-600 dark:text-indigo-400 mr-1.5">
                                        Samjho (Hinglish):
                                      </strong>
                                      <SyncedSpeechText
                                        text={def.hinglishExplanation}
                                        sectionId={topic.topicId}
                                        blockKey={`def-hi-${idx}`}
                                        activeSegId={audio.activeSegId}
                                        onSelectSegment={audio.playSegmentById}
                                      />
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Detailed Textbook Explanation */}
                          <div className="space-y-3">
                            {topic.detailedContent.split(/\n\n+/).map((para, pIdx) => {
                              const trimmed = para.trim();
                              if (!trimmed) return null;
                              if (trimmed.startsWith('### ')) {
                                return (
                                  <h4
                                    key={pIdx}
                                    className="text-base sm:text-lg font-extrabold text-[#0F1E3D] dark:text-blue-300 pt-2"
                                  >
                                    <SyncedSpeechText
                                      text={trimmed.slice(4)}
                                      sectionId={topic.topicId}
                                      blockKey={`p-${pIdx}`}
                                      activeSegId={audio.activeSegId}
                                      onSelectSegment={audio.playSegmentById}
                                    />
                                  </h4>
                                );
                              }
                              return (
                                <div key={pIdx} className="leading-[1.82]">
                                  <SyncedSpeechText
                                    text={trimmed}
                                    sectionId={topic.topicId}
                                    blockKey={`p-${pIdx}`}
                                    activeSegId={audio.activeSegId}
                                    onSelectSegment={audio.playSegmentById}
                                  />
                                </div>
                              );
                            })}
                          </div>

                          {/* Formulas & Derivations */}
                          {topic.formulas.length > 0 && (
                            <div className="space-y-3">
                              <h4 className="text-xs font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-400 flex items-center gap-1.5">
                                <Calculator className="w-4 h-4" /> Important Formulas &amp; Rules
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {topic.formulas.map((f, idx) => {
                                  const fSegPrefix = `${topic.topicId}::form-${idx}::`;
                                  const fActive = Boolean(audio.activeSegId?.startsWith(fSegPrefix));
                                  return (
                                    <div
                                      key={idx}
                                      data-speech-seg={`${fSegPrefix}0`}
                                      data-speech-active={fActive ? 'true' : undefined}
                                      onClick={() => audio.playSegmentById(`${fSegPrefix}0`)}
                                      title="इस फ़ॉर्मूले की व्याख्या सुनने के लिए टैप करें"
                                      className={`p-4 rounded-xl border space-y-1.5 cursor-pointer transition ${
                                        fActive
                                          ? 'bg-yellow-200/90 dark:bg-yellow-500/25 border-yellow-500 ring-2 ring-yellow-500/70'
                                          : 'bg-purple-50/70 dark:bg-purple-950/25 border-purple-200 dark:border-purple-900/60 hover:border-yellow-400'
                                      }`}
                                    >
                                      <p className="text-xs font-extrabold text-purple-900 dark:text-purple-200">
                                        {f.name}
                                      </p>
                                      <div className="px-3 py-2 rounded-lg bg-white dark:bg-slate-900 border border-purple-200/80 dark:border-purple-800 font-mono text-xs sm:text-sm font-bold text-purple-800 dark:text-purple-300 overflow-x-auto">
                                        <RichMathText text={f.formula} />
                                      </div>
                                      {f.variables && (
                                        <p className="text-xs text-slate-600 dark:text-slate-300">
                                          <RichMathText text={f.variables} />
                                        </p>
                                      )}
                                      <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                                        <RichMathText text={f.derivationOrNote} />
                                      </p>
                                      {f.example && (
                                        <p className="text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                                          Example: <RichMathText text={f.example} />
                                        </p>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Diagrams & Flowcharts */}
                          {topic.diagrams.length > 0 && (
                            <div className="space-y-3">
                              <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 flex items-center gap-1.5">
                                <GitBranch className="w-4 h-4" /> Visual Diagrams &amp; Architecture
                              </h4>
                              {topic.diagrams.map((d, idx) => {
                                const dSegPrefix = `${topic.topicId}::diag-${idx}::`;
                                const dActive = Boolean(audio.activeSegId?.startsWith(dSegPrefix));
                                return (
                                  <div
                                    key={idx}
                                    data-speech-seg={`${dSegPrefix}0`}
                                    data-speech-active={dActive ? 'true' : undefined}
                                    onClick={() => audio.playSegmentById(`${dSegPrefix}0`)}
                                    title="इस डायग्राम की व्याख्या सुनने के लिए टैप करें"
                                    className={`rounded-xl border bg-slate-900 text-cyan-100 overflow-hidden cursor-pointer transition ${
                                      dActive
                                        ? 'border-yellow-400 ring-2 ring-yellow-400/80'
                                        : 'border-slate-200 dark:border-slate-700'
                                    }`}
                                  >
                                    <div
                                      className={`px-4 py-2 border-b text-xs font-bold ${
                                        dActive
                                          ? 'bg-yellow-400 text-slate-950 border-yellow-500'
                                          : 'bg-slate-800 border-slate-700 text-cyan-300'
                                      }`}
                                    >
                                      {d.title}
                                    </div>
                                    <pre className="p-4 text-[11px] sm:text-xs font-mono leading-snug overflow-x-auto whitespace-pre">
                                      {d.ascii}
                                    </pre>
                                    {d.caption && (
                                      <div className="px-4 py-2 bg-slate-800/60 border-t border-slate-700 text-xs text-slate-300">
                                        {d.caption}
                                      </div>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Comparison & Reference Tables */}
                          {topic.tables.length > 0 && (
                            <div className="space-y-3">
                              <h4 className="text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-400 flex items-center gap-1.5">
                                <TableIcon className="w-4 h-4" /> Comparison &amp; Summary Tables
                              </h4>
                              {topic.tables.map((tb, idx) => (
                                <div
                                  key={idx}
                                  className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden max-w-full"
                                >
                                  <div className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-800 text-xs font-extrabold text-slate-800 dark:text-slate-100 flex items-center justify-between gap-2">
                                    <span>{tb.title}</span>
                                    <span className="md:hidden text-[10px] font-medium text-slate-500 shrink-0">Swipe →</span>
                                  </div>
                                  <div className="overflow-x-auto max-w-full">
                                    <table className="w-full text-xs sm:text-sm border-collapse">
                                      <thead>
                                        <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700">
                                          {tb.headers.map((h, hIdx) => (
                                            <th
                                              key={hIdx}
                                              className="px-2.5 sm:px-3.5 py-2.5 text-left font-bold text-slate-700 dark:text-slate-200 sm:whitespace-nowrap"
                                            >
                                              {h}
                                            </th>
                                          ))}
                                        </tr>
                                      </thead>
                                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                        {tb.rows.map((row, rIdx) => {
                                          const rPrefix = `${topic.topicId}::tb-${idx}-r-${rIdx}::`;
                                          const rActive = Boolean(audio.activeSegId?.startsWith(rPrefix));
                                          return (
                                            <tr
                                              key={rIdx}
                                              data-speech-seg={`${rPrefix}0`}
                                              data-speech-active={rActive ? 'true' : undefined}
                                              onClick={() => audio.playSegmentById(`${rPrefix}0`)}
                                              title="इस पंक्ति को सुनने के लिए टैप करें"
                                              className={`cursor-pointer transition ${
                                                rActive
                                                  ? 'bg-yellow-300/90 dark:bg-yellow-400/30 text-slate-950 dark:text-yellow-50'
                                                  : 'hover:bg-slate-50/70 dark:hover:bg-slate-800/40'
                                              }`}
                                            >
                                              {row.map((cell, cIdx) => (
                                                <td
                                                  key={cIdx}
                                                  className={`px-3.5 py-2.5 align-top ${
                                                    cIdx === 0 ? 'font-bold text-slate-900 dark:text-white' : ''
                                                  }`}
                                                >
                                                  <RichMathText text={cell} />
                                                </td>
                                              ))}
                                            </tr>
                                          );
                                        })}
                                      </tbody>
                                    </table>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Syntax-Highlighted Code Snippets */}
                          {topic.codeSnippets.length > 0 && (
                            <div className="space-y-3">
                              <h4 className="text-xs font-extrabold uppercase tracking-wider text-sky-700 dark:text-sky-400 flex items-center gap-1.5">
                                <Code2 className="w-4 h-4" /> Verified Code Examples &amp; Output Traces
                              </h4>
                              <div className="space-y-3">
                                {topic.codeSnippets.map((c, idx) => {
                                  const cPrefix = `${topic.topicId}::code-${idx}::`;
                                  const cActive = Boolean(audio.activeSegId?.startsWith(cPrefix));
                                  return (
                                    <div
                                      key={idx}
                                      data-speech-seg={`${cPrefix}0`}
                                      data-speech-active={cActive ? 'true' : undefined}
                                      className={`rounded-xl transition ${
                                        cActive ? 'ring-2 ring-yellow-400 shadow-md' : ''
                                      }`}
                                    >
                                      {audio.supported && (
                                        <div className="flex justify-end mb-1">
                                          <button
                                            type="button"
                                            onClick={() => audio.playSegmentById(`${cPrefix}0`)}
                                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                                              cActive
                                                ? 'bg-yellow-400 text-slate-950'
                                                : 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 hover:bg-yellow-300 hover:text-slate-950'
                                            }`}
                                          >
                                            <Volume2 className="w-3 h-3" />
                                            {cActive ? 'Explaining Code...' : 'Explain Code Audio'}
                                          </button>
                                        </div>
                                      )}
                                      <SyntaxCodeBlock
                                        title={c.title}
                                        language={c.language}
                                        code={c.code}
                                        output={c.output}
                                        explanation={c.explanation}
                                      />
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Step-by-Step Worked Examples */}
                          {topic.workedExamples.length > 0 && (
                            <div className="space-y-3">
                              <h4 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4" /> Step-by-Step Worked Examples
                              </h4>
                              {topic.workedExamples.map((ex, idx) => {
                                const exProbPrefix = `${topic.topicId}::ex-prob-${idx}::`;
                                const exProbActive = Boolean(audio.activeSegId?.startsWith(exProbPrefix));
                                return (
                                  <div
                                    key={idx}
                                    className="p-4 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/60 space-y-2.5"
                                  >
                                    <div
                                      data-speech-seg={`${exProbPrefix}0`}
                                      data-speech-active={exProbActive ? 'true' : undefined}
                                      onClick={() => audio.playSegmentById(`${exProbPrefix}0`)}
                                      className={`cursor-pointer rounded-lg p-1 -m-1 transition ${
                                        exProbActive
                                          ? 'bg-yellow-300/90 dark:bg-yellow-400/30 ring-2 ring-yellow-500/80'
                                          : 'hover:bg-yellow-100/60 dark:hover:bg-yellow-900/20'
                                      }`}
                                    >
                                      <p className="text-sm font-extrabold text-emerald-950 dark:text-emerald-200">
                                        {ex.title}
                                      </p>
                                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                                        Problem: <RichMathText text={ex.problem} />
                                      </p>
                                    </div>
                                    <ol className="list-decimal pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-200">
                                      {ex.steps.map((st, sIdx) => (
                                        <li key={sIdx}>
                                          <SyncedSpeechText
                                            text={st}
                                            sectionId={topic.topicId}
                                            blockKey={`ex-${idx}-st-${sIdx}`}
                                            activeSegId={audio.activeSegId}
                                            onSelectSegment={audio.playSegmentById}
                                          />
                                        </li>
                                      ))}
                                    </ol>
                                    <p className="text-sm font-extrabold text-emerald-800 dark:text-emerald-300 pt-1">
                                      Final Answer:{' '}
                                      <SyncedSpeechText
                                        text={ex.finalAnswer}
                                        sectionId={topic.topicId}
                                        blockKey={`ex-ans-${idx}`}
                                        activeSegId={audio.activeSegId}
                                        onSelectSegment={audio.playSegmentById}
                                      />
                                    </p>
                                  </div>
                                );
                              })}
                            </div>
                          )}

                          {/* Key Points Bullet List */}
                          {topic.keyPoints.length > 0 && (
                            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                                Key Facts, Rules &amp; Properties
                              </h4>
                              <ul className="list-disc pl-5 space-y-1.5 text-sm">
                                {topic.keyPoints.map((kp, idx) => (
                                  <li key={idx}>
                                    <SyncedSpeechText
                                      text={kp}
                                      sectionId={topic.topicId}
                                      blockKey={`kp-${idx}`}
                                      activeSegId={audio.activeSegId}
                                      onSelectSegment={audio.playSegmentById}
                                    />
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Exam Tips, Exceptions & Common Misconceptions Grid */}
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {topic.examTips.length > 0 && (
                              <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 space-y-2">
                                <h4 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                                  <Lightbulb className="w-4 h-4" /> High-Yield Exam Points (Original PDF Grounded)
                                </h4>
                                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-amber-950 dark:text-amber-100">
                                  {topic.examTips.map((tip, idx) => (
                                    <li key={idx}>
                                      <SyncedSpeechText
                                        text={tip}
                                        sectionId={topic.topicId}
                                        blockKey={`tip-${idx}`}
                                        activeSegId={audio.activeSegId}
                                        onSelectSegment={audio.playSegmentById}
                                      />
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {(topic.commonMisconceptions.length > 0 || topic.exceptionsAndSpecialCases.length > 0) && (
                              <div className="p-4 rounded-xl bg-red-50/70 dark:bg-red-950/25 border border-red-200 dark:border-red-900/60 space-y-2">
                                <h4 className="text-xs font-extrabold uppercase tracking-wider text-red-800 dark:text-red-300 flex items-center gap-1.5">
                                  <AlertTriangle className="w-4 h-4" /> Misconceptions &amp; Special Cases
                                </h4>
                                <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm text-red-950 dark:text-red-100">
                                  {[...topic.commonMisconceptions, ...topic.exceptionsAndSpecialCases].map(
                                    (item, idx) => (
                                      <li key={idx}>
                                        <SyncedSpeechText
                                          text={item}
                                          sectionId={topic.topicId}
                                          blockKey={`trap-${idx}`}
                                          activeSegId={audio.activeSegId}
                                          onSelectSegment={audio.playSegmentById}
                                        />
                                      </li>
                                    )
                                  )}
                                </ul>
                              </div>
                            )}
                          </div>

                          {/* Real-World Apps & Cross-Topic Connections */}
                          {(topic.realWorldApplications.length > 0 || topic.connectionsToOtherTopics.length > 0) && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-300">
                              {topic.realWorldApplications.length > 0 && (
                                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                                  <p className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                                    Real-World Applications
                                  </p>
                                  <ul className="list-disc pl-4 space-y-0.5">
                                    {topic.realWorldApplications.map((a, i) => (
                                      <li key={i}>{a}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                              {topic.connectionsToOtherTopics.length > 0 && (
                                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
                                  <p className="font-bold text-slate-800 dark:text-slate-200 mb-1">
                                    Conceptual Connections
                                  </p>
                                  <ul className="list-disc pl-4 space-y-0.5">
                                    {topic.connectionsToOtherTopics.map((c, i) => (
                                      <li key={i}>{c}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          )}

                          {/* Topic Footer: References + Prev/Next Topic Navigation */}
                          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
                            <p className="text-slate-500 dark:text-slate-400">
                              <strong>References:</strong> {topic.references.join(' · ')}
                            </p>
                            <div className="flex items-center gap-2">
                              {prevTopic && (
                                <button
                                  onClick={() => jumpToTopic(prevTopic)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                                >
                                  <ChevronLeft className="w-3.5 h-3.5" /> Prev Topic
                                </button>
                              )}
                              {nextTopic && (
                                <button
                                  onClick={() => jumpToTopic(nextTopic)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer"
                                >
                                  Next Topic <ChevronRight className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </section>
            ))
          )}

          {/* END OF CHAPTER 1: CHAPTER LEARNING CHECKLIST */}
          <section
            id="chapter-checklist"
            className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-900/60 p-6 shadow-xs space-y-4"
          >
            <h2 className="text-lg font-extrabold text-indigo-950 dark:text-indigo-200 flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-indigo-600" />
              Chapter Learning Checklist (Before Solving MCQs)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Confirm you can explain each concept below in your own words before attempting Chapter{' '}
              {chapter.chapterId} original PDF MCQs:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {chapter.learningChecklist.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/25 border border-indigo-100 dark:border-indigo-900/40 text-sm"
                >
                  <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>
                    <SyncedSpeechText
                      text={item}
                      sectionId="checklist"
                      blockKey={`chk-${idx}`}
                      activeSegId={audio.activeSegId}
                      onSelectSegment={audio.playSegmentById}
                    />
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* END OF CHAPTER 2: IMPORTANT CONCEPTS TO REMEMBER */}
          <section
            id="chapter-remember"
            className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-amber-200 dark:border-amber-900/60 p-6 shadow-xs space-y-4"
          >
            <h2 className="text-lg font-extrabold text-amber-950 dark:text-amber-200 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              Important Concepts to Remember (Quick Reference)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {chapter.importantConceptsToRemember.map((item, idx) => {
                const remPrefix = `remember::rem-${idx}::`;
                const remActive = Boolean(audio.activeSegId?.startsWith(remPrefix));
                return (
                  <div
                    key={idx}
                    data-speech-seg={`${remPrefix}0`}
                    data-speech-active={remActive ? 'true' : undefined}
                    onClick={() => audio.playSegmentById(`${remPrefix}0`)}
                    className={`p-4 rounded-xl border space-y-1 cursor-pointer transition ${
                      remActive
                        ? 'bg-yellow-200/90 dark:bg-yellow-500/25 border-yellow-500 ring-2 ring-yellow-500/70'
                        : 'bg-amber-50/60 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-900/50 hover:border-yellow-400'
                    }`}
                  >
                    <span className="inline-block px-2 py-0.5 rounded bg-amber-200/80 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 text-[10px] font-extrabold uppercase tracking-wider">
                      {item.category}
                    </span>
                    <p className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      <RichMathText text={item.detail} />
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* END OF CHAPTER 3: ORIGINAL PDF QUESTION COVERAGE */}
          <section
            id="chapter-pdf-coverage"
            className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 p-6 shadow-xs space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-extrabold text-emerald-950 dark:text-emerald-200 flex items-center gap-2">
                  <FileCheck2 className="w-5 h-5 text-emerald-600" />
                  Original PDF Question Coverage
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                  {chapter.originalPdfCoverage.note}
                </p>
              </div>
              <span className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-extrabold shrink-0">
                {chapter.originalPdfCoverage.mappedPdfQuestions} /{' '}
                {chapter.originalPdfCoverage.totalOriginalPdfQuestions} PDF Qs (
                {chapter.originalPdfCoverage.coveragePercentage}%)
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500">
                    <th className="py-2 pr-4">Original Subchapter</th>
                    <th className="py-2 px-3">Theory Topics</th>
                    <th className="py-2 pl-3 text-right">Original PDF Qs Covered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {chapter.originalPdfCoverage.subChapterCoverage.map((sc) => (
                    <tr key={sc.subChapterId}>
                      <td className="py-2.5 pr-4 font-semibold text-slate-800 dark:text-slate-200">
                        {sc.subChapterId}: {sc.subChapterName}
                      </td>
                      <td className="py-2.5 px-3">{sc.topicCount}</td>
                      <td className="py-2.5 pl-3 text-right font-bold text-emerald-700 dark:text-emerald-400">
                        {sc.mappedPdfQuestions} / {sc.totalPdfQuestions}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Ready to Practice CTAs */}
            <div className="pt-3 flex flex-wrap gap-3 border-t border-slate-200 dark:border-slate-800">
              <Link
                to={`/practice/${chapter.chapterId}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold transition shadow-sm"
              >
                Step 3: Solve Ch {chapter.chapterId} Original PDF MCQs
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to={`/advanced-bank/practice/${chapter.chapterId}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold transition shadow-sm"
              >
                Step 4: Drill Ch {chapter.chapterId} Advanced Bank (200 Qs)
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Previous / Next Chapter Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {prevChapter ? (
              <Link
                to={`/theory/${prevChapter.chapterId}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 text-sm font-bold transition"
              >
                <ChevronLeft className="w-4 h-4" />
                Ch {prevChapter.chapterId}: {prevChapter.shortName}
              </Link>
            ) : (
              <span />
            )}
            {nextChapter && (
              <Link
                to={`/theory/${nextChapter.chapterId}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F1E3D] hover:bg-blue-700 text-white text-sm font-bold transition"
              >
                Ch {nextChapter.chapterId}: {nextChapter.shortName}
                <ChevronRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Table of Contents Drawer */}
      {mobileTocOpen && (
        <div className="xl:hidden fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setMobileTocOpen(false)} />
          <div className="relative w-80 max-w-[85vw] bg-white dark:bg-slate-900 h-full p-5 z-10 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-sm flex items-center gap-1.5">
                <ListTree className="w-4 h-4 text-blue-600" /> Chapter {chapter.chapterId} Contents
              </h3>
              <button
                onClick={() => setMobileTocOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderTocList()}
          </div>
        </div>
      )}
      {/* Floating Synced Human Male CS Professor Audio Player Bar */}
      <AudioTeacherBar audio={audio} chapterTitle={`Ch ${chapter.chapterId}: ${chapter.shortName}`} />
    </div>
  );
};
