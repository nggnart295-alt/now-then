import React from 'react';
import { Camera } from 'lucide-react';
import { MEMORY_PHOTOS } from '../types';
import { IconNavButton, ScrapbookPrimaryButton } from './NavigationButton';
import { PaperNote } from './PaperNote';
import {
  FloralSticker,
  PocketWatchSticker,
  WoodenMemoryBox,
} from './ScrapbookArt';
import { ScrapbookPhoto } from './ScrapbookPhoto';

interface MemoryBoxPageProps {
  onPrev: () => void;
  onNext: () => void;
  boxOpened: boolean;
  onOpenBox: () => void;
  selectedPhotoId: string;
  onSelectPhoto: (photoId: string) => void;
}

export const MemoryBoxPage: React.FC<MemoryBoxPageProps> = ({
  onPrev,
  onNext,
  boxOpened,
  onOpenBox,
  selectedPhotoId,
  onSelectPhoto,
}) => {
  const activePhoto =
    MEMORY_PHOTOS.find((p) => p.id === selectedPhotoId) || MEMORY_PHOTOS[0];

  return (
    <div className="flex-1 flex flex-col justify-between gap-2">
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-4 lg:gap-6">
        {/* Left: Wooden Memory Box + Revealed Photo Picker */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative w-full flex items-center justify-center">
            <PocketWatchSticker className="hidden sm:block absolute -top-2 right-8 w-12 h-15 rotate-12 drop-shadow-md z-20 pointer-events-none" />
            <FloralSticker
              variant="rose"
              className="hidden sm:block absolute bottom-2 left-6 w-7 h-7 -rotate-12 z-20 pointer-events-none"
            />
            <WoodenMemoryBox opened={boxOpened} onClick={onOpenBox} />
          </div>

          {boxOpened ? (
            <div className="w-full mt-2.5 max-w-md">
              <p className="text-center text-xs font-semibold text-[#704326] mb-1.5">
                Choose a memory photo · Chọn một bức ảnh kỷ niệm:
              </p>
              <div className="grid grid-cols-4 gap-2">
                {MEMORY_PHOTOS.map((photo) => {
                  const isActive = photo.id === activePhoto.id;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => onSelectPhoto(photo.id)}
                      className={`p-1 pb-1.5 bg-[#FFF8EB] rounded border transition-all text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] ${
                        isActive
                          ? 'border-[#829779] ring-2 ring-[#829779] -translate-y-0.5 shadow-md'
                          : 'border-[#B98D61]/50 hover:-translate-y-0.5 shadow-sm'
                      }`}
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-[#E9DAC0]">
                        <img
                          src={photo.src}
                          alt={photo.title}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${
                            photo.era === 'then' ? 'sepia-[0.2]' : ''
                          }`}
                        />
                      </div>
                      <span className="block mt-0.5 font-hand text-xs leading-tight text-[#704326] truncate">
                        {photo.year} · {photo.era === 'then' ? 'Then' : 'Now'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <PaperNote
              variant="ivory"
              torn
              className="mt-2.5 max-w-sm text-center"
              contentClassName="py-2 px-4"
            >
              <p className="text-xs sm:text-sm font-medium text-[#704326]">
                Click <strong>Open the Album</strong> to reveal our old family photographs!
              </p>
              <p className="text-[11px] text-[#704326]/75 mt-0.5">
                Nhấn <strong>Open the Album</strong> để mở hộp ảnh kỷ niệm gia đình.
              </p>
            </PaperNote>
          )}
        </div>

        {/* Right: Featured Large Polaroid + Open the Album CTA */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="w-full max-w-[300px]">
            <ScrapbookPhoto
              src={activePhoto.src}
              alt={activePhoto.title}
              caption={`${activePhoto.title} · ${activePhoto.year}`}
              tilt="right"
              tapeVariant="gold"
              sepia={activePhoto.era === 'then'}
              aspectClass="aspect-[16/10]"
            />
          </div>

          {boxOpened && (
            <PaperNote
              variant="ivory"
              className="mt-2 max-w-[380px] w-full"
              contentClassName="p-2.5"
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#5E7156]">
                {activePhoto.caption}
              </p>
              <p className="text-xs sm:text-sm text-[#704326] mt-0.5 leading-snug">
                {activePhoto.storyEn}
              </p>
              <p className="text-[11px] sm:text-xs text-[#704326]/80 mt-0.5 leading-snug">
                {activePhoto.storyVi}
              </p>
            </PaperNote>
          )}

          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3">
            {!boxOpened ? (
              <ScrapbookPrimaryButton onClick={onOpenBox} className="px-6 py-2.5 text-sm sm:text-base">
                <span>Open the Album</span>
                <Camera className="w-4 h-4" />
              </ScrapbookPrimaryButton>
            ) : (
              <ScrapbookPrimaryButton
                variant="sage"
                onClick={onNext}
                className="px-6 py-2.5 text-sm sm:text-base"
              >
                <span>Continue to Learning →</span>
              </ScrapbookPrimaryButton>
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-0.5 shrink-0">
        <IconNavButton kind="back" onClick={onPrev} />
        <IconNavButton kind="next" onClick={onNext} />
      </div>
    </div>
  );
};
