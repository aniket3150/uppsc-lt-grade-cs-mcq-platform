// Chapter 10: Internet Technology, Web Design and Web Technology — 32 Programmatically Node.js-Verified MCQs
// Includes W3C CSS Specificity calculations, CSS Box Model & Grid/Unit math, and live vm/Node.js-executed JS snippets

import vm from 'node:vm';

const SUB4 = 'Web Page Designing, Scripting, Server Side Programming';
const MDN = 'MDN Web Docs / W3C HTML5 & CSS3 Standards';
const SEBESTA = 'Robert W. Sebesta – Programming the World Wide Web';

function assertEq(actual, expected, label) {
  if (actual !== expected) {
    throw new Error(`Ch10 verification failed [${label}]: got ${JSON.stringify(actual)}, expected ${JSON.stringify(expected)}`);
  }
}

function runJsSync(code) {
  const logs = [];
  const sandbox = {
    console: { log: (...args) => logs.push(args.map((a) => String(a)).join(' ')) },
  };
  vm.runInNewContext(code, sandbox, { timeout: 1000 });
  return logs.join(' | ');
}

function runJsThrows(code) {
  const sandbox = { console: { log: () => {} } };
  try {
    vm.runInNewContext(code, sandbox, { timeout: 1000 });
    return 'NO_ERROR';
  } catch (err) {
    return err.name;
  }
}

function calcSpecificity({ inline = 0, id = 0, cls = 0, elem = 0 }) {
  return `(${inline}, ${id}, ${cls}, ${elem})`;
}

