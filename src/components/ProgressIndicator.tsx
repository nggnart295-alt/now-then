import React from 'react';
import { Check } from 'lucide-react';
import { SCREEN_ORDER, ScreenId } from '../types';

interface ProgressIndicatorProps {
  currentScreen: ScreenId;
  completedScreens: Record<ScreenId, boolean>;
  highestUnlockedIndex: number;
  onSelectScreen: (screen: ScreenId) => void;
}

export const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentScreen,
  completedScreens,
  highestUnlockedIndex,
  onSelectScreen,
}) => {
  return (
    <nav
      aria-label="Learning journey progress"
      className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1"
    >
      {SCREEN_ORDER.map((step, index) => {
        const isCurrent = step.id === currentScreen;
        const isCompleted = completedScreens[step.id];
        const isReachable = true;

        return (
          <React.Fragment key={step.id}>
            <button
              type="button"
              disabled={!isReachable}
              onClick={() => isReachable && onSelectScreen(step.id)}
              title={step.label}
              className={`group flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] ${
                isCurrent
                  ? 'bg-[#704326] text-[#FFF8EB] shadow-sm'
                  : isCompleted
                    ? 'bg-[#829779]/25 text-[#495C42] hover:bg-[#829779]/40 cursor-pointer'
                    : isReachable
                      ? 'bg-[#FFF8EB]/80 text-[#704326] hover:bg-[#EBCB86]/45 cursor-pointer border border-[#B98D61]/40'
                      : 'text-[#704326]/40 cursor-not-allowed'
              }`}
            >
              <span
                className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold tabular-nums ${
                  isCurrent
                    ? 'bg-[#EBCB86] text-[#704326]'
                    : isCompleted
                      ? 'bg-[#829779] text-[#FFF8EB]'
                      : 'bg-[#B98D61]/25 text-[#704326]'
                }`}
              >
                {isCompleted && !isCurrent ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : index + 1}
              </span>
              <span className="hidden md:inline">{step.shortLabel}</span>
            </button>
            {index < SCREEN_ORDER.length - 1 && (
              <span
                aria-hidden="true"
                className="w-2 sm:w-3 h-[2px] bg-[#B98D61]/45 shrink-0"
              />
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
