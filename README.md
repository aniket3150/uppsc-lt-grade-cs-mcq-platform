# CS Prep Pro — UPPSC LT Grade Computer Science MCQ & Online Examination Platform

A complete, offline-first, chapter-wise Computer Science MCQ practice and online examination web application built directly from the 624-page source PDF: **"UPPSC LT Grade COMPUTER SCIENCE – Chapterwise Solved Papers"**.

> **Personal Study Notice**: Intended strictly for personal study and private use. Do not publicly publish or redistribute the extracted copyrighted book content without permission.

## Quick Start

```powershell
cd C:\Users\DELL\.gemini\antigravity\scratch\cs-mcq-platform
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser.

### Production Build & Preview

```powershell
npm run build
npm run preview
```

### Re-run PDF Extraction & Verification

```powershell
npm run extract   # Two-column layout-aware extraction of all 624 pages -> public/data/chapters/ch-01..14.json
npm run verify    # Generates public/data/qa-report.json reconciliation & audit
```

## Key Features

- **Complete 14-Chapter / 113-Subchapter Database**: 3,612 extracted MCQs (3,584 verified = 99.22%, 28 transparently flagged for PDF review, 0 duplicate IDs, 0 fabricated questions).
- **Bilingual English + Unicode Devanagari Hindi**: Deterministic `APS-DV-Priyanka` → Unicode Devanagari and `Symbol` PUA → Unicode math conversion, with instant `EN+HI` / `EN` / `HI` toggle.
- **Interactive Practice Mode**: Immediate green/red evaluation, instant original explanation without extra clicks, strict answer locking (prevents score inflation on repeated clicks), explicit Retry Question with separate historical attempt tracking, Bookmarks, Revision flags, and keyboard shortcuts (`A-E` / `1-5`, `←`/`→`, `R`, `B`, `P`).
- **Original PDF Page Viewer (PDF.js)**: One-click **"View Original PDF Page"** on every question (and highlighted on all 230 diagram questions) rendering the exact page from `public/source-book.pdf` offline.
- **Real Online Examination Simulator**: Full-screen CBT mode with live countdown timer, 5-color Question Palette (Not Visited / Unanswered / Answered / Marked / Answered & Marked), configurable marking schemes (UPPSC LT Grade `+1/-0.33`, DSSSB `+1/-0.25`, UGC NET `+2/0`, GATE, Custom), zero answer reveals during test, auto-save, confirmation modal, and detailed chapterwise post-submission review.
- **Analytics & Smart Revision**: Recharts visualizations, automatic Weak Chapters detector, Daily Goal & Streak tracker, Weak Questions auto-maintenance, and full-text English/Hindi Search with Exam/Year/Shift filters.
- **Offline Persistence & Backup**: Powered by Dexie (IndexedDB). Export/restore user progress JSON and stage-wise question JSON imports anytime.
