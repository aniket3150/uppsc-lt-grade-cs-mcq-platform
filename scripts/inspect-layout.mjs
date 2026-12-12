import fs from 'node:fs';

const samples = JSON.parse(fs.readFileSync('scripts/output/sample-pages.json', 'utf8'));
const scan = JSON.parse(fs.readFileSync('scripts/output/book-scan.json', 'utf8'));

// Print column X distribution on page 9 and 10
for (const p of ['9', '10', '77', '209']) {
  const items = samples[p];
  console.log(`\n=== PAGE ${p} LEFT COLUMN (x < 305, y > 60) ===`);
  const left = items.filter((i) => i.x < 305 && i.y > 60 && i.str !== '@apna_pdf');
  const right = items.filter((i) => i.x >= 305 && i.y > 60 && i.str !== '@apna_pdf');

  const groupLines = (arr) => {
    const sorted = [...arr].sort((a, b) => b.y - a.y || a.x - b.x);
    const lines = [];
    for (const it of sorted) {
      let l = lines.find((ln) => Math.abs(ln.y - it.y) <= 3.5);
      if (!l) {
        l = { y: it.y, items: [] };
        lines.push(l);
      }
      l.items.push(it);
    }
    return lines.map((l) => {
      l.items.sort((a, b) => a.x - b.x);
      return {
        y: l.y,
        minX: l.items[0].x,
        fonts: [...new Set(l.items.map((i) => i.font))],
        text: l.items.map((i) => i.str).join(' '),
      };
    });
  };

  for (const l of groupLines(left).slice(0, 45)) {
    const tag = l.fonts.some((f) => /Bold/.test(f)) ? 'B' : 'R';
    const hi = l.fonts.some((f) => /APS-DV/.test(f)) ? 'HI' : 'EN';
    console.log(`  [y=${l.y.toString().padStart(5)} x=${l.minX.toString().padStart(5)} ${tag}/${hi}] ${l.text}`);
  }
  console.log(`\n=== PAGE ${p} RIGHT COLUMN (x >= 305, y > 60) ===`);
  for (const l of groupLines(right).slice(0, 45)) {
    const tag = l.fonts.some((f) => /Bold/.test(f)) ? 'B' : 'R';
    const hi = l.fonts.some((f) => /APS-DV/.test(f)) ? 'HI' : 'EN';
    console.log(`  [y=${l.y.toString().padStart(5)} x=${l.minX.toString().padStart(5)} ${tag}/${hi}] ${l.text}`);
  }
}

console.log(`\n=== TOTAL SUBHEADINGS (h >= 13): ${scan.subheadings.length} ===`);
// Group subheadings by page + y
const shLines = [];
for (const s of scan.subheadings) {
  let l = shLines.find((x) => x.page === s.page && Math.abs(x.y - s.y) <= 5 && Math.abs(x.x - s.x) < 250);
  if (!l) {
    l = { page: s.page, y: s.y, x: s.x, h: s.h, parts: [] };
    shLines.push(l);
  }
  l.parts.push(s);
}
for (const l of shLines.slice(0, 120)) {
  l.parts.sort((a, b) => a.x - b.x);
  console.log(`  p.${l.page.toString().padStart(3)} [x=${l.x}, y=${l.y}, h=${l.h}] ${l.parts.map((p) => p.str).join(' ')}`);
}
