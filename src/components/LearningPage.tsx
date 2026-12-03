import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, CheckCircle2, HelpCircle, Lightbulb, RotateCcw, X } from 'lucide-react';
import {
  ASSETS,
  DialogueTurn,
  STUDY_ITEMS,
  StudyGroup,
  StudyItem,
} from '../types';
import { IconNavButton, ScrapbookPrimaryButton } from './NavigationButton';
import { PaperNote } from './PaperNote';
import { StudyItemIllustration } from './ScrapbookArt';
import { ScrapbookPhoto } from './ScrapbookPhoto';

interface LearningPageProps {
  onPrev: () => void;
  onNext: () => void;
  placements: Record<string, StudyGroup | null>;
  onPlaceItem: (itemId: string, group: StudyGroup | null) => void;
  onResetActivity: () => void;
  sentenceChoice: { past: string; now: string };
  onUpdateSentence: (part: 'past' | 'now', value: string) => void;
  onShowMotherTurn: (turn: Omit<DialogueTurn, 'id'>) => void;
}

const PAST_SENTENCE_OPTIONS = [
  'learn mainly from printed books',
  'study with interactive smartboards',
  'use tablets for homework',
];

const NOW_SENTENCE_OPTIONS = [
  'use computers and tablets to learn',
  'write only on wooden slates',
  'avoid digital technology',
];

