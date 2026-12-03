import React from 'react';
import { ArrowRight, RotateCcw, X } from 'lucide-react';
import { useTypewriterDialogue } from '../hooks/useTypewriterDialogue';
import { MotherGuidanceState } from '../types';
import { MotherCharacter } from './MotherCharacter';
import { MotherDialogue } from './MotherDialogue';

interface MotherGuidePanelProps {
  guidance: MotherGuidanceState;
  onNextTurn: () => void;
  onReplayTurns: () => void;
  onClose?: () => void;
}

export const MotherGuidePanel: React.FC<MotherGuidePanelProps> = ({
  guidance,
  onNextTurn,
  onReplayTurns,
  onClose,
}) => {
  const safeIndex = Math.min(
    guidance.activeTurnIndex,
    Math.max(0, guidance.turns.length - 1)
  );
  const currentTurn = guidance.turns[safeIndex];
  const hasMoreTurns = safeIndex < guidance.turns.length - 1;
  const hasMultipleTurns = guidance.turns.length > 1;

  const {
    phase,
    visibleMotherEn,
    visibleMotherVi,
    visibleDaughterEn,
    visibleDaughterVi,
    isTyping,
    skipToComplete,
  } = useTypewriterDialogue(
    currentTurn?.id || 'empty',
    currentTurn?.mother,
    currentTurn?.daughter
  );

  if (!currentTurn) return null;

  return (
    <section
      aria-label="Mother's guidance"
      onClick={() => {
        if (isTyping) skipToComplete();
      }}
      className="relative rounded-xl bg-[#FFF8EB]/95 border border-[#B98D61]/65 px-3 py-1.5 pr-8 shadow-sm flex items-start gap-2.5"
    >
      <span
        aria-hidden="true"
        className="washi-tape-sage w-12 h-2.5 -rotate-6 absolute -top-1 left-4 pointer-events-none"
      />

      {onClose && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Ẩn lời dẫn của mẹ"
          title="Ẩn lời dẫn của mẹ"
          className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[#704326]/70 hover:text-[#704326] hover:bg-[#E7D4B6]/60 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326]"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}

      <MotherCharacter mood={currentTurn.mood} phase={phase} />

      <div className="min-w-0 flex-1">
        <MotherDialogue
          turnKey={currentTurn.id}
          phase={phase}
          visibleMotherEn={visibleMotherEn}
          visibleMotherVi={visibleMotherVi}
          hasDaughterReply={Boolean(currentTurn.daughter)}
          visibleDaughterEn={visibleDaughterEn}
          visibleDaughterVi={visibleDaughterVi}
        />

        {hasMultipleTurns && (
          <div
            className="mt-1 flex flex-wrap items-center gap-3 pl-0.5 text-[11px]"
            onClick={(e) => e.stopPropagation()}
          >
            {hasMoreTurns ? (
              <button
                type="button"
                onClick={onNextTurn}
                className="inline-flex items-center gap-1 font-bold text-[#704326] hover:text-[#5B351D] underline underline-offset-2 decoration-[#829779] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326]"
              >
                <span>Next ({safeIndex + 1}/{guidance.turns.length})</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onReplayTurns}
                className="inline-flex items-center gap-1 font-semibold text-[#5E7156] hover:text-[#495C42] underline underline-offset-2 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Turn 1 ({safeIndex + 1}/{guidance.turns.length})</span>
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
