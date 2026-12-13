import React, { useEffect, useState } from 'react';
import {
  Download,
  Upload,
  Trash2,
  ShieldCheck,
  FileText,
  Sun,
  Moon,
  CheckCircle2,
  AlertTriangle,
  Database,
  Cloud,
  CloudOff,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { exportProgressBackup, importProgressBackup, importQuestionBatch } from '../db/database';

interface QAReport {
  generatedAt: string;
  sourcePdf: string;
  totalPdfPages: number;
  reconciliation: {
    publisherSourcePapersCount: number;
    publisherSourcePapersRawQuestions: number;
    publisherPage8ChartTotal: number;
    actualExtractedQuestions: number;
    verifiedQuestions: number;
    verifiedPercentage: number;
    needsReviewQuestions: number;
    duplicateIds: number;
    diagramQuestions: number;
    questionsWithExamMetadata: number;
    languages: { bilingual: number; englishOnly: number; hindiOnly: number };
    reconciliationNote: string;
  };
  reviewRecords: Array<{
    id: string;
    chapterId: string;
    questionNumber: number;
    pdfPage: number;
    reasons: string[];
  }>;
  chapters: Array<{
    id: string;
    name: string;
    pageRange: string;
    subChapterCount: number;
    publisherChartCount: number;
    extractedCount: number;
    verifiedCount: number;
    needsReviewCount: number;
    diagramCount: number;
  }>;
}

export const SettingsPage: React.FC = () => {
  const {
    settings,
    questions,
    cloudSyncStatus,
    lastSyncedAt,
    syncNow,
    updateTheme,
    updateDailyGoal,
    updateLanguageDisplay,
    reloadAllData,
    resetAllProgress,
    openPdfPage,
  } = useApp();

  const [qaReport, setQaReport] = useState<QAReport | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    fetch('/data/qa-report.json')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setQaReport(d))
      .catch(() => {});
  }, []);

  const downloadJson = (data: unknown, filename: string) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportBackup = async () => {
    const payload = await exportProgressBackup();
    downloadJson(payload, `cs-prep-progress-backup-${new Date().toISOString().slice(0, 10)}.json`);
    setStatusMsg({ type: 'ok', text: 'User progress backup downloaded successfully.' });
  };

  const handleExportQuestions = () => {
    downloadJson(questions, `cs-prep-questions-database-${questions.length}.json`);
    setStatusMsg({ type: 'ok', text: `Exported ${questions.length} structured questions as JSON.` });
  };

  const handleImportBackup = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const res = await importProgressBackup(parsed);
      await reloadAllData();
      setStatusMsg({
        type: 'ok',
        text: `Restored ${res.attempts} attempts, ${res.states} question states, and ${res.exams} exams.`,
      });
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Import failed.' });
    }
    e.target.value = '';
  };

  const handleImportQuestions = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const count = await importQuestionBatch(parsed);
      await reloadAllData();
      setStatusMsg({ type: 'ok', text: `Imported / updated ${count} questions into IndexedDB.` });
    } catch (err) {
      setStatusMsg({ type: 'err', text: err instanceof Error ? err.message : 'Question import failed.' });
    }
    e.target.value = '';
  };

  const handleReset = async () => {
    await resetAllProgress();
    setConfirmReset(false);
    setStatusMsg({ type: 'ok', text: 'All practice progress, bookmarks, and exam history have been cleared.' });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Preferences, Backup & PDF QA Report
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Offline-first IndexedDB storage for personal study. Export backups anytime and inspect the full PDF extraction
          verification audit.
        </p>
      </div>

      {statusMsg && (
        <div
          className={`p-3.5 rounded-xl text-sm font-medium border flex items-center gap-2 ${
            statusMsg.type === 'ok'
              ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
              : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
          }`}
        >
          {statusMsg.type === 'ok' ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
          {statusMsg.text}
        </div>
      )}

      {/* Preferences & Backup Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Preferences */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 space-y-4">
          <h2 className="text-base font-bold">Study Preferences</h2>

          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-sm font-semibold">Theme Mode</p>
              <p className="text-xs text-slate-500">Light or Dark interface</p>
            </div>
            <button
              onClick={() => updateTheme(settings.theme === 'dark' ? 'light' : 'dark')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              {settings.theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-600" />}
              {settings.theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>

          <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-sm font-semibold">Daily Question Goal</p>
              <p className="text-xs text-slate-500">Target questions per day</p>
            </div>
            <input
              type="number"
              min={5}
              max={500}
              value={settings.dailyGoal}
              onChange={(e) => updateDailyGoal(parseInt(e.target.value, 10) || 30)}
              className="w-20 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-sm font-bold text-center"
            />
          </div>

          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-semibold">Bilingual Display</p>
              <p className="text-xs text-slate-500">Show English, Hindi, or both</p>
            </div>
            <select
              value={settings.languageDisplay}
              onChange={(e) => updateLanguageDisplay(e.target.value as 'both' | 'en' | 'hi')}
              className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold"
            >
              <option value="both">Both (English + Hindi)</option>
              <option value="en">English Only</option>
              <option value="hi">Hindi Preferred</option>
            </select>
          </div>
        </div>

        {/* Backup & Data Import */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-blue-600" />
              <h2 className="text-base font-bold">Cloud Sync &amp; Data Backup</h2>
            </div>
            <button
              onClick={() => syncNow()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold hover:bg-emerald-600 hover:text-white transition cursor-pointer"
            >
              {cloudSyncStatus === 'syncing' ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : cloudSyncStatus === 'synced' ? (
                <Cloud className="w-3.5 h-3.5" />
              ) : (
                <CloudOff className="w-3.5 h-3.5" />
              )}
              {cloudSyncStatus === 'synced'
                ? 'Synced ✓'
                : cloudSyncStatus === 'syncing'
                  ? 'Syncing...'
                  : 'Sync Now'}
            </button>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300">
            {cloudSyncStatus === 'synced' ? (
              <span>
                <strong>Automatic Cloud Sync Active (Private Vercel Blob):</strong> All attempts, bookmarks, personal
                notes, streaks, and exam results sync automatically across your phone and PC.
                {lastSyncedAt ? ` Last synced: ${new Date(lastSyncedAt).toLocaleTimeString()}.` : ''}
              </span>
            ) : (
              <span>
                <strong>Offline IndexedDB Active:</strong> Connect a free Private Vercel Blob store on Vercel to sync
                progress automatically across new browsers &amp; phones. Manual JSON backup works anytime below.
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              onClick={handleExportBackup}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition cursor-pointer"
            >
              <Download className="w-4 h-4" /> Export Progress Backup
            </button>

            <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold transition cursor-pointer">
              <Upload className="w-4 h-4" /> Restore Progress Backup
              <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
            </label>

            <button
              onClick={handleExportQuestions}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-xs font-bold transition cursor-pointer"
            >
              <Download className="w-4 h-4" /> Export Questions JSON
            </button>

            <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-xs font-bold transition cursor-pointer">
              <Upload className="w-4 h-4" /> Import Question Batch
              <input type="file" accept=".json" onChange={handleImportQuestions} className="hidden" />
            </label>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs text-slate-500">Reset attempts, bookmarks & exam history</span>
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReset}
                  className="px-3 py-1.5 rounded-lg bg-red-600 text-white text-xs font-bold cursor-pointer"
                >
                  Confirm Reset
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/50 text-xs font-bold cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Reset Progress
              </button>
            )}
          </div>
        </div>
      </div>

      {/* PDF Extraction & QA Audit Report */}
      {qaReport && (
        <section className="bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <h2 className="text-base font-bold">PDF Extraction & Quality Control Audit</h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-extrabold">
              {qaReport.reconciliation.verifiedPercentage}% Verified ({qaReport.reconciliation.verifiedQuestions}/
              {qaReport.reconciliation.actualExtractedQuestions})
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-700">
            {qaReport.reconciliation.reconciliationNote}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
              <p className="text-slate-500">Extracted MCQs</p>
              <p className="text-lg font-extrabold mt-0.5">{qaReport.reconciliation.actualExtractedQuestions}</p>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30">
              <p className="text-emerald-700 dark:text-emerald-300">Verified Clean</p>
              <p className="text-lg font-extrabold mt-0.5">{qaReport.reconciliation.verifiedQuestions}</p>
            </div>
            <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/30">
              <p className="text-amber-700 dark:text-amber-300">Flagged for Review</p>
              <p className="text-lg font-extrabold mt-0.5">{qaReport.reconciliation.needsReviewQuestions}</p>
            </div>
            <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30">
              <p className="text-blue-700 dark:text-blue-300">Diagram Questions</p>
              <p className="text-lg font-extrabold mt-0.5">{qaReport.reconciliation.diagramQuestions}</p>
            </div>
          </div>

          {/* Chapter Reconciliation Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-left text-slate-500">
                  <th className="py-2 pr-2">Chapter</th>
                  <th className="py-2 px-2">Pages</th>
                  <th className="py-2 px-2 text-center">Topics</th>
                  <th className="py-2 px-2 text-center">Chart</th>
                  <th className="py-2 px-2 text-center">Extracted</th>
                  <th className="py-2 px-2 text-center text-emerald-600">Verified</th>
                  <th className="py-2 pl-2 text-center text-amber-600">Review</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {qaReport.chapters.map((c) => (
                  <tr key={c.id}>
                    <td className="py-2 pr-2 font-semibold">{c.id}. {c.name}</td>
                    <td className="py-2 px-2 text-slate-500">{c.pageRange}</td>
                    <td className="py-2 px-2 text-center">{c.subChapterCount}</td>
                    <td className="py-2 px-2 text-center">{c.publisherChartCount}</td>
                    <td className="py-2 px-2 text-center font-bold">{c.extractedCount}</td>
                    <td className="py-2 px-2 text-center text-emerald-600 font-semibold">{c.verifiedCount}</td>
                    <td className="py-2 pl-2 text-center text-amber-600 font-semibold">{c.needsReviewCount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Review Records Quick Links */}
          {qaReport.reviewRecords.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Items Flagged for Manual PDF Verification ({qaReport.reviewRecords.length})
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {qaReport.reviewRecords.map((rec) => (
                  <button
                    key={rec.id}
                    onClick={() => openPdfPage(rec.pdfPage)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] font-semibold text-amber-800 dark:text-amber-200 hover:bg-amber-100 transition cursor-pointer"
                    title={rec.reasons.join(', ')}
                  >
                    <FileText className="w-3 h-3" /> Ch{rec.chapterId} Q.{rec.questionNumber} (p.{rec.pdfPage})
                  </button>
                ))}
              </div>
            </div>
          )}

          <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
            Personal study use only. Extracted from user-provided PDF without public redistribution.
          </p>
        </section>
      )}
    </div>
  );
};
