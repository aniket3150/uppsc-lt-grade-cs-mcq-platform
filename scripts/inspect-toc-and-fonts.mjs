import fs from 'node:fs';
import path from 'node:path';
import * as pdfjsLib from 'pdfjs-dist/legacy/build/pdf.mjs';

const PDF_PATH = path.resolve('public/source-book.pdf');

async function run() {
  const buf = fs.readFileSync(PDF_PATH);

  // Extract BaseFont names from raw PDF buffer
  const rawStr = buf.toString('latin1');
  const fontMatches = new Set();
  const re = /\/BaseFont\s*\/([^\s\/\[\]<>()]+)/g;
  let m;
  while ((m = re.exec(rawStr)) !== null) {
    fontMatches.add(m[1]);
  }
  console.log('=== ALL BaseFonts in PDF ===');
  console.log([...fontMatches].sort().join('\n'));

  const data = new Uint8Array(buf);
  const doc = await pdfjsLib.getDocument({
    data,
    useSystemFonts: true,
    disableFontFace: true,
    verbosity: 0,
  }).promise;

  // Dump pages 2..8 sorted by y descending, x ascending
  for (let p = 2; p <= 8; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    const items = tc.items
      .filter((it) => 'str' in it && it.str.trim() !== '')
      .map((it) => ({
        str: it.str,
        x: Math.round(it.transform[4] * 10) / 10,
        y: Math.round(it.transform[5] * 10) / 10,
        h: Math.round(Math.abs(it.transform[3]) * 10) / 10,
        font: it.fontName,
      }));
    // Group into lines within y tolerance 3
    items.sort((a, b) => b.y - a.y || a.x - b.x);
    const lines = [];
    for (const it of items) {
      let line = lines.find((l) => Math.abs(l.y - it.y) <= 3.5);
      if (!line) {
        line = { y: it.y, items: [] };
        lines.push(line);
      }
      line.items.push(it);
    }
    console.log(`\n========== PAGE ${p} ==========`);
    for (const line of lines) {
      line.items.sort((a, b) => a.x - b.x);
      const text = line.items.map((i) => i.str).join(' ');
      console.log(`  [y=${line.y}] ${text}`);
    }
  }

  // Map fontName -> actual loaded font name on page 9 and 10
  for (const p of [9, 10, 77, 121]) {
    const page = await doc.getPage(p);
    await page.getOperatorList();
    const tc = await page.getTextContent();
    const fontIds = new Set(tc.items.map((i) => i.fontName).filter(Boolean));
    console.log(`\n=== Page ${p} Font Map ===`);
    for (const fid of fontIds) {
      let realName = '(unknown)';
      try {
        const fo = page.commonObjs.get(fid);
        if (fo && fo.name) realName = fo.name;
      } catch {}
      console.log(`  ${fid} => ${realName}`);
    }
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
