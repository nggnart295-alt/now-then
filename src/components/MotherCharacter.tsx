import React, { useState } from 'react';
import { TypewriterPhase } from '../hooks/useTypewriterDialogue';
import { ASSETS, MotherMood } from '../types';

interface MotherCharacterProps {
  mood?: MotherMood;
  phase: TypewriterPhase;
}

const MOOD_HINT: Record<MotherMood, string> = {
  happy: 'smiling warmly',
  surprised: 'reminiscing',
  thinking: 'thinking with you',
  explaining: 'explaining',
  encouraging: 'encouraging',
};

export const MotherCharacter: React.FC<MotherCharacterProps> = ({
  mood = 'happy',
  phase,
}) => {
  const [imgError, setImgError] = useState(false);
  const isSpeaking =
    phase === 'TYPING_ENGLISH' || phase === 'TYPING_VIETNAMESE';

  return (
    <div className="relative shrink-0 flex flex-col items-center">
      <div
        className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 transition-all duration-300 ${
          isSpeaking
            ? 'animate-mother-speak border-[#829779] ring-3 ring-[#EBCB86]/50 shadow-sm'
            : 'border-[#B98D61]/65 shadow-xs'
        }`}
      >
        {!imgError ? (
          <img
            src={ASSETS.motherPortrait}
            alt="Mother"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-[#E7B5A7]/40 font-serif-display font-bold text-[#704326] text-base">
            M
          </div>
        )}
      </div>

      <span className="mt-0.5 font-serif-display font-bold text-[10px] leading-none text-[#704326]">
        Mother
      </span>
      <span className="text-[9px] italic text-[#5E7156] leading-tight whitespace-nowrap">
        {isSpeaking ? 'speaking...' : MOOD_HINT[mood]}
      </span>
    </div>
  );
};
