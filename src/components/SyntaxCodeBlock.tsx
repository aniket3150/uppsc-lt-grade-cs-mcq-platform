import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { RichMathText } from './RichMathText';

const KEYWORDS = new Set([
  'int', 'float', 'double', 'char', 'void', 'long', 'short', 'unsigned', 'signed', 'const', 'static',
  'extern', 'register', 'auto', 'struct', 'union', 'enum', 'typedef', 'sizeof', 'return', 'if', 'else',
  'switch', 'case', 'default', 'for', 'while', 'do', 'break', 'continue', 'goto', 'public', 'private',
  'protected', 'class', 'interface', 'extends', 'implements', 'new', 'this', 'super', 'final', 'abstract',
  'try', 'catch', 'finally', 'throw', 'throws', 'import', 'package', 'boolean', 'true', 'false', 'null',
  'def', 'elif', 'lambda', 'pass', 'with', 'as', 'from', 'in', 'not', 'and', 'or', 'is', 'None', 'True',
  'False', 'yield', 'global', 'nonlocal', 'SELECT', 'FROM', 'WHERE', 'GROUP', 'BY', 'HAVING', 'ORDER',
  'JOIN', 'INNER', 'LEFT', 'RIGHT', 'OUTER', 'ON', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE',
  'CREATE', 'TABLE', 'ALTER', 'DROP', 'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'DISTINCT', 'UNION',
  'ALL', 'AS', 'AND', 'OR', 'NOT', 'NULL', 'COUNT', 'SUM', 'AVG', 'MIN', 'MAX', 'BEGIN', 'COMMIT',
  'ROLLBACK', 'GRANT', 'REVOKE', 'function', 'let', 'var', 'async', 'await', 'Algorithm', 'Procedure',
  'End', 'Then', 'Repeat', 'Until', 'echo', 'fi', 'done', 'then',
]);

function highlightLine(line: string, lineKey: string): React.ReactNode[] {
  // Handle single-line comments first
  const commentMatch = line.match(/(\/\/.*$|#.*$|--\s.*$)/);
  const codePart = commentMatch ? line.slice(0, commentMatch.index) : line;
  const commentPart = commentMatch ? commentMatch[0] : '';

  const tokens: React.ReactNode[] = [];
  const re = /("(?:\\.|[^"])*"|'(?:\\.|[^'])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let idx = 0;

  while ((m = re.exec(codePart)) !== null) {
    if (m.index > last) tokens.push(codePart.slice(last, m.index));
    const tok = m[0];
    if (tok.startsWith('"') || tok.startsWith("'")) {
      tokens.push(
        <span key={`${lineKey}-s-${idx++}`} className="text-emerald-300">
          {tok}
        </span>
      );
    } else if (/^\d/.test(tok)) {
      tokens.push(
        <span key={`${lineKey}-n-${idx++}`} className="text-amber-300">
          {tok}
        </span>
      );
    } else if (KEYWORDS.has(tok) || KEYWORDS.has(tok.toUpperCase())) {
      tokens.push(
        <span key={`${lineKey}-k-${idx++}`} className="text-sky-300 font-semibold">
          {tok}
        </span>
      );
    } else {
      tokens.push(tok);
    }
    last = m.index + tok.length;
  }

  if (last < codePart.length) tokens.push(codePart.slice(last));
  if (commentPart) {
    tokens.push(
      <span key={`${lineKey}-cm`} className="text-slate-400 italic">
        {commentPart}
      </span>
    );
  }
  return tokens;
}

interface SyntaxCodeBlockProps {
  title: string;
  language: string;
  code: string;
  output?: string;
  explanation?: string;
}

export const SyntaxCodeBlock: React.FC<SyntaxCodeBlockProps> = ({
  title,
  language,
  code,
  output,
  explanation,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const lines = code.replace(/\n$/, '').split('\n');

  return (
    <div className="rounded-xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-950 text-slate-100 shadow-xs">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2 py-0.5 rounded bg-blue-600/30 text-blue-300 text-[10px] font-bold uppercase tracking-wider shrink-0">
            {language || 'code'}
          </span>
          <span className="text-xs font-semibold text-slate-200 truncate">{title}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-[11px] font-medium text-slate-300 transition cursor-pointer shrink-0"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>

      <pre className="p-3.5 overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed">
        <code>
          {lines.map((ln, idx) => (
            <div key={idx} className="flex">
              <span className="select-none w-7 pr-3 text-right text-slate-600 text-[11px] shrink-0">
                {idx + 1}
              </span>
              <span className="flex-1 whitespace-pre">{highlightLine(ln, `l${idx}`)}</span>
            </div>
          ))}
        </code>
      </pre>

      {output && (
        <div className="px-3.5 py-2.5 bg-slate-900/90 border-t border-slate-800 text-xs font-mono">
          <p className="text-[10px] uppercase tracking-wider font-bold text-emerald-400 flex items-center gap-1 mb-1">
            <Terminal className="w-3 h-3" /> Verified Output
          </p>
          <pre className="text-emerald-200 whitespace-pre-wrap overflow-x-auto">{output}</pre>
        </div>
      )}

      {explanation && (
        <div className="px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
          <RichMathText text={explanation} />
        </div>
      )}
    </div>
  );
};
