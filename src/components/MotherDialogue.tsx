import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { TypewriterPhase } from '../hooks/useTypewriterDialogue';

interface MotherDialogueProps {
  turnKey: string;
  phase: TypewriterPhase;
  visibleMotherEn: string;
  visibleMotherVi: string;
  hasDaughterReply: boolean;
  visibleDaughterEn: string;
  visibleDaughterVi: string;
}

export const MotherDialogue: React.FC<MotherDialogueProps> = ({
  turnKey,
  visibleMotherEn,
  visibleMotherVi,
  hasDaughterReply,
  visibleDaughterEn,
  visibleDaughterVi,
}) => {
  return (
    <div className="min-w-0 flex-1">
      <motion.div
        key={turnKey}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className="relative pl-0.5"
      >
        <p className="font-hand text-[17px] sm:text-[18px] leading-[1.12] text-[#704326]">
          <span
            aria-hidden="true"
            className="font-serif-display text-sm text-[#B98D61] mr-1 select-none"
          >
            “
          </span>
          {visibleMotherEn}
          <span
            aria-hidden="true"
            className="font-serif-display text-sm text-[#B98D61] ml-0.5 select-none"
          >
            ”
          </span>
        </p>

        <AnimatePresence mode="wait">
          {visibleMotherVi && (
            <motion.div
              key={`${turnKey}-vi`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="mt-0.5"
            >
              <span
                aria-hidden="true"
                className="block w-8 h-px bg-[#B98D61]/55 mb-0.5"
              />
              <p className="text-[11px] sm:text-xs leading-snug text-[#704326]/85">
                {visibleMotherVi}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {hasDaughterReply && visibleDaughterEn && (
          <motion.div
            key={`${turnKey}-daughter`}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            className="mt-1 pl-2.5"
          >
            <p className="font-hand text-[15px] sm:text-base leading-tight text-[#495C42]">
              <span className="font-sans-body text-[9px] font-bold uppercase tracking-wider text-[#5E7156] mr-1">
                Daughter:
              </span>
              “{visibleDaughterEn}”
            </p>
            {visibleDaughterVi && (
              <p className="text-[11px] leading-tight text-[#495C42]/80 mt-0.5">
                {visibleDaughterVi}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
