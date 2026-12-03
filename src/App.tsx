import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FamilyLifePage } from './components/FamilyLifePage';
import { FamilyTimelinePage } from './components/FamilyTimelinePage';
import { HomePage } from './components/HomePage';
import { LanguageChallengePage } from './components/LanguageChallengePage';
import { LearningPage } from './components/LearningPage';
import { MemoryBoxPage } from './components/MemoryBoxPage';
import { MotherGuidePanel } from './components/MotherGuidePanel';
import { IconNavButton } from './components/NavigationButton';
import { ProgressIndicator } from './components/ProgressIndicator';
import {
  BotanicalCorner,
  FloralSticker,
  LightbulbDoodle,
  PaperPlaneSticker,
} from './components/ScrapbookArt';
import { ScrapbookHeader } from './components/ScrapbookHeader';
import {
  ASSETS,
  DialogueTurn,
  MEMORY_PHOTOS,
  MotherGuidanceState,
  SCREEN_ORDER,
  ScreenId,
  StudyGroup,
} from './types';

const STORAGE_KEY = 'our_family_then_and_now_session_v5';

const INITIAL_COMPLETED: Record<ScreenId, boolean> = {
  home: true,
  'memory-box': false,
  learning: false,
  'family-life': false,
  'language-challenge': false,
  timeline: false,
};