export const LearningPage: React.FC<LearningPageProps> = ({
  onPrev,
  onNext,
  placements,
  onPlaceItem,
  onResetActivity,
  sentenceChoice,
  onUpdateSentence,
  onShowMotherTurn,
}) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [dragOverGroup, setDragOverGroup] = useState<StudyGroup | 'tray' | null>(null);
  const [dragPreview, setDragPreview] = useState<{
    itemId: string;
    x: number;
    y: number;
  } | null>(null);

  const trayZoneRef = useRef<HTMLDivElement | null>(null);
  const pastZoneRef = useRef<HTMLDivElement | null>(null);
  const nowZoneRef = useRef<HTMLDivElement | null>(null);
  const dragSessionRef = useRef<{
    itemId: string;
    fromPlaced: boolean;
    startX: number;
    startY: number;
    isDragging: boolean;
  } | null>(null);

  const unplacedItems = STUDY_ITEMS.filter((item) => !placements[item.id]);
  const pastItems = STUDY_ITEMS.filter((item) => placements[item.id] === 'past');
  const nowItems = STUDY_ITEMS.filter((item) => placements[item.id] === 'now');
  const allSorted = unplacedItems.length === 0;

  const isSentenceCorrect =
    sentenceChoice.past === PAST_SENTENCE_OPTIONS[0] &&
    sentenceChoice.now === NOW_SENTENCE_OPTIONS[0];

  const attemptPlace = (item: StudyItem, targetGroup: StudyGroup) => {
    setSelectedItemId(null);
    setDragOverGroup(null);

    if (item.correctGroup === targetGroup) {
      onPlaceItem(item.id, targetGroup);

      const remainingAfter = STUDY_ITEMS.filter(
        (i) => i.id !== item.id && !placements[i.id]
      ).length;

      onShowMotherTurn({
        mood: 'encouraging',
        tone: 'success',
        mother: {
          speaker: 'Mother',
          en:
            remainingAfter === 0
              ? 'Excellent! You sorted all the learning tools! Now complete the comparison sentence below.'
              : targetGroup === 'now'
                ? `That's right! Today, students can use a ${item.label.toLowerCase()} to learn.`
                : `Well done! In the past, students learned mainly with a ${item.label.toLowerCase()}.`,
          vi:
            remainingAfter === 0
              ? 'Xuất sắc! Con đã phân loại đúng tất cả dụng cụ học tập rồi! Bây giờ hãy hoàn thành câu so sánh bên dưới nhé.'
              : targetGroup === 'now'
                ? `Đúng rồi! Ngày nay, học sinh có thể sử dụng ${item.label.toLowerCase()} để học tập.`
                : `Giỏi lắm! Ngày trước, học sinh chủ yếu học bằng ${item.label.toLowerCase()}.`,
        },
      });
    } else {
      onShowMotherTurn({
        mood: 'thinking',
        tone: 'hint',
        mother: {
          speaker: 'Mother',
          en: item.hintEn,
          vi: item.hintVi,
        },
      });
    }
  };

  const attemptPlaceRef = useRef(attemptPlace);
  attemptPlaceRef.current = attemptPlace;
  const onPlaceItemRef = useRef(onPlaceItem);
  onPlaceItemRef.current = onPlaceItem;

  const getDropTargetAtPoint = (
    clientX: number,
    clientY: number
  ): StudyGroup | 'tray' | null => {
    const zones: Array<{ target: StudyGroup | 'tray'; el: HTMLDivElement | null }> = [
      { target: 'past', el: pastZoneRef.current },
      { target: 'now', el: nowZoneRef.current },
      { target: 'tray', el: trayZoneRef.current },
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
        return zone.target;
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
        setSelectedItemId(null);
      }

      setDragPreview({
        itemId: session.itemId,
        x: e.clientX,
        y: e.clientY,
      });
      setDragOverGroup(getDropTargetAtPoint(e.clientX, e.clientY));
    };

    const handlePointerUp = (e: PointerEvent) => {
      const session = dragSessionRef.current;
      if (!session) return;
      dragSessionRef.current = null;
      setDragPreview(null);
      setDragOverGroup(null);

      if (session.isDragging) {
        const target = getDropTargetAtPoint(e.clientX, e.clientY);
        if (target === 'tray') {
          if (session.fromPlaced) {
            onPlaceItemRef.current(session.itemId, null);
          }
        } else if (target === 'past' || target === 'now') {
          const item = STUDY_ITEMS.find((i) => i.id === session.itemId);
          if (item) {
            attemptPlaceRef.current(item, target);
          }
        }
      } else if (!session.fromPlaced) {
        setSelectedItemId((prev) =>
          prev === session.itemId ? null : session.itemId
        );
      }
    };

    const handlePointerCancel = () => {
      if (!dragSessionRef.current) return;
      dragSessionRef.current = null;
      setDragPreview(null);
      setDragOverGroup(null);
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

  const handleZoneClick = (group: StudyGroup) => {
    if (!selectedItemId) return;
    const item = STUDY_ITEMS.find((i) => i.id === selectedItemId);
    if (item) {
      attemptPlace(item, group);
    }
  };

  const handleAskHint = () => {
    if (!allSorted) {
      const nextItem = unplacedItems[0];
      onShowMotherTurn({
        mood: 'thinking',
        tone: 'hint',
        mother: {
          speaker: 'Mother',
          en: `Here's a little hint. Look carefully at the learning tools! ${nextItem.hintEn}`,
          vi: `Mẹ gợi ý một chút nhé. Con hãy quan sát kỹ các dụng cụ học tập! ${nextItem.hintVi}`,
        },
      });
    } else {
      onShowMotherTurn({
        mood: 'explaining',
        tone: 'hint',
        mother: {
          speaker: 'Mother',
          en: 'Remember: "used to" talks about past study habits (printed books), while "nowadays" describes digital tools!',
          vi: 'Hãy nhớ nhé: "used to" nói về thói quen học tập ngày xưa (sách giấy), còn "nowadays" mô tả các thiết bị số ngày nay!',
        },
      });
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-between gap-2">
      <div className="grid grid-cols-1 md:grid-cols-12 items-start gap-4">
        <div className="md:col-span-7 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-stretch">
            <ScrapbookPhoto
              src={ASSETS.classroomPast}
              alt="Traditional Vietnamese classroom in the past with wooden desks and chalkboard"
              label="In the Past"
              labelPosition="top"
              tilt="left"
              tapeVariant="gold"
              sepia
              aspectClass="aspect-[16/9]"
            />
            <ScrapbookPhoto
              src={ASSETS.classroomNow}
              alt="Modern Vietnamese classroom with students using laptops and tablets"
              label="Nowadays"
              labelPosition="top"
              tilt="right"
              tapeVariant="sage"
              aspectClass="aspect-[16/9]"
            />
          </div>

          <PaperNote variant="ivory" dashed contentClassName="p-2.5 sm:p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
              <h2 className="font-serif-display font-bold text-sm sm:text-base text-[#704326]">
                Complete the Comparison Sentence
              </h2>
              <button
                type="button"
                onClick={handleAskHint}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#704326] bg-[#EBCB86]/50 hover:bg-[#EBCB86] px-2 py-0.5 rounded-md transition-colors cursor-pointer"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                <span>Hint · Gợi ý</span>
              </button>
            </div>

            <div className="text-xs sm:text-sm leading-relaxed text-[#704326] font-medium flex flex-wrap items-center gap-1.5">
              <span>“Students used to</span>
              <select
                aria-label="What students used to do in the past"
                value={sentenceChoice.past}
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdateSentence('past', val);
                  if (val === PAST_SENTENCE_OPTIONS[0]) {
                    const nowDone = sentenceChoice.now === NOW_SENTENCE_OPTIONS[0];
                    onShowMotherTurn({
                      mood: 'happy',
                      tone: 'success',
                      mother: {
                        speaker: 'Mother',
                        en: nowDone
                          ? 'That’s right! "Students used to learn mainly from printed books, but nowadays they use computers and tablets to learn."'
                          : 'Great start! Yes, students used to learn mainly from printed books. Now choose what they use nowadays!',
                        vi: nowDone
                          ? 'Đúng rồi! "Ngày trước học sinh chủ yếu học từ sách in, nhưng ngày nay các em sử dụng máy tính và máy tính bảng để học."'
                          : 'Khởi đầu rất tốt! Đúng là ngày xưa học sinh chủ yếu học từ sách in. Bây giờ con chọn tiếp vế ngày nay nhé!',
                      },
                    });
                  } else if (val) {
                    onShowMotherTurn({
                      mood: 'thinking',
                      tone: 'hint',
                      mother: {
                        speaker: 'Mother',
                        en: 'Not quite! Remember that "used to" describes what students did in the past, not modern digital devices.',
                        vi: 'Chưa chính xác lắm! Con hãy nhớ "used to" dùng để kể về điều học sinh từng làm trong quá khứ, không phải thiết bị hiện đại.',
                      },
                    });
                  }
                }}
                className="px-2 py-1 rounded-lg border-2 border-[#B98D61] bg-[#FFF8EB] text-[#704326] text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#829779] cursor-pointer"
              >
                <option value="">choose past habit...</option>
                {PAST_SENTENCE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <span>, but nowadays they</span>
              <select
                aria-label="What students do nowadays"
                value={sentenceChoice.now}
                onChange={(e) => {
                  const val = e.target.value;
                  onUpdateSentence('now', val);
                  if (val === NOW_SENTENCE_OPTIONS[0]) {
                    const pastDone = sentenceChoice.past === PAST_SENTENCE_OPTIONS[0];
                    onShowMotherTurn({
                      mood: 'happy',
                      tone: 'success',
                      mother: {
                        speaker: 'Mother',
                        en: pastDone
                          ? 'That’s right! "Students used to learn mainly from printed books, but nowadays they use computers and tablets to learn."'
                          : 'That is right for nowadays! Make sure the first blank matches the past too.',
                        vi: pastDone
                          ? 'Đúng rồi! "Ngày trước học sinh chủ yếu học từ sách in, nhưng ngày nay các em sử dụng máy tính và máy tính bảng để học."'
                          : 'Vế ngày nay đúng rồi đấy! Con kiểm tra lại chỗ trống đầu tiên để khớp với quá khứ nhé.',
                      },
                    });
                  } else if (val) {
                    onShowMotherTurn({
                      mood: 'thinking',
                      tone: 'hint',
                      mother: {
                        speaker: 'Mother',
                        en: 'Not quite! Look at the "Nowadays" photo again—which modern tools help students learn today?',
                        vi: 'Chưa chính xác lắm! Chúng ta cùng quan sát lại bức ảnh "Nowadays"—những thiết bị hiện đại nào giúp học sinh học tập ngày nay nhỉ?',
                      },
                    });
                  }
                }}
                className="px-2 py-1 rounded-lg border-2 border-[#B98D61] bg-[#FFF8EB] text-[#704326] text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#829779] cursor-pointer"
              >
                <option value="">choose modern habit...</option>
                {NOW_SENTENCE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              <span>.”</span>
            </div>

            {isSentenceCorrect && (
              <div className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#495C42]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#829779] shrink-0" />
                <span>Great comparison using “used to” and “nowadays”!</span>
              </div>
            )}
          </PaperNote>
        </div>

        <div className="md:col-span-5">
          <PaperNote variant="ivory" tape="gold" contentClassName="p-2.5 sm:p-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="font-serif-display font-bold text-base sm:text-lg text-[#704326]">
                  Find the Differences
                </h2>
                <p className="text-xs text-[#704326]/85">
                  Drag (or tap) each item into the right group!
                </p>
              </div>
              {Object.values(placements).some(Boolean) && (
                <button
                  type="button"
                  onClick={() => {
                    onResetActivity();
                    setSelectedItemId(null);
                  }}
                  title="Reset sorting activity"
                  aria-label="Reset sorting activity"
                  className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold text-[#704326] bg-[#EBCB86]/45 hover:bg-[#EBCB86] transition-colors cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <div
              ref={trayZoneRef}
              className={`my-2 min-h-[72px] p-2 rounded-lg border transition-colors ${
                dragOverGroup === 'tray'
                  ? 'bg-[#EBCB86]/35 border-[#829779] ring-2 ring-[#829779]/50'
                  : 'bg-[#F5E8D2]/75 border-[#B98D61]/40'
              }`}
            >
              {unplacedItems.length > 0 ? (
                <div className="grid grid-cols-2 gap-1.5">
                  {unplacedItems.map((item) => {
                    const isSelected = selectedItemId === item.id;
                    const isBeingDragged = dragPreview?.itemId === item.id;
                    return (
                      <div
                        key={item.id}
                        role="button"
                        tabIndex={0}
                        draggable={false}
                        onDragStart={(e) => e.preventDefault()}
                        onPointerDown={(e) => {
                          if (e.pointerType === 'mouse' && e.button !== 0) return;
                          e.preventDefault();
                          dragSessionRef.current = {
                            itemId: item.id,
                            fromPlaced: false,
                            startX: e.clientX,
                            startY: e.clientY,
                            isDragging: false,
                          };
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedItemId(isSelected ? null : item.id);
                          }
                        }}
                        className={`flex items-center gap-2 px-2 py-1.5 rounded-lg bg-[#FFF8EB] border-2 transition-all select-none touch-none cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] ${
                          isBeingDragged
                            ? 'opacity-40 border-[#829779]'
                            : isSelected
                              ? 'border-[#829779] ring-2 ring-[#829779]/50 -translate-y-0.5 shadow-md'
                              : 'border-[#B98D61]/60 hover:border-[#704326] shadow-sm'
                        }`}
                      >
                        <StudyItemIllustration
                          itemId={item.id}
                          className="w-8 h-7 shrink-0 pointer-events-none"
                        />
                        <span className="text-xs font-semibold text-[#704326] truncate pointer-events-none">
                          {item.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="h-[58px] flex flex-wrap items-center justify-center gap-2.5 text-[#495C42] font-semibold text-xs sm:text-sm text-center">
                  <span className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#829779] shrink-0" />
                    <span>All 4 study items sorted!</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onResetActivity();
                      setSelectedItemId(null);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FFF8EB] border border-[#B98D61]/60 hover:bg-[#EBCB86]/50 text-xs font-semibold text-[#704326] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Sort again</span>
                  </button>
                </div>
              )}
            </div>

            {selectedItemId && (
              <p className="text-center text-[11px] font-semibold text-[#5E7156] mb-1.5">
                Tap “In the Past” or “Nowadays” below to place it!
              </p>
            )}

            <div className="grid grid-cols-2 gap-2">
              {(['past', 'now'] as StudyGroup[]).map((group) => {
                const itemsInGroup = group === 'past' ? pastItems : nowItems;
                const isDragOver = dragOverGroup === group;
                return (
                  <div
                    key={group}
                    ref={group === 'past' ? pastZoneRef : nowZoneRef}
                    onClick={() => handleZoneClick(group)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleZoneClick(group);
                      }
                    }}
                    className={`min-h-[112px] rounded-xl border-2 border-dashed p-2 flex flex-col items-center transition-all ${
                      isDragOver
                        ? 'border-[#5E7156] bg-[#829779]/25 scale-[1.02] cursor-pointer'
                        : selectedItemId
                          ? 'border-[#829779] bg-[#829779]/15 cursor-pointer'
                          : 'border-[#B98D61]/70 bg-[#FFF8EB]/70'
                    }`}
                  >
                    <h3 className="font-serif-display font-bold text-xs sm:text-sm text-[#704326] mb-1.5 pointer-events-none">
                      {group === 'past' ? 'In the Past' : 'Nowadays'}
                    </h3>

                    {itemsInGroup.length === 0 ? (
                      <div className="flex-1 flex flex-col items-center justify-center text-[#B98D61] pointer-events-none">
                        <HelpCircle className="w-6 h-6 opacity-65" />
                      </div>
                    ) : (
                      <div className="w-full space-y-1">
                        {itemsInGroup.map((item) => {
                          const isBeingDragged = dragPreview?.itemId === item.id;
                          return (
                            <div
                              key={item.id}
                              draggable={false}
                              onDragStart={(e) => e.preventDefault()}
                              onPointerDown={(e) => {
                                if (e.pointerType === 'mouse' && e.button !== 0) return;
                                e.preventDefault();
                                e.stopPropagation();
                                dragSessionRef.current = {
                                  itemId: item.id,
                                  fromPlaced: true,
                                  startX: e.clientX,
                                  startY: e.clientY,
                                  isDragging: false,
                                };
                              }}
                              className={`flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#FFF8EB] border border-[#829779]/60 shadow-xs select-none touch-none cursor-grab active:cursor-grabbing transition-opacity ${
                                isBeingDragged ? 'opacity-40' : ''
                              }`}
                            >
                              <StudyItemIllustration itemId={item.id} className="w-6 h-5 shrink-0 pointer-events-none" />
                              <span className="text-[11px] font-semibold text-[#704326] truncate flex-1 pointer-events-none">
                                {item.label}
                              </span>
                              <button
                                type="button"
                                onPointerDown={(e) => e.stopPropagation()}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onPlaceItem(item.id, null);
                                }}
                                title={`Move ${item.label} back`}
                                aria-label={`Move ${item.label} back`}
                                className="p-0.5 rounded-full text-[#704326]/55 hover:text-[#704326] hover:bg-[#E7B5A7]/40 transition-colors cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </PaperNote>
        </div>
      </div>

      {dragPreview &&
        typeof document !== 'undefined' &&
        (() => {
          const draggedItem = STUDY_ITEMS.find(
            (i) => i.id === dragPreview.itemId
          );
          if (!draggedItem) return null;
          return createPortal(
            <div
              style={{ left: dragPreview.x, top: dragPreview.y }}
              className="fixed z-50 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex items-center gap-2 px-3 py-2 rounded-lg bg-[#FFF8EB] border-2 border-[#704326] shadow-xl rotate-3 scale-105"
            >
              <StudyItemIllustration
                itemId={draggedItem.id}
                className="w-8 h-7 shrink-0"
              />
              <span className="text-xs font-bold text-[#704326] whitespace-nowrap">
                {draggedItem.label}
              </span>
            </div>,
            document.body
          );
        })()}

      <div className="flex items-center justify-end gap-2 pt-0.5 shrink-0">
        <IconNavButton kind="back" onClick={onPrev} />
        <ScrapbookPrimaryButton
          variant="sage"
          onClick={onNext}
          className="px-4 py-1.5 text-xs sm:text-sm"
        >
          <span>Next: Family Life</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </ScrapbookPrimaryButton>
      </div>
    </div>
  );
};
