import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { GraduationCap, Loader2, AlertCircle } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import { AdvancedProvider } from './context/AdvancedContext';
import { TheoryProvider } from './context/TheoryContext';
import { BiharGsProvider } from './context/BiharGsContext';
import { MissionProvider } from './context/MissionContext';
import { Layout } from './components/Layout';
import { PdfViewerModal } from './components/PdfViewerModal';
import { DashboardPage } from './pages/DashboardPage';
import { ChaptersPage } from './pages/ChaptersPage';
import { PracticePage } from './pages/PracticePage';
import { ExamSetupPage } from './pages/ExamSetupPage';
import { ExamRunnerPage } from './pages/ExamRunnerPage';
import { ExamResultPage } from './pages/ExamResultPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { RevisionPage } from './pages/RevisionPage';
import { SearchPage } from './pages/SearchPage';
import { SettingsPage } from './pages/SettingsPage';
import { AdvancedBankPage } from './pages/AdvancedBankPage';
import { AdvancedPracticePage } from './pages/AdvancedPracticePage';
import { AIPrepAssistantPage } from './pages/AIPrepAssistantPage';
import { TreMockSetupPage } from './pages/TreMockSetupPage';
import { TreMockRunnerPage } from './pages/TreMockRunnerPage';
import { TreMockResultPage } from './pages/TreMockResultPage';
import { TheoryHubPage } from './pages/TheoryHubPage';
import { TheoryChapterPage } from './pages/TheoryChapterPage';
import { BiharGsHubPage } from './pages/BiharGsHubPage';
import { BiharGsProgressPage } from './pages/BiharGsProgressPage';
import { BiharGsTheoryPage } from './pages/BiharGsTheoryPage';
import { BiharGsPracticePage } from './pages/BiharGsPracticePage';
import { BiharGsMockSetupPage } from './pages/BiharGsMockSetupPage';
import { BiharGsMockRunnerPage } from './pages/BiharGsMockRunnerPage';
import { BiharGsMockResultPage } from './pages/BiharGsMockResultPage';
import { MissionTrePage } from './pages/MissionTrePage';

const AppShell: React.FC = () => {
  const { loading, loadProgress, error, reloadAllData } = useApp();

  if (loading) {
    const pct = loadProgress.total > 0 ? Math.round((loadProgress.loaded / loadProgress.total) * 100) : 10;
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0F1E3D] text-white p-6">
        <div className="w-full max-w-md bg-white/8 backdrop-blur-md border border-white/15 rounded-2xl p-8 text-center space-y-5 shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center mx-auto shadow-lg">
            <GraduationCap className="w-9 h-9 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">CS Prep Pro</h1>
            <p className="text-xs text-blue-200 mt-1">UPPSC LT Grade Computer Science Question Bank</p>
          </div>
          <div className="space-y-2">
            <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="text-xs text-blue-100 flex items-center justify-center gap-2">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              {loadProgress.label} ({pct}%)
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 p-6">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl border border-red-200 dark:border-red-800 p-6 text-center space-y-4 shadow-lg">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto" />
          <h1 className="text-lg font-bold text-slate-900 dark:text-white">Database Initialization Error</h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">{error}</p>
          <button
            onClick={reloadAllData}
            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer"
          >
            Retry Loading
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <Layout>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/chapters" element={<ChaptersPage />} />
          <Route path="/practice" element={<PracticePage />} />
          <Route path="/practice/:chapterId" element={<PracticePage />} />
          <Route path="/exam" element={<ExamSetupPage />} />
          <Route path="/exam/run/:sessionId" element={<ExamRunnerPage />} />
          <Route path="/exam/result/:sessionId" element={<ExamResultPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/revision" element={<RevisionPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/advanced-bank" element={<AdvancedBankPage />} />
          <Route path="/advanced-bank/practice/:chapterId" element={<AdvancedPracticePage />} />
          <Route path="/ai-prep" element={<AIPrepAssistantPage />} />
          <Route path="/tre-mock" element={<TreMockSetupPage />} />
          <Route path="/tre-mock/run/:sessionId" element={<TreMockRunnerPage />} />
          <Route path="/tre-mock/result/:sessionId" element={<TreMockResultPage />} />
          <Route path="/theory" element={<TheoryHubPage />} />
          <Route path="/theory/:chapterId" element={<TheoryChapterPage />} />
          <Route path="/bihar-gs" element={<BiharGsHubPage />} />
          <Route path="/bihar-gs/progress" element={<BiharGsProgressPage />} />
          <Route path="/bihar-gs/theory/:subjectId" element={<BiharGsTheoryPage />} />
          <Route path="/bihar-gs/practice" element={<BiharGsPracticePage />} />
          <Route path="/bihar-gs/practice/:subjectId" element={<BiharGsPracticePage />} />
          <Route path="/bihar-gs/mock" element={<BiharGsMockSetupPage />} />
          <Route path="/bihar-gs/mock/run/:sessionId" element={<BiharGsMockRunnerPage />} />
          <Route path="/bihar-gs/mock/result/:sessionId" element={<BiharGsMockResultPage />} />
          <Route path="/mission-tre" element={<MissionTrePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
      <PdfViewerModal />
    </>
  );
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppProvider>
        <AdvancedProvider>
          <TheoryProvider>
            <BiharGsProvider>
              <MissionProvider>
                <AppShell />
              </MissionProvider>
            </BiharGsProvider>
          </TheoryProvider>
        </AdvancedProvider>
      </AppProvider>
    </BrowserRouter>
  );
};

export default App;
