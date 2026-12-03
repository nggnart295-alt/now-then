import { useCallback, useEffect, useState } from 'react';
import { DialogueLine } from '../types';

export type TypewriterPhase =
  | 'PREPARING'
  | 'TYPING_ENGLISH'
  | 'TYPING_VIETNAMESE'
  | 'TYPING_DAUGHTER'
  | 'COMPLETE';

interface UseTypewriterResult {
  phase: TypewriterPhase;
  visibleMotherEn: string;
  visibleMotherVi: string;
  visibleDaughterEn: string;
  visibleDaughterVi: string;
  isTyping: boolean;
  skipToComplete: () => void;
}

/**
 * Full-sentence bilingual dialogue pacing (no character-by-character typing):
 * 1. Mother begins speaking & full English sentence glides in.
 * 2. Full Vietnamese translation fades in smoothly below.
 * 3. Optional Daughter reply glides in, then settles to COMPLETE.
 */
export function useTypewriterDialogue(
  turnKey: string,
  motherLine: DialogueLine | undefined,
  daughterLine: DialogueLine | undefined
): UseTypewriterResult {
  const fullMotherEn = motherLine?.en ?? '';
  const fullMotherVi = motherLine?.vi ?? '';
  const fullDaughterEn = daughterLine?.en ?? '';
  const fullDaughterVi = daughterLine?.vi ?? '';
  const hasDaughter = Boolean(fullDaughterEn);

  const [phase, setPhase] = useState<TypewriterPhase>('TYPING_ENGLISH');

  useEffect(() => {
    setPhase('TYPING_ENGLISH');

    const timers: number[] = [];

    timers.push(
      window.setTimeout(() => {
        setPhase(fullMotherVi ? 'TYPING_VIETNAMESE' : hasDaughter ? 'TYPING_DAUGHTER' : 'COMPLETE');
      }, 520)
    );

    if (fullMotherVi) {
      timers.push(
        window.setTimeout(() => {
          setPhase(hasDaughter ? 'TYPING_DAUGHTER' : 'COMPLETE');
        }, 1150)
      );
    }

    if (hasDaughter) {
      timers.push(
        window.setTimeout(() => {
          setPhase('COMPLETE');
        }, 1750)
      );
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [turnKey, fullMotherEn, fullMotherVi, hasDaughter]);

  const skipToComplete = useCallback(() => {
    setPhase('COMPLETE');
  }, []);

  const showVietnamese =
    phase === 'TYPING_VIETNAMESE' ||
    phase === 'TYPING_DAUGHTER' ||
    phase === 'COMPLETE';
  const showDaughter = phase === 'TYPING_DAUGHTER' || phase === 'COMPLETE';

  return {
    phase,
    visibleMotherEn: fullMotherEn,
    visibleMotherVi: showVietnamese ? fullMotherVi : '',
    visibleDaughterEn: showDaughter ? fullDaughterEn : '',
    visibleDaughterVi: showDaughter ? fullDaughterVi : '',
    isTyping: phase !== 'COMPLETE',
    skipToComplete,
  };
}
