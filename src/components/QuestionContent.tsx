import React from 'react';
import type { FontSizeMode, LanguageDisplayMode, Question } from '../types';

interface QuestionTextProps {
  question: Question;
  languageDisplay: LanguageDisplayMode;
  fontSize?: FontSizeMode;
  className?: string;
}

const CODE_LINE_RE =
  /^(?:#include|int\s+|void\s+|char\s+|float\s+|double\s+|struct\s+|class\s+|public\s+|private\s+|static\s+|for\s*\(|while\s*\(|if\s*\(|else\b|return\b|printf\s*\(|scanf\s*\(|cout\s*<<|cin\s*>>|SELECT\b|FROM\b|WHERE\b|CREATE\b|INSERT\b|UPDATE\b|DELETE\b|ALTER\b|GROUP\s+BY|ORDER\s+BY|\{|\})|[;{}]$/;

const STATEMENT_LINE_RE =
  /^(?:Statement\s*[I123V]+|Assertion|Reason|List[\s\-]*[I12]|Column[\s\-]*[I12]|\([A-E]\)\s|[A-E]\.\s|[I12345V]+\.\s|\([i1-5v]+\)\s)/i;

const EN_SIZE_MAP: Record<FontSizeMode, string> = {
  sm: 'text-sm sm:text-[15px]',
  md: 'text-base sm:text-[17px]',
  lg: 'text-lg sm:text-[19px]',
};

const HI_SIZE_MAP: Record<FontSizeMode, string> = {
  sm: 'text-xs sm:text-sm',
  md: 'text-sm sm:text-[15px]',
  lg: 'text-base sm:text-[17px]',
};

export const QuestionTextDisplay: React.FC<QuestionTextProps> = ({
  question,
  languageDisplay,
  fontSize = 'md',
  className = '',
}) => {
  const showEn =
    question.questionTextEn &&
    (languageDisplay === 'both' || languageDisplay === 'en' || !question.questionTextHi);
  const showHi =
    question.questionTextHi &&
    (languageDisplay === 'both' || languageDisplay === 'hi' || !question.questionTextEn);

  const enLines = (question.questionTextEn || '').split('\n').filter((l) => l.trim().length > 0);
  const codeLineCount = enLines.filter((l) => CODE_LINE_RE.test(l.trim())).length;

  return (
    <div className={`space-y-2.5 ${className}`}>
      {showEn && (
        <div className="space-y-1.5">
          {enLines.length <= 1 ? (
            <p className={`${EN_SIZE_MAP[fontSize]} font-semibold text-slate-900 dark:text-slate-100 leading-relaxed`}>
              {question.questionTextEn}
            </p>
          ) : (
            enLines.map((line, idx) => {
              const trimmed = line.trim();
              const isCode = codeLineCount >= 2 && CODE_LINE_RE.test(trimmed);
              const isStmt = STATEMENT_LINE_RE.test(trimmed);
              if (isCode) {
                return (
                  <pre
                    key={idx}
                    className="font-mono text-xs sm:text-[13px] bg-slate-900 text-emerald-300 dark:bg-slate-950 px-3.5 py-2 rounded-lg overflow-x-auto border border-slate-700/80 leading-relaxed"
                  >
                    {trimmed}
                  </pre>
                );
              }
              if (isStmt) {
                return (
                  <p
                    key={idx}
                    className={`${EN_SIZE_MAP[fontSize]} font-medium text-slate-800 dark:text-slate-100 leading-relaxed pl-3 border-l-2 border-blue-500/60 bg-blue-50/40 dark:bg-blue-950/25 py-1 pr-2 rounded-r-lg`}
                  >
                    {trimmed}
                  </p>
                );
              }
              return (
                <p
                  key={idx}
                  className={`${EN_SIZE_MAP[fontSize]} font-semibold text-slate-900 dark:text-slate-100 leading-relaxed`}
                >
                  {trimmed}
                </p>
              );
            })
          )}
        </div>
      )}

      {showHi && (
        <p
          className={`hindi-text leading-relaxed whitespace-pre-line ${
            showEn
              ? `${HI_SIZE_MAP[fontSize]} font-medium text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800`
              : `${EN_SIZE_MAP[fontSize]} font-semibold text-slate-900 dark:text-slate-100`
          }`}
        >
          {question.questionTextHi}
        </p>
      )}

      {!showEn && !showHi && (
        <p className={`${EN_SIZE_MAP[fontSize]} font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-line`}>
          {question.questionText}
        </p>
      )}
    </div>
  );
};

export const ExplanationDisplay: React.FC<{ text: string; fontSize?: FontSizeMode }> = ({
  text,
  fontSize = 'md',
}) => {
  if (!text) {
    return (
      <p className="text-sm italic text-slate-500 dark:text-slate-400">
        No explanation text extracted for this item. Click "View Original PDF Page" to inspect the source book directly.
      </p>
    );
  }

  const sizeCls =
    fontSize === 'lg' ? 'text-base sm:text-[16px]' : fontSize === 'sm' ? 'text-xs sm:text-sm' : 'text-sm sm:text-[15px]';

  const lines = text.split('\n');
  return (
    <div className={`space-y-1.5 ${sizeCls} text-slate-700 dark:text-slate-200 leading-relaxed`}>
      {lines.map((line, idx) => {
        const trimmed = line.trim();
        const isBullet = trimmed.startsWith('•') || trimmed.startsWith('- ') || trimmed.startsWith('→');
        const isCodeOrMath =
          /[={};<>]|^\d+\s*[÷×+\-→=]|\b(int|void|printf|scanf|SELECT|FROM|WHERE|CREATE|for\s*\(|while\s*\()\b/.test(
            trimmed
          );
        return (
          <p
            key={idx}
            className={`${isBullet ? 'pl-3' : ''} ${
              isCodeOrMath
                ? 'font-mono text-[13px] bg-slate-100/80 dark:bg-slate-800/80 px-2.5 py-1 rounded-md overflow-x-auto'
                : 'hindi-text'
            }`}
          >
            {line}
          </p>
        );
      })}
    </div>
  );
};
