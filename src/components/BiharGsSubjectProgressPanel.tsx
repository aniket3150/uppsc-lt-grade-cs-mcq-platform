import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Sparkles,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import type { BiharGsManifestSubject } from '../types/biharGs';
import type { GsMasteryLevel, GsSubchapterProgress, GsSubjectProgress } from '../context/BiharGsContext';

interface BiharGsSubjectProgressPanelProps {
  subject: BiharGsManifestSubject;
  progress?: GsSubjectProgress;
}

function statusBadgeMeta(status: GsMasteryLevel): { label: string; badgeClass: string; chipClass: string } {
  switch (status) {
    case 'weak':
      return {
        label: 'कमज़ोर (Weak)',
        badgeClass: 'bg-red-100 text-red-800 dark:bg-red-950/70 dark:text-red-300 border-red-200 dark:border-red-800',
        chipClass:
          'bg-red-50 hover:bg-red-600 text-red-900 hover:text-white dark:bg-red-950/50 dark:text-red-200 dark:hover:bg-red-600 border-red-300 dark:border-red-800',
      };
    case 'moderate':
      return {
        label: 'मध्यम (Moderate)',
        badgeClass:
          'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800',
        chipClass:
          'bg-amber-50 hover:bg-amber-500 text-amber-950 hover:text-slate-950 dark:bg-amber-950/40 dark:text-amber-200 border-amber-300 dark:border-amber-800',
      };
    case 'strong':
      return {
        label: 'मज़बूत / आसान',
        badgeClass:
          'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800',
        chipClass:
          'bg-emerald-50 hover:bg-emerald-600 text-emerald-900 hover:text-white dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-600 border-emerald-300 dark:border-emerald-800',
      };
    default:
      return {
        label: 'बाकी (Pending)',
        badgeClass:
          'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700',
        chipClass:
          'bg-slate-50 hover:bg-blue-600 text-slate-700 hover:text-white dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-blue-600 border-slate-200 dark:border-slate-700',
      };
  }
}

export function buildSubchapterLink(sc: GsSubchapterProgress, onlyIncorrect = false): string {
  const params = new URLSearchParams();
  params.set('sub', sc.subchapter);
  params.set('tag', 'ALL');
  if (onlyIncorrect && sc.incorrect > 0) {
    params.set('status', 'incorrect');
  } else if (sc.status === 'weak' || sc.incorrect > 0) {
    params.set('sort', 'weak_first');
  }
  return `/bihar-gs/practice/${sc.subjectId}?${params.toString()}`;
}

