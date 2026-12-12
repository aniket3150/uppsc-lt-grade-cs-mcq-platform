import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  X,
  FileText,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

let cachedPdfDocPromise: Promise<pdfjsLib.PDFDocumentProxy> | null = null;

function getPdfDocument() {
  if (!cachedPdfDocPromise) {
    cachedPdfDocPromise = pdfjsLib.getDocument('/source-book.pdf').promise;
  }
  return cachedPdfDocPromise;
}

export const PdfViewerModal: React.FC = () => {
  const { pdfModalPage, closePdfPage } = useApp();
  const [currentPage, setCurrentPage] = useState<number>(pdfModalPage || 9);
  const [totalPages, setTotalPages] = useState<number>(624);
  const [scale, setScale] = useState<number>(1.35);
  const [rendering, setRendering] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [jumpInput, setJumpInput] = useState<string>(String(pdfModalPage || 9));
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);

  useEffect(() => {
    if (pdfModalPage !== null) {
      setCurrentPage(pdfModalPage);
      setJumpInput(String(pdfModalPage));
    }
  }, [pdfModalPage]);

  useEffect(() => {
    if (pdfModalPage === null) return;
    let cancelled = false;

    const renderPage = async () => {
      try {
        setRendering(true);
        setError(null);
        const doc = await getPdfDocument();
        if (cancelled) return;
        setTotalPages(doc.numPages);
        const safePage = Math.max(1, Math.min(doc.numPages, currentPage));
        const page = await doc.getPage(safePage);
        if (cancelled) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        if (renderTaskRef.current) {
          try {
            renderTaskRef.current.cancel();
          } catch {}
        }

        canvas.width = Math.floor(viewport.width * dpr);
        canvas.height = Math.floor(viewport.height * dpr);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const task = page.render({ canvasContext: ctx, viewport });
        renderTaskRef.current = task;
        await task.promise;
      } catch (err: unknown) {
        if (err && typeof err === 'object' && 'name' in err && (err as { name: string }).name === 'RenderingCancelledException') {
          return;
        }
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to render PDF page.');
        }
      } finally {
        if (!cancelled) setRendering(false);
      }
    };

    renderPage();
    return () => {
      cancelled = true;
    };
  }, [pdfModalPage, currentPage, scale]);

  useEffect(() => {
    if (pdfModalPage === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePdfPage();
      else if (e.key === 'ArrowLeft') setCurrentPage((p) => Math.max(1, p - 1));
      else if (e.key === 'ArrowRight') setCurrentPage((p) => Math.min(totalPages, p + 1));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pdfModalPage, totalPages, closePdfPage]);

  useEffect(() => {
    setJumpInput(String(currentPage));
  }, [currentPage]);

  if (pdfModalPage === null) return null;

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const num = parseInt(jumpInput, 10);
    if (!Number.isNaN(num) && num >= 1 && num <= totalPages) {
      setCurrentPage(num);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-2 sm:p-4"
      onClick={closePdfPage}
    >
      <div
        className="relative flex flex-col w-full max-w-5xl h-[92vh] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#0F1E3D] text-white border-b border-white/10">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-5 h-5 text-blue-400 shrink-0" />
            <div className="truncate">
              <p className="text-sm font-semibold truncate">Original Book PDF Page</p>
              <p className="text-xs text-slate-300 truncate">
                PDF Page {currentPage} of {totalPages} (Printed Page {currentPage})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage <= 1}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 transition"
              title="Previous page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <form onSubmit={handleJump} className="flex items-center gap-1">
              <input
                type="number"
                min={1}
                max={totalPages}
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                className="w-16 px-2 py-1 text-xs text-center rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <span className="text-xs text-slate-300">/ {totalPages}</span>
            </form>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage >= totalPages}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 transition"
              title="Next page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="w-px h-5 bg-white/20 mx-1 hidden sm:block" />

            <button
              onClick={() => setScale((s) => Math.max(0.7, Number((s - 0.2).toFixed(2))))}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
              title="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono w-11 text-center">{Math.round(scale * 100)}%</span>
            <button
              onClick={() => setScale((s) => Math.min(2.6, Number((s + 0.2).toFixed(2))))}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
              title="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setScale(1.35)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition"
              title="Reset zoom"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={closePdfPage}
              className="ml-2 p-1.5 rounded-lg bg-red-500/20 hover:bg-red-500/40 text-red-200 transition"
              title="Close viewer (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Canvas viewport */}
        <div className="flex-1 overflow-auto bg-slate-200 dark:bg-slate-950 p-4 flex justify-center items-start">
          {error ? (
            <div className="my-auto p-6 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm max-w-md text-center">
              <p className="font-semibold mb-1">Could not render PDF page</p>
              <p className="text-xs opacity-80">{error}</p>
            </div>
          ) : (
            <div className="relative shadow-xl rounded-lg overflow-hidden bg-white">
              {rendering && (
                <div className="absolute inset-0 z-10 flex items-center justify-center bg-white/60 backdrop-blur-[1px]">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0F1E3D] text-white text-xs font-medium shadow">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Rendering Page {currentPage}...
                  </div>
                </div>
              )}
              <canvas ref={canvasRef} className="block max-w-none" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
