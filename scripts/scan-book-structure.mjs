import fs from 'node:fs';
import path from 'node:path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const PDF_PATH = path.resolve('public/source-book.pdf');

async function scan() {
  const data = new Uint8Array(fs.readFileSync(PDF_PATH));
  const doc = await pdfjsLib.getDocument({
    data,
    useSystemFonts: true,
    disableFontFace: true,
    verbosity: 0,
  }).promise;

  const fontFamilies = new Map(); // normalized base font name -> count of items
  const hindiChars = new Set();
  const symbolChars = new Set();
  const pagesWithImages = [];
  const subheadings = [];
  const pageOffsets = [];
  let totalImageOps = 0;

  // Also dump full two-column structure of pages 9, 10, 77, 209, 325, 548 for parser design
  const sampleDumps = {};
  const sampleSet = new Set([9, 10, 11, 77, 121, 209, 325, 462, 548, 624]);

  for (let p = 9; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const opList = await page.getOperatorList();
    let imgOps = 0;
    for (const fn of opList.fnArray) {
      if (
        fn === pdfjsLib.OPS.paintImageXObject ||
        fn === pdfjsLib.OPS.paintInlineImageXObject ||
        fn === pdfjsLib.OPS.paintImageMaskXObject
      ) {
        imgOps++;
      }
    }
    if (imgOps > 0) {
      pagesWithImages.push({ page: p, count: imgOps });
      totalImageOps += imgOps;
    }

    const tc = await page.getTextContent();
    const fontNameCache = new Map();
    const getRealFont = (fid) => {
      if (!fid) return 'unknown';
      if (fontNameCache.has(fid)) return fontNameCache.get(fid);
      let name = fid;
      try {
        const fo = page.commonObjs.get(fid);
        if (fo && fo.name) {
          // Strip subset prefix like "LAIXYP+"
          name = fo.name.replace(/^[A-Z]{6}\+/, '');
        }
      } catch {}
      fontNameCache.set(fid, name);
      return name;
    };

    const pageItems = [];
    for (const it of tc.items) {
      if (!('str' in it) || !it.str) continue;
      const rf = getRealFont(it.fontName);
      fontFamilies.set(rf, (fontFamilies.get(rf) || 0) + 1);

      if (/APS-DV|DV-TT|Kruti|Chanakya|Shree|Walkman/i.test(rf)) {
        for (const ch of it.str) hindiChars.add(ch);
      }
      if (/Symbol|MTExtra|Wingdings|Math/i.test(rf)) {
        for (const ch of it.str) symbolChars.add(ch);
      }

      const x = Math.round(it.transform[4] * 10) / 10;
      const y = Math.round(it.transform[5] * 10) / 10;
      const h = Math.round(Math.abs(it.transform[3]) * 10) / 10;

      // Check footer printed page number (y < 60, x near 300)
      if (y < 60 && x > 260 && x < 350 && /^\d+$/.test(it.str.trim())) {
        const printed = parseInt(it.str.trim(), 10);
        if (printed !== p) {
          pageOffsets.push({ pdfPage: p, printedPage: printed });
        }
      }

      // Check large headings (h >= 13)
      if (h >= 13 && y > 65 && it.str.trim() !== '@apna_pdf') {
        subheadings.push({ page: p, x, y, h, font: rf, str: it.str.trim() });
      }

      if (sampleSet.has(p) && it.str.trim() !== '') {
        pageItems.push({ x, y, h, font: rf, str: it.str });
      }
    }

    if (sampleSet.has(p)) {
      sampleDumps[p] = pageItems;
    }

    if (p % 100 === 0) {
      console.log(`Scanned up to page ${p}/${doc.numPages}...`);
    }
  }

  console.log('\n=== FONT FAMILIES ACROSS PAGES 9..624 ===');
  const sortedFonts = [...fontFamilies.entries()].sort((a, b) => b[1] - a[1]);
  for (const [name, cnt] of sortedFonts) {
    console.log(`  ${cnt.toString().padStart(8)}  ${name}`);
  }

  console.log(`\nPages with images: ${pagesWithImages.length} (total image ops: ${totalImageOps})`);
  console.log(`Page number mismatches (pdfPage != printedPage): ${pageOffsets.length}`);
  if (pageOffsets.length > 0) console.log('  Sample mismatches:', pageOffsets.slice(0, 15));

  console.log(`\nUnique Hindi legacy chars (${hindiChars.size}):`);
  console.log([...hindiChars].sort().map((c) => `${c}(U+${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')})`).join(' '));

  console.log(`\nUnique Symbol font chars (${symbolChars.size}):`);
  console.log([...symbolChars].sort().map((c) => `${c}(U+${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')})`).join(' '));

  fs.writeFileSync('scripts/output/book-scan.json', JSON.stringify({
    numPages: doc.numPages,
    fonts: sortedFonts,
    pagesWithImages,
    pageOffsets,
    subheadings,
  }, null, 2), 'utf8');

  fs.writeFileSync('scripts/output/sample-pages.json', JSON.stringify(sampleDumps, null, 2), 'utf8');
  console.log('\nSaved scripts/output/book-scan.json and scripts/output/sample-pages.json');
}

scan().catch((e) => {
  console.error(e);
  process.exit(1);
});
