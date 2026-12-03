import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, RotateCcw, Sparkles, Trash2 } from 'lucide-react';
import { DialogueTurn, MEMORY_PHOTOS } from '../types';
import { IconNavButton, ScrapbookPrimaryButton } from './NavigationButton';
import { PaperNote } from './PaperNote';
import { ScrapbookPhoto } from './ScrapbookPhoto';

interface FamilyTimelinePageProps {
  onPrev: () => void;
  onGoHome: () => void;
  onRestartJourney: () => void;
  thenPhotos: string[];
  nowPhotos: string[];
  onPlaceTimelinePhoto: (era: 'then' | 'now', photoId: string) => void;
  onRemoveTimelinePhoto: (era: 'then' | 'now', photoId: string) => void;
  noteFields: { past: string; today: string; still: string };
  onUpdateNoteField: (field: 'past' | 'today' | 'still', value: string) => void;
  journeyFinished: boolean;
  onFinishJourney: () => void;
  onShowMotherTurn: (turn: Omit<DialogueTurn, 'id'>) => void;
}

const PAST_PRESETS = [
  'lived in big extended families and learned from printed books',
  'shared daily life closely with grandparents under one roof',
];

const TODAY_PRESETS = [
  'live in smaller households and use computers to learn',
  'enjoy more privacy and modern technology at school',
];

const STILL_PRESETS = [
  'love, respect, and care for one another every day',
  'gather for warm family meals and celebrate traditions together',
];

