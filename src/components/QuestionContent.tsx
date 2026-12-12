import React from 'react';
import type { LanguageDisplayMode, Question } from '../types';

interface QuestionTextProps {
  question: Question;
  languageDisplay: LanguageDisplayMode;
  className?: string;
}

export const QuestionTextDisplay: React.FC<QuestionTextProps> = ({
  question,
  languageDisplay,
  className = '',
}) => {
  const showEn =
    question.questionTextEn &&
    (languageDisplay === 'both' || languageDisplay === 'en' || !question.questionTextHi);
  const showHi =
    question.questionTextHi &&
    (languageDisplay === 'both' || languageDisplay === 'hi' || !question.questionTextEn);

  return (
    <div className={`space-y-2.5 ${className}`}>
      {showEn && (
        <p className="text-base sm:text-[17px] font-semibold text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
          {question.questionTextEn}
        </p>
      )}
      {showHi && (
        <p
          className={`hindi-text leading-relaxed whitespace-pre-line ${
            showEn
              ? 'text-sm sm:text-[15px] font-medium text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800'
              : 'text-base sm:text-[17px] font-semibold text-slate-900 dark:text-slate-100'
          }`}
        >
          {question.questionTextHi}
        </p>
      )}
      {!showEn && !showHi && (
        <p className="text-base font-semibold text-slate-900 dark:text-slate-100 whitespace-pre-line">
          {question.questionText}
        </p>
      )}
    </div>
  );
};

export const ExplanationDisplay: React.FC<{ text: string }> = ({ text }) => {
  if (!text) {
    return (
      <p className="text-sm italic text-slate-500 dark:text-slate-400">
        No explanation text extracted for this item. Click "View Original PDF Page" to inspect the source book directly.
      </p>
    );
  }

  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed">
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
              isCodeOrMath ? 'font-mono text-[13px] bg-slate-100/80 dark:bg-slate-800/80 px-2.5 py-1 rounded-md overflow-x-auto' : 'hindi-text'
            }`}
          >
            {line}
          </p>
        );
      })}
    </div>
  );
};
