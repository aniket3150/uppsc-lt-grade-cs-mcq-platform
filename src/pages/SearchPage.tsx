import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, FileText, Filter, Image as ImageIcon, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { QuestionTextDisplay } from '../components/QuestionContent';

export const SearchPage: React.FC = () => {
  const { manifest, questions, settings, openPdfPage } = useApp();

  const [query, setQuery] = useState('');
  const [chapterId, setChapterId] = useState('all');
  const [examName, setExamName] = useState('all');
  const [examYear, setExamYear] = useState('all');
  const [shiftFilter, setShiftFilter] = useState('all');
  const [onlyDiagrams, setOnlyDiagrams] = useState(false);
  const [limit, setLimit] = useState(25);

  const examOptions = useMemo(() => {
    if (!manifest) return [];
    return Object.entries(manifest.exams).sort((a, b) => b[1] - a[1]);
  }, [manifest]);

  const yearOptions = useMemo(() => {
    if (!manifest) return [];
    return Object.entries(manifest.years).sort((a, b) => b[0].localeCompare(a[0]));
  }, [manifest]);

  const shiftOptions = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const q of questions) {
      if (q.shift) counts[q.shift] = (counts[q.shift] || 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [questions]);

  const results = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return questions.filter((q) => {
      if (chapterId !== 'all' && q.chapterId !== chapterId) return false;
      if (examName !== 'all' && q.examName !== examName) return false;
      if (examYear !== 'all' && q.examYear !== examYear) return false;
      if (shiftFilter !== 'all' && q.shift !== shiftFilter) return false;
      if (onlyDiagrams && !q.hasDiagram) return false;
      if (!qLower) return true;
      return (
        q.questionText.toLowerCase().includes(qLower) ||
        q.explanation.toLowerCase().includes(qLower) ||
        q.subChapter.toLowerCase().includes(qLower) ||
        q.chapterName.toLowerCase().includes(qLower) ||
        q.examRaw.toLowerCase().includes(qLower) ||
        q.options.some((o) => o.text.toLowerCase().includes(qLower))
      );
    });
  }, [questions, query, chapterId, examName, examYear, shiftFilter, onlyDiagrams]);

  const resetFilters = () => {
    setQuery('');
    setChapterId('all');
    setExamName('all');
    setExamYear('all');
    setShiftFilter('all');
    setOnlyDiagrams(false);
    setLimit(25);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Search Questions & Exam Explorer
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Search across all {questions.length.toLocaleString()} English & Hindi MCQs by keyword, chapter, exam name (LT
          Grade, DSSSB, UGC NET, KVS, NVS, Bihar STET/TRE, HTET, RPSC...), year, or shift.
        </p>
      </div>

      {/* Search & Filters Box */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setLimit(25);
            }}
            placeholder="Search keywords in English or Hindi (e.g., Dijkstra, Normalization, TCP, बाइनरी, DSSSB 2021)..."
            className="w-full pl-11 pr-10 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          <select
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
          >
            <option value="all">All Chapters (14)</option>
            {manifest?.chapters.map((c) => (
              <option key={c.id} value={c.id}>
                {c.id}. {c.shortName}
              </option>
            ))}
          </select>

          <select
            value={examName}
            onChange={(e) => setExamName(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
          >
            <option value="all">All Exams</option>
            {examOptions.map(([name, cnt]) => (
              <option key={name} value={name}>
                {name} ({cnt})
              </option>
            ))}
          </select>

          <select
            value={examYear}
            onChange={(e) => setExamYear(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
          >
            <option value="all">All Years</option>
            {yearOptions.map(([yr, cnt]) => (
              <option key={yr} value={yr}>
                {yr} ({cnt})
              </option>
            ))}
          </select>

          <select
            value={shiftFilter}
            onChange={(e) => setShiftFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
          >
            <option value="all">All Shifts / Papers</option>
            {shiftOptions.map(([sh, cnt]) => (
              <option key={sh} value={sh}>
                {sh} ({cnt})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div className="flex items-center gap-4">
            <label className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyDiagrams}
                onChange={(e) => setOnlyDiagrams(e.target.checked)}
                className="rounded accent-blue-600"
              />
              <ImageIcon className="w-3.5 h-3.5 text-amber-500" />
              Diagram Questions Only
            </label>
            <button onClick={resetFilters} className="text-blue-600 dark:text-blue-400 font-semibold hover:underline cursor-pointer">
              Reset Filters
            </button>
          </div>

          <span className="inline-flex items-center gap-1 font-bold text-slate-700 dark:text-slate-200">
            <Filter className="w-3.5 h-3.5 text-blue-500" />
            {results.length.toLocaleString()} matching questions
          </span>
        </div>
      </div>

      {/* Results List */}
      <div className="space-y-3">
        {results.slice(0, limit).map((q) => (
          <div
            key={q.id}
            className="bg-white dark:bg-slate-900 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-800 hover:border-blue-400 transition space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-[#0F1E3D] text-white font-bold">
                  Ch {q.chapterId} • Q.{q.questionNumber}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-medium">
                  {q.subChapter}
                </span>
                {q.examRaw && (
                  <span className="px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold">
                    {q.examRaw}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openPdfPage(q.pdfPage)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white font-semibold transition cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" /> p.{q.pdfPage}
                </button>
                <Link
                  to={`/practice/${q.chapterId}?q=${q.id}`}
                  className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-semibold transition"
                >
                  Practice →
                </Link>
              </div>
            </div>

            <QuestionTextDisplay question={q} languageDisplay={settings.languageDisplay} />
          </div>
        ))}

        {results.length > limit && (
          <div className="text-center pt-2">
            <button
              onClick={() => setLimit((l) => l + 30)}
              className="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-xs font-bold cursor-pointer"
            >
              Show More ({results.length - limit} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