export const FamilyTimelinePage: React.FC<FamilyTimelinePageProps> = ({
  onPrev,
  onGoHome,
  onRestartJourney,
  thenPhotos,
  nowPhotos,
  onPlaceTimelinePhoto,
  onRemoveTimelinePhoto,
  noteFields,
  onUpdateNoteField,
  journeyFinished,
  onFinishJourney,
  onShowMotherTurn,
}) => {
  const [selectedTrayPhotoId, setSelectedTrayPhotoId] = useState<string | null>(
    null
  );
  const [dragOverEra, setDragOverEra] = useState<'then' | 'now' | null>(null);
  const [dragPreview, setDragPreview] = useState<{
    photoId: string;
    x: number;
    y: number;
  } | null>(null);

  const thenZoneRef = useRef<HTMLDivElement | null>(null);
  const nowZoneRef = useRef<HTMLDivElement | null>(null);
  const dragSessionRef = useRef<{
    photoId: string;
    startX: number;
    startY: number;
    isDragging: boolean;
  } | null>(null);

  const placedIds = new Set([...thenPhotos, ...nowPhotos]);
  const trayPhotos = MEMORY_PHOTOS.filter((p) => !placedIds.has(p.id));

  const attemptPlacePhoto = (photoId: string, targetEra: 'then' | 'now') => {
    setSelectedTrayPhotoId(null);
    setDragOverEra(null);

    const photo = MEMORY_PHOTOS.find((p) => p.id === photoId);
    if (!photo) return;

    if (photo.era !== targetEra) {
      onShowMotherTurn({
        mood: 'thinking',
        tone: 'hint',
        mother: {
          speaker: 'Mother',
          en:
            photo.era === 'then'
              ? `"${photo.title}" is an old memory from ${photo.year}! Try placing it on the THEN page.`
              : `"${photo.title}" shows life ${photo.year}! Place it on the NOW page.`,
          vi:
            photo.era === 'then'
              ? `"${photo.title}" là kỷ niệm xưa từ năm ${photo.year}! Con thử đặt ảnh vào trang THEN nhé.`
              : `"${photo.title}" là bức ảnh ngày nay (${photo.year})! Con hãy đặt vào trang NOW nhé.`,
        },
      });
      return;
    }

    onPlaceTimelinePhoto(targetEra, photoId);
    onShowMotherTurn({
      mood: 'happy',
      tone: 'success',
      mother: {
        speaker: 'Mother',
        en: `Lovely! "${photo.title}" fits perfectly under ${
          targetEra === 'then' ? 'THEN' : 'NOW'
        }.`,
        vi: `Tuyệt lắm! Bức ảnh "${photo.title}" rất phù hợp với cột ${
          targetEra === 'then' ? 'THEN (Ngày trước)' : 'NOW (Ngày nay)'
        }.`,
      },
    });
  };

  const attemptPlacePhotoRef = useRef(attemptPlacePhoto);
  attemptPlacePhotoRef.current = attemptPlacePhoto;

  const getDropEraAtPoint = (
    clientX: number,
    clientY: number
  ): 'then' | 'now' | null => {
    const zones: Array<{ era: 'then' | 'now'; el: HTMLDivElement | null }> = [
      { era: 'then', el: thenZoneRef.current },
      { era: 'now', el: nowZoneRef.current },
    ];
    for (const zone of zones) {
      if (!zone.el) continue;
      const rect = zone.el.getBoundingClientRect();
      const pad = 6;
      if (
        clientX >= rect.left - pad &&
        clientX <= rect.right + pad &&
        clientY >= rect.top - pad &&
        clientY <= rect.bottom + pad
      ) {
        return zone.era;
      }
    }
    return null;
  };

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session) return;

      if (!session.isDragging) {
        const dist = Math.hypot(
          e.clientX - session.startX,
          e.clientY - session.startY
        );
        if (dist < 4) return;
        session.isDragging = true;
        setSelectedTrayPhotoId(null);
      }

      setDragPreview({
        photoId: session.photoId,
        x: e.clientX,
        y: e.clientY,
      });
      setDragOverEra(getDropEraAtPoint(e.clientX, e.clientY));
    };

    const handlePointerUp = (e: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session) return;
      dragSessionRef.current = null;
      setDragPreview(null);
      setDragOverEra(null);

      if (session.isDragging) {
        const targetEra = getDropEraAtPoint(e.clientX, e.clientY);
        if (targetEra) {
          attemptPlacePhotoRef.current(session.photoId, targetEra);
        }
      } else {
        setSelectedTrayPhotoId((prev) =>
          prev === session.photoId ? null : session.photoId
        );
      }
    };

    const handlePointerCancel = () => {
      if (!dragSessionRef.current) return;
      dragSessionRef.current = null;
      setDragPreview(null);
      setDragOverEra(null);
    };

    document.addEventListener('pointermove', handlePointerMove, true);
    document.addEventListener('pointerup', handlePointerUp, true);
    document.addEventListener('pointercancel', handlePointerCancel, true);
    window.addEventListener('blur', handlePointerCancel);
    return () => {
      document.removeEventListener('pointermove', handlePointerMove, true);
      document.removeEventListener('pointerup', handlePointerUp, true);
      document.removeEventListener('pointercancel', handlePointerCancel, true);
      window.removeEventListener('blur', handlePointerCancel);
    };
  }, []);

  const handleFinishClick = () => {
    if (
      !noteFields.past.trim() ||
      !noteFields.today.trim() ||
      !noteFields.still.trim()
    ) {
      onShowMotherTurn({
        mood: 'encouraging',
        tone: 'hint',
        mother: {
          speaker: 'Mother',
          en: 'Almost there! Please complete all three sentences in "Our Family Through Time" before finishing.',
          vi: 'Sắp xong rồi! Con hãy điền đầy đủ cả ba chỗ trống trong ghi chú "Our Family Through Time" trước khi hoàn thành nhé.',
        },
      });
      return;
    }

    onFinishJourney();
    onShowMotherTurn({
      mood: 'happy',
      tone: 'success',
      mother: {
        speaker: 'Mother',
        en: "You did it! I'm so proud of you. Our family story connects the past, present, and future!",
        vi: 'Con làm được rồi! Mẹ rất tự hào về con. Câu chuyện gia đình mình đã kết nối quá khứ, hiện tại và tương lai!',
      },
    });
  };

  return (
    <div className="flex-1 flex flex-col justify-between gap-2">
      {journeyFinished && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 h-80 overflow-hidden z-30"
        >
          {[
            { left: '10%', delay: '0s', color: 'bg-[#EBCB86]' },
            { left: '24%', delay: '0.7s', color: 'bg-[#E7B5A7]' },
            { left: '40%', delay: '1.2s', color: 'bg-[#829779]' },
            { left: '56%', delay: '0.3s', color: 'bg-[#EBCB86]' },
            { left: '72%', delay: '1.0s', color: 'bg-[#E7B5A7]' },
            { left: '86%', delay: '0.5s', color: 'bg-[#829779]' },
          ].map((petal, idx) => (
            <span
              key={idx}
              style={{ left: petal.left, animationDelay: petal.delay }}
              className={`animate-petal absolute top-0 w-3 h-3 rounded-full ${petal.color} opacity-80`}
            />
          ))}
        </div>
      )}

      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 items-start gap-4">
        <div className="md:col-span-7 space-y-2.5">
          <div className="relative rounded-xl border-2 border-[#B98D61] bg-[#E8D2B0] p-2 shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-0 relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute inset-y-2 left-1/2 -translate-x-1/2 w-4 bg-gradient-to-r from-[#704326]/20 via-[#704326]/35 to-[#704326]/20 z-10 pointer-events-none rounded-full"
              />

              {/* Left Page: THEN */}
              <div
                ref={thenZoneRef}
                onClick={() =>
                  selectedTrayPhotoId &&
                  attemptPlacePhoto(selectedTrayPhotoId, 'then')
                }
                className={`min-h-[168px] p-2.5 sm:pr-3.5 rounded-l-lg border transition-colors ${
                  dragOverEra === 'then'
                    ? 'bg-[#DEC49A] border-[#5E7156] ring-2 ring-[#829779] cursor-pointer'
                    : selectedTrayPhotoId
                      ? 'bg-[#E5CEAA] border-[#829779] ring-2 ring-[#829779]/50 cursor-pointer'
                      : 'bg-[#E7D0AF] border-[#B98D61]/60'
                }`}
              >
                <div className="text-center mb-1.5">
                  <span className="font-serif-display font-bold text-base sm:text-lg tracking-wider text-[#704326] border-b-2 border-[#704326]/40 pb-0.5">
                    THEN
                  </span>
                </div>

                {thenPhotos.length === 0 ? (
                  <div className="h-28 border-2 border-dashed border-[#704326]/35 rounded-lg flex items-center justify-center p-3 text-center">
                    <p className="text-xs font-medium text-[#704326]/75">
                      Drop or tap past memories here
                    </p>
                  </div>
                ) : (
                  <div
                    className={
                      thenPhotos.length > 1
                        ? 'grid grid-cols-2 gap-2 items-start'
                        : 'max-w-[200px] mx-auto'
                    }
                  >
                    {thenPhotos.map((pid) => {
                      const p = MEMORY_PHOTOS.find((m) => m.id === pid);
                      if (!p) return null;
                      return (
                        <div key={p.id} className="relative">
                          <ScrapbookPhoto
                            src={p.src}
                            alt={p.title}
                            caption={`${p.title} (${p.year})`}
                            tapeVariant="gold"
                            sepia
                            tilt="left"
                            aspectClass="aspect-[16/10]"
                          />
                          {!journeyFinished && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onRemoveTimelinePhoto('then', p.id);
                              }}
                              aria-label={`Remove ${p.title}`}
                              className="absolute top-1.5 right-1.5 p-1 rounded-full bg-[#FFF8EB]/90 text-[#704326] shadow hover:bg-[#E7B5A7] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right Page: NOW */}
              <div
                ref={nowZoneRef}
                onClick={() =>
                  selectedTrayPhotoId &&
                  attemptPlacePhoto(selectedTrayPhotoId, 'now')
                }
                className={`min-h-[168px] p-2.5 sm:pl-3.5 rounded-r-lg border transition-colors ${
                  dragOverEra === 'now'
                    ? 'bg-[#EDD6A4] border-[#5E7156] ring-2 ring-[#829779] cursor-pointer'
                    : selectedTrayPhotoId
                      ? 'bg-[#F3E2BD] border-[#829779] ring-2 ring-[#829779]/50 cursor-pointer'
                      : 'bg-[#F2DFB4] border-[#B98D61]/60'
                }`}
              >
                <div className="text-center mb-1.5">
                  <span className="font-serif-display font-bold text-base sm:text-lg tracking-wider text-[#704326] border-b-2 border-[#704326]/40 pb-0.5">
                    NOW
                  </span>
                </div>

                {nowPhotos.length === 0 ? (
                  <div className="h-28 border-2 border-dashed border-[#704326]/35 rounded-lg flex items-center justify-center p-3 text-center">
                    <p className="text-xs font-medium text-[#704326]/75">
                      Drop or tap present memories here
                    </p>
                  </div>
                ) : (
                  <div
                    className={
                      nowPhotos.length > 1
                        ? 'grid grid-cols-2 gap-2 items-start'
                        : 'max-w-[200px] mx-auto'
                    }
                  >
                    {nowPhotos.map((pid) => {
                      const p = MEMORY_PHOTOS.find((m) => m.id === pid);
                      if (!p) return null;
                      return (
                        <div key={p.id} className="relative">
                          <ScrapbookPhoto
                            src={p.src}
                            alt={p.title}
                            caption={`${p.title} (${p.year})`}
                            tapeVariant="sage"
                            tilt="right"
                            aspectClass="aspect-[16/10]"
                          />
                          {!journeyFinished && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onRemoveTimelinePhoto('now', p.id);
                              }}
                              aria-label={`Remove ${p.title}`}
                              className="absolute top-1.5 right-1.5 p-1 rounded-full bg-[#FFF8EB]/90 text-[#704326] shadow hover:bg-[#E7B5A7] cursor-pointer"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>

          {trayPhotos.length > 0 && (
            <PaperNote variant="ivory" contentClassName="p-2 sm:p-2.5">
              <p className="text-xs font-semibold text-[#704326] mb-1.5">
                {selectedTrayPhotoId
                  ? 'Tap the THEN or NOW page above to glue your photo!'
                  : 'Memory Photos — drag (or tap) a photo onto THEN or NOW:'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {trayPhotos.map((photo) => {
                  const isSelected = selectedTrayPhotoId === photo.id;
                  const isBeingDragged = dragPreview?.photoId === photo.id;
                  return (
                    <div
                      key={photo.id}
                      role="button"
                      tabIndex={0}
                      draggable={false}
                      onDragStart={(e) => e.preventDefault()}
                      onPointerDown={(e) => {
                        if (e.pointerType === 'mouse' && e.button !== 0) return;
                        e.preventDefault();
                        dragSessionRef.current = {
                          photoId: photo.id,
                          startX: e.clientX,
                          startY: e.clientY,
                          isDragging: false,
                        };
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedTrayPhotoId(isSelected ? null : photo.id);
                        }
                      }}
                      className={`p-1 pb-1.5 bg-[#FFF8EB] rounded border text-left transition-all select-none touch-none cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] ${
                        isBeingDragged
                          ? 'opacity-40 border-[#829779]'
                          : isSelected
                            ? 'border-[#829779] ring-2 ring-[#829779] -translate-y-0.5 shadow-md'
                            : 'border-[#B98D61]/60 hover:-translate-y-0.5 shadow-sm'
                      }`}
                    >
                      <div className="aspect-[16/10] overflow-hidden bg-[#E9DAC0] pointer-events-none">
                        <img
                          src={photo.src}
                          alt={photo.title}
                          draggable={false}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full object-cover ${
                            photo.era === 'then' ? 'sepia-[0.22]' : ''
                          }`}
                        />
                      </div>
                      <span className="block mt-0.5 font-hand text-xs text-[#704326] truncate pointer-events-none">
                        {photo.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </PaperNote>
          )}
        </div>

        <div className="md:col-span-5">
          <PaperNote variant="lined" torn tape="gold" contentClassName="p-2.5 sm:p-3">
            <h2 className="font-serif-display font-bold text-base sm:text-lg text-[#704326] mb-1.5 text-center">
              Our Family Through Time
            </h2>

            <div className="space-y-1.5 text-[#704326]">
              <p className="text-xs font-semibold">
                Our family has changed in many ways.
              </p>

              <div>
                <label className="block text-xs font-bold mb-0.5" htmlFor="note-past">
                  In the past, we...
                </label>
                <div className="flex flex-wrap gap-1 mb-1">
                  {PAST_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      disabled={journeyFinished}
                      onClick={() => onUpdateNoteField('past', preset)}
                      className="text-[11px] leading-tight px-1.5 py-0.5 rounded bg-[#F5E8D2] hover:bg-[#EBCB86]/50 border border-[#B98D61]/50 text-[#704326] text-left cursor-pointer disabled:opacity-60"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
                <input
                  id="note-past"
                  type="text"
                  disabled={journeyFinished}
                  value={noteFields.past}
                  onChange={(e) => onUpdateNoteField('past', e.target.value)}
                  placeholder="write or pick a phrase..."
                  className="w-full px-2.5 py-1 rounded-md border border-[#B98D61]/70 bg-[#FFF8EB]/90 text-xs text-[#704326] focus:outline-none focus:ring-2 focus:ring-[#829779] disabled:bg-[#F5E8D2]/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-0.5" htmlFor="note-today">
                  Today, we...
                </label>
                <div className="flex flex-wrap gap-1 mb-1">
                  {TODAY_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      disabled={journeyFinished}
                      onClick={() => onUpdateNoteField('today', preset)}
                      className="text-[11px] leading-tight px-1.5 py-0.5 rounded bg-[#F5E8D2] hover:bg-[#EBCB86]/50 border border-[#B98D61]/50 text-[#704326] text-left cursor-pointer disabled:opacity-60"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
                <input
                  id="note-today"
                  type="text"
                  disabled={journeyFinished}
                  value={noteFields.today}
                  onChange={(e) => onUpdateNoteField('today', e.target.value)}
                  placeholder="write or pick a phrase..."
                  className="w-full px-2.5 py-1 rounded-md border border-[#B98D61]/70 bg-[#FFF8EB]/90 text-xs text-[#704326] focus:outline-none focus:ring-2 focus:ring-[#829779] disabled:bg-[#F5E8D2]/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold mb-0.5" htmlFor="note-still">
                  However, we still...
                </label>
                <div className="flex flex-wrap gap-1 mb-1">
                  {STILL_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      disabled={journeyFinished}
                      onClick={() => onUpdateNoteField('still', preset)}
                      className="text-[11px] leading-tight px-1.5 py-0.5 rounded bg-[#F5E8D2] hover:bg-[#EBCB86]/50 border border-[#B98D61]/50 text-[#704326] text-left cursor-pointer disabled:opacity-60"
                    >
                      + {preset}
                    </button>
                  ))}
                </div>
                <input
                  id="note-still"
                  type="text"
                  disabled={journeyFinished}
                  value={noteFields.still}
                  onChange={(e) => onUpdateNoteField('still', e.target.value)}
                  placeholder="write or pick a phrase..."
                  className="w-full px-2.5 py-1 rounded-md border border-[#B98D61]/70 bg-[#FFF8EB]/90 text-xs text-[#704326] focus:outline-none focus:ring-2 focus:ring-[#829779] disabled:bg-[#F5E8D2]/50"
                />
              </div>
            </div>

            <div className="mt-2.5 flex flex-col items-center gap-2">
              {!journeyFinished ? (
                <ScrapbookPrimaryButton
                  onClick={handleFinishClick}
                  className="w-full sm:w-auto px-5 py-2 text-xs sm:text-sm"
                >
                  <span>Finish Our Journey</span>
                  <Sparkles className="w-4 h-4" />
                </ScrapbookPrimaryButton>
              ) : (
                <div className="w-full p-2.5 rounded-xl bg-[#829779]/18 border-2 border-[#829779] text-center space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 font-serif-display font-bold text-sm text-[#495C42]">
                    <CheckCircle2 className="w-4 h-4 text-[#829779]" />
                    <span>Family Memory Album Completed!</span>
                  </div>
                  <p className="text-xs text-[#704326] leading-snug">
                    “Our family has changed in many ways. In the past, we{' '}
                    {noteFields.past}. Today, we {noteFields.today}. However, we still{' '}
                    {noteFields.still}.”
                  </p>
                  <div className="pt-0.5 flex flex-wrap justify-center gap-2">
                    <ScrapbookPrimaryButton
                      variant="sage"
                      onClick={onRestartJourney}
                      className="px-3.5 py-1.5 text-xs"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Review Journey from Start</span>
                    </ScrapbookPrimaryButton>
                  </div>
                </div>
              )}
            </div>
          </PaperNote>
        </div>
      </div>

      {dragPreview &&
        typeof document !== 'undefined' &&
        (() => {
          const draggedPhoto = MEMORY_PHOTOS.find(
            (p) => p.id === dragPreview.photoId
          );
          if (!draggedPhoto) return null;
          return createPortal(
            <div
              style={{ left: dragPreview.x, top: dragPreview.y }}
              className="fixed z-50 -translate-x-1/2 -translate-y-1/2 pointer-events-none w-32 p-1.5 pb-2 bg-[#FFF8EB] rounded border-2 border-[#704326] shadow-xl rotate-3 scale-105"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#E9DAC0]">
                <img
                  src={draggedPhoto.src}
                  alt={draggedPhoto.title}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-cover ${
                    draggedPhoto.era === 'then' ? 'sepia-[0.22]' : ''
                  }`}
                />
              </div>
              <span className="block mt-0.5 font-hand text-xs font-bold text-[#704326] truncate">
                {draggedPhoto.title}
              </span>
            </div>,
            document.body
          );
        })()}

      <div className="flex items-center justify-end gap-2 pt-0.5 shrink-0">
        <IconNavButton kind="back" onClick={onPrev} />
        <IconNavButton kind="home" onClick={onGoHome} />
      </div>
    </div>
  );
};
