import React, { useMemo } from 'react';
import { RichMathText } from './RichMathText';
import { makeSegId, splitIntoReadableLines } from '../utils/hindiTeacherSpeech';

interface SyncedSpeechTextProps {
  text: string;
  sectionId: string;
  blockKey: string;
  activeSegId: string | null;
  onSelectSegment: (segId: string) => void;
  className?: string;
}

/**
 * Renders Hindi/Hinglish theory prose split sentence-by-sentence.
 * - The exact line currently being explained by the Audio Teacher automatically highlights bright yellow!
 * - Clicking/tapping any sentence immediately jumps the teacher's voice directly to that line.
 */
export const SyncedSpeechText: React.FC<SyncedSpeechTextProps> = ({
  text,
  sectionId,
  blockKey,
  activeSegId,
  onSelectSegment,
  className = '',
}) => {
  const lines = useMemo(() => splitIntoReadableLines(text), [text]);

  if (lines.length === 0) return null;

  return (
    <span className={className}>
      {lines.map((line, idx) => {
        const segId = makeSegId(sectionId, blockKey, idx);
        const isActive = activeSegId === segId;

        return (
          <React.Fragment key={segId}>
            <span
              data-speech-seg={segId}
              data-speech-active={isActive ? 'true' : undefined}
              onClick={() => onSelectSegment(segId)}
              title="इस लाइन से शिक्षक की आवाज़ सुनने के लिए क्लिक करें"
              className={`inline cursor-pointer rounded-md transition-all duration-200 ${
                isActive
                  ? 'bg-yellow-300/95 dark:bg-yellow-400/35 text-slate-950 dark:text-yellow-50 px-1 py-0.5 ring-2 ring-yellow-500/80 dark:ring-yellow-400/80 shadow-xs font-medium'
                  : 'hover:bg-yellow-100/70 dark:hover:bg-yellow-900/25'
              }`}
            >
              <RichMathText text={line} />
            </span>
            {idx < lines.length - 1 ? ' ' : null}
          </React.Fragment>
        );
      })}
    </span>
  );
};