function getDefaultGuidanceForScreen(
  screen: ScreenId,
  options?: { boxOpened?: boolean; journeyFinished?: boolean }
): MotherGuidanceState {
  switch (screen) {
    case 'home':
      return {
        activeTurnIndex: 0,
        turns: [
          {
            id: 'home-turn-1',
            mood: 'happy',
            tone: 'default',
            mother: {
              speaker: 'Mother',
              en: "Hello! I'm so happy you're here. Today, we're going to explore some wonderful family memories together!",
              vi: 'Xin chào! Mẹ rất vui vì con có mặt ở đây. Hôm nay, chúng ta sẽ cùng khám phá những ký ức gia đình thật thú vị nhé!',
            },
          },
          {
            id: 'home-turn-2',
            mood: 'encouraging',
            tone: 'default',
            mother: {
              speaker: 'Mother',
              en: 'Look at our photo album beside us. Whenever you are ready, press Start Exploring to open my old memory box!',
              vi: 'Con hãy nhìn cuốn album ảnh bên cạnh nhé. Khi nào sẵn sàng, con nhấn Start Exploring để mở hộp ký ức của mẹ!',
            },
          },
        ],
      };
    case 'memory-box':
      return options?.boxOpened
        ? {
            activeTurnIndex: 0,
            turns: [
              {
                id: 'box-opened-default',
                mood: 'happy',
                tone: 'default',
                mother: {
                  speaker: 'Mother',
                  en: 'Click any Polaroid photograph to take a closer look and read the story behind it.',
                  vi: 'Con hãy nhấn vào từng bức ảnh Polaroid để xem thật kỹ và đọc câu chuyện phía sau nhé.',
                },
              },
            ],
          }
        : {
            activeTurnIndex: 0,
            turns: [
              {
                id: 'box-turn-1',
                mood: 'surprised',
                tone: 'default',
                mother: {
                  speaker: 'Mother',
                  en: 'Look what I found! This wooden box is full of old family photographs.',
                  vi: 'Con xem mẹ tìm thấy gì này! Chiếc hộp gỗ này chứa rất nhiều bức ảnh gia đình cũ.',
                },
                daughter: {
                  speaker: 'Daughter',
                  en: "Wow! Can we open it and discover our family's stories?",
                  vi: 'Ôi thích quá! Chúng ta có thể mở hộp ra và khám phá những câu chuyện gia đình mình không ạ?',
                },
              },
              {
                id: 'box-turn-2',
                mood: 'happy',
                tone: 'default',
                mother: {
                  speaker: 'Mother',
                  en: 'Of course! Click Open the Album to reveal our precious photos.',
                  vi: 'Tất nhiên rồi! Con hãy nhấn Open the Album để mở ra những bức ảnh quý giá nhé.',
                },
              },
            ],
          };
    case 'learning':
      return {
        activeTurnIndex: 0,
        turns: [
          {
            id: 'learning-turn-1',
            mood: 'explaining',
            tone: 'default',
            mother: {
              speaker: 'Mother',
              en: 'When I was your age, we mainly learned from textbooks and handwritten notes.',
              vi: 'Khi bằng tuổi con, mẹ chủ yếu học bằng sách giáo khoa và ghi chép bằng tay.',
            },
          },
          {
            id: 'learning-turn-2',
            mood: 'surprised',
            tone: 'default',
            mother: {
              speaker: 'Mother',
              en: 'Look at these two classrooms. What about your classroom today—what differences can you see?',
              vi: 'Con hãy quan sát hai lớp học này. Còn lớp học của con ngày nay thì sao—con thấy những điểm khác biệt nào?',
            },
            daughter: {
              speaker: 'Daughter',
              en: 'Today, students use laptops and tablets to explore lessons!',
              vi: 'Ngày nay học sinh sử dụng máy tính xách tay và máy tính bảng để khám phá bài học ạ!',
            },
          },
          {
            id: 'learning-turn-3',
            mood: 'encouraging',
            tone: 'default',
            mother: {
              speaker: 'Mother',
              en: 'Now drag or tap each learning item into In the Past or Nowadays, then complete the sentence below.',
              vi: 'Bây giờ con hãy kéo hoặc nhấn để xếp từng dụng cụ học tập vào nhóm Ngày trước hoặc Ngày nay, rồi hoàn thành câu bên dưới nhé.',
            },
          },
        ],
      };
    case 'family-life':
      return {
        activeTurnIndex: 0,
        turns: [
          {
            id: 'family-turn-1',
            mood: 'happy',
            tone: 'default',
            mother: {
              speaker: 'Mother',
              en: 'Look at this family photograph! We used to have big family gatherings with grandparents.',
              vi: 'Con nhìn bức ảnh gia đình này nhé! Ngày trước, gia đình mình thường có những buổi sum họp đông đủ cùng ông bà.',
            },
          },
          {
            id: 'family-turn-2',
            mood: 'explaining',
            tone: 'default',
            mother: {
              speaker: 'Mother',
              en: 'Do you enjoy spending time with your grandparents? Look at both photos and choose what has changed in Choose the changes.',
              vi: 'Con có thích dành thời gian bên ông bà không? Hãy quan sát cả hai bức ảnh và chọn những điều đã thay đổi ở khung bên cạnh nhé.',
            },
            daughter: {
              speaker: 'Daughter',
              en: 'Yes! Families may be smaller today, but sharing meals together is still wonderful.',
              vi: 'Có ạ! Gia đình ngày nay có thể ít người hơn, nhưng những bữa cơm quây quần vẫn thật tuyệt vời.',
            },
          },
        ],
      };
    case 'language-challenge':
      return {
        activeTurnIndex: 0,
        turns: [
          {
            id: 'lang-turn-1',
            mood: 'explaining',
            tone: 'default',
            mother: {
              speaker: 'Mother',
              en: "Let's practise some useful expressions! Look at the four pastel grammar cards on the left.",
              vi: 'Chúng ta cùng luyện tập một số mẫu câu hữu ích nhé! Con hãy nhìn bốn thẻ ngữ pháp màu pastel ở bên trái.',
            },
          },
          {
            id: 'lang-turn-2',
            mood: 'encouraging',
            tone: 'default',
            mother: {
              speaker: 'Mother',
              en: 'Tap any note card to see an example, then complete each sentence on the right and click Check.',
              vi: 'Con có thể nhấn vào từng thẻ ghi chú để xem ví dụ, sau đó hoàn thành từng câu bên phải và nhấn Check nhé.',
            },
          },
        ],
      };
    case 'timeline':
      return options?.journeyFinished
        ? {
            activeTurnIndex: 0,
            turns: [
              {
                id: 'timeline-finished',
                mood: 'happy',
                tone: 'success',
                mother: {
                  speaker: 'Mother',
                  en: "You did it! I'm so proud of you. Our family story connects the past, present, and future!",
                  vi: 'Con làm được rồi! Mẹ rất tự hào về con. Câu chuyện gia đình mình đã kết nối quá khứ, hiện tại và tương lai!',
                },
              },
            ],
          }
        : {
            activeTurnIndex: 0,
            turns: [
              {
                id: 'timeline-turn-1',
                mood: 'encouraging',
                tone: 'default',
                mother: {
                  speaker: 'Mother',
                  en: "We've discovered so many interesting changes! Now, let's put our memories together and create our family timeline.",
                  vi: 'Chúng ta đã khám phá được rất nhiều thay đổi thú vị! Bây giờ, hãy cùng sắp xếp những kỷ niệm và tạo dòng thời gian gia đình nhé!',
                },
              },
              {
                id: 'timeline-turn-2',
                mood: 'explaining',
                tone: 'default',
                mother: {
                  speaker: 'Mother',
                  en: 'Place old photos on the THEN page, modern photos on the NOW page, and complete Our Family Through Time.',
                  vi: 'Con hãy đặt ảnh xưa vào trang THEN, ảnh hiện tại vào trang NOW và hoàn thành ghi chú Our Family Through Time nhé.',
                },
              },
            ],
          };
  }
}

