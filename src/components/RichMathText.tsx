import React from 'react';

/**
 * Lightweight, zero-dependency renderer for Advanced Question Bank text:
 * - Fenced code blocks (```lang\n...\n```) -> styled code block
 * - Inline code (`...`) -> monospace badge
 * - Bold (**...**) -> <strong>
 * - Simple inline LaTeX math ($...$) -> clean Unicode/HTML math (sub/sup/operators)
 *   while leaving shell/MIPS variables like `$USER`, `$zero`, `$1` completely intact.
 */

function formatLatexToNodes(expr: string, keyPrefix: string): React.ReactNode {
  let s = expr
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\mathbf\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\times/g, '×')
    .replace(/\\cdot/g, '·')
    .replace(/\\div/g, '÷')
    .replace(/\\pm/g, '±')
    .replace(/\\leq|\\le/g, '≤')
    .replace(/\\geq|\\ge/g, '≥')
    .replace(/\\neq|\\ne/g, '≠')
    .replace(/\\approx/g, '≈')
    .replace(/\\implies/g, '⇒')
    .replace(/\\rightarrow|\\to/g, '→')
    .replace(/\\leftarrow/g, '←')
    .replace(/\\leftrightarrow/g, '↔')
    .replace(/\\infty/g, '∞')
    .replace(/\\oplus/g, '⊕')
    .replace(/\\sum/g, '∑')
    .replace(/\\prod/g, '∏')
    .replace(/\\sqrt\{([^}]*)\}/g, '√($1)')
    .replace(/\\log/g, 'log')
    .replace(/\\lceil/g, '⌈')
    .replace(/\\rceil/g, '⌉')
    .replace(/\\lfloor/g, '⌊')
    .replace(/\\rfloor/g, '⌋')
    .replace(/\\Theta/g, 'Θ')
    .replace(/\\Omega/g, 'Ω')
    .replace(/\\Sigma/g, 'Σ')
    .replace(/\\alpha/g, 'α')
    .replace(/\\beta/g, 'β')
    .replace(/\\lambda/g, 'λ')
    .replace(/\\mu/g, 'μ')
    .replace(/\\pi/g, 'π')
    .replace(/\\in\b/g, '∈')
    .replace(/\\cup/g, '∪')
    .replace(/\\cap/g, '∩')
    .replace(/\\subseteq/g, '⊆')
    .replace(/\\subset/g, '⊂')
    .replace(/\\,/g, ' ')
    .replace(/\\;/g, ' ')
    .replace(/\\!/g, '');

  // Render ^{...} / ^x and _{...} / _x as <sup> / <sub>
  const nodes: React.ReactNode[] = [];
  const tokenRe = /(\^\{[^}]+\}|\^[A-Za-z0-9]|_\{[^}]+\}|_[A-Za-z0-9])/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;
  while ((m = tokenRe.exec(s)) !== null) {
    if (m.index > last) nodes.push(s.slice(last, m.index));
    const tok = m[0];
    const isSup = tok.startsWith('^');
    const inner = tok.length > 2 && tok[1] === '{' ? tok.slice(2, -1) : tok.slice(1);
    nodes.push(
      isSup ? (
        <sup key={`${keyPrefix}-sup-${idx++}`} className="text-[0.75em]">
          {inner}
        </sup>
      ) : (
        <sub key={`${keyPrefix}-sub-${idx++}`} className="text-[0.75em]">
          {inner}
        </sub>
      )
    );
    last = m.index + tok.length;
  }
  if (last < s.length) nodes.push(s.slice(last));

  return (
    <span key={keyPrefix} className="font-serif italic tracking-wide">
      {nodes}
    </span>
  );
}

function renderInline(line: string, keyPrefix: string): React.ReactNode[] {
  // Split inline code (`...`), bold (**...**), and inline LaTeX ($...$)
  const parts: React.ReactNode[] = [];
  const pattern = /(`[^`]+`|\*\*[^*]+\*\*|\$(?!\s)([^$\n]{1,120}?)(?<!\s)\$)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;

  while ((m = pattern.exec(line)) !== null) {
    if (m.index > last) {
      parts.push(line.slice(last, m.index));
    }
    const token = m[0];
    if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${idx++}`}
          className="px-1.5 py-0.5 mx-0.5 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 font-mono text-[0.88em] text-blue-800 dark:text-blue-300"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx++}`} className="font-bold">
          {renderInline(token.slice(2, -2), `${keyPrefix}-bi-${idx}`)}
        </strong>
      );
    } else if (token.startsWith('$') && token.endsWith('$')) {
      const inner = m[2] ?? token.slice(1, -1);
      // Avoid mis-parsing currency like "$50 and $100"
      if (/^\d+(\.\d+)?\s+(and|to|or)\s+/i.test(inner)) {
        parts.push(token);
      } else {
        parts.push(formatLatexToNodes(inner, `${keyPrefix}-m-${idx++}`));
      }
    }
    last = m.index + token.length;
  }

  if (last < line.length) {
    parts.push(line.slice(last));
  }
  return parts;
}

export const RichMathText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  if (!text) return null;

  // Split by fenced code blocks ```lang ... ```
  const segments = text.split(/(```[a-zA-Z0-9_-]*\n[\s\S]*?```)/g);

  return (
    <span className={className}>
      {segments.map((seg, sIdx) => {
        if (seg.startsWith('```') && seg.endsWith('```')) {
          const firstNewline = seg.indexOf('\n');
          const lang = firstNewline > 3 ? seg.slice(3, firstNewline).trim() : '';
          const code = firstNewline >= 0 ? seg.slice(firstNewline + 1, -3).replace(/\n$/, '') : seg.slice(3, -3);
          return (
            <span key={`cb-${sIdx}`} className="block my-2.5 rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900 text-slate-100 text-left">
              {lang && (
                <span className="block px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-slate-800 text-blue-300 border-b border-slate-700">
                  {lang}
                </span>
              )}
              <pre className="p-3.5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed">
                <code>{code}</code>
              </pre>
            </span>
          );
        }

        const lines = seg.split('\n');
        return (
          <React.Fragment key={`txt-${sIdx}`}>
            {lines.map((line, lIdx) => (
              <React.Fragment key={`ln-${sIdx}-${lIdx}`}>
                {renderInline(line, `${sIdx}-${lIdx}`)}
                {lIdx < lines.length - 1 && <br />}
              </React.Fragment>
            ))}
          </React.Fragment>
        );
      })}
    </span>
  );
};