export const BiharGsSubjectProgressPanel: React.FC<BiharGsSubjectProgressPanelProps> = ({
  subject,
  progress,
}) => {
  const [expanded, setExpanded] = useState(false);

  const totalQ = progress?.totalQuestions ?? subject.totalQuestions;
  const attempted = progress?.attempted ?? 0;
  const remaining = progress?.remaining ?? totalQ;
  const completionPct = progress?.completionPct ?? 0;
  const pyqCount = progress?.pyqCount ?? subject.pyqCount;
  const pyqSolved = progress?.pyqSolved ?? 0;
  const pyqRemaining = progress?.pyqRemaining ?? pyqCount;
  const newCount = progress?.newMcqCount ?? subject.newMcqCount;
  const newSolved = progress?.newMcqSolved ?? 0;
  const newRemaining = progress?.newMcqRemaining ?? newCount;
  const correct = progress?.correct ?? 0;
  const incorrect = progress?.incorrect ?? 0;
  const accuracy = progress?.accuracy ?? 0;
  const theoryDone = progress?.theoryCompleted ?? 0;
  const theoryTotal = progress?.theorySections ?? subject.theorySections;
  const theoryPct = progress?.theoryPct ?? 0;
  const mockTestsTaken = progress?.mockTestsTaken ?? 0;

  const weakList = progress?.weakSubchapters || [];
  const modList = progress?.moderateSubchapters || [];
  const strongList = progress?.strongSubchapters || [];
  const allSubchapters = progress?.subchapters || [];

  const pyqAllDone = pyqCount > 0 && pyqSolved >= pyqCount;
  const subjectStatusMeta = statusBadgeMeta(progress?.status || 'not_started');

  return (
    <div className="pt-3 mt-1 border-t border-dashed border-slate-200 dark:border-slate-800 space-y-2.5 text-xs">
      {/* Header: Inline Progress & Mastery Status */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-extrabold text-slate-800 dark:text-slate-100">
          <BarChart3 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          <span className="hindi-text">प्रोग्रेस एवं विश्लेषण (Progress &amp; Analysis)</span>
        </div>
        <div className="flex items-center gap-1.5">
          {mockTestsTaken > 0 && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/60 text-indigo-800 dark:text-indigo-300 text-[10px] font-bold">
              <ClipboardCheck className="w-3 h-3" /> {mockTestsTaken} Mock
            </span>
          )}
          <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold border ${subjectStatusMeta.badgeClass}`}>
            {attempted > 0 ? `${subjectStatusMeta.label} · ${accuracy}%` : 'अभी बाकी (0%)'}
          </span>
        </div>
      </div>

      {/* Exact Granular Progress Tiles (Clickable to jump directly to remaining PYQs / New MCQs / Theory / Wrong Qs) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-[11px]">
        <Link
          to={`/bihar-gs/practice/${subject.subjectId}?${remaining > 0 ? 'status=unattempted&' : ''}tag=ALL`}
          className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/70 hover:bg-blue-50 dark:hover:bg-blue-950/40 border border-slate-200/80 dark:border-slate-700/80 transition"
          title="बचे हुए प्रश्नों का अभ्यास शुरू करें"
        >
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">कुल प्रश्न ({completionPct}%)</p>
          <p className="font-extrabold text-slate-900 dark:text-white mt-0.5">
            {attempted}/{totalQ}
          </p>
          <p className="text-[10px] text-blue-700 dark:text-blue-400 font-bold">
            {remaining > 0 ? `${remaining} बाकी →` : '✓ सभी पूर्ण!'}
          </p>
        </Link>

        <Link
          to={`/bihar-gs/practice/${subject.subjectId}?mode=only_pyq&${pyqRemaining > 0 ? 'status=unattempted&' : ''}tag=ALL`}
          className={`p-2 rounded-xl border transition ${
            pyqAllDone
              ? 'bg-emerald-50/90 dark:bg-emerald-950/35 border-emerald-300 dark:border-emerald-800'
              : 'bg-amber-50/70 dark:bg-amber-950/25 hover:bg-amber-100/80 dark:hover:bg-amber-950/50 border-amber-200/80 dark:border-amber-900/50'
          }`}
          title="PYQ प्रश्नों पर सीधे जाएँ"
        >
          <p className="text-[10px] text-amber-800 dark:text-amber-300 font-semibold flex items-center gap-0.5">
            <Award className="w-3 h-3 shrink-0" /> PYQs किए
          </p>
          <p className="font-extrabold text-slate-900 dark:text-white mt-0.5">
            {pyqSolved}/{pyqCount}
          </p>
          <p className={`text-[10px] font-bold ${pyqAllDone ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-400'}`}>
            {pyqAllDone ? '✓ सभी PYQ पूर्ण!' : `${pyqRemaining} PYQ बाकी →`}
          </p>
        </Link>

        <Link
          to={`/bihar-gs/practice/${subject.subjectId}?mode=only_new&${newRemaining > 0 ? 'status=unattempted&' : ''}tag=ALL`}
          className="p-2 rounded-xl bg-blue-50/60 dark:bg-blue-950/25 hover:bg-blue-100/80 dark:hover:bg-blue-950/50 border border-blue-200/80 dark:border-blue-900/50 transition"
          title="बचे हुए नए प्रश्नों का अभ्यास करें"
        >
          <p className="text-[10px] text-blue-800 dark:text-blue-300 font-semibold">नए प्रश्न (New)</p>
          <p className="font-extrabold text-slate-900 dark:text-white mt-0.5">
            {newSolved}/{newCount}
          </p>
          <p className="text-[10px] text-blue-700 dark:text-blue-400 font-bold">
            {newRemaining > 0 ? `${newRemaining} बाकी →` : '✓ सभी पूर्ण!'}
          </p>
        </Link>

        <Link
          to={`/bihar-gs/theory/${subject.subjectId}`}
          className="p-2 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/25 hover:bg-emerald-100/80 dark:hover:bg-emerald-950/50 border border-emerald-200/80 dark:border-emerald-900/50 transition"
          title="थ्योरी नोट्स खोलें"
        >
          <p className="text-[10px] text-emerald-800 dark:text-emerald-300 font-semibold flex items-center gap-0.5">
            <BookOpen className="w-3 h-3 shrink-0" /> थ्योरी कवर
          </p>
          <p className="font-extrabold text-slate-900 dark:text-white mt-0.5">
            {theoryDone}/{theoryTotal} खंड
          </p>
          <p className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold">
            {theoryPct}% {theoryDone < theoryTotal ? `(${theoryTotal - theoryDone} बाकी)` : '✓ पूर्ण'}
          </p>
        </Link>
      </div>

      {/* Live Hindi Analysis Sentence + Direct Wrong-Question Quick Action */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-slate-50/90 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 text-[11px] leading-relaxed hindi-text">
        <span className="text-slate-700 dark:text-slate-200">
          {attempted === 0 ? (
            <>
              <strong>विश्लेषण:</strong> कुल <strong>{totalQ}</strong> प्रश्नों में से <strong>{pyqCount} PYQ</strong> और{' '}
              <strong>{newCount} नए प्रश्न</strong> बाकी हैं — किसी भी टॉपिक पर टैप करके तुरंत शुरू करें।
            </>
          ) : (
            <>
              <strong>विश्लेषण:</strong> आपने <strong>{totalQ}</strong> में से <strong>{attempted} प्रश्न</strong> (
              <strong>
                {pyqSolved}/{pyqCount} PYQ
              </strong>
              , <strong>{newSolved}/{newCount} नए</strong>) हल किए हैं — <strong>{correct} सही</strong>,{' '}
              <strong>{incorrect} गलत</strong> ({accuracy}% सटीकता), <strong>{remaining} बाकी</strong>।
            </>
          )}
        </span>
        {incorrect > 0 && (
          <Link
            to={`/bihar-gs/practice/${subject.subjectId}?status=incorrect&tag=ALL`}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-extrabold shrink-0 transition"
          >
            <XCircle className="w-3.5 h-3.5" /> {incorrect} गलत सुधारें →
          </Link>
        )}
      </div>

      {/* 1-Tap Clickable Weak, Moderate & Strong/Easy Topic Chips */}
      {(weakList.length > 0 || strongList.length > 0 || modList.length > 0) && (
        <div className="space-y-1.5">
          {weakList.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-red-700 dark:text-red-400 uppercase tracking-wide shrink-0">
                <AlertTriangle className="w-3 h-3" /> कमज़ोर (टैप करें →):
              </span>
              {weakList.map((sc) => (
                <Link
                  key={sc.subchapter}
                  to={buildSubchapterLink(sc, false)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold border bg-red-50 hover:bg-red-600 text-red-900 hover:text-white dark:bg-red-950/50 dark:text-red-200 dark:hover:bg-red-600 border-red-300 dark:border-red-800 transition hindi-text"
                  title={`${sc.subchapter} — कमज़ोर टॉपिक (${sc.accuracy}% सटीकता, ${sc.incorrect} गलत) · टैप करके तुरंत प्रश्न खोलें`}
                >
                  <span>{sc.shortLabel}</span>
                  <span className="font-mono text-[10px] opacity-90">
                    ({sc.accuracy}% · {sc.incorrect} गलत)
                  </span>
                </Link>
              ))}
            </div>
          )}

          {strongList.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide shrink-0">
                <Sparkles className="w-3 h-3" /> मज़बूत / आसान:
              </span>
              {strongList.map((sc) => (
                <Link
                  key={sc.subchapter}
                  to={buildSubchapterLink(sc, false)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold border bg-emerald-50 hover:bg-emerald-600 text-emerald-900 hover:text-white dark:bg-emerald-950/40 dark:text-emerald-200 dark:hover:bg-emerald-600 border-emerald-300 dark:border-emerald-800 transition hindi-text"
                  title={`${sc.subchapter} — मज़बूत/आसान (${sc.accuracy}% सटीकता) · रिवीजन के लिए टैप करें`}
                >
                  <CheckCircle2 className="w-3 h-3 shrink-0" />
                  <span>{sc.shortLabel}</span>
                  <span className="font-mono text-[10px] opacity-90">({sc.accuracy}%)</span>
                </Link>
              ))}
            </div>
          )}

          {modList.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-700 dark:text-amber-400 uppercase tracking-wide shrink-0">
                <Target className="w-3 h-3" /> मध्यम:
              </span>
              {modList.map((sc) => (
                <Link
                  key={sc.subchapter}
                  to={buildSubchapterLink(sc, false)}
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-bold border bg-amber-50 hover:bg-amber-500 text-amber-950 hover:text-slate-950 dark:bg-amber-950/40 dark:text-amber-200 border-amber-300 dark:border-amber-800 transition hindi-text"
                  title={`${sc.subchapter} — मध्यम (${sc.accuracy}%) · टैप करके अभ्यास करें`}
                >
                  <span>{sc.shortLabel}</span>
                  <span className="font-mono text-[10px] opacity-90">({sc.accuracy}%)</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Collapsible Full Subchapter Breakdown Table (Right Inside Each Card!) */}
      {allSubchapters.length > 0 && (
        <div>
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-800/70 hover:bg-amber-50 dark:hover:bg-amber-950/30 text-[11px] font-bold text-slate-700 dark:text-slate-200 transition cursor-pointer"
            aria-expanded={expanded}
          >
            <span className="flex items-center gap-1.5 hindi-text">
              <TrendingUp className="w-3.5 h-3.5 text-amber-600" />
              सभी {allSubchapters.length} उप-अध्याय विश्लेषण देखें (टैप करके सीधे प्रश्न खोलें)
            </span>
            {expanded ? <ChevronUp className="w-4 h-4 shrink-0" /> : <ChevronDown className="w-4 h-4 shrink-0" />}
          </button>

          {expanded && (
            <div className="mt-2 space-y-1.5">
              {allSubchapters.map((sc, idx) => {
                const stMeta = statusBadgeMeta(sc.status);
                return (
                  <div
                    key={sc.subchapter}
                    className="p-2.5 rounded-xl bg-slate-50/90 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-bold text-slate-900 dark:text-white text-xs hindi-text">
                          {idx + 1}. {sc.shortLabel}
                        </span>
                        <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold border ${stMeta.badgeClass}`}>
                          {sc.attempted > 0 ? `${stMeta.label} · ${sc.accuracy}%` : 'बाकी'}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">
                        हल: <strong>{sc.attempted}/{sc.totalQuestions}</strong> ({sc.remaining} बाकी) · PYQ:{' '}
                        <strong>{sc.pyqSolved}/{sc.pyqCount}</strong> · New:{' '}
                        <strong>{sc.newMcqSolved}/{sc.newMcqCount}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {sc.incorrect > 0 && (
                        <Link
                          to={buildSubchapterLink(sc, true)}
                          className="min-h-[32px] px-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold inline-flex items-center"
                        >
                          गलत ({sc.incorrect}) →
                        </Link>
                      )}
                      <Link
                        to={buildSubchapterLink(sc, false)}
                        className="min-h-[32px] px-2.5 rounded-lg bg-[#0F1E3D] hover:bg-blue-700 text-white text-[11px] font-bold inline-flex items-center"
                      >
                        {sc.status === 'weak' ? 'कमज़ोर अभ्यास →' : sc.remaining > 0 ? 'अभ्यास →' : 'रिवीजन →'}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