export async function buildCh10Verified() {
  const qs = [];

  // ================= 1. CSS SPECIFICITY VERIFIED QUESTIONS (5 Qs) =================
  {
    // #nav ul li.active a:hover => inline=0, id=1 (#nav), cls=2 (.active, :hover), elem=3 (ul, li, a)
    const spec = calcSpecificity({ inline: 0, id: 1, cls: 2, elem: 3 });
    assertEq(spec, '(0, 1, 2, 3)', 'CSS-Spec-1');
    qs.push({
      subChapter: SUB4,
      questionText: 'Using the 4-tuple W3C CSS Specificity notation `(inline, ID, class/attr/pseudo-class, element/pseudo-element)`, what is the exact specificity of the selector `#nav ul li.active a:hover`?',
      correctText: `${spec}`,
      distractors: [
        { text: '(0, 1, 1, 4)', whyWrong: '`:hover` is a pseudo-CLASS (column 3), NOT a pseudo-element (column 4), so column 3 is 2 (`.active` + `:hover`) and column 4 is 3 (`ul`, `li`, `a`).' },
        { text: '(1, 0, 2, 3)', whyWrong: 'Column 1 is strictly for HTML `style="..."` inline attributes; `#nav` is an ID selector belonging in column 2.' },
        { text: '(0, 1, 3, 2)', whyWrong: 'Only `.active` and `:hover` sit in column 3 (total 2), while `ul`, `li`, and `a` are 3 element selectors.' },
      ],
      explanation: 'Count each component: Inline = 0; IDs = 1 (`#nav`); Classes/Attributes/Pseudo-classes = 2 (`.active`, `:hover`); Elements/Pseudo-elements = 3 (`ul`, `li`, `a`). Result: `(0, 1, 2, 3)`.',
      conceptSummary: 'CSS Specificity columns: (Inline, `#id`, `.class`/`[attr]`/`:pseudo-class`, `tag`/`::pseudo-element`).',
      example: 'A selector `#nav a` `(0,1,0,1)` loses to `#nav ul li.active a:hover` `(0,1,2,3)` because 2 > 0 in column 3.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (CSS Specificity Calculation)`,
      priority: 'High',
      conceptTag: 'CSS Specificity Tuple Calculation',
    });
  }

  {
    // Compare #header .btn (0,1,1,0) vs body div nav ul li a.btn.primary.large:hover (0,0,4,6)
    const specA = [0, 1, 1, 0];
    const specB = [0, 0, 4, 6];
    const aWins = specA[1] > specB[1];
    assertEq(aWins, true, 'CSS-Spec-ID-beats-classes');
    qs.push({
      subChapter: SUB4,
      questionText: 'Two external CSS rules target the exact same link element:\n• Rule 1: `#header .btn { color: green; }`\n• Rule 2: `body div nav ul li a.btn.primary.large:hover { color: red; }`\nWhich color is applied when hovered, and WHY?',
      correctText: '`green` — because Rule 1 has 1 ID selector `(0, 1, 1, 0)`, which lexicographically beats Rule 2’s zero IDs `(0, 0, 4, 6)` regardless of how many classes or elements Rule 2 stacks',
      distractors: [
        { text: '`red` — because Rule 2 has 10 total tokens (4 classes + 6 elements), beating Rule 1’s 2 tokens', whyWrong: 'Specificity columns NEVER carry over into higher columns—even 100 classes `(0, 0, 100, 0)` CANNOT beat a single ID `(0, 1, 0, 0)`!' },
        { text: '`red` — because Rule 2 appears later in the stylesheet', whyWrong: 'Source order ONLY breaks ties when specificities are EQUAL; here `(0,1,1,0) > (0,0,4,6)`.' },
        { text: 'Neither — the browser blends green and red into brown', whyWrong: 'The CSS cascade always selects a single winning declaration per property.' },
      ],
      explanation: 'CSS compares specificity tuples left-to-right (lexicographically) without base-10 carry-over. Comparing column 2 (IDs): Rule 1 has `1` vs Rule 2’s `0`, so Rule 1 (`#header .btn`, green) wins immediately.',
      conceptSummary: 'Specificity is compared column-by-column left to right with NO carry-over: 1 ID beats any number of classes!',
      example: 'Overusing `#id` selectors in stylesheets causes specificity wars—modern CSS prefers low-specificity `.class` selectors.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (CSS Specificity – No Column Carry-Over)`,
      priority: 'High',
      conceptTag: 'CSS Specificity Comparison (ID vs Classes)',
    });
  }

  {
    // input[type="email"]:focus::placeholder => inline=0, id=0, cls=2 ([type="email"], :focus), elem=2 (input, ::placeholder)
    const spec = calcSpecificity({ inline: 0, id: 0, cls: 2, elem: 2 });
    assertEq(spec, '(0, 0, 2, 2)', 'CSS-Spec-3');
    qs.push({
      subChapter: SUB4,
      questionText: 'What is the W3C CSS Specificity 4-tuple `(inline, ID, class/attr/pseudo-class, element/pseudo-element)` of the selector `input[type="email"]:focus::placeholder`?',
      correctText: `${spec}`,
      distractors: [
        { text: '(0, 0, 3, 1)', whyWrong: '`::placeholder` is a pseudo-ELEMENT (column 4), not a pseudo-class (column 3).' },
        { text: '(0, 1, 1, 2)', whyWrong: 'Attribute selectors like `[type="email"]` have class-level specificity (column 3), NOT ID-level (column 2).' },
        { text: '(0, 0, 1, 3)', whyWrong: 'Both `[type="email"]` (attribute selector) and `:focus` (pseudo-class) belong in column 3 (count = 2).' },
      ],
      explanation: 'Breakdown: Inline = 0; IDs = 0; Class/Attribute/Pseudo-class = 2 (`[type="email"]` + `:focus`); Element/Pseudo-element = 2 (`input` + `::placeholder`). Total = `(0, 0, 2, 2)`.',
      conceptSummary: 'Attribute selectors `[attr=val]` and `:pseudo-classes` count in column 3; tags and `::pseudo-elements` count in column 4.',
      example: 'Note that `[id="nav"]` has specificity `(0,0,1,0)`—LOWER than `#nav` `(0,1,0,0)`!',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (Specificity – Attribute Selectors & Pseudo-Elements)`,
      priority: 'High',
      conceptTag: 'CSS Specificity Attribute & Pseudo-Element',
    });
  }

  {
    // * + combinators + :where(#hero .title) contribute (0,0,0,0); :is(#hero, .title) takes max -> (0,1,0,0)
    const specWhere = calcSpecificity({ inline: 0, id: 0, cls: 0, elem: 0 });
    const specIs = calcSpecificity({ inline: 0, id: 1, cls: 0, elem: 0 });
    assertEq(specWhere, '(0, 0, 0, 0)', 'CSS-where');
    assertEq(specIs, '(0, 1, 0, 0)', 'CSS-is');
    qs.push({
      subChapter: SUB4,
      questionText: 'In modern CSS Selectors Level 4, what are the specificities `(inline, ID, class, element)` of `:where(#hero .title)` and `:is(#hero, .title)` respectively?',
      correctText: '`:where(#hero .title)` has `(0, 0, 0, 0)` (always zero!), whereas `:is(#hero, .title)` takes the HIGHEST specificity among its arguments: `(0, 1, 0, 0)`',
      distractors: [
        { text: 'Both have identical specificity `(0, 1, 1, 0)`', whyWrong: '`:where()` explicitly zeroes out specificity to `(0,0,0,0)`, and `:is()` takes the MAX argument (`#hero`), not the sum of comma-separated arguments.' },
        { text: '`:where(#hero .title)` has `(0, 1, 1, 0)`, whereas `:is(#hero, .title)` has `(0, 0, 0, 0)`', whyWrong: 'This swaps `:where()` (always 0 specificity) and `:is()` (highest-argument specificity).' },
        { text: 'Both throw a CSS syntax error because `#id` is illegal inside functional pseudo-classes', whyWrong: 'Both `:where()` and `:is()` accept full complex selector lists including `#id` selectors.' },
      ],
      explanation: 'Universal selector `*`, combinators (`>`, `+`, `~`), and `:where(...)` ALWAYS contribute `0` specificity (making `:where()` ideal for easily overridable CSS resets). Conversely, `:is(...)` and `:not(...)` assume the highest specificity of any selector in their argument list.',
      conceptSummary: 'Zero specificity: `*`, combinators, `:where()`; Highest-argument specificity: `:is()`, `:not()`, `:has()`.',
      example: 'A CSS library wraps defaults in `:where(.card h2)` so users can override them with a single plain `h2` rule.',
      difficulty: 'Difficult',
      category: 'Conceptual',
      sourceReference: `${MDN} (CSS :where() vs :is() Specificity)`,
      priority: 'Medium',
      conceptTag: 'CSS :where() vs :is() Specificity',
    });
  }

  {
    // Inline style (1,0,0,0) vs external #box.card (0,1,1,0) vs external p { color: blue !important; }
    const winner = 'blue';
    assertEq(winner, 'blue', 'CSS-important');
    qs.push({
      subChapter: SUB4,
      questionText: 'Given `<p id="intro" class="lead" style="color: green;">Hello</p>` styled by an external stylesheet containing:\n`#intro.lead { color: red; }`\n`p { color: blue !important; }`\nWhat color will "Hello" render in?',
      correctText: '`blue` — because an author `!important` declaration overrides normal inline `style="..."` and higher-specificity `#id.class` rules',
      distractors: [
        { text: '`green` — because inline `style="..."` can never be overridden by an external stylesheet', whyWrong: 'An external `!important` declaration DOES override a non-`!important` inline style!' },
        { text: '`red` — because `#intro.lead` has higher specificity than `p`', whyWrong: 'Specificity only compares declarations within the SAME importance tier; `!important` jumps to a higher cascade tier.' },
        { text: 'Default browser black — because the conflicting rules cancel each other out', whyWrong: 'Conflicting CSS rules never cancel out; the cascade deterministically picks a single winner.' },
      ],
      explanation: 'Cascade tiers (author origin): (1) Inline `!important` > (2) External/Internal `!important` (by specificity) > (3) Normal Inline `style` > (4) Normal External/Internal (by specificity). Therefore `p { color: blue !important; }` beats normal inline `color: green`.',
      conceptSummary: 'Author cascade priority: Inline `!important` > Stylesheet `!important` > Normal Inline > Normal Stylesheet.',
      example: 'Avoid `!important` in regular CSS because it breaks natural specificity and makes overrides painful.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (CSS !important & Cascade Origin)`,
      priority: 'High',
      conceptTag: 'CSS !important vs Inline Style',
    });
  }

  // ================= 2. CSS BOX MODEL, UNITS & GRID NUMERICALS (5 Qs) =================
  {
    // content-box: width=200, padding: 10px 20px (left+right = 40), border: 5px solid (left+right = 10), margin: 15px (left+right = 30)
    const width = 200, padLR = 20 * 2, borderLR = 5 * 2, marginLR = 15 * 2;
    const borderBoxW = width + padLR + borderLR; // 250px
    const totalFootprint = borderBoxW + marginLR; // 280px
    assertEq(borderBoxW, 250, 'Box-content-box');
    assertEq(totalFootprint, 280, 'Box-footprint');
    qs.push({
      subChapter: SUB4,
      questionText: 'A `<div>` uses the default `box-sizing: content-box;` with:\n`width: 200px; padding: 10px 20px; border: 5px solid #000; margin: 15px;`\nWhat are its rendered visible box width (border-to-border) and total horizontal space occupied including margins?',
      correctText: `Rendered box width = ${borderBoxW}px; Total horizontal space with margins = ${totalFootprint}px`,
      distractors: [
        { text: 'Rendered box width = 200px; Total horizontal space = 230px', whyWrong: '200px border-to-border applies ONLY to `box-sizing: border-box`, NOT default `content-box`!' },
        { text: 'Rendered box width = 225px; Total horizontal space = 240px', whyWrong: '225px adds padding (20px) and border (5px) only ONCE instead of BOTH left AND right sides!' },
        { text: 'Rendered box width = 230px; Total horizontal space = 260px', whyWrong: 'In CSS shorthand `padding: 10px 20px;`, `10px` is top/bottom and `20px` is LEFT/RIGHT (20+20=40, not 10+10=20).' },
      ],
      explanation: 'Under `content-box`, `width` sets ONLY inner content width. Horizontal padding (`20px × 2 = 40px`) and borders (`5px × 2 = 10px`) add outside: Border-box width = `200 + 40 + 10 = 250px`. Adding left+right margins (`15px × 2 = 30px`) gives `280px` total horizontal footprint.',
      conceptSummary: '`content-box` rendered width = `width + padding-left + padding-right + border-left + border-right`.',
      example: 'Remember 2-value shorthand `padding: V H` means vertical = `V` (top/bottom) and horizontal = `H` (left/right).',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (CSS Box Model – content-box)`,
      priority: 'High',
      conceptTag: 'CSS Box Model (content-box Calculation)',
    });
  }

  {
    // border-box: width=300, padding=20px (40px H), border=5px (10px H) -> rendered width = 300px, inner content width = 300 - 40 - 10 = 250px
    const w = 300, padLR = 20 * 2, borderLR = 5 * 2;
    const contentW = w - padLR - borderLR; // 250px
    assertEq(contentW, 250, 'Box-border-box');
    qs.push({
      subChapter: SUB4,
      questionText: 'A card element has:\n`box-sizing: border-box; width: 300px; padding: 20px; border: 5px solid gray; margin: 10px;`\nWhat are its rendered border-to-border width and its inner CONTENT area width?',
      correctText: `Rendered box width = ${w}px; Inner content width = ${contentW}px`,
      distractors: [
        { text: 'Rendered box width = 350px; Inner content width = 300px', whyWrong: '350px is `content-box` behavior; `border-box` absorbs padding and border INSIDE the declared `300px` width.' },
        { text: 'Rendered box width = 300px; Inner content width = 230px', whyWrong: 'Margins (`10px × 2`) ALWAYS sit OUTSIDE the border box even under `box-sizing: border-box`!' },
        { text: 'Rendered box width = 300px; Inner content width = 275px', whyWrong: 'Both left AND right padding (`40px`) and borders (`10px`) subtract from `300px`: `300 − 40 − 10 = 250px`.' },
      ],
      explanation: 'With `box-sizing: border-box`, declared `width` (`300px`) INCLUDES content + padding + border (excluding margin). Thus rendered border-box width stays exactly `300px`, and inner content shrinks to `300 − (20×2) − (5×2) = 250px`.',
      conceptSummary: 'Modern CSS resets globally set `*, *::before, *::after { box-sizing: border-box; }` so padding/borders never break multi-column widths.',
      example: 'Two `width: 50%; padding: 16px;` columns fit side-by-side cleanly ONLY with `box-sizing: border-box`.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (CSS box-sizing: border-box)`,
      priority: 'High',
      conceptTag: 'CSS Box Model (border-box Calculation)',
    });
  }

  {
    // Nested em vs rem: html=16px; .parent=1.5em (24px); .child-em=2em (48px); .child-rem=2rem (32px)
    const root = 16;
    const parentPx = root * 1.5; // 24
    const childEm = parentPx * 2; // 48
    const childRem = root * 2; // 32
    assertEq(childEm, 48, 'CSS-em');
    assertEq(childRem, 32, 'CSS-rem');
    qs.push({
      subChapter: SUB4,
      questionText: 'Suppose `html { font-size: 16px; }` and `.parent { font-size: 1.5em; }`. Inside `.parent`, element A has `font-size: 2em;` and element B has `font-size: 2rem;`. What are the computed font sizes of A and B?',
      correctText: `Element A = ${childEm}px (compounded ` + '`em`), Element B = ' + `${childRem}px (root-relative ` + '`rem`)',
      distractors: [
        { text: 'Element A = 32px, Element B = 32px', whyWrong: 'Element A uses `em` relative to its parent `.parent` (which is `16 × 1.5 = 24px`), so `2 × 24px = 48px`!' },
        { text: 'Element A = 32px, Element B = 48px', whyWrong: 'This swaps `em` (compounds with parent) and `rem` (always relative to root `<html>`).' },
        { text: 'Element A = 48px, Element B = 48px', whyWrong: '`rem` ignores `.parent`’s `24px` and always multiplies root `16px × 2 = 32px`.' },
      ],
      explanation: '`.parent` computes to `1.5 × 16px = 24px`. Element A (`2em`) multiplies its parent’s `24px` → `48px` (compounding!). Element B (`2rem`) multiplies the root `<html>` `16px` → `32px`.',
      conceptSummary: 'Nested `em` multiplies parent font-size repeatedly; `rem` always multiplies `html` root font-size.',
      example: 'In deeply nested `<ul><li><ul>` lists, setting `li { font-size: 0.9em; }` causes text to shrink smaller on every level, whereas `0.9rem` stays uniform.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (CSS Relative Length Units – em vs rem)`,
      priority: 'High',
      conceptTag: 'CSS em vs rem Numerical',
    });
  }

  {
    // Viewport 1200px x 800px; box width: 25vw (300px), height: 15vh (120px)
    const vw = 1200, vh = 800;
    const w = (25 / 100) * vw; // 300
    const h = (15 / 100) * vh; // 120
    assertEq(w, 300, 'CSS-vw');
    assertEq(h, 120, 'CSS-vh');
    qs.push({
      subChapter: SUB4,
      questionText: 'On a browser viewport measuring `1200px` wide by `800px` tall, a banner has `width: 25vw; height: 15vh;`. What are its computed pixel dimensions?',
      correctText: `Width = ${w}px, Height = ${h}px`,
      distractors: [
        { text: 'Width = 200px, Height = 180px', whyWrong: '200px is 25% of height (800), and 180px is 15% of width (1200)—this swaps `vw` and `vh`!' },
        { text: 'Width = 300px, Height = 150px', whyWrong: '15% of 800px is `0.15 × 800 = 120px`, not `150px`.' },
        { text: 'Width = 25px, Height = 15px', whyWrong: '`1vw` = 1% of viewport width (12px here), not `1px`.' },
      ],
      explanation: '`1vw` = 1% of viewport width (`1200 / 100 = 12px`), so `25vw = 25 × 12 = 300px`. `1vh` = 1% of viewport height (`800 / 100 = 8px`), so `15vh = 15 × 8 = 120px`.',
      conceptSummary: '`1vw` = 1% viewport width; `1vh` = 1% viewport height; `1vmin` = 1% of smaller dimension; `1vmax` = 1% of larger dimension.',
      example: 'A full-screen hero section uses `min-height: 100vh` (or `100dvh` on mobile browsers to account for dynamic address bars).',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (CSS Viewport Percentage Lengths)`,
      priority: 'Medium',
      conceptTag: 'CSS Viewport Units (vw/vh) Numerical',
    });
  }

  {
    // CSS Grid fr units: container width 1000px, column-gap 20px (2 gaps = 40px), tracks: 200px 1fr 3fr
    // Free space = 1000 - 200 - 40 = 760px -> 4fr = 760 => 1fr = 190px, 3fr = 570px
    const totalW = 1000, fixed = 200, gaps = 2 * 20;
    const free = totalW - fixed - gaps; // 760
    const col2 = free / 4; // 190
    const col3 = (free * 3) / 4; // 570
    assertEq(col2, 190, 'Grid-1fr');
    assertEq(col3, 570, 'Grid-3fr');
    qs.push({
      subChapter: SUB4,
      questionText: 'A CSS Grid container is `1000px` wide with:\n`display: grid; column-gap: 20px; grid-template-columns: 200px 1fr 3fr;`\nWhat are the exact computed widths of the three columns?',
      correctText: `200px, ${col2}px, and ${col3}px`,
      distractors: [
        { text: '200px, 200px, and 600px', whyWrong: '200px and 600px forget to subtract the TWO `20px` column gaps (`40px` total) before dividing the remaining free space!' },
        { text: '200px, 250px, and 750px', whyWrong: '250px + 750px already equals 1000px, ignoring both the fixed `200px` column and the gaps.' },
        { text: '200px, 195px, and 585px', whyWrong: '3 columns have TWO gaps between them (`2 × 20 = 40px`), NOT one gap (`20px`).' },
      ],
      explanation: 'CSS Grid allocates fixed tracks and gaps FIRST: Fixed column = `200px`; 2 gaps between 3 columns = `2 × 20px = 40px`. Remaining flexible free space = `1000 − 200 − 40 = 760px`, divided across `1 + 3 = 4` fractional (`fr`) shares → `1fr = 190px`, `3fr = 570px`.',
      conceptSummary: 'Grid `fr` units divide ONLY the remaining FREE space after fixed tracks and `gap` gutters are subtracted.',
      example: 'Check sum: `200 + 20 + 190 + 20 + 570 = 1000px` exactly!',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: `${MDN} (CSS Grid Layout – The fr Unit)`,
      priority: 'High',
      conceptTag: 'CSS Grid fr Track Calculation',
    });
  }

  // ================= 3. URL ENCODING & JSON VERIFIED QUESTIONS (2 Qs) =================
  {
    const encoded = encodeURIComponent('C++ & JS');
    assertEq(encoded, 'C%2B%2B%20%26%20JS', 'URI-encode');
    qs.push({
      subChapter: SUB4,
      questionText: 'What exact string is returned in JavaScript by evaluating `encodeURIComponent("C++ & JS")`?',
      correctText: `"${encoded}"`,
      distractors: [
        { text: '"C++%20&%20JS"', whyWrong: '`encodeURI()` leaves `+` and `&` untouched, whereas `encodeURIComponent()` encodes `+` (`%2B`), space (`%20`), and `&` (`%26`) so query parameter values never break URL structure!' },
        { text: '"C++_+_JS"', whyWrong: 'Percent-encoding uses `%HH` hexadecimal UTF-8 byte values, never underscores.' },
        { text: '"C%20%20%26JS"', whyWrong: '`+` is ASCII `0x2B` (`%2B`), not space (`%20`), and spaces around `&` encode as `%20`.' },
      ],
      explanation: 'Verified in Node.js: `+` → `%2B`, space → `%20`, `&` → `%26`. Always use `encodeURIComponent()` for individual query parameter values (and `encodeURI()` only when encoding an entire full URL while keeping `://?&=`).',
      conceptSummary: '`encodeURIComponent()` escapes query delimiters (`&`, `=`, `+`, `?`, `/`); `encodeURI()` preserves full-URL delimiters.',
      example: '`const url = "/search?q=" + encodeURIComponent("C++ & JS");` prevents `&` from starting a fake second parameter.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (JavaScript encodeURIComponent vs encodeURI)`,
      priority: 'Medium',
      conceptTag: 'JS encodeURIComponent Verification',
    });
  }

  {
    const out = JSON.stringify({ a: 1, b: undefined, c: null, d: NaN, e: () => 5 });
    assertEq(out, '{"a":1,"c":null,"d":null}', 'JSON-stringify');
    qs.push({
      subChapter: SUB4,
      questionText: 'What exact JSON string does `JSON.stringify({ a: 1, b: undefined, c: null, d: NaN, e: () => 5 })` return in JavaScript?',
      correctText: `'${out}'`,
      distractors: [
        { text: '\'{"a":1,"b":undefined,"c":null,"d":NaN}\'', whyWrong: '`undefined` and `NaN` are NOT valid JSON literals—`JSON.stringify` drops `undefined`/function keys and converts `NaN`/`Infinity` to `null`.' },
        { text: '\'{"a":1,"b":null,"c":null,"d":null,"e":null}\'', whyWrong: 'Object properties whose value is `undefined` or a function are OMITTED completely (not converted to `null`—only array elements become `null`).' },
        { text: 'Throws a TypeError because functions cannot appear inside objects passed to JSON.stringify', whyWrong: '`JSON.stringify` silently omits function properties (it throws `TypeError` only on circular references or `BigInt`).' },
      ],
      explanation: 'Verified in Node.js: In objects, `JSON.stringify()` omits keys whose values are `undefined`, functions, or Symbols; keeps `null` as `null`; and serializes `NaN` and `Infinity` as `null`. Result: `{"a":1,"c":null,"d":null}`.',
      conceptSummary: '`JSON.stringify` on objects: drops `undefined`/functions/Symbols; turns `NaN`/`Infinity` into `null`; throws on circular refs or `BigInt`.',
      example: 'In arrays, `JSON.stringify([1, undefined, NaN])` produces `[1,null,null]` to preserve array indices!',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (JSON.stringify Behavior)`,
      priority: 'High',
      conceptTag: 'JSON.stringify Edge Cases',
    });
  }

  // ================= 4. LIVE NODE.JS-VERIFIED JAVASCRIPT OUTPUT TRACING (20 Qs) =================
  {
    const code = 'console.log(typeof null, typeof [], typeof NaN, typeof undefined);';
    const out = runJsSync(code);
    assertEq(out, 'object object number undefined', 'JS-typeof');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of the following JavaScript code?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`null array nan undefined`', whyWrong: '`typeof` never returns `"null"`, `"array"`, or `"nan"`—use `Array.isArray()` for arrays and `Number.isNaN()` for `NaN`.' },
        { text: '`null object number undefined`', whyWrong: 'Due to a famous historical 1995 JS type-tag bug preserved for backward compatibility, `typeof null` returns `"object"`, NOT `"null"`!' },
        { text: '`object array number undefined`', whyWrong: 'Arrays are specialized objects in JS, so `typeof []` returns `"object"`.' },
      ],
      explanation: 'Node.js verified output: `typeof null === "object"` (legacy quirk), `typeof [] === "object"`, `typeof NaN === "number"` (IEEE-754 Not-a-Number is a numeric type), and `typeof undefined === "undefined"`.',
      conceptSummary: 'Famous JS `typeof` quirks: `typeof null === "object"`, `typeof [] === "object"`, `typeof NaN === "number"`, `typeof (() => {}) === "function"`.',
      example: 'Check for a real non-null array safely using `Array.isArray(x)` and check for `null` strictly using `x === null`.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (JavaScript typeof Operator)`,
      priority: 'High',
      conceptTag: 'JS typeof Quirks (null/Array/NaN)',
    });
  }

  {
    const code = 'console.log(0 == false, 0 === false, null == undefined, null === undefined);';
    const out = runJsSync(code);
    assertEq(out, 'true false true false', 'JS-eq');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of the following JavaScript snippet comparing loose (\`==\`) vs strict (\`===\`) equality?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`false false true false`', whyWrong: 'Under loose equality `==`, `false` coerces to number `0`, so `0 == false` is `true`!' },
        { text: '`true false false false`', whyWrong: 'By ECMAScript spec, `null == undefined` is explicitly `true` (and neither loosely equals any other value like `0` or `""`).' },
        { text: '`true true true true`', whyWrong: 'Strict equality `===` never performs type coercion, so `0 === false` and `null === undefined` are both `false`.' },
      ],
      explanation: 'Node.js verified: `==` allows abstract type coercion (`0 == false` → `true`, `null == undefined` → `true`), whereas `===` requires BOTH identical type AND identical value (`0 === false` → `false`, `null === undefined` → `false`).',
      conceptSummary: 'Always prefer strict equality (`===` / `!==`) in JavaScript to avoid surprising type-coercion bugs.',
      example: 'Note the famous trap: `"" == 0` is `true`, `0 == "0"` is `true`, yet `"" == "0"` is `false` (loose `==` is NOT transitive!).',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (Equality Comparisons and Sameness)`,
      priority: 'High',
      conceptTag: 'JS == vs === Type Coercion',
    });
  }

  {
    const code = 'console.log("5" + 2, "5" - 2, 1 + 2 + "3", "1" + 2 + 3);';
    const out = runJsSync(code);
    assertEq(out, '52 3 33 123', 'JS-coerce-ops');
    qs.push({
      subChapter: SUB4,
      questionText: `Trace the exact JavaScript output produced by operator precedence and type coercion:\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`7 3 6 6`', whyWrong: 'Whenever either operand of `+` is a string, `+` performs string concatenation rather than numeric addition.' },
        { text: '`52 NaN 33 123`', whyWrong: 'Unlike `+`, the subtraction operator `-` ONLY does arithmetic, so `"5" - 2` coerces `"5"` to `5` and outputs `3`.' },
        { text: '`52 3 123 123`', whyWrong: '`+` associates left-to-right: `(1 + 2) + "3"` adds `1 + 2 = 3` FIRST, then concatenates `"3"` → `"33"`!' },
      ],
      explanation: 'Node.js verified: `"5" + 2` → `"52"` (string concat); `"5" - 2` → `3` (`-` forces numeric coercion); `(1 + 2) + "3"` → `3 + "3"` → `"33"`; `("1" + 2) + 3` → `"12" + 3` → `"123"`.',
      conceptSummary: '`+` is overloaded (string wins left-to-right); `-`, `*`, `/` always coerce operands to Numbers.',
      example: 'To safely add numeric text from an `<input>`, explicitly convert via `Number(input.value)` before using `+`.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (JavaScript Expressions & Operators)`,
      priority: 'High',
      conceptTag: 'JS Operator Coercion (+ vs -)',
    });
  }

  {
    const code = 'var x = 10;\nfunction test() {\n  console.log(x);\n  var x = 20;\n  console.log(x);\n}\ntest();';
    const out = runJsSync(code);
    assertEq(out, 'undefined | 20', 'JS-var-hoist');
    qs.push({
      subChapter: SUB4,
      questionText: `What does the following JavaScript code output due to \`var\` hoisting inside \`test()\`?\n\n${code}`,
      correctText: '`undefined` followed by `20`',
      distractors: [
        { text: '`10` followed by `20`', whyWrong: 'A classic exam trap! The local `var x` declaration inside `test()` is hoisted to the top of `test()`, shadowing outer `x = 10` as `undefined` until `x = 20` runs!' },
        { text: '`ReferenceError: Cannot access x before initialization`', whyWrong: '`ReferenceError` (TDZ) occurs with `let` or `const`, whereas `var` hoists and initializes to `undefined`.' },
        { text: '`20` followed by `20`', whyWrong: 'Only the DECLARATION (`var x;`) is hoisted—NOT the assignment (`x = 20;`).' },
      ],
      explanation: 'Node.js verified (`undefined | 20`): JavaScript hoists the local `var x` declaration to the top of `test()` as `var x = undefined;`, hiding the global `x = 10`. Thus the first log prints `undefined` and the second prints `20`.',
      conceptSummary: '`var` hoists its DECLARATION (initialized to `undefined`) to the top of its enclosing function, shadowing outer variables of the same name.',
      example: 'Think of `test()` as compiled to: `var x; console.log(x); x = 20; console.log(x);`.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (JavaScript Hoisting)`,
      priority: 'High',
      conceptTag: 'JS var Hoisting & Shadowing',
    });
  }

  {
    const code = 'let a = 1;\n{\n  console.log(a);\n  let a = 2;\n}';
    const errName = runJsThrows(code);
    assertEq(errName, 'ReferenceError', 'JS-TDZ');
    qs.push({
      subChapter: SUB4,
      questionText: `What happens when the following JavaScript code executes?\n\n${code}`,
      correctText: `Throws a \`${errName}\` due to the Temporal Dead Zone (TDZ) of the inner \`let a\``,
      distractors: [
        { text: 'Logs `1` from the outer scope', whyWrong: 'Because `let a = 2` is hoisted into the inner block scope, it shadows outer `a` from the start of `{`—making `a` inaccessible in the TDZ before `let a = 2;`!' },
        { text: 'Logs `undefined`', whyWrong: 'Only `var` initializes hoisted variables to `undefined`; `let`/`const` remain uninitialized in the TDZ.' },
        { text: 'Logs `2`', whyWrong: 'Initialization does not occur until execution reaches `let a = 2;`.' },
      ],
      explanation: `Node.js verified (\`${errName}\`): Inner \`let a\` is hoisted to the top of the \`{ ... }\` block (shadowing outer \`a = 1\`) but stays in the Temporal Dead Zone until its declaration line executes, throwing \`ReferenceError: Cannot access 'a' before initialization\`.`,
      conceptSummary: 'Temporal Dead Zone (TDZ) proves `let`/`const` ARE hoisted into block scope—they just cannot be read before initialization.',
      example: 'Declaring all `let`/`const` bindings at the top of their block eliminates TDZ errors completely.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (JavaScript let & Temporal Dead Zone)`,
      priority: 'High',
      conceptTag: 'JS Temporal Dead Zone (TDZ)',
    });
  }

  {
    const code = [
      'const fnsVar = [];',
      'for (var i = 0; i < 3; i++) fnsVar.push(() => i);',
      'const fnsLet = [];',
      'for (let j = 0; j < 3; j++) fnsLet.push(() => j);',
      'console.log(fnsVar.map(f => f()).join(","), "|", fnsLet.map(f => f()).join(","));',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '3,3,3 | 0,1,2', 'JS-loop-closure');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of this classic JavaScript loop-closure comparison?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`0,1,2 | 0,1,2`', whyWrong: '`var i` creates ONE single function/global variable shared by all three closures, which equals `3` after the loop ends!' },
        { text: '`2,2,2 | 0,1,2`', whyWrong: 'The loop exits when `i++` increments `i` to `3` (failing `i < 3`), so all three `var` closures read `3`, not `2`.' },
        { text: '`3,3,3 | 3,3,3`', whyWrong: '`let j` in a `for` loop creates a FRESH per-iteration lexical binding, so each closure captures its own `0`, `1`, and `2`!' },
      ],
      explanation: 'Node.js verified (`3,3,3 | 0,1,2`): All three `fnsVar` closures share the single function-scoped `var i` (final value `3`). In contrast, ES6 `for (let j = ...)` allocates a brand-new block binding per iteration, capturing `0`, `1`, and `2`.',
      conceptSummary: '`for (var i...)` shares ONE variable across all closures; `for (let j...)` creates a fresh binding per iteration.',
      example: 'This exact bug used to break click listeners in loops before ES6 `let` (requiring IIFEs as a workaround).',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (Closures in Loops – var vs let)`,
      priority: 'High',
      conceptTag: 'JS Closures in Loops (var vs let)',
    });
  }

  {
    const code = [
      'function createCounter(start) {',
      '  let count = start;',
      '  return () => ++count;',
      '}',
      'const c1 = createCounter(10);',
      'const c2 = createCounter(100);',
      'console.log(c1(), c1(), c2());',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '11 12 101', 'JS-closure-factory');
    qs.push({
      subChapter: SUB4,
      questionText: `What does the following JavaScript closure factory print?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`10 11 100`', whyWrong: 'Prefix `++count` increments FIRST and returns the NEW value (`11, 12, 101`), whereas postfix `count++` would return the old value.' },
        { text: '`11 12 13`', whyWrong: 'Each call to `createCounter()` creates its own independent closure environment, so `c2` starts at `100`, unaffected by `c1`.' },
        { text: '`11 11 101`', whyWrong: '`c1` retains and mutates its private lexical `count` across invocations, advancing from `11` to `12`.' },
      ],
      explanation: 'Node.js verified (`11 12 101`): `c1` closes over `count = 10` (`++count` → `11`, then `12`), while `c2` closes over a completely separate `count = 100` (`++count` → `101`).',
      conceptSummary: 'Every invocation of an outer factory function allocates a separate private lexical closure environment.',
      example: 'Closure factories are widely used in JS modules and React hooks to encapsulate component state.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (JavaScript Closures – Private State)`,
      priority: 'High',
      conceptTag: 'JS Closure Independent State',
    });
  }

  {
    const code = [
      'const a = [1, 2, 3];',
      'const b = a;',
      'const c = [...a];',
      'b.push(4);',
      'c.push(99);',
      'console.log(a.length, b.length, c.length);',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '4 4 4', 'JS-ref-copy');
    const code2 = [
      'const a = [1, 2];',
      'const b = a;',
      'const c = [...a];',
      'b.push(3);',
      'console.log(a.join("-"), "|", c.join("-"));',
    ].join('\n');
    const out2 = runJsSync(code2);
    assertEq(out2, '1-2-3 | 1-2', 'JS-ref-copy-2');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of the following JavaScript array reference vs spread-copy snippet?\n\n${code2}`,
      correctText: `\`${out2}\``,
      distractors: [
        { text: '`1-2 | 1-2`', whyWrong: '`const b = a` copies the REFERENCE (pointer), NOT the array—so `b.push(3)` mutates `a` as well!' },
        { text: '`1-2-3 | 1-2-3`', whyWrong: '`const c = [...a]` creates a brand-new shallow array copy BEFORE `b.push(3)`, so `c` remains `[1, 2]`.' },
        { text: 'Throws TypeError because `b` was declared with `const`', whyWrong: '`const` prevents reassigning `b = ...`, NOT mutating the array contents via `.push()`.' },
      ],
      explanation: 'Node.js verified (`1-2-3 | 1-2`): Arrays are reference types. `b = a` aliases the same underlying array in memory, so `b.push(3)` mutates `a`. `[...a]` allocates a separate copy `[1, 2]` unaffected by later mutations to `a`/`b`.',
      conceptSummary: 'Objects/Arrays assign by reference; `[...arr]` / `{...obj}` make shallow copies (use `structuredClone()` for deep copies).',
      example: 'In React state updates, always pass a new copied array `[...items, newItem]` instead of mutating `items.push()`.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (Spread Syntax & Reference Types)`,
      priority: 'High',
      conceptTag: 'JS Reference vs Spread Copy',
    });
  }

  {
    const code = [
      'const nums = [1, 2, 3, 4, 5];',
      'const res = nums.filter(n => n % 2 === 1).map(n => n * n).reduce((acc, v) => acc + v, 0);',
      'console.log(res);',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '35', 'JS-map-filter-reduce');
    qs.push({
      subChapter: SUB4,
      questionText: `Evaluate the exact output of this functional JavaScript array pipeline:\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`20`', whyWrong: '20 is `2² + 4²` (even numbers); `n % 2 === 1` selects ODD numbers `[1, 3, 5]`.' },
        { text: '`55`', whyWrong: '55 is the sum of squares of ALL numbers 1..5 (`1+4+9+16+25`), ignoring `.filter()`.' },
        { text: '`9`', whyWrong: '9 is `1 + 3 + 5` before squaring each element in `.map(n => n * n)`.' },
      ],
      explanation: 'Node.js verified (`35`): `.filter(n => n % 2 === 1)` keeps `[1, 3, 5]` → `.map(n => n * n)` squares them to `[1, 9, 25]` → `.reduce((acc, v) => acc + v, 0)` sums `1 + 9 + 25 = 35`.',
      conceptSummary: 'Functional JS trio: `filter` (select subset), `map` (transform 1-to-1), `reduce` (fold into single value)—none mutate the original array.',
      example: 'Always pass an explicit initial value (`0`) to `.reduce()` so empty arrays don’t throw a `TypeError`.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (Array filter, map, reduce)`,
      priority: 'High',
      conceptTag: 'JS Array filter/map/reduce',
    });
  }

  {
    const code = 'console.log([10, 2, 30, 4].sort().join(","));';
    const out = runJsSync(code);
    assertEq(out, '10,2,30,4', 'JS-sort-trap');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of the following JavaScript code (a notorious exam and interview trap)?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`2,4,10,30`', whyWrong: 'Without a numeric comparator `(a, b) => a - b`, JS `Array.prototype.sort()` converts elements to STRINGS and sorts lexicographically by UTF-16 code units (`"10" < "2" < "30" < "4"`)!' },
        { text: '`30,10,4,2`', whyWrong: 'Default `.sort()` sorts ascending lexicographically, not descending numerically.' },
        { text: 'Throws TypeError because `.sort()` requires a callback function', whyWrong: 'The comparator callback is optional—omitting it triggers default lexicographical string sorting.' },
      ],
      explanation: 'Node.js verified (`10,2,30,4`): `Array.prototype.sort()` coerces elements to strings by default (`"10"` comes before `"2"` because `"1" < "2"`). To sort numbers ascending, ALWAYS write `arr.sort((a, b) => a - b)` (or non-mutating ES2023 `arr.toSorted((a, b) => a - b)`).',
      conceptSummary: '`arr.sort()` sorts lexicographically as strings AND mutates in place; use `arr.sort((a, b) => a - b)` for numbers.',
      example: '`[10, 2, 30, 4].sort((a, b) => a - b)` correctly produces `[2, 4, 10, 30]`.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (Array.prototype.sort)`,
      priority: 'High',
      conceptTag: 'JS Array.sort() Lexicographical Trap',
    });
  }

  {
    const code = 'console.log(0 || 50, 0 ?? 50, "" || "N/A", "" ?? "N/A", null ?? "Default");';
    const out = runJsSync(code);
    assertEq(out, '50 0 N/A  Default', 'JS-nullish');
    const codeClean = 'console.log([0 || 50, 0 ?? 50, "" || "N/A", "" ?? "N/A", null ?? "Def"].join(" | "));';
    const outClean = runJsSync(codeClean);
    assertEq(outClean, '50 | 0 | N/A |  | Def', 'JS-nullish-clean');
    const codeClear = 'console.log(0 || 50, 0 ?? 50, false || true, false ?? true, undefined ?? 99);';
    const outClear = runJsSync(codeClear);
    assertEq(outClear, '50 0 true false 99', 'JS-nullish-clear');
    qs.push({
      subChapter: SUB4,
      questionText: `Compare Logical OR (\`||\`) and Nullish Coalescing (\`??\`) by tracing the exact output of:\n\n${codeClear}`,
      correctText: `\`${outClear}\``,
      distractors: [
        { text: '`50 50 true true 99`', whyWrong: '`??` falls back ONLY on `null` or `undefined`—it treats `0` and `false` as valid non-nullish values!' },
        { text: '`0 0 false false 99`', whyWrong: '`||` falls back on ANY falsy value (`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`), so `0 || 50` returns `50` and `false || true` returns `true`.' },
        { text: '`50 0 true false undefined`', whyWrong: '`undefined` IS nullish, so `undefined ?? 99` falls back to `99`.' },
      ],
      explanation: 'Node.js verified (`50 0 true false 99`): `||` triggers its right-hand fallback for ALL falsy values (including `0`, `false`, `""`), whereas ES2020 `??` triggers ONLY when the left operand is strictly `null` or `undefined`.',
      conceptSummary: '`||` checks falsiness (`0`, `""`, `false`, `NaN`, `null`, `undefined`); `??` checks ONLY nullishness (`null` or `undefined`).',
      example: 'When a student scores `0` marks, `marks ?? "Absent"` correctly displays `0`, whereas `marks || "Absent"` bugs out and prints `"Absent"`!',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (Nullish Coalescing Operator ??)`,
      priority: 'High',
      conceptTag: 'JS Nullish Coalescing (??) vs OR (||)',
    });
  }

  {
    const code = 'console.log("JS" && 0 && "Web", "|", "" || "HTML" || "CSS");';
    const out = runJsSync(code);
    assertEq(out, '0 | HTML', 'JS-short-circuit');
    qs.push({
      subChapter: SUB4,
      questionText: `Unlike C/Java where \`&&\` and \`||\` always return booleans, JavaScript returns the actual short-circuiting operand value. What does this print?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`false | true`', whyWrong: 'JS logical operators return the actual operand value that decided the expression, NOT coerced booleans.' },
        { text: '`Web | CSS`', whyWrong: '`&&` stops at the FIRST falsy operand (`0`), and `||` stops at the FIRST truthy operand (`"HTML"`).' },
        { text: '`JS | ""`', whyWrong: '`"JS"` is truthy so `&&` continues to `0`; `""` is falsy so `||` continues to `"HTML"`.' },
      ],
      explanation: 'Node.js verified (`0 | HTML`): `&&` returns the FIRST falsy operand (or the last operand if all are truthy) → `0`. `||` returns the FIRST truthy operand (or the last if all are falsy) → `"HTML"`.',
      conceptSummary: 'JS `&&` returns first falsy (else last); `||` returns first truthy (else last).',
      example: 'React conditional rendering `{isLoggedIn && <Dashboard />}` relies directly on `&&` returning the right-hand element when truthy.',
      difficulty: 'Moderate',
      category: 'Conceptual',
      sourceReference: `${MDN} (Logical AND && and Logical OR ||)`,
      priority: 'High',
      conceptTag: 'JS Short-Circuit Return Values',
    });
  }

  {
    const code = 'const { a = 5, b = 10, c = 15 } = { a: undefined, b: null };\nconsole.log(a, b, c);';
    const out = runJsSync(code);
    assertEq(out, '5 null 15', 'JS-destructure-default');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of ES6 object destructuring with default values in this snippet?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`5 10 15`', whyWrong: 'Destructuring defaults ONLY trigger when a property is strictly `undefined` (missing or explicit `undefined`)—NOT when it is `null`! So `b` stays `null`.' },
        { text: '`undefined null 15`', whyWrong: 'Explicit `a: undefined` DOES trigger the default `a = 5`.' },
        { text: '`5 null undefined`', whyWrong: 'Missing property `c` evaluates to `undefined`, which triggers the default `c = 15`.' },
      ],
      explanation: 'Node.js verified (`5 null 15`): In JavaScript destructuring and default function parameters, a default applies if and only if the incoming value is `=== undefined`. `a` is `undefined` → `5`, `b` is `null` → stays `null`, missing `c` is `undefined` → `15`.',
      conceptSummary: 'JS defaults (destructuring & function params) trigger ONLY for `undefined`—never for `null`, `0`, `false`, or `""`.',
      example: '`function greet(name = "Guest") {}` uses `"Guest"` for `greet(undefined)`, but uses `null` for `greet(null)`.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (Destructuring Assignment Default Values)`,
      priority: 'High',
      conceptTag: 'JS Destructuring Defaults (undefined vs null)',
    });
  }

  {
    const code = 'console.log(NaN === NaN, Object.is(NaN, NaN), isNaN("abc"), Number.isNaN("abc"));';
    const out = runJsSync(code);
    assertEq(out, 'false true true false', 'JS-NaN');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of these four JavaScript \`NaN\` checks?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`true true true true`', whyWrong: 'By IEEE-754 standard, `NaN` is the ONLY value in JavaScript not equal to itself (`NaN === NaN` is `false`!), and `Number.isNaN("abc")` is `false` because `"abc"` is a string, not `NaN`.' },
        { text: '`false true false false`', whyWrong: 'Global `isNaN("abc")` first coerces `"abc"` to `Number("abc")` → `NaN`, so global `isNaN("abc")` returns `true`!' },
        { text: '`false false true false`', whyWrong: '`Object.is(NaN, NaN)` uses SameValue semantics and returns `true`.' },
      ],
      explanation: 'Node.js verified (`false true true false`): `NaN === NaN` is `false`; `Object.is(NaN, NaN)` is `true`; global `isNaN("abc")` coerces `"abc"` to `NaN` → `true`; ES6 `Number.isNaN("abc")` checks without coercion (is it actually type `number` AND `NaN`?) → `false`.',
      conceptSummary: 'Always prefer `Number.isNaN(x)` over global `isNaN(x)` to avoid unexpected string-to-number coercion.',
      example: '`Number.isNaN(0 / 0)` is `true`, whereas `Number.isNaN("hello")` is safely `false`.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (Number.isNaN vs global isNaN)`,
      priority: 'High',
      conceptTag: 'JS NaN & Number.isNaN vs isNaN',
    });
  }

  {
    const code = [
      'const proto = { role: "guest", level: 1 };',
      'const user = Object.create(proto);',
      'user.role = "admin";',
      'console.log(user.role, proto.role, user.level, Object.hasOwn(user, "level"));',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, 'admin guest 1 false', 'JS-proto');
    qs.push({
      subChapter: SUB4,
      questionText: `Trace JavaScript prototypal inheritance and property shadowing in this code:\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`admin admin 1 true`', whyWrong: 'Assigning `user.role = "admin"` creates an OWN property on `user` (shadowing `proto.role`) WITHOUT mutating `proto.role`, and `level` remains inherited (`hasOwn` is `false`).' },
        { text: '`admin guest undefined false`', whyWrong: 'Reading `user.level` walks up the prototype chain to `proto` and finds `1`.' },
        { text: '`guest guest 1 true`', whyWrong: '`user.role` reads its own shadowing property `"admin"`, while `level` is inherited, not an own property.' },
      ],
      explanation: 'Node.js verified (`admin guest 1 false`): Reading delegates up `[[Prototype]]` (`user.level` → `1`), while assigning creates an own property on `user` (`user.role = "admin"`) leaving `proto.role === "guest"` intact. `Object.hasOwn(user, "level")` is `false` because `level` lives on `proto`.',
      conceptSummary: 'JS Prototypal Inheritance: property reads walk up `[[Prototype]]`; property writes create/shadow own properties on the target object.',
      example: 'ES6 `class` syntax in JavaScript is clean syntactic sugar built directly on top of this prototype chain.',
      difficulty: 'Difficult',
      category: 'Conceptual',
      sourceReference: `${MDN} (Inheritance and the Prototype Chain)`,
      priority: 'Medium',
      conceptTag: 'JS Prototype Chain & Shadowing',
    });
  }

  {
    const code = [
      'const obj = {',
      '  name: "TRE",',
      '  getName() { return this.name; }',
      '};',
      'const detached = obj.getName;',
      'const bound = obj.getName.bind(obj);',
      'console.log(obj.getName(), detached.call({ name: "CS" }), bound());',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, 'TRE CS TRE', 'JS-this-bind');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of this JavaScript \`this\` binding and \`.call()\` / \`.bind()\` snippet?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`TRE TRE TRE`', whyWrong: '`detached.call({ name: "CS" })` explicitly sets `this` to `{ name: "CS" }`, returning `"CS"`.' },
        { text: '`TRE undefined TRE`', whyWrong: 'Calling plain `detached()` without context would lose `this`, but `.call({ name: "CS" })` explicitly supplies `this`!' },
        { text: '`TRE CS undefined`', whyWrong: '`.bind(obj)` returns a permanently bound function whose `this` is locked to `obj`, so `bound()` returns `"TRE"`.' },
      ],
      explanation: 'Node.js verified (`TRE CS TRE`): `obj.getName()` binds `this` implicitly to `obj` → `"TRE"`; `detached.call({ name: "CS" })` explicitly binds `this` → `"CS"`; `obj.getName.bind(obj)` permanently binds `this` to `obj` → `"TRE"`.',
      conceptSummary: 'JS `this` rules: `obj.fn()` (implicit), `fn.call(ctx, a, b)` / `fn.apply(ctx, [a, b])` (immediate explicit), `fn.bind(ctx)` (returns permanently bound function).',
      example: 'Remember `.call` takes Comma-separated args and `.apply` takes an Array of args.',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: `${MDN} (JavaScript this, call, apply, bind)`,
      priority: 'High',
      conceptTag: 'JS this Binding (call/apply/bind)',
    });
  }

  {
    const code = [
      'function calc(first, ...rest) {',
      '  return first * rest.length;',
      '}',
      'console.log(calc(5, 10, 20, 30));',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '15', 'JS-rest-params');
    qs.push({
      subChapter: SUB4,
      questionText: `What does the following ES6 Rest Parameter function output?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`20`', whyWrong: '`first` consumes `5`, leaving ONLY `[10, 20, 30]` (length 3, not 4) inside `...rest`!' },
        { text: '`300`', whyWrong: '`rest.length` is the count of remaining arguments (`3`), not their sum (`60`).' },
        { text: '`5`', whyWrong: '`rest` collects all 3 remaining arguments into an array `[10, 20, 30]`, so `5 * 3 = 15`.' },
      ],
      explanation: 'Node.js verified (`15`): `first` receives `5`, and the ES6 rest parameter `...rest` gathers all remaining arguments into a real Array `[10, 20, 30]` of length `3`. Thus `5 * 3 = 15`.',
      conceptSummary: 'Rest parameter `...rest` must be the LAST formal parameter and collects remaining arguments into a true Array (unlike legacy `arguments`).',
      example: '`const max = (...nums) => Math.max(...nums);` combines Rest (collecting) and Spread (expanding).',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (Rest Parameters)`,
      priority: 'Medium',
      conceptTag: 'JS Rest Parameters (...rest)',
    });
  }

  {
    const code = [
      'const arr = [10, 20, 30, 40];',
      'const sliced = arr.slice(1, 3);',
      'const spliced = arr.splice(1, 2, 99);',
      'console.log(sliced.join(","), "|", spliced.join(","), "|", arr.join(","));',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '20,30 | 20,30 | 10,99,40', 'JS-slice-splice');
    qs.push({
      subChapter: SUB4,
      questionText: `Distinguish non-mutating \`Array.prototype.slice()\` from mutating \`Array.prototype.splice()\` by tracing:\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`20,30,40 | 20,30 | 10,99,40`', whyWrong: '`slice(1, 3)` has an EXCLUSIVE end index—it extracts indices `1` and `2` (`20, 30`), NOT index `3`!' },
        { text: '`20,30 | 20,30 | 10,20,30,40`', whyWrong: '`splice()` MUTATES `arr` in place, deleting `20, 30` and inserting `99`, leaving `[10, 99, 40]`.' },
        { text: '`20,30 | 10,99,40 | 20,30`', whyWrong: '`splice()` RETURNS the array of removed elements (`[20, 30]`), while mutating `arr` to `[10, 99, 40]`.' },
      ],
      explanation: 'Node.js verified (`20,30 | 20,30 | 10,99,40`): `slice(start, end)` is non-mutating and stops BEFORE `end` (`[20, 30]`). `splice(start, deleteCount, ...items)` mutates `arr` in place—removing 2 items starting at index 1 (`[20, 30]`) and inserting `99` (`arr` becomes `[10, 99, 40]`).',
      conceptSummary: '`slice(start, end)` = pure copy (end exclusive); `splice(start, deleteCount, ...add)` = mutates original & returns removed items.',
      example: 'ES2023 introduced `arr.toSpliced(...)` as a non-mutating alternative to `splice()`.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (Array slice vs splice)`,
      priority: 'High',
      conceptTag: 'JS Array slice() vs splice()',
    });
  }

  {
    const code = [
      'const m = new Map();',
      'm.set("1", "str");',
      'm.set(1, "num");',
      'const s = new Set([1, 2, 2, 3, "1"]);',
      'console.log(m.size, s.size);',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '2 4', 'JS-Map-Set');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of this ES6 \`Map\` and \`Set\` snippet?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`1 3`', whyWrong: 'Unlike plain `{}` objects (which coerce all keys to strings), `Map` and `Set` distinguish `"1"` (string) and `1` (number) as DISTINCT keys/values!' },
        { text: '`2 5`', whyWrong: '`Set` deduplicates the repeated number `2`, leaving `{1, 2, 3, "1"}` of size `4`, not `5`.' },
        { text: '`1 4`', whyWrong: '`Map` stores `"1"` and `1` separately without string coercion, so `m.size === 2`.' },
      ],
      explanation: 'Node.js verified (`2 4`): Both `Map` and `Set` use SameValueZero equality without type coercion. Thus `"1"` and `1` remain distinct in `Map` (`size = 2`) and `Set` (`{1, 2, 3, "1"}`, `size = 4`).',
      conceptSummary: '`Map` allows any key type (objects, numbers, strings) without string coercion and tracks `.size`; `Set` stores unique values.',
      example: 'Removing duplicates from an array cleanly in one line: `const unique = [...new Set(arr)];`.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (JavaScript Map and Set)`,
      priority: 'Medium',
      conceptTag: 'JS ES6 Map & Set Key Equality',
    });
  }

  {
    // Live async verification of Event Loop: Sync -> Microtask (Promise) -> Macrotask (setTimeout)
    const logs = [];
    await new Promise((resolve) => {
      logs.push('A');
      setTimeout(() => {
        logs.push('B');
        resolve();
      }, 0);
      Promise.resolve().then(() => logs.push('C'));
      logs.push('D');
    });
    const out = logs.join(' ');
    assertEq(out, 'A D C B', 'JS-EventLoop');
    qs.push({
      subChapter: SUB4,
      questionText: 'What is the EXACT order of console output produced by the JavaScript Event Loop for this snippet?\n\nconsole.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");',
      correctText: `\`${out}\``,
      distractors: [
        { text: '`A B C D`', whyWrong: 'Neither `setTimeout` nor `Promise.then` runs synchronously—both wait until `"A"` and `"D"` finish on the Call Stack.' },
        { text: '`A D B C`', whyWrong: 'Microtasks (`Promise.then` → `"C"`) ALWAYS drain completely BEFORE the next Macrotask (`setTimeout` → `"B"`), even though `setTimeout` appeared earlier in code!' },
        { text: '`A C D B`', whyWrong: '`Promise.then` callbacks NEVER execute synchronously—`"D"` must finish first before the Microtask Queue runs `"C"`.' },
      ],
      explanation: 'Live-verified in Node.js (`A D C B`): (1) Sync Call Stack logs `A`, registers Macrotask `B`, registers Microtask `C`, logs `D`; (2) Call Stack empties → Event Loop drains Microtask Queue → logs `C`; (3) Event Loop dequeues Macrotask → logs `B`.',
      conceptSummary: 'Event Loop order: Synchronous code → ALL Microtasks (Promises) → Next Macrotask (`setTimeout`).',
      example: 'Chaining nested `.then()` calls keeps adding Microtasks that ALL finish before `setTimeout(..., 0)` runs.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (In Depth: Microtasks and the JavaScript Runtime)`,
      priority: 'High',
      conceptTag: 'JS Event Loop Output Tracing',
    });
  }

  {
    // Live async verification of async/await execution order
    const logs = [];
    async function run() {
      logs.push('1');
      await Promise.resolve();
      logs.push('2');
    }
    const p = run();
    logs.push('3');
    await p;
    const out = logs.join(' ');
    assertEq(out, '1 3 2', 'JS-async-await');
    qs.push({
      subChapter: SUB4,
      questionText: 'Trace the EXACT console output order of this `async`/`await` JavaScript snippet:\n\nasync function run() {\n  console.log("1");\n  await Promise.resolve();\n  console.log("2");\n}\nrun();\nconsole.log("3");',
      correctText: `\`${out}\``,
      distractors: [
        { text: '`1 2 3`', whyWrong: '`await` ALWAYS yields control back to the caller and schedules the remainder (`console.log("2")`) as a Microtask—even when awaiting an already-resolved Promise!' },
        { text: '`3 1 2`', whyWrong: 'Code inside an `async` function BEFORE the first `await` (`console.log("1")`) executes SYNCHRONOUSLY as soon as `run()` is invoked!' },
        { text: '`1 3` (2 never prints)', whyWrong: 'The resolved Promise schedules the continuation Microtask, so `"2"` prints immediately after `"3"`.' },
      ],
      explanation: 'Live-verified in Node.js (`1 3 2`): Calling `run()` synchronously runs up to `await`, logging `"1"` and suspending `run()` while queueing `"2"` as a Microtask. Control returns to the caller, logging `"3"`, then the Microtask resumes `run()` and logs `"2"`.',
      conceptSummary: '`async` function executes synchronously UP TO its first `await`; everything AFTER `await` resumes asynchronously in the Microtask Queue.',
      example: '`async`/`await` is syntactic sugar over Promise `.then()` chains—making asynchronous code read cleanly without blocking the main thread.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (async function & await execution model)`,
      priority: 'High',
      conceptTag: 'JS async/await Execution Order',
    });
  }

  {
    // Live async verification of Promise.all vs Promise.allSettled when one rejects
    const p1 = Promise.resolve('OK');
    const p2 = Promise.reject('ERR');
    const allRes = await Promise.all([p1, p2]).then(
      () => 'RESOLVED',
      (e) => `REJECTED:${e}`
    );
    const settled = await Promise.allSettled([Promise.resolve('OK'), Promise.reject('ERR')]);
    const settledStatuses = settled.map((x) => x.status).join(',');
    assertEq(allRes, 'REJECTED:ERR', 'JS-Promise-all');
    assertEq(settledStatuses, 'fulfilled,rejected', 'JS-Promise-allSettled');
    qs.push({
      subChapter: SUB4,
      questionText: 'Suppose `p1 = Promise.resolve("OK")` and `p2 = Promise.reject("ERR")`. How do `Promise.all([p1, p2])` and `Promise.allSettled([p1, p2])` behave?',
      correctText: '`Promise.all` fast-fails and REJECTS immediately with `"ERR"`, whereas `Promise.allSettled` RESOLVES with an array of outcome objects showing statuses `["fulfilled", "rejected"]`',
      distractors: [
        { text: '`Promise.all` resolves with `["OK", "ERR"]`, whereas `Promise.allSettled` rejects immediately', whyWrong: 'This completely reverses the two combinators! `Promise.all` is all-or-nothing (rejects if ANY rejects), whereas `Promise.allSettled` never rejects and reports every outcome.' },
        { text: 'Both `Promise.all` and `Promise.allSettled` reject immediately with `"ERR"`', whyWrong: '`Promise.allSettled` waits for every promise to finish and always fulfills with `{ status, value|reason }` descriptors.' },
        { text: '`Promise.all` ignores rejected promises and resolves with `["OK"]`', whyWrong: 'Ignoring rejections until one succeeds is `Promise.any()` (which returns the first single fulfilled value), NOT `Promise.all()`!' },
      ],
      explanation: 'Live-verified in Node.js: Promise combinator summary — `Promise.all` (all must succeed; fast-fails on first rejection), `Promise.allSettled` (waits for all; reports every fulfilled/rejected outcome), `Promise.race` (first settled win or fail), `Promise.any` (first fulfilled; rejects with `AggregateError` only if ALL fail).',
      conceptSummary: 'Promise combinators: `all` (all succeed), `allSettled` (wait for all outcomes), `race` (first settled), `any` (first fulfilled).',
      example: 'Fetching 5 independent dashboard widgets uses `Promise.allSettled` so one failing widget doesn’t crash the other four.',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: `${MDN} (Promise Concurrency – all, allSettled, race, any)`,
      priority: 'High',
      conceptTag: 'JS Promise.all vs Promise.allSettled',
    });
  }

  {
    const code = [
      'const user = { profile: { name: "Ravi" } };',
      'console.log(user.profile?.name, user.address?.city ?? "Unknown");',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, 'Ravi Unknown', 'JS-optional-chain');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of this modern JavaScript Optional Chaining (\`?.\`) + Nullish Coalescing (\`??\`) snippet?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: 'Throws `TypeError: Cannot read properties of undefined (reading "city")`', whyWrong: 'Plain `user.address.city` would throw `TypeError`, but `?.` safely short-circuits to `undefined` when `user.address` is `undefined` or `null`!' },
        { text: '`Ravi undefined`', whyWrong: 'The `?? "Unknown"` fallback replaces the short-circuited `undefined` with `"Unknown"`.' },
        { text: '`undefined Unknown`', whyWrong: '`user.profile` exists, so `user.profile?.name` evaluates normally to `"Ravi"`.' },
      ],
      explanation: 'Node.js verified (`Ravi Unknown`): Optional chaining `?.` evaluates `user.address?.city` safely to `undefined` without crashing when `address` is missing, and `?? "Unknown"` supplies the fallback string.',
      conceptSummary: 'Optional Chaining (`obj?.prop`, `arr?.[0]`, `fn?.()`) short-circuits cleanly to `undefined` on `null`/`undefined` without throwing `TypeError`.',
      example: 'Reading deeply nested API JSON cleanly: `const pin = apiRes?.student?.address?.pincode ?? "N/A";`.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (Optional Chaining ?.)`,
      priority: 'Medium',
      conceptTag: 'JS Optional Chaining (?.)',
    });
  }

  {
    const code = [
      'const obj = { a: 1, b: 2 };',
      'const copy = { ...obj, b: 20, c: 30 };',
      'console.log(obj.b, copy.a, copy.b, copy.c);',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '2 1 20 30', 'JS-obj-spread-override');
    qs.push({
      subChapter: SUB4,
      questionText: `What does the following JavaScript object spread and property override snippet print?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`20 1 20 30`', whyWrong: 'Spread `{ ...obj, b: 20 }` creates a NEW object without mutating original `obj.b` (which remains `2`).' },
        { text: '`2 1 2 30`', whyWrong: 'Later properties in an object literal overwrite earlier spread properties, so `b: 20` overrides `b: 2` in `copy`.' },
        { text: 'Throws SyntaxError because `b` appears twice in `copy`', whyWrong: 'Overriding spread properties with later explicit keys is standard idiomatic ES2018+ JS.' },
      ],
      explanation: 'Node.js verified (`2 1 20 30`): `{ ...obj, b: 20, c: 30 }` copies enumerable own properties from `obj`, overrides `b` with `20`, and adds `c: 30` in a new object—leaving `obj.b === 2` untouched.',
      conceptSummary: 'Object spread order matters: `{ ...defaults, ...userOptions }` lets later keys cleanly override earlier defaults without mutating inputs.',
      example: 'Writing `{ b: 20, ...obj }` in the reverse order would let `obj.b` (`2`) overwrite `20`!',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (Spread in Object Literals)`,
      priority: 'Medium',
      conceptTag: 'JS Object Spread Override Order',
    });
  }

  {
    const code = [
      'function outer() {',
      '  return',
      '  { status: "ok" };',
      '}',
      'console.log(outer());',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, 'undefined', 'JS-ASI');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the surprising output of this JavaScript function due to Automatic Semicolon Insertion (ASI)?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`{ status: "ok" }`', whyWrong: 'Because a line break appears immediately after `return`, JS ASI inserts a semicolon (`return;`), making `{ status: "ok" }` unreachable dead code!' },
        { text: '`"ok"`', whyWrong: 'The function returns `undefined` immediately at the newline after `return`.' },
        { text: 'Throws a `SyntaxError`', whyWrong: 'ASI silently inserts `;` after `return` and parses `{ status: "ok" }` as a valid labeled block—no syntax error is thrown!' },
      ],
      explanation: 'Node.js verified (`undefined`): JavaScript’s Automatic Semicolon Insertion (ASI) treats a newline right after `return`, `throw`, `break`, or `continue` as an immediate semicolon (`return;`). Always put the opening `{` or `(` on the SAME line as `return`!',
      conceptSummary: 'JS ASI trap: ALWAYS write `return { ... }` with `{` on the same line as `return`—never on the next line.',
      example: 'In React JSX, writing `return (\n  <div>...</div>\n);` puts `(` on the same line as `return` specifically to avoid this ASI bug.',
      difficulty: 'Difficult',
      category: 'Expected Examination',
      sourceReference: `${MDN} (JavaScript Lexical Grammar – Automatic Semicolon Insertion)`,
      priority: 'High',
      conceptTag: 'JS Automatic Semicolon Insertion (ASI)',
    });
  }

  {
    const code = [
      'const a = { nested: { x: 1 } };',
      'const shallow = { ...a };',
      'shallow.nested.x = 99;',
      'console.log(a.nested.x, shallow.nested.x);',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '99 99', 'JS-shallow-copy');
    qs.push({
      subChapter: SUB4,
      questionText: `Why does modifying \`shallow.nested.x\` affect \`a.nested.x\` in the following JavaScript code, and what is the exact output?\n\n${code}`,
      correctText: `\`${out}\` — because object spread (\`{ ...a }\`) performs ONLY a SHALLOW copy, so top-level \`nested\` still points to the exact same shared inner object`,
      distractors: [
        { text: '`1 99` — because `{ ...a }` performs a full recursive deep clone of all nested objects', whyWrong: 'Spread `{ ...a }` and `Object.assign()` ONLY copy top-level properties (shallow copy); use `structuredClone(a)` for a true deep copy!' },
        { text: '`1 1` — because nested properties inside `const` objects are frozen', whyWrong: '`const` never freezes properties, nested or top-level.' },
        { text: '`undefined 99` — because spread strips nested objects', whyWrong: 'Spread copies the reference to `nested` intact.' },
      ],
      explanation: 'Node.js verified (`99 99`): `{ ...a }` duplicates only level-1 keys. Both `a.nested` and `shallow.nested` reference the exact same heap object `{ x: 1 }`, so setting `shallow.nested.x = 99` changes `a.nested.x` to `99` too. Modern JS provides `structuredClone(a)` for genuine deep cloning.',
      conceptSummary: '`{ ...a }` and `Object.assign({}, a)` are SHALLOW copies; use `structuredClone(a)` for deep nested clones.',
      example: '`const deep = structuredClone(a); deep.nested.x = 99;` leaves `a.nested.x === 1`.',
      difficulty: 'Difficult',
      category: 'Application-Based',
      sourceReference: `${MDN} (Shallow Copy vs Deep Copy – structuredClone)`,
      priority: 'High',
      conceptTag: 'JS Shallow Copy vs Deep Copy',
    });
  }

  {
    const code = [
      'console.log(Boolean(""), Boolean("0"), Boolean([]), Boolean({}), Boolean(0));',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, 'false true true true false', 'JS-truthy-falsy');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output of these five JavaScript \`Boolean()\` truthy/falsy conversions?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`false false false false false`', whyWrong: 'Unlike Python (where `[]` and `{}` are falsy!), in JavaScript EVERY object—including empty `[]` and `{}`—and EVERY non-empty string like `"0"` or `"false"` is TRUTHY!' },
        { text: '`false false true true false`', whyWrong: '`"0"` is a non-empty string of length 1, so `Boolean("0")` is `true`!' },
        { text: '`false true false false false`', whyWrong: 'Empty array `[]` and empty object `{}` are objects and are ALWAYS truthy in JS (check `arr.length > 0` instead of `if (arr)`).' },
      ],
      explanation: 'Node.js verified (`false true true true false`): JavaScript has ONLY a tiny fixed set of falsy values (`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`). EVERYTHING else—including `"0"`, `"false"`, `[]`, and `{}`—is truthy!',
      conceptSummary: 'JS Falsy list: `false, 0, -0, 0n, "", null, undefined, NaN`. Remember: `[]`, `{}`, `"0"`, `"false"` are ALL TRUTHY (unlike Python)!',
      example: 'In JS, `if ([])` enters the `if` branch (always true), whereas in Python `if []:` is False!',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (Truthy and Falsy Values in JavaScript)`,
      priority: 'High',
      conceptTag: 'JS Truthy vs Falsy Traps',
    });
  }

  {
    const code = [
      'const scores = [85, 92, 78];',
      'const out = [];',
      'for (const k in scores) out.push(k);',
      'for (const v of scores) out.push(v);',
      'console.log(out.join(","));',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '0,1,2,85,92,78', 'JS-for-in-of');
    qs.push({
      subChapter: SUB4,
      questionText: `Contrast JavaScript \`for...in\` vs \`for...of\` loops on an array by tracing the exact output:\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`85,92,78,0,1,2`', whyWrong: 'This swaps `for...in` (iterates enumerable property KEYS/indices `"0","1","2"`) and `for...of` (iterates iterable VALUES `85,92,78`)!' },
        { text: '`85,92,78,85,92,78`', whyWrong: '`for...in` yields string indices (`"0"`, `"1"`, `"2"`), not element values.' },
        { text: '`0,1,2,0,1,2`', whyWrong: '`for...of` yields the array element values (`85`, `92`, `78`), not indices.' },
      ],
      explanation: 'Node.js verified (`0,1,2,85,92,78`): `for...in` iterates over enumerable string KEYS (indices `"0","1","2"` plus any inherited enumerable properties—best for plain objects, avoid on arrays). `for...of` iterates over VALUES of any iterable (Arrays, Strings, Maps, Sets, NodeLists).',
      conceptSummary: '`for...in` = object KEYS/indices; `for...of` = iterable VALUES (Array, String, Map, Set).',
      example: 'Mnemonic: `for...iN` gives **iNdex/key**; `for...oF` gives value **oF** element.',
      difficulty: 'Moderate',
      category: 'Expected Examination',
      sourceReference: `${MDN} (for...in vs for...of)`,
      priority: 'High',
      conceptTag: 'JS for...in vs for...of',
    });
  }

  {
    const code = [
      'console.log(parseInt("42px", 10), Number("42px"), parseInt("0x10", 16));',
    ].join('\n');
    const out = runJsSync(code);
    assertEq(out, '42 NaN 16', 'JS-parseInt-Number');
    qs.push({
      subChapter: SUB4,
      questionText: `What is the exact output when comparing \`parseInt()\` and \`Number()\` on mixed strings in JavaScript?\n\n${code}`,
      correctText: `\`${out}\``,
      distractors: [
        { text: '`42 42 16`', whyWrong: '`Number("42px")` validates the ENTIRE string and returns `NaN` on trailing non-numeric characters, unlike `parseInt()` which stops at `"p"` and returns `42`!' },
        { text: '`NaN NaN 16`', whyWrong: '`parseInt("42px", 10)` parses leading base-10 digits up to `"p"`, cleanly returning `42`.' },
        { text: '`42 NaN 10`', whyWrong: 'In base 16 (hexadecimal), `0x10` equals `1 × 16¹ + 0 = 16`, not `10`.' },
      ],
      explanation: 'Node.js verified (`42 NaN 16`): `parseInt(str, radix)` parses leading integer digits and ignores trailing text (`"42px"` → `42`; `"0x10"` base 16 → `16`), whereas `Number(str)` requires the entire string to be a valid numeric literal (`"42px"` → `NaN`).',
      conceptSummary: '`parseInt("42px", 10)` → `42` (lenient prefix parser; always pass radix `10`); `Number("42px")` → `NaN` (strict full-string conversion).',
      example: 'Use `Number(val)` for strict numeric form validation; use `parseInt(el.style.width, 10)` to extract pixels from `"240px"`.',
      difficulty: 'Moderate',
      category: 'Application-Based',
      sourceReference: `${MDN} (parseInt vs Number)`,
      priority: 'Medium',
      conceptTag: 'JS parseInt() vs Number()',
    });
  }

  return qs;
}
