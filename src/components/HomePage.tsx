import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, ScreenId } from '../types';
import { ScrapbookPrimaryButton } from './NavigationButton';
import {
  FloralSticker,
  PaperPlaneSticker,
  VintageCameraSticker,
} from './ScrapbookArt';
import { ScrapbookPhoto } from './ScrapbookPhoto';

interface HomePageProps {
  onStartExploring: () => void;
  highestUnlockedIndex: number;
  onSelectScreen: (screen: ScreenId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onStartExploring,
  highestUnlockedIndex,
  onSelectScreen,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  const hasResumableProgress = highestUnlockedIndex > 1;
  const resumeTargetIndex = Math.min(highestUnlockedIndex, 5);
  const resumeMap: ScreenId[] = [
    'home',
    'memory-box',
    'learning',
    'family-life',
    'language-challenge',
    'timeline',
  ];
  const resumeScreen = resumeMap[resumeTargetIndex];

  return (
    <div className="flex-1 flex items-center">
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-5 w-full">
        {/* Left: Main Hero Title, Tagline, Intro, CTA, Polaroid & Camera accents */}
        <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="relative w-full max-w-lg">
            <PaperPlaneSticker className="hidden sm:block absolute -top-4 right-3 w-10 h-8 rotate-6 opacity-85 pointer-events-none" />
            <FloralSticker
              variant="gold"
              className="hidden sm:block absolute -left-3 top-6 w-7 h-7 -rotate-12 pointer-events-none"
            />

            <div className="torn-paper-card paper-shadow bg-[#FFF8EB]/95 px-5 sm:px-7 py-3.5 sm:py-4">
              <h1 className="font-serif-display font-bold tracking-tight leading-[1.04] text-3xl sm:text-4xl xl:text-[42px]">
                <span className="block text-[#704326]">OUR FAMILY:</span>
                <span className="block text-[#829779] mt-0.5">THEN AND NOW</span>
              </h1>
              <p className="font-hand text-xl sm:text-2xl text-[#704326] mt-1">
                Two Generations, One Family Story
              </p>
            </div>
          </div>

          <div className="mt-2.5 max-w-md torn-paper-ribbon paper-shadow bg-[#FFF8EB] px-5 py-2 -rotate-1">
            <p className="text-xs sm:text-sm text-[#704326] font-medium leading-snug">
              Discover the past, understand the present, and connect generations.
            </p>
            <p className="text-[11px] sm:text-xs text-[#704326]/75 mt-0.5">
              Khám phá quá khứ, thấu hiểu hiện tại và gắn kết các thế hệ gia đình.
            </p>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <ScrapbookPrimaryButton
              onClick={onStartExploring}
              className="px-6 py-2.5 text-sm sm:text-base"
            >
              <span>START EXPLORING</span>
              <ArrowRight className="w-4 h-4" />
            </ScrapbookPrimaryButton>

            {hasResumableProgress && (
              <button
                type="button"
                onClick={() => onSelectScreen(resumeScreen)}
                className="px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#704326] underline underline-offset-4 decoration-[#B98D61] hover:text-[#5B351D] transition-colors cursor-pointer"
              >
                Continue journey →
              </button>
            )}
          </div>

          <div className="mt-3 flex items-end justify-center lg:justify-start gap-2.5 sm:gap-3 w-full">
            <div className="w-20 sm:w-24 -rotate-6 shrink-0">
              <ScrapbookPhoto
                src={ASSETS.familyPast}
                alt="Grandparents and family memory"
                tapeVariant="gold"
                sepia
                aspectClass="aspect-[4/3]"
                className="p-1 pb-2"
              />
            </div>
            <div className="w-20 sm:w-22 rotate-3 -ml-3 mb-0.5 shrink-0 hidden sm:block">
              <ScrapbookPhoto
                src={ASSETS.classroomPast}
                alt="School days in the past"
                tapeVariant="sage"
                sepia
                aspectClass="aspect-[4/3]"
                className="p-1 pb-2"
              />
            </div>
            <div className="-ml-1 mb-0.5 shrink-0 drop-shadow-md -rotate-6">
              <VintageCameraSticker className="w-20 sm:w-22 h-16 sm:h-[70px]" />
            </div>
          </div>
        </div>

        {/* Right: Mother & Daughter Reading Album Illustration */}
        <div className="lg:col-span-6 flex justify-center items-center">
          <div className="relative w-full max-w-[460px]">
            <span
              aria-hidden="true"
              className="washi-tape-sage w-20 h-4 -rotate-12 absolute -top-2 left-6 z-20 pointer-events-none"
            />
            <span
              aria-hidden="true"
              className="washi-tape-rose w-20 h-4 rotate-12 absolute -top-2 right-6 z-20 pointer-events-none"
            />

            <div className="bg-[#FFF8EB] p-2.5 sm:p-3 rounded-xl border-2 border-[#B98D61]/55 polaroid-shadow rotate-1">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#E9DAC0]">
                {!heroImgError ? (
                  <img
                    src={ASSETS.motherDaughterAlbum}
                    alt="Vietnamese mother and daughter warmly reading an old family photo album together"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center p-4 text-center bg-[#F5E8D2] font-hand text-xl text-[#704326]">
                    Mother & Daughter Reading the Family Photo Album
                  </div>
                )}
              </div>
              <p className="font-hand text-lg sm:text-xl text-center text-[#704326] mt-1.5">
                “Every old photo holds a story waiting to be told.”
              </p>
            </div>

            <FloralSticker
              variant="rose"
              className="absolute -bottom-2.5 -right-2 w-8 h-8 rotate-12 z-20 pointer-events-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
