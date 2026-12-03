import React, { useState } from 'react';
import { ArrowRight, Check, Circle, HeartHandshake } from 'lucide-react';
import {
  ASSETS,
  DialogueTurn,
  FAMILY_CHANGE_OPTIONS,
} from '../types';
import { IconNavButton, ScrapbookPrimaryButton } from './NavigationButton';
import { PaperNote } from './PaperNote';
import { ScrapbookPhoto } from './ScrapbookPhoto';

interface FamilyLifePageProps {
  onPrev: () => void;
  onNext: () => void;
  selectedChanges: string[];
  onToggleChange: (id: string) => void;
  selectedTradition: string;
  onSelectTradition: (tradition: string) => void;
  onShowMotherTurn: (turn: Omit<DialogueTurn, 'id'>) => void;
}

const TRADITION_CHOICES = [
  {
    en: 'Sharing family dinners together',
    vi: 'Quây quần ăn bữa cơm gia đình cùng nhau',
  },
  {
    en: 'Respecting and caring for grandparents',
    vi: 'Kính trọng và chăm sóc ông bà',
  },
  {
    en: 'Celebrating Tet with extended family',
    vi: 'Đón Tết sum vầy cùng đại gia đình',
  },
];

export const FamilyLifePage: React.FC<FamilyLifePageProps> = ({
  onPrev,
  onNext,
  selectedChanges,
  onToggleChange,
  selectedTradition,
  onSelectTradition,
  onShowMotherTurn,
}) => {
  const [customTradition, setCustomTradition] = useState('');

  const handleOptionClick = (optionId: string) => {
    const option = FAMILY_CHANGE_OPTIONS.find((o) => o.id === optionId);
    if (!option) return;

    const alreadySelected = selectedChanges.includes(optionId);
    onToggleChange(optionId);

    if (!alreadySelected) {
      onShowMotherTurn({
        mood: option.isChange ? 'happy' : 'thinking',
        tone: option.isChange ? 'success' : 'hint',
        mother: {
          speaker: 'Mother',
          en: option.feedbackEn,
          vi: option.feedbackVi,
        },
      });
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between gap-2">
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 items-center gap-4">
        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
          <ScrapbookPhoto
            src={ASSETS.familyPast}
            alt="Multi-generational Vietnamese family dining together in the past"
            label="Then"
            labelPosition="top"
            caption="Extended family under one roof"
            tilt="left"
            tapeVariant="gold"
            sepia
            aspectClass="aspect-[16/10]"
          />
          <ScrapbookPhoto
            src={ASSETS.familyNow}
            alt="Smaller modern Vietnamese nuclear family eating together today"
            label="Now"
            labelPosition="top"
            caption="Smaller households, warm meals"
            tilt="right"
            tapeVariant="sage"
            aspectClass="aspect-[16/10]"
          />
        </div>

        <div className="md:col-span-5 space-y-2.5">
          <PaperNote variant="rose" tape="sage" contentClassName="p-2.5 sm:p-3">
            <h2 className="font-serif-display font-bold text-base sm:text-lg text-[#704326] mb-0.5">
              Choose the changes:
            </h2>
            <p className="text-[11px] sm:text-xs text-[#704326]/85 mb-2">
              Select the things that have <strong>changed</strong> from Then to Now.{' '}
              <span className="text-[#704326]/70">
                (Chọn những điểm đã thay đổi.)
              </span>
            </p>

            <div className="space-y-1.5">
              {FAMILY_CHANGE_OPTIONS.map((option) => {
                const isChecked = selectedChanges.includes(option.id);
                const isWronglyPicked = isChecked && !option.isChange;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleOptionClick(option.id)}
                    aria-pressed={isChecked}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-lg border-2 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] ${
                      isWronglyPicked
                        ? 'bg-[#FFF8EB] border-[#C77456] text-[#704326]'
                        : isChecked
                          ? 'bg-[#FFF8EB] border-[#829779] text-[#704326] shadow-sm'
                          : 'bg-[#FFF8EB]/75 border-[#B98D61]/45 text-[#704326] hover:bg-[#FFF8EB]'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isWronglyPicked
                          ? 'bg-[#C77456] text-[#FFF8EB]'
                          : isChecked
                            ? 'bg-[#829779] text-[#FFF8EB]'
                            : 'border-2 border-[#829779] text-transparent'
                      }`}
                    >
                      {isChecked ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Circle className="w-2.5 h-2.5" />}
                    </span>
                    <span className="font-semibold text-xs sm:text-sm">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </PaperNote>

          <PaperNote variant="ivory" dashed contentClassName="p-2.5 sm:p-3">
            <div className="flex items-start gap-2 mb-1.5">
              <HeartHandshake className="w-4 h-4 text-[#829779] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-serif-display font-bold text-xs sm:text-sm text-[#704326]">
                  Which family tradition would you like to keep?
                </h3>
                <p className="text-[11px] text-[#704326]/75">
                  Con muốn giữ gìn truyền thống gia đình nào nhất?
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1 mb-1.5">
              {TRADITION_CHOICES.map((tradition) => {
                const active = selectedTradition === tradition.en;
                return (
                  <button
                    key={tradition.en}
                    type="button"
                    onClick={() => {
                      onSelectTradition(tradition.en);
                      onShowMotherTurn({
                        mood: 'happy',
                        tone: 'success',
                        mother: {
                          speaker: 'Mother',
                          en: `"${tradition.en}" is such a meaningful tradition to cherish across generations!`,
                          vi: `"${tradition.vi}" thật sự là một truyền thống ý nghĩa để các thế hệ cùng trân trọng giữ gìn!`,
                        },
                      });
                    }}
                    className={`px-2 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#829779] text-[#FFF8EB] border-[#5E7156]'
                        : 'bg-[#F5E8D2]/70 text-[#704326] border-[#B98D61]/50 hover:bg-[#EBCB86]/45'
                    }`}
                  >
                    {tradition.en}
                  </button>
                );
              })}
            </div>

            <div className="flex gap-1.5">
              <input
                type="text"
                value={customTradition}
                onChange={(e) => setCustomTradition(e.target.value)}
                placeholder="Or type your own tradition..."
                aria-label="Your own family tradition to keep"
                className="flex-1 min-w-0 px-2.5 py-1 rounded-md border border-[#B98D61]/60 bg-[#FFF8EB] text-xs sm:text-sm text-[#704326] placeholder:text-[#704326]/45 focus:outline-none focus:ring-2 focus:ring-[#829779]"
              />
              {customTradition.trim() && (
                <button
                  type="button"
                  onClick={() => {
                    const value = customTradition.trim();
                    onSelectTradition(value);
                    onShowMotherTurn({
                      mood: 'happy',
                      tone: 'success',
                      mother: {
                        speaker: 'Mother',
                        en: `I love that! "${value}" keeps our family heart connected across time.`,
                        vi: `Mẹ rất thích điều đó! "${value}" sẽ luôn giúp trái tim các thành viên trong gia đình gắn kết qua thời gian.`,
                      },
                    });
                  }}
                  className="px-2.5 py-1 rounded-md bg-[#704326] text-[#FFF8EB] text-xs font-semibold cursor-pointer"
                >
                  Save
                </button>
              )}
            </div>
          </PaperNote>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-0.5 shrink-0">
        <IconNavButton kind="back" onClick={onPrev} />
        <ScrapbookPrimaryButton
          variant="sage"
          onClick={onNext}
          className="px-4 py-1.5 text-xs sm:text-sm"
        >
          <span>Next: Language Challenge</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </ScrapbookPrimaryButton>
      </div>
    </div>
  );
};
