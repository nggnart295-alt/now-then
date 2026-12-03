import React, { useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Lightbulb, Sparkles, XCircle } from 'lucide-react';
import {
  CHALLENGE_QUESTIONS,
  DialogueTurn,
  GRAMMAR_CARDS,
} from '../types';
import { IconNavButton, ScrapbookPrimaryButton } from './NavigationButton';
import { PaperNote } from './PaperNote';

interface LanguageChallengePageProps {
  onPrev: () => void;
  onNext: () => void;
  selectedAnswers: Record<number, string>;
  checkedResults: Record<number, 'correct' | 'wrong' | null>;
  onSelectAnswer: (questionId: number, option: string) => void;
  onCheckAnswer: (questionId: number, status: 'correct' | 'wrong') => void;
  onShowMotherTurn: (turn: Omit<DialogueTurn, 'id'>) => void;
}

export const LanguageChallengePage: React.FC<LanguageChallengePageProps> = ({
  onPrev,
  onNext,
  selectedAnswers,
  checkedResults,
  onSelectAnswer,
  onCheckAnswer,
  onShowMotherTurn,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [inspectedCardId, setInspectedCardId] = useState<string>('enjoy');

  const question = CHALLENGE_QUESTIONS[currentIdx];
  const chosenOption = selectedAnswers[question.id] || '';
  const resultStatus = checkedResults[question.id] || null;
  const solvedCount = CHALLENGE_QUESTIONS.filter(
    (q) => checkedResults[q.id] === 'correct'
  ).length;

  const handleCheck = () => {
    if (!chosenOption) return;
    if (chosenOption === question.correctAnswer) {
      onCheckAnswer(question.id, 'correct');
      onShowMotherTurn({
        mood: 'happy',
        tone: 'success',
        mother: {
          speaker: 'Mother',
          en: question.successEn,
          vi: question.successVi,
        },
      });
    } else {
      onCheckAnswer(question.id, 'wrong');
      onShowMotherTurn({
        mood: 'thinking',
        tone: 'hint',
        mother: {
          speaker: 'Mother',
          en: question.hintEn,
          vi: question.hintVi,
        },
      });
    }
  };

  const handleSelectGrammarCard = (cardId: string) => {
    setInspectedCardId(cardId);
    const card = GRAMMAR_CARDS.find((c) => c.id === cardId);
    if (card) {
      onShowMotherTurn({
        mood: 'explaining',
        tone: 'default',
        mother: {
          speaker: 'Mother',
          en: `${card.explanationEn} Example: "${card.example}"`,
          vi: `${card.explanationVi} Ví dụ: "${card.exampleVi}"`,
        },
      });
    }
  };

  const inspectedCard =
    GRAMMAR_CARDS.find((c) => c.id === inspectedCardId) || GRAMMAR_CARDS[0];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2">
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 items-center gap-4">
        <div className="md:col-span-6">
          <PaperNote variant="ivory" torn contentClassName="p-3 sm:p-3.5">
            <p className="text-[11px] sm:text-xs font-semibold text-[#704326]/75 mb-2">
              Tap a note card to ask Mother for an explanation · Nhấn vào thẻ để mẹ giải thích:
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              {GRAMMAR_CARDS.map((card, idx) => {
                const isTarget = card.verb === question.targetVerb;
                const isInspected = card.id === inspectedCardId;
                const tilts = ['-rotate-1', 'rotate-1', '-rotate-1', 'rotate-1'];
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => handleSelectGrammarCard(card.id)}
                    className={`relative pt-2.5 pb-2 px-2.5 rounded-sm border border-[#B98D61]/45 shadow-md text-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] ${
                      card.colorClass
                    } ${tilts[idx]} ${
                      isInspected || isTarget
                        ? 'ring-2 ring-[#704326] scale-[1.02]'
                        : 'hover:scale-[1.02]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute -top-1.5 left-1/2 -translate-x-1/2 w-8 h-3 ${card.tapeClass}`}
                    />
                    <span className="block font-serif-display font-bold text-base sm:text-lg text-[#704326]">
                      {card.verb}
                    </span>
                    <span className="block font-hand text-xl font-bold text-[#704326] leading-tight">
                      {card.pattern}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 pt-2 border-t border-dashed border-[#B98D61]/55">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5E7156] mb-0.5">
                Example · {inspectedCard.verb} {inspectedCard.pattern}
              </p>
              <p className="text-sm font-semibold text-[#704326] leading-snug">
                “{inspectedCard.example}”
              </p>
              <p className="text-xs text-[#704326]/80 mt-0.5 leading-snug">
                “{inspectedCard.exampleVi}”
              </p>
            </div>
          </PaperNote>
        </div>

        <div className="md:col-span-6">
          <PaperNote variant="ivory" tape="sage" contentClassName="p-3 sm:p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <h2 className="font-serif-display font-bold text-base sm:text-lg text-[#704326]">
                Complete the sentence:
              </h2>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Grammar questions">
                {CHALLENGE_QUESTIONS.map((q, idx) => {
                  const isActive = idx === currentIdx;
                  const isSolved = checkedResults[q.id] === 'correct';
                  return (
                    <button
                      key={q.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setCurrentIdx(idx);
                        setInspectedCardId(q.targetVerb);
                      }}
                      className={`w-7 h-7 rounded-full text-xs font-bold tabular-nums flex items-center justify-center border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] ${
                        isActive
                          ? 'bg-[#704326] text-[#FFF8EB] border-[#704326]'
                          : isSolved
                            ? 'bg-[#829779] text-[#FFF8EB] border-[#5E7156]'
                            : 'bg-[#F5E8D2] text-[#704326] border-[#B98D61]/60 hover:bg-[#EBCB86]/50'
                      }`}
                    >
                      {isSolved && !isActive ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-2.5 rounded-xl bg-[#F5E8D2]/65 border border-[#B98D61]/40 mb-2.5">
              <p className="text-sm sm:text-base text-[#704326] leading-snug font-semibold">
                <span>{question.beforeBlank} </span>
                <span
                  className={`inline-block min-w-[82px] px-2 py-0.5 mx-1 text-center border-b-2 font-hand text-xl transition-colors ${
                    resultStatus === 'correct'
                      ? 'border-[#829779] text-[#495C42] bg-[#829779]/15 rounded'
                      : resultStatus === 'wrong'
                        ? 'border-[#C77456] text-[#9E472A] bg-[#E7B5A7]/30 rounded'
                        : 'border-[#704326] text-[#704326]'
                  }`}
                >
                  {chosenOption || '________'}
                </span>
                <span> {question.afterBlank}</span>
              </p>
              <p className="text-xs text-[#704326]/75 mt-1">
                Nghĩa tiếng Việt: {question.sentenceVi}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2.5">
              {question.options.map((opt) => {
                const isSelected = chosenOption === opt;
                const isCorrectHighlight =
                  resultStatus === 'correct' && opt === question.correctAnswer;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onSelectAnswer(question.id, opt)}
                    className={`px-3 py-1.5 rounded-full border-2 font-semibold text-xs sm:text-sm flex items-center justify-center transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] ${
                      isCorrectHighlight
                        ? 'bg-[#829779] text-[#FFF8EB] border-[#5E7156] shadow-sm'
                        : isSelected
                          ? 'bg-[#EBCB86]/65 text-[#704326] border-[#704326] shadow-sm'
                          : 'bg-[#FFF8EB] text-[#704326] border-[#B98D61]/60 hover:bg-[#F5E8D2]'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <ScrapbookPrimaryButton
                  onClick={handleCheck}
                  disabled={!chosenOption}
                  className="px-5 py-1.5 text-xs sm:text-sm"
                >
                  Check
                </ScrapbookPrimaryButton>

                <button
                  type="button"
                  onClick={() => {
                    onShowMotherTurn({
                      mood: 'thinking',
                      tone: 'hint',
                      mother: {
                        speaker: 'Mother',
                        en: question.hintEn,
                        vi: question.hintVi,
                      },
                    });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#EBCB86]/45 hover:bg-[#EBCB86] text-[#704326] text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>Hint · Gợi ý</span>
                </button>

                {resultStatus === 'correct' &&
                  currentIdx < CHALLENGE_QUESTIONS.length - 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx = currentIdx + 1;
                        setCurrentIdx(nextIdx);
                        setInspectedCardId(CHALLENGE_QUESTIONS[nextIdx].targetVerb);
                      }}
                      className="px-3 py-1.5 rounded-full bg-[#829779] hover:bg-[#6E8366] text-[#FFF8EB] text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Next Sentence →
                    </button>
                  )}
              </div>

              <span className="text-xs font-semibold text-[#704326]/75 tabular-nums">
                {solvedCount}/{CHALLENGE_QUESTIONS.length} solved
              </span>
            </div>

            {resultStatus && (
              <div
                className={`mt-2 p-2 rounded-lg border flex items-start gap-2 text-xs ${
                  resultStatus === 'correct'
                    ? 'bg-[#829779]/15 border-[#829779] text-[#495C42]'
                    : 'bg-[#E7B5A7]/30 border-[#C77456] text-[#704326]'
                }`}
              >
                {resultStatus === 'correct' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#829779] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#C77456] shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="font-semibold leading-snug">
                    {resultStatus === 'correct' ? question.successEn : question.hintEn}
                  </p>
                  <p className="text-[11px] mt-0.5 opacity-90 leading-snug">
                    {resultStatus === 'correct' ? question.successVi : question.hintVi}
                  </p>
                </div>
              </div>
            )}

            {solvedCount === CHALLENGE_QUESTIONS.length && (
              <div className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-[#5E7156]">
                <Sparkles className="w-3.5 h-3.5 text-[#EBCB86] shrink-0" />
                <span>All 4 grammar challenges completed! Ready for Our Family Timeline!</span>
              </div>
            )}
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
          <span>Next: Family Timeline</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </ScrapbookPrimaryButton>
      </div>
    </div>
  );
};
