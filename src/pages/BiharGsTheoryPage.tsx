import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  AlertTriangle,
  Lightbulb,
  ListTree,
  MapPin,
  Sparkles,
  Users,
  BarChart2,
  X,
} from 'lucide-react';
import { useBiharGs } from '../context/BiharGsContext';
import { RichMathText } from '../components/RichMathText';
import type { BiharGsTheoryChapter } from '../types/biharGs';

export const BiharGsTheoryPage: React.FC = () => {
  const { subjectId = 'gs-01' } = useParams<{ subjectId: string }>();
  const navigate = useNavigate();
  const {
    gsManifest,
    gsTheoryProgress,
    loadSubjectTheory,
    toggleGsTheoryCompleted,
    toggleGsTheoryBookmarked,
  } = useBiharGs();

  const [chapter, setChapter] = useState<BiharGsTheoryChapter | null>(null);
  const [loading, setLoading] = useState(true);
  const [collapsed, setCollapsed] = useState<Set<string>>(new Set());
  const [tocHidden, setTocHidden] = useState(false);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    loadSubjectTheory(subjectId).then((data) => {
      if (!active) return;
      setChapter(data);
      if (data && data.sections.length > 0) {
        // Expand Section 1 by default for instant load on mobile & desktop
        setCollapsed(new Set(data.sections.slice(1).map((s) => s.sectionId)));
      } else {
        setCollapsed(new Set());
      }
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [subjectId, loadSubjectTheory]);

  const completedCount = useMemo(() => {
    if (!chapter) return 0;
    return chapter.sections.filter((s) => gsTheoryProgress.get(s.sectionId)?.isCompleted).length;
  }, [chapter, gsTheoryProgress]);

  const pct =
    chapter && chapter.sections.length > 0
      ? Math.round((completedCount / chapter.sections.length) * 100)
      : 0;

  const toggleSec = (id: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const jumpToSection = (sectionId: string) => {
    setCollapsed((prev) => {
      const next = new Set(prev);
      next.delete(sectionId);
      return next;
    });
    setMobileTocOpen(false);
    window.setTimeout(() => {
      document.getElementById(`gs-sec-${sectionId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  if (loading) {
    return (
      <div className="py-20 text-center space-y-3 text-slate-500">
        <BookOpen className="w-8 h-8 text-amber-600 mx-auto animate-pulse" />
        <p className="text-sm font-medium">हिंदी थ्योरी नोट्स लोड हो रहे हैं...</p>
      </div>
    );
  }

  if (!chapter) {
    return (
      <div className="py-20 text-center space-y-3">
        <p className="text-slate-600 dark:text-slate-300 font-semibold">Subject theory not found.</p>
        <Link to="/bihar-gs" className="inline-block px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-bold">
          Back to Bihar GS Hub
        </Link>
      </div>
    );
  }

  const renderToc = () => (
    <div className="space-y-1">
      {chapter.sections.map((s, idx) => {
        const p = gsTheoryProgress.get(s.sectionId);
        return (
          <button
            key={s.sectionId}
            onClick={() => jumpToSection(s.sectionId)}
            className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-slate-700 dark:text-slate-300 hover:bg-amber-50 dark:hover:bg-amber-950/30 flex items-center justify-between gap-2 transition cursor-pointer"
          >
            <span className="truncate hindi-text">
              {idx + 1}. {s.title}
            </span>
            <span className="flex items-center gap-1 shrink-0">
              {p?.isBookmarked && <Bookmark className="w-3 h-3 text-amber-500" fill="currentColor" />}
              {p?.isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
            </span>
          </button>
        );
      })}
      <div className="pt-2 mt-2 border-t border-slate-200 dark:border-slate-800 space-y-1 text-xs font-bold">
        {chapter.timeline.length > 0 && (
          <a href="#gs-timeline" onClick={() => setMobileTocOpen(false)} className="block px-2.5 py-1 text-blue-600">
            ⏱ कालक्रम (Timeline)
          </a>
        )}
        {chapter.importantPersonalities.length > 0 && (
          <a href="#gs-personalities" onClick={() => setMobileTocOpen(false)} className="block px-2.5 py-1 text-indigo-600">
            👤 प्रमुख व्यक्तित्व
          </a>
        )}
        {chapter.statistics.length > 0 && (
          <a href="#gs-stats" onClick={() => setMobileTocOpen(false)} className="block px-2.5 py-1 text-purple-600">
            📊 प्रमुख आँकड़े (Statistics)
          </a>
        )}
        <a href="#gs-summary" onClick={() => setMobileTocOpen(false)} className="block px-2.5 py-1 text-emerald-600">
          ★ सारांश एवं त्वरित पुनरावृत्ति
        </a>
      </div>
    </div>
  );

  return (
    <div className="space-y-4 sm:space-y-5 min-w-0 max-w-full">
      {/* Top Reading Bar — static on mobile/tablet to preserve reading viewport, sticky on desktop */}
      <div className="lg:sticky lg:top-0 z-20 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 p-3 sm:p-3.5 shadow-sm space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <Link
              to="/bihar-gs"
              className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-amber-600 hover:text-white text-xs font-bold transition shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Bihar GS
            </Link>
            <select
              value={chapter.subjectId}
              onChange={(e) => navigate(`/bihar-gs/theory/${e.target.value}`)}
              className="flex-1 min-w-0 sm:flex-none sm:max-w-xs min-h-[38px] px-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer truncate hindi-text"
            >
              {(gsManifest?.subjects || []).map((s) => (
                <option key={s.subjectId} value={s.subjectId}>
                  {String(s.subjectNumber).padStart(2, '0')}. {s.titleHi}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              onClick={() => setMobileTocOpen(true)}
              className="xl:hidden inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold cursor-pointer"
            >
              <ListTree className="w-3.5 h-3.5" /> Contents
            </button>
            <button
              onClick={() => setTocHidden((v) => !v)}
              className="hidden xl:inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 text-xs font-bold cursor-pointer"
            >
              <ListTree className="w-3.5 h-3.5" /> {tocHidden ? 'Show TOC' : 'Hide TOC'}
            </button>
            <button
              onClick={() => setCollapsed(new Set())}
              className="hidden sm:inline-flex items-center justify-center min-h-[38px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
            >
              Expand All
            </button>
            <Link
              to={`/bihar-gs/practice/${chapter.subjectId}?mode=only_pyq`}
              className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-xs font-extrabold transition"
            >
              <Award className="w-3.5 h-3.5" /> PYQs
            </Link>
            <Link
              to={`/bihar-gs/practice/${chapter.subjectId}`}
              className="inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition"
            >
              Practice MCQs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-amber-500 to-emerald-500 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="text-[11px] font-bold text-slate-600 dark:text-slate-300 shrink-0">
            {completedCount}/{chapter.sections.length} sections ({pct}%)
          </span>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {!tocHidden && (
          <aside className="hidden xl:block xl:col-span-3 sticky top-28 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-xs max-h-[78vh] overflow-y-auto">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3 pb-2 border-b border-slate-200 dark:border-slate-800 flex items-center gap-1.5">
              <ListTree className="w-4 h-4 text-amber-600" /> विषय-सूची (Contents)
            </h2>
            {renderToc()}
          </aside>
        )}

        <div className={`${tocHidden ? 'xl:col-span-12 max-w-4xl mx-auto w-full' : 'xl:col-span-9'} space-y-6 min-w-0`}>
          {/* Hero */}
          <div className="rounded-2xl bg-gradient-to-br from-[#0F1E3D] to-[#92400E] text-white p-6 shadow-md space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-white/15 font-bold">
                Subject {String(chapter.subjectNumber).padStart(2, '0')}
              </span>
              {chapter.examTags.map((tg) => (
                <span key={tg} className="px-2.5 py-0.5 rounded-full bg-amber-400/25 text-amber-100 font-bold">
                  [{tg}]
                </span>
              ))}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold hindi-text">{chapter.titleHi}</h1>
            <p className="text-xs font-semibold text-amber-200">{chapter.titleEn}</p>
            <p className="text-sm text-amber-50/95 leading-relaxed hindi-text">
              <RichMathText text={chapter.overview} />
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-amber-200 pt-1">
              <span>{chapter.sections.length} विस्तृत उप-अध्याय</span>
              <span>· {chapter.wordCount.toLocaleString()} शब्द</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> ~{chapter.estimatedReadMinutes} min
              </span>
            </div>
          </div>

          {/* Detailed Sections */}
          {chapter.sections.map((sec, idx) => {
            const isCol = collapsed.has(sec.sectionId);
            const prog = gsTheoryProgress.get(sec.sectionId);

            return (
              <article
                key={sec.sectionId}
                id={`gs-sec-${sec.sectionId}`}
                className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden"
              >
                <div className="p-4 sm:p-5 bg-slate-50/80 dark:bg-slate-800/40 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                  <button
                    onClick={() => toggleSec(sec.sectionId)}
                    className="flex items-start gap-3 text-left flex-1 min-w-0 cursor-pointer"
                  >
                    <span className="mt-1 p-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 shrink-0">
                      {isCol ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                        अध्याय खंड {idx + 1} · {sec.subchapter}
                      </p>
                      <h2 className="text-lg font-extrabold text-slate-900 dark:text-white hindi-text leading-snug">
                        {sec.title}
                      </h2>
                    </div>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() =>
                        toggleGsTheoryBookmarked({ sectionId: sec.sectionId, subjectId: chapter.subjectId })
                      }
                      className={`inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                        prog?.isBookmarked
                          ? 'bg-amber-50 border-amber-400 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
                          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" fill={prog?.isBookmarked ? 'currentColor' : 'none'} />
                      {prog?.isBookmarked ? 'Saved' : 'Save'}
                    </button>
                    <button
                      onClick={() =>
                        toggleGsTheoryCompleted({
                          sectionId: sec.sectionId,
                          subjectId: chapter.subjectId,
                          sectionTitle: sec.title,
                        })
                      }
                      className={`inline-flex items-center justify-center gap-1 min-h-[38px] px-3 rounded-xl text-xs font-bold cursor-pointer ${
                        prog?.isCompleted
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {prog?.isCompleted ? 'Completed' : 'Mark Done'}
                    </button>
                  </div>
                </div>

                {!isCol && (
                  <div className="p-3.5 sm:p-6 space-y-5 text-[15px] leading-[1.85] text-slate-800 dark:text-slate-200 hindi-text min-w-0 max-w-full">
                    <p className="p-4 rounded-r-xl bg-amber-50/70 dark:bg-amber-950/25 border-l-4 border-amber-500 font-medium">
                      <RichMathText text={sec.introduction} />
                    </p>

                    <div className="space-y-3">
                      {sec.detailedExplanation.split(/\n\n+/).map((para, pIdx) => {
                        const tr = para.trim();
                        if (!tr) return null;
                        if (tr.startsWith('### ')) {
                          return (
                            <h3 key={pIdx} className="text-base sm:text-lg font-extrabold text-[#0F1E3D] dark:text-amber-300 pt-2">
                              <RichMathText text={tr.slice(4)} />
                            </h3>
                          );
                        }
                        return (
                          <div key={pIdx}>
                            <RichMathText text={tr} />
                          </div>
                        );
                      })}
                    </div>

                    {sec.historicalOrConceptualContext && (
                      <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                        <p className="text-xs font-extrabold uppercase text-blue-700 dark:text-blue-400">
                          पृष्ठभूमि एवं संदर्भ (Background &amp; Context)
                        </p>
                        <div className="text-sm">
                          <RichMathText text={sec.historicalOrConceptualContext} />
                        </div>
                      </div>
                    )}

                    {sec.causesAndConsequences && (
                      <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/25 border border-indigo-200 dark:border-indigo-900/60 space-y-1">
                        <p className="text-xs font-extrabold uppercase text-indigo-700 dark:text-indigo-300">
                          कारण एवं परिणाम (Causes &amp; Consequences)
                        </p>
                        <div className="text-sm">
                          <RichMathText text={sec.causesAndConsequences} />
                        </div>
                      </div>
                    )}

                    {((sec.keyLocations && sec.keyLocations.length > 0) ||
                      (sec.importantDates && sec.importantDates.length > 0)) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
                        {sec.keyLocations && sec.keyLocations.length > 0 && (
                          <div className="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 space-y-1.5">
                            <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" /> प्रमुख स्थल (Key Locations)
                            </p>
                            <ul className="list-disc pl-4 space-y-0.5">
                              {sec.keyLocations.map((loc, i) => (
                                <li key={i}><RichMathText text={loc} /></li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {sec.importantDates && sec.importantDates.length > 0 && (
                          <div className="p-3.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-900/50 space-y-1.5">
                            <p className="text-xs font-extrabold text-blue-800 dark:text-blue-300 flex items-center gap-1">
                              <Calendar className="w-3.5 h-3.5" /> महत्वपूर्ण तिथियाँ (Important Dates)
                            </p>
                            <ul className="list-disc pl-4 space-y-0.5">
                              {sec.importantDates.map((d, i) => (
                                <li key={i}><RichMathText text={d} /></li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {/* ASCII Map / Diagram */}
                    {sec.asciiMapOrDiagram && (
                      <div className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-900 text-amber-100 overflow-hidden max-w-full">
                        <div className="px-3.5 py-2 bg-slate-800 text-xs font-bold text-amber-300 border-b border-slate-700 flex items-center justify-between gap-2">
                          <span className="truncate">{sec.asciiMapOrDiagram.title}</span>
                          <span className="md:hidden text-[10px] font-medium text-amber-200/75 shrink-0">Swipe →</span>
                        </div>
                        <pre className="p-3 sm:p-4 text-[10px] sm:text-xs font-mono leading-snug overflow-x-auto whitespace-pre max-w-full">
                          {sec.asciiMapOrDiagram.ascii}
                        </pre>
                        {sec.asciiMapOrDiagram.caption && (
                          <div className="px-3.5 py-2 bg-slate-800/70 text-xs text-slate-300 border-t border-slate-700">
                            {sec.asciiMapOrDiagram.caption}
                          </div>
                        )}
                      </div>
                    )}

                    {/* Comparison Tables */}
                    {sec.tables && sec.tables.length > 0 && (
                      <div className="space-y-3 min-w-0 max-w-full">
                        {sec.tables.map((tb, tIdx) => (
                          <div key={tIdx} className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden max-w-full">
                            <div className="px-3.5 py-2 bg-slate-100 dark:bg-slate-800 text-xs font-extrabold flex items-center justify-between gap-2">
                              <span>{tb.title}</span>
                              <span className="md:hidden text-[10px] font-medium text-slate-500 shrink-0">Swipe →</span>
                            </div>
                            <div className="overflow-x-auto max-w-full">
                              <table className="w-full text-xs sm:text-sm border-collapse">
                                <thead>
                                  <tr className="bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-700">
                                    {tb.headers.map((h, hi) => (
                                      <th key={hi} className="px-2.5 sm:px-3 py-2 text-left font-bold sm:whitespace-nowrap">
                                        {h}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                                  {tb.rows.map((r, ri) => (
                                    <tr key={ri}>
                                      {r.map((cell, ci) => (
                                        <td key={ci} className={`px-2.5 sm:px-3 py-2 align-top break-words ${ci === 0 ? 'font-bold' : ''}`}>
                                          <RichMathText text={cell} />
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Exam Facts & Frequently Confused Facts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {sec.examFacts.length > 0 && (
                        <div className="p-4 rounded-xl bg-amber-50/80 dark:bg-amber-950/25 border border-amber-200 dark:border-amber-900/60 space-y-1.5">
                          <p className="text-xs font-extrabold uppercase text-amber-800 dark:text-amber-300 flex items-center gap-1">
                            <Lightbulb className="w-4 h-4" /> परीक्षा उपयोगी महत्वपूर्ण तथ्य
                          </p>
                          <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                            {sec.examFacts.map((f, i) => (
                              <li key={i}><RichMathText text={f} /></li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {sec.frequentlyConfusedFacts.length > 0 && (
                        <div className="p-4 rounded-xl bg-red-50/70 dark:bg-red-950/25 border border-red-200 dark:border-red-900/60 space-y-1.5">
                          <p className="text-xs font-extrabold uppercase text-red-800 dark:text-red-300 flex items-center gap-1">
                            <AlertTriangle className="w-4 h-4" /> भ्रमित करने वाले तथ्य (Frequently Confused)
                          </p>
                          <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                            {sec.frequentlyConfusedFacts.map((f, i) => (
                              <li key={i}><RichMathText text={f} /></li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}

          {/* Timeline */}
          {chapter.timeline.length > 0 && (
            <section id="gs-timeline" className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3 hindi-text">
              <h2 className="text-lg font-extrabold flex items-center gap-2 text-[#0F1E3D] dark:text-blue-300">
                <Calendar className="w-5 h-5 text-blue-600" /> प्रमुख कालक्रम (Chronological Timeline)
              </h2>
              <div className="space-y-2.5 border-l-2 border-blue-500 pl-4 ml-2">
                {chapter.timeline.map((t, i) => (
                  <div key={i} className="text-sm">
                    <span className="inline-block px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 text-xs font-extrabold mr-2">
                      {t.period}
                    </span>
                    <strong>{t.event}:</strong> <span className="text-slate-600 dark:text-slate-300">{t.significance}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Personalities */}
          {chapter.importantPersonalities.length > 0 && (
            <section id="gs-personalities" className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3 hindi-text">
              <h2 className="text-lg font-extrabold flex items-center gap-2 text-[#0F1E3D] dark:text-indigo-300">
                <Users className="w-5 h-5 text-indigo-600" /> प्रमुख व्यक्तित्व (Important Personalities)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {chapter.importantPersonalities.map((p, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1 text-sm">
                    <p className="font-extrabold text-slate-900 dark:text-white">{p.name}</p>
                    <p className="text-xs font-bold text-indigo-700 dark:text-indigo-400">{p.role}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{p.keyFacts}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Statistics with Reference Year */}
          {chapter.statistics.length > 0 && (
            <section id="gs-stats" className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 space-y-3 hindi-text">
              <h2 className="text-lg font-extrabold flex items-center gap-2 text-[#0F1E3D] dark:text-purple-300">
                <BarChart2 className="w-5 h-5 text-purple-600" /> प्रमुख आँकड़े (Verified Statistics &amp; Reference Year)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {chapter.statistics.map((st, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-purple-50/60 dark:bg-purple-950/20 border border-purple-200 dark:border-purple-900/50">
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">{st.metric}</p>
                    <p className="text-base font-extrabold text-purple-900 dark:text-purple-200 mt-0.5">{st.value}</p>
                    <p className="text-[11px] text-slate-500 mt-1">
                      Ref: {st.referenceYear} · {st.source}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Chapter Summary & Quick Revision Notes */}
          <section id="gs-summary" className="scroll-mt-32 rounded-2xl bg-white dark:bg-slate-900 border border-emerald-200 dark:border-emerald-900/60 p-6 space-y-4 hindi-text">
            <h2 className="text-lg font-extrabold flex items-center gap-2 text-emerald-900 dark:text-emerald-300">
              <Sparkles className="w-5 h-5 text-emerald-600" /> अध्याय सारांश एवं त्वरित पुनरावृत्ति (Quick Revision Notes)
            </h2>
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              <RichMathText text={chapter.chapterSummary} />
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {chapter.quickRevisionNotes.map((n, i) => (
                <div key={i} className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/25 border border-emerald-100 dark:border-emerald-900/40 text-xs sm:text-sm flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><RichMathText text={n} /></span>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 pt-2 border-t border-slate-200 dark:border-slate-800">
              <strong>प्रामाणिक स्रोत (References):</strong> {chapter.references.join(' · ')}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to={`/bihar-gs/practice/${chapter.subjectId}?mode=only_pyq`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm"
              >
                <Award className="w-4 h-4" /> Solve Verified PYQs
              </Link>
              <Link
                to={`/bihar-gs/practice/${chapter.subjectId}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm"
              >
                Practice All MCQs <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </div>

      {/* Mobile TOC Drawer */}
      {mobileTocOpen && (
        <div className="xl:hidden fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-slate-950/60" onClick={() => setMobileTocOpen(false)} />
          <div className="relative w-80 max-w-[85vw] bg-white dark:bg-slate-900 h-full p-5 z-10 overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-sm">विषय-सूची (Contents)</h3>
              <button onClick={() => setMobileTocOpen(false)} className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            {renderToc()}
          </div>
        </div>
      )}
    </div>
  );
};
