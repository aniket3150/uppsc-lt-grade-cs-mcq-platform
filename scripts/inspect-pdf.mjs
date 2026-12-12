import fs from 'node:fs';
import path from 'node:path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const PDF_PATH = path.resolve('public/source-book.pdf');

async function inspect() {
  const data = new Uint8Array(fs.readFileSync(PDF_PATH));
  const loadingTask = pdfjsLib.getDocument({
    data,
    useSystemFonts: true,
    disableFontFace: true,
    verbosity: 0,
  });
  const doc = await loadingTask.promise;
  console.log('Total PDF Pages:', doc.numPages);

  // Inspect pages 1 to 12 in full detail (TOC + start of Ch 1)
  const samplePages = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 77, 121, 209, 259, 325, 396, 548, 624];
  const report = {
    numPages: doc.numPages,
    pages: {},
  };

  for (const pageNum of samplePages) {
    if (pageNum > doc.numPages) continue;
    const page = await doc.getPage(pageNum);
    const viewport = page.getViewport({ scale: 1.0 });
    const textContent = await page.getTextContent({ includeMarkedContent: false });
    const opList = await page.getOperatorList();

    // Count image paint operations
    let imageOps = 0;
    for (const fn of opList.fnArray) {
      if (
        fn === pdfjsLib.OPS.paintImageXObject ||
        fn === pdfjsLib.OPS.paintInlineImageXObject ||
        fn === pdfjsLib.OPS.paintImageMaskXObject
      ) {
        imageOps++;
      }
    }

    // Collect fonts used
    const fonts = {};
    for (const [k, v] of Object.entries(textContent.styles || {})) {
      fonts[k] = v.fontFamily;
    }

    // Group items into lines for readable preview
    const items = textContent.items
      .filter((it) => 'str' in it && it.str.trim() !== '')
      .map((it) => ({
        str: it.str,
        x: Math.round(it.transform[4] * 10) / 10,
        y: Math.round(it.transform[5] * 10) / 10,
        w: Math.round(it.width * 10) / 10,
        h: Math.round(Math.abs(it.transform[3]) * 10) / 10,
        font: it.fontName,
      }));

    report.pages[pageNum] = {
      width: Math.round(viewport.width * 10) / 10,
      height: Math.round(viewport.height * 10) / 10,
      itemCount: items.length,
      imageOps,
      fonts,
      sampleItems: items.slice(0, 80),
    };
  }

  fs.mkdirSync('scripts/output', { recursive: true });
  fs.writeFileSync('scripts/output/inspect-sample.json', JSON.stringify(report, null, 2), 'utf8');

  // Also print a readable text dump of pages 1..10
  for (let p = 1; p <= 10; p++) {
    const info = report.pages[p];
    console.log(`\n========== PAGE ${p} (${info.width}x${info.height}, items=${info.itemCount}, imgs=${info.imageOps}) ==========`);
    console.log('Fonts:', JSON.stringify(info.fonts));
    // Split into left and right columns based on midpoint
    const mid = info.width / 2;
    const left = info.sampleItems.filter((i) => i.x < mid - 10);
    const right = info.sampleItems.filter((i) => i.x >= mid - 10);
    console.log('--- FIRST 35 ITEMS (ALL) ---');
    for (const it of info.sampleItems.slice(0, 35)) {
      console.log(`  [x=${it.x}, y=${it.y}, h=${it.h}, f=${it.font}] ${it.str}`);
    }
  }
}

inspect().catch((err) => {
  console.error(err);
  process.exit(1);
});