interface SavedSessionState {
  currentScreen: ScreenId;
  highestUnlockedIndex: number;
  completedScreens: Record<ScreenId, boolean>;
  boxOpened: boolean;
  selectedPhotoId: string;
  learningPlacements: Record<string, StudyGroup | null>;
  learningSentence: { past: string; now: string };
  familyChanges: string[];
  familyTradition: string;
  challengeAnswers: Record<number, string>;
  challengeChecked: Record<number, 'correct' | 'wrong' | null>;
  thenPhotos: string[];
  nowPhotos: string[];
  timelineNote: { past: string; today: string; still: string };
  journeyFinished: boolean;
}

function loadSavedSession(): Partial<SavedSessionState> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Partial<SavedSessionState>;
  } catch {
    return {};
  }
}

export default function App() {
  const initial = useMemo(() => loadSavedSession(), []);
  const feedbackSeqRef = useRef(0);

  const [currentScreen, setCurrentScreen] = useState<ScreenId>(
    initial.currentScreen || 'home'
  );
  const [highestUnlockedIndex, setHighestUnlockedIndex] = useState<number>(
    initial.highestUnlockedIndex ?? 1
  );
  const [completedScreens, setCompletedScreens] = useState<
    Record<ScreenId, boolean>
  >(initial.completedScreens || INITIAL_COMPLETED);

  const [boxOpened, setBoxOpened] = useState<boolean>(initial.boxOpened ?? false);
  const [selectedPhotoId, setSelectedPhotoId] = useState<string>(
    initial.selectedPhotoId || MEMORY_PHOTOS[0].id
  );

  const [learningPlacements, setLearningPlacements] = useState<
    Record<string, StudyGroup | null>
  >(
    initial.learningPlacements || {
      textbook: null,
      notebook: null,
      computer: null,
      tablet: null,
    }
  );
  const [learningSentence, setLearningSentence] = useState<{
    past: string;
    now: string;
  }>(
    initial.learningSentence || {
      past: '',
      now: '',
    }
  );

  const [familyChanges, setFamilyChanges] = useState<string[]>(
    initial.familyChanges || []
  );
  const [familyTradition, setFamilyTradition] = useState<string>(
    initial.familyTradition || ''
  );

  const [challengeAnswers, setChallengeAnswers] = useState<
    Record<number, string>
  >(initial.challengeAnswers || {});
  const [challengeChecked, setChallengeChecked] = useState<
    Record<number, 'correct' | 'wrong' | null>
  >(initial.challengeChecked || {});

  const [thenPhotos, setThenPhotos] = useState<string[]>(
    initial.thenPhotos || ['family-1985']
  );
  const [nowPhotos, setNowPhotos] = useState<string[]>(
    initial.nowPhotos || ['family-today']
  );
  const [timelineNote, setTimelineNote] = useState<{
    past: string;
    today: string;
    still: string;
  }>(
    initial.timelineNote || {
      past: '',
      today: '',
      still: '',
    }
  );
  const [journeyFinished, setJourneyFinished] = useState<boolean>(
    initial.journeyFinished ?? false
  );

  const [guidance, setGuidance] = useState<MotherGuidanceState>(() =>
    getDefaultGuidanceForScreen(initial.currentScreen || 'home', {
      boxOpened: initial.boxOpened,
      journeyFinished: initial.journeyFinished,
    })
  );
  const [isMotherVisible, setIsMotherVisible] = useState<boolean>(true);

  useEffect(() => {
    try {
      const payload: SavedSessionState = {
        currentScreen,
        highestUnlockedIndex,
        completedScreens,
        boxOpened,
        selectedPhotoId,
        learningPlacements,
        learningSentence,
        familyChanges,
        familyTradition,
        challengeAnswers,
        challengeChecked,
        thenPhotos,
        nowPhotos,
        timelineNote,
        journeyFinished,
      };
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }
  }, [
    currentScreen,
    highestUnlockedIndex,
    completedScreens,
    boxOpened,
    selectedPhotoId,
    learningPlacements,
    learningSentence,
    familyChanges,
    familyTradition,
    challengeAnswers,
    challengeChecked,
    thenPhotos,
    nowPhotos,
    timelineNote,
    journeyFinished,
  ]);

  const showMotherTurn = useCallback(
    (turn: Omit<DialogueTurn, 'id'>) => {
      feedbackSeqRef.current += 1;
      setGuidance({
        activeTurnIndex: 0,
        turns: [{ ...turn, id: `turn-${feedbackSeqRef.current}` }],
      });
      setIsMotherVisible(true);
    },
    []
  );

  const handleToggleMotherNarration = useCallback(() => {
    setIsMotherVisible((prev) => {
      if (!prev) {
        setGuidance(
          getDefaultGuidanceForScreen(currentScreen, {
            boxOpened,
            journeyFinished,
          })
        );
      }
      return !prev;
    });
  }, [boxOpened, currentScreen, journeyFinished]);

  const handleNextTurn = useCallback(() => {
    setGuidance((prev) => ({
      ...prev,
      activeTurnIndex: Math.min(prev.activeTurnIndex + 1, prev.turns.length - 1),
    }));
  }, []);

  const handleReplayTurns = useCallback(() => {
    feedbackSeqRef.current += 1;
    setGuidance((prev) => ({
      turns: prev.turns.map((t, idx) => ({
        ...t,
        id: `replay-${feedbackSeqRef.current}-${idx}`,
      })),
      activeTurnIndex: 0,
    }));
  }, []);

  const navigateTo = (target: ScreenId) => {
    const idx = SCREEN_ORDER.findIndex((s) => s.id === target);
    setHighestUnlockedIndex((prev) => Math.max(prev, idx));
    setCurrentScreen(target);
    setGuidance(
      getDefaultGuidanceForScreen(target, { boxOpened, journeyFinished })
    );
    setIsMotherVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const completeAndGo = (from: ScreenId, to: ScreenId) => {
    setCompletedScreens((prev) => ({ ...prev, [from]: true }));
    navigateTo(to);
  };

  const handleOpenMemoryBox = () => {
    if (!boxOpened) {
      setBoxOpened(true);
      setCompletedScreens((prev) => ({ ...prev, 'memory-box': true }));
      const activePhoto =
        MEMORY_PHOTOS.find((p) => p.id === selectedPhotoId) || MEMORY_PHOTOS[0];
      showMotherTurn({
        mood: 'happy',
        tone: 'success',
        mother: {
          speaker: 'Mother',
          en: `Here are our precious memories! Let's start with "${activePhoto.title}" (${activePhoto.year}): ${activePhoto.storyEn}`,
          vi: `Đây là những kỷ niệm quý giá của nhà mình! Hãy bắt đầu với "${activePhoto.title}" (${activePhoto.year}): ${activePhoto.storyVi}`,
        },
      });
    }
  };

  const handlePlaceLearningItem = (itemId: string, group: StudyGroup | null) => {
    setLearningPlacements((prev) => {
      const next = { ...prev, [itemId]: group };
      const allDone = Object.values(next).every((v) => v !== null);
      if (allDone) {
        setCompletedScreens((c) => ({ ...c, learning: true }));
      }
      return next;
    });
  };

  const handleToggleFamilyChange = (id: string) => {
    setFamilyChanges((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      if (
        next.includes('smaller-family') &&
        next.includes('more-privacy') &&
        next.includes('different-daily-life')
      ) {
        setCompletedScreens((c) => ({ ...c, 'family-life': true }));
      }
      return next;
    });
  };

  const handleCheckChallenge = (
    questionId: number,
    status: 'correct' | 'wrong'
  ) => {
    setChallengeChecked((prev) => {
      const next = { ...prev, [questionId]: status };
      if (status === 'correct') {
        setCompletedScreens((c) => ({ ...c, 'language-challenge': true }));
      }
      return next;
    });
  };

  const handlePlaceTimelinePhoto = (era: 'then' | 'now', photoId: string) => {
    if (era === 'then') {
      setThenPhotos((prev) =>
        prev.includes(photoId) ? prev : [...prev, photoId]
      );
    } else {
      setNowPhotos((prev) =>
        prev.includes(photoId) ? prev : [...prev, photoId]
      );
    }
  };

  const handleRemoveTimelinePhoto = (era: 'then' | 'now', photoId: string) => {
    if (era === 'then') {
      setThenPhotos((prev) => prev.filter((id) => id !== photoId));
    } else {
      setNowPhotos((prev) => prev.filter((id) => id !== photoId));
    }
  };

  const handleFinishJourney = () => {
    setJourneyFinished(true);
    setCompletedScreens((prev) => ({ ...prev, timeline: true }));
  };

  const handleRestartJourney = () => {
    setCurrentScreen('home');
    setGuidance(getDefaultGuidanceForScreen('home'));
    setIsMotherVisible(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderScreenHeaderRibbon = () => {
    switch (currentScreen) {
      case 'memory-box':
        return (
          <ScrapbookHeader
            icon="book"
            title="The Family Memory Box"
            subtitle="Let's explore the precious photos and discover our family's journey!"
          />
        );
      case 'learning':
        return (
          <ScrapbookHeader
            icon="gradcap"
            title="Learning Then and Now"
            subtitle="How has the way we learn changed?"
            extraDecor={
              <PaperPlaneSticker className="w-11 h-9 rotate-6 opacity-85 animate-gentle-float" />
            }
          />
        );
      case 'family-life':
        return (
          <ScrapbookHeader
            icon="house"
            title="Family Life: Then and Now"
            subtitle="What has changed in our family?"
            extraDecor={
              <FloralSticker variant="gold" className="w-8 h-8 rotate-12 animate-gentle-float" />
            }
          />
        );
      case 'language-challenge':
        return (
          <ScrapbookHeader
            icon="abc"
            title="A Little Language Challenge"
            subtitle="Let's practise some useful expressions!"
            extraDecor={
              <div className="flex items-center gap-2">
                <FloralSticker variant="gold" className="w-7 h-7 animate-gentle-float" />
                <LightbulbDoodle className="w-9 h-11 -rotate-6 animate-gentle-float" />
              </div>
            }
          />
        );
      case 'timeline':
        return (
          <ScrapbookHeader
            icon="compass"
            title="Our Family Timeline"
            subtitle="Let's create our family timeline together!"
            extraDecor={<FloralSticker variant="rose" className="w-8 h-8 animate-gentle-float" />}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="scrapbook-canvas min-h-screen lg:h-screen w-full p-1.5 sm:p-2 flex flex-col">
      <div className="relative flex-1 min-h-0 w-full max-w-[1440px] mx-auto rounded-2xl border-2 border-[#B98D61]/45 bg-[#F5E8D2]/80 shadow-[0_18px_48px_-14px_rgba(112,67,38,0.28)] overflow-x-clip lg:overflow-y-auto flex flex-col">
        <BotanicalCorner className="pointer-events-none absolute -bottom-3 -left-4 w-32 h-20 opacity-65 z-0" />
        <BotanicalCorner
          flip
          className="pointer-events-none absolute -bottom-3 -right-4 w-32 h-20 opacity-65 z-0"
        />

        {/* Shared Compact Top Navigation Bar */}
        <header className="relative z-20 shrink-0 flex flex-wrap items-center justify-between gap-2 px-3 sm:px-5 py-1 border-b border-dashed border-[#B98D61]/45 bg-[#FFF8EB]/45">
          <div className="flex items-center gap-2">
            <IconNavButton
              kind="home"
              onClick={() => navigateTo('home')}
              label="Home"
            />
            <span className="font-serif-display font-bold text-xs sm:text-sm tracking-wide text-[#5E7156] border-b-2 border-[#829779] px-1 py-0.5 whitespace-nowrap shrink-0">
              English 9 · Unit 6
            </span>
          </div>

          <div className="order-3 lg:order-2 w-full lg:w-auto flex justify-center">
            <ProgressIndicator
              currentScreen={currentScreen}
              completedScreens={completedScreens}
              highestUnlockedIndex={highestUnlockedIndex}
              onSelectScreen={navigateTo}
            />
          </div>

          <div className="order-2 lg:order-3 flex items-center">
            <button
              type="button"
              onClick={handleToggleMotherNarration}
              aria-expanded={isMotherVisible}
              className={`inline-flex items-center gap-1.5 rounded-full border pl-1 pr-2.5 py-0.5 text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#704326] ${
                isMotherVisible
                  ? 'bg-[#704326] text-[#FFF8EB] border-[#5B351D] shadow-sm'
                  : 'bg-[#FFF8EB]/90 text-[#704326] border-[#B98D61]/70 hover:bg-[#F5E8D2] shadow-xs'
              }`}
            >
              <img
                src={ASSETS.motherPortrait}
                alt="Mother"
                referrerPolicy="no-referrer"
                className="w-6 h-6 rounded-full object-cover object-top border border-[#B98D61]/60 shrink-0"
              />
              <span className="whitespace-nowrap">
                {isMotherVisible ? 'Ẩn lời dẫn' : 'Mẹ dẫn chuyện'}
              </span>
            </button>
          </div>
        </header>

        {/* Main Content Container */}
        <div className="relative z-10 flex-1 min-h-0 px-3 sm:px-6 pt-3 pb-2.5 max-w-7xl w-full mx-auto flex flex-col gap-3 sm:gap-4">
          {currentScreen === 'home' ? (
            <AnimatePresence>
              {isMotherVisible && (
                <motion.div
                  key="mother-home-guide"
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="shrink-0 max-w-3xl"
                >
                  <MotherGuidePanel
                    guidance={guidance}
                    onNextTurn={handleNextTurn}
                    onReplayTurns={handleReplayTurns}
                    onClose={() => setIsMotherVisible(false)}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            <div className="shrink-0 grid grid-cols-1 lg:grid-cols-12 items-start gap-3 lg:gap-4 pb-1">
              <div className={isMotherVisible ? 'lg:col-span-5' : 'lg:col-span-12'}>
                {renderScreenHeaderRibbon()}
              </div>

              <AnimatePresence>
                {isMotherVisible && (
                  <motion.div
                    key="mother-inner-guide"
                    initial={{ opacity: 0, y: -10, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                    className="lg:col-span-7"
                  >
                    <MotherGuidePanel
                      guidance={guidance}
                      onNextTurn={handleNextTurn}
                      onReplayTurns={handleReplayTurns}
                      onClose={() => setIsMotherVisible(false)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Full-Width Primary Scrapbook Stage with Smooth Page Transition */}
          <main className="flex-1 min-h-0 flex flex-col justify-between pt-2 sm:pt-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentScreen}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: 'easeOut' }}
                className="flex-1 min-h-0 flex flex-col justify-between"
              >
            {currentScreen === 'home' && (
              <HomePage
                onStartExploring={() => completeAndGo('home', 'memory-box')}
                highestUnlockedIndex={highestUnlockedIndex}
                onSelectScreen={navigateTo}
              />
            )}

            {currentScreen === 'memory-box' && (
              <MemoryBoxPage
                onPrev={() => navigateTo('home')}
                onNext={() => completeAndGo('memory-box', 'learning')}
                boxOpened={boxOpened}
                onOpenBox={handleOpenMemoryBox}
                selectedPhotoId={selectedPhotoId}
                onSelectPhoto={(id) => {
                  setSelectedPhotoId(id);
                  const photo = MEMORY_PHOTOS.find((p) => p.id === id);
                  if (photo) {
                    showMotherTurn({
                      mood: 'surprised',
                      tone: 'default',
                      mother: {
                        speaker: 'Mother',
                        en: `${photo.title} (${photo.year}) — ${photo.storyEn}`,
                        vi: `${photo.title} (${photo.year}) — ${photo.storyVi}`,
                      },
                    });
                  }
                }}
              />
            )}

            {currentScreen === 'learning' && (
              <LearningPage
                onPrev={() => navigateTo('memory-box')}
                onNext={() => completeAndGo('learning', 'family-life')}
                placements={learningPlacements}
                onPlaceItem={handlePlaceLearningItem}
                onResetActivity={() => {
                  setLearningPlacements({
                    textbook: null,
                    notebook: null,
                    computer: null,
                    tablet: null,
                  });
                  setGuidance(getDefaultGuidanceForScreen('learning'));
                  setIsMotherVisible(true);
                }}
                sentenceChoice={learningSentence}
                onUpdateSentence={(part, value) =>
                  setLearningSentence((prev) => ({ ...prev, [part]: value }))
                }
                onShowMotherTurn={showMotherTurn}
              />
            )}

            {currentScreen === 'family-life' && (
              <FamilyLifePage
                onPrev={() => navigateTo('learning')}
                onNext={() =>
                  completeAndGo('family-life', 'language-challenge')
                }
                selectedChanges={familyChanges}
                onToggleChange={handleToggleFamilyChange}
                selectedTradition={familyTradition}
                onSelectTradition={setFamilyTradition}
                onShowMotherTurn={showMotherTurn}
              />
            )}

            {currentScreen === 'language-challenge' && (
              <LanguageChallengePage
                onPrev={() => navigateTo('family-life')}
                onNext={() => completeAndGo('language-challenge', 'timeline')}
                selectedAnswers={challengeAnswers}
                checkedResults={challengeChecked}
                onSelectAnswer={(qId, opt) => {
                  setChallengeAnswers((prev) => ({ ...prev, [qId]: opt }));
                  setChallengeChecked((prev) => ({ ...prev, [qId]: null }));
                }}
                onCheckAnswer={handleCheckChallenge}
                onShowMotherTurn={showMotherTurn}
              />
            )}

            {currentScreen === 'timeline' && (
              <FamilyTimelinePage
                onPrev={() => navigateTo('language-challenge')}
                onGoHome={() => navigateTo('home')}
                onRestartJourney={handleRestartJourney}
                thenPhotos={thenPhotos}
                nowPhotos={nowPhotos}
                onPlaceTimelinePhoto={handlePlaceTimelinePhoto}
                onRemoveTimelinePhoto={handleRemoveTimelinePhoto}
                noteFields={timelineNote}
                onUpdateNoteField={(field, value) =>
                  setTimelineNote((prev) => ({ ...prev, [field]: value }))
                }
                journeyFinished={journeyFinished}
                onFinishJourney={handleFinishJourney}
                onShowMotherTurn={showMotherTurn}
              />
            )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
