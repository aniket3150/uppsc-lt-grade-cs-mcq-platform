import fs from 'node:fs';
import path from 'node:path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const PDF_PATH = path.resolve('public/source-book.pdf');

async function dumpPages(pages) {
  const doc = await pdfjsLib.getDocument({
    data: new Uint8Array(fs.readFileSync(PDF_PATH)),
    useSystemFonts: true,
    disableFontFace: true,
    verbosity: 0,
  }).promise;

  for (const p of pages) {
    const page = await doc.getPage(p);
    await page.getOperatorList();
    const tc = await page.getTextContent();
    const fontCache = new Map();
    const getFont = (fid) => {
      if (!fid) return '';
      if (fontCache.has(fid)) return fontCache.get(fid);
      let n = fid;
      try {
        const fo = page.commonObjs.get(fid);
        if (fo?.name) n = fo.name.replace(/^[A-Z]{6}\+/, '');
      } catch {}
      fontCache.set(fid, n);
      return n;
    };

    const items = tc.items
      .filter((i) => 'str' in i && i.str.trim() && i.transform[5] > 60 && i.str.trim() !== '@apna_pdf')
      .map((i) => ({
        col: i.transform[4] < 304 ? 0 : 1,
        x: Math.round(i.transform[4]),
        y: Math.round(i.transform[5]),
        font: getFont(i.fontName),
        str: i.str,
      }));

    const lines = [];
    for (const it of items) {
      let l = lines.find((x) => x.col === it.col && Math.abs(x.y - it.y) <= 3.5);
      if (!l) {
        l = { col: it.col, y: it.y, items: [] };
        lines.push(l);
      }
      l.items.push(it);
    }
    lines.sort((a, b) => a.col - b.col || b.y - a.y);

    console.log(`\n================ PAGE ${p} ================`);
    for (const l of lines) {
      l.items.sort((a, b) => a.x - b.x);
      const fonts = [...new Set(l.items.map((i) => i.font))];
      const txt = l.items.map((i) => i.str).join(' ');
      const tag = fonts.some((f) => /APS-DV/.test(f)) ? 'HI' : 'EN';
      console.log(`c${l.col} x=${String(l.items[0].x).padStart(3)} y=${String(l.y).padStart(3)} [${tag}] ${txt}`);
    }
  }
}

// Inspect:
// p.12 (Ch01 Q24 घटाक्ा कि्ाधि), p.17 (Ch01 Q50 UGC NET), p.49 (Ch01 Q238), p.64 (Ch01 gap 310->312),
// p.83 (Ch02 Q35 क्ांâप्यूटर), p.241 (Ch05 gap 19->21), p.330 (Ch07 dup 38), p.427 (Ch08 gap 191->193),
// p.484 (Ch09 dup 131), p.510 (Ch10 gap 70->72), p.535 (Ch12 Q8)
dumpPages([12, 17, 64, 83, 241, 330, 427, 484, 510, 535]).catch(console.error);
