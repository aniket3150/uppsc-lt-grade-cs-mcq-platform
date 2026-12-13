import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  XCircle,
  Bookmark,
  Flag,
  HelpCircle,
  CheckCircle2,
  Clock,
  FileText,
  PlayCircle,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  StickyNote,
  Brain,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QuestionTextDisplay, ExplanationDisplay } from '../components/QuestionContent';

type RevisionTab = 'due' | 'incorrect' | 'bookmarked' | 'notes' | 'needs_revision' | 'unattempted' | 'attempted' | 'recent';

const TABS: Array<{ id: RevisionTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'due', label: 'Due Today (SRS)', icon: Brain },
  { id: 'incorrect', label: 'Incorrect & Weak', icon: XCircle },
  { id: 'bookmarked', label: 'Bookmarked', icon: Bookmark },
  { id: 'notes', label: 'My Study Notes', icon: StickyNote },
  { id: 'needs_revision', label: 'For Revision', icon: Flag },
  { id: 'recent', label: 'Recently Practiced', icon: Clock },
  { id: 'attempted', label: 'Previously Attempted', icon: CheckCircle2 },
  { id: 'unattempted', label: 'Unattempted', icon: HelpCircle },
];

export const RevisionPage: React.FC = () => {
  const { manifest, questions, questionStates, settings, openPdfPage, toggleBookmark, toggleNeedsRevision } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const activeTab = (searchParams.get('tab') as RevisionTab) || 'incorrect';
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState<number>(30);

  const items = useMemo(() => {
    let list = questions.filter((q) => chapterFilter === 'all' || q.chapterId === chapterFilter);

    switch (activeTab) {
      case 'due':
        list = list.filter((q) => {
          const st = questionStates.get(q.id);
          return (
            st &&
            ((st.nextReviewAt && st.nextReviewAt <= Date.now()) ||
              st.latestCorrect === false ||
              st.needsRevision)
          );
        });
        break;
      case 'notes':
        list = list.filter((q) => Boolean(questionStates.get(q.id)?.note?.trim()));
        break;
      case 'incorrect':
        list = list.filter((q) => {
          const st = questionStates.get(q.id);
          return st && (st.latestCorrect === false || st.everIncorrect);
        });
        // Prioritize currently-incorrect first, then mastered-after-retry
        list.sort((a, b) => {
          const sa = questionStates.get(a.id);
          const sb = questionStates.get(b.id);
          const aStillWrong = sa?.latestCorrect === false ? 0 : 1;
          const bStillWrong = sb?.latestCorrect === false ? 0 : 1;
          if (aStillWrong !== bStillWrong) return aStillWrong - bStillWrong;
          return (sb?.incorrectCount || 0) - (sa?.incorrectCount || 0);
        });
        break;
      case 'bookmarked':
        list = list.filter((q) => questionStates.get(q.id)?.isBookmarked);
        break;
      case 'needs_revision':
        list = list.filter((q) => questionStates.get(q.id)?.needsRevision);
        break;
      case 'recent':
        list = list
          .filter((q) => questionStates.get(q.id)?.lastAttemptedAt)
          .sort((a, b) => (questionStates.get(b.id)?.lastAttemptedAt || 0) - (questionStates.get(a.id)?.lastAttemptedAt || 0));
        break;
      case 'attempted':
        list = list.filter((q) => (questionStates.get(q.id)?.attemptCount || 0) > 0);
        break;
      case 'unattempted':
        list = list.filter((q) => (questionStates.get(q.id)?.attemptCount || 0) === 0);
        break;
    }
    return list;
  }, [questions, questionStates, activeTab, chapterFilter]);

  const setTab = (tab: RevisionTab) => {
    setVisibleLimit(30);
    setSearchParams({ tab });
  };

  const launchQuickPractice = () => {
    const filterMap: Record<RevisionTab, string> = {
      due: 'due_review',
      notes: 'with_notes',
      incorrect: 'incorrect',
      bookmarked: 'bookmarked',
      needs_revision: 'needs_revision',
      unattempted: 'unattempted',
      attempted: 'attempted',
      recent: 'attempted',
    };
    const base = chapterFilter === 'all' ? '/practice' : `/practice/${chapterFilter}`;
    navigate(`${base}?filter=${filterMap[activeTab]}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Smart Revision Center
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Automatically tracks weak/incorrect questions, bookmarks, revision flags, retry counts, and recent history.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={chapterFilter}
            onChange={(e) => {
              setChapterFilter(e.target.value);
              setVisibleLimit(30);
            }}
            className="px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold cursor-pointer"
          >
            <option value="all">All 14 Chapters</option>
            {manifest?.chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id}. {c.shortName}
              </option>
            ))}
          </select>

          <button
            onClick={launchQuickPractice}
            disabled={items.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold disabled:opacity-40 transition cursor-pointer"
          >
            <PlayCircle className="w-4 h-4" /> Quick Practice ({items.length})
          </button>
        </div>
      </div>

      {/* Revision Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap border transition cursor-pointer ${
              activeTab === id
                ? 'bg-[#0F1E3D] dark:bg-blue-600 text-white border-transparent shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-blue-400'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            {label}
          </button>
        ))}
      </div>

      {/* Results List */}
      {items.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-10 border border-slate-200 dark:border-slate-800 text-center space-y-2">
          <RotateCcw className="w-9 h-9 text-slate-400 mx-auto" />
          <p className="text-base font-bold text-slate-800 dark:text-slate-100">Nothing in this revision bucket yet</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Practice chapters or bookmark tricky MCQs to populate this smart revision list automatically.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.slice(0, visibleLimit).map((q) => {
            const st = questionStates.get(q.id);
            const isExpanded = !!expandedIds[q.id];

            return (
              <div
                key={q.id}
                className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-[#0F1E3D] text-white font-bold">
                      Ch {q.chapterId} • Q.{q.questionNumber}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">PDF p.{q.pdfPage}</span>
                    {st && st.latestCorrect === true && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold">
                        Mastered ✓
                      </span>
                    )}
                    {st && st.latestCorrect === false && (
                      <span className="px-2 py-0.5 rounded-full bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300 font-semibold">
                        Needs Retry ✗
                      </span>
                    )}
                    {st && st.attemptCount > 0 && (
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        Tries: {st.attemptCount} • Retries: {st.retryCount}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openPdfPage(q.pdfPage)}
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-600 hover:text-white transition cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5" /> PDF
                    </button>
                    <button
                      onClick={() => toggleNeedsRevision(q)}
                      className={`p-1.5 rounded-lg border cursor-pointer ${
                        st?.needsRevision
                          ? 'text-orange-600 border-orange-300 bg-orange-50 dark:bg-orange-950/50'
                          : 'text-slate-400 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <Flag className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleBookmark(q)}
                      className={`p-1.5 rounded-lg border cursor-pointer ${
                        st?.isBookmarked
                          ? 'text-amber-600 border-amber-300 bg-amber-50 dark:bg-amber-950/50'
                          : 'text-slate-400 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                    <Link
                      to={`/practice/${q.chapterId}?q=${q.id}`}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white font-semibold transition"
                    >
                      Practice →
                    </Link>
                  </div>
                </div>

                <QuestionTextDisplay question={q} languageDisplay={settings.languageDisplay} />

                {st?.note?.trim() && (
                  <div className="p-2.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-800/70 text-xs text-indigo-900 dark:text-indigo-200 flex items-start gap-2">
                    <StickyNote className="w-3.5 h-3.5 mt-0.5 shrink-0 text-indigo-600 dark:text-indigo-400" />
                    <span className="whitespace-pre-line">{st.note}</span>
                  </div>
                )}

                <div className="pt-1 flex items-center justify-between">
                  <button
                    onClick={() => setExpandedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    {isExpanded ? (
                      <>
                        Hide Answer & Explanation <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        Quick Revision: Show Answer & Explanation <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                  {q.examRaw && <span className="text-[11px] text-slate-400">{q.examRaw}</span>}
                </div>

                {isExpanded && (
                  <div className="pt-2 space-y-3 border-t border-slate-100 dark:border-slate-800">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <div
                          key={opt.id}
                          className={`p-2.5 rounded-xl border text-xs sm:text-sm ${
                            opt.id === q.correctAnswer
                              ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 font-semibold'
                              : 'border-slate-200 dark:border-slate-800'
                          }`}
                        >
                          <span className="font-bold mr-1.5">({opt.id})</span>
                          <span className="hindi-text">{opt.text}</span>
                        </div>
                      ))}
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                      <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 mb-1">
                        Answer: ({q.correctAnswer})
                      </p>
                      <ExplanationDisplay text={q.explanation} />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {items.length > visibleLimit && (
            <div className="text-center pt-2">
              <button
                onClick={() => setVisibleLimit((v) => v + 30)}
                className="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-xs font-bold cursor-pointer"
              >
                Load More ({items.length - visibleLimit} remaining)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
