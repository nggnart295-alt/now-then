export type ScreenId =
  | 'home'
  | 'memory-box'
  | 'learning'
  | 'family-life'
  | 'language-challenge'
  | 'timeline';

export const SCREEN_ORDER: { id: ScreenId; label: string; shortLabel: string }[] = [
  { id: 'home', label: 'Home', shortLabel: 'Home' },
  { id: 'memory-box', label: 'The Family Memory Box', shortLabel: 'Memory Box' },
  { id: 'learning', label: 'Learning Then and Now', shortLabel: 'Learning' },
  { id: 'family-life', label: 'Family Life: Then and Now', shortLabel: 'Family Life' },
  { id: 'language-challenge', label: 'A Little Language Challenge', shortLabel: 'Language' },
  { id: 'timeline', label: 'Our Family Timeline', shortLabel: 'Timeline' },
];

export const ASSETS = {
  motherDaughterAlbum: '/src/assets/images/mother_daughter_album_1796303492122.jpg',
  motherPortrait: '/src/assets/images/mother_portrait_1796303488790.jpg',
  familyPast: '/src/assets/images/family_past_photo_1796303493968.jpg',
  familyNow: '/src/assets/images/family_now_photo_1796303490803.jpg',
  classroomPast: '/src/assets/images/classroom_past_photo_1796303491767.jpg',
  classroomNow: '/src/assets/images/classroom_now_photo_1796303491497.jpg',
} as const;

export type MotherMood = 'happy' | 'surprised' | 'thinking' | 'explaining' | 'encouraging';

export interface DialogueLine {
  speaker: 'Mother' | 'Daughter';
  en: string;
  vi: string;
}

export interface DialogueTurn {
  id: string;
  mother: DialogueLine;
  daughter?: DialogueLine;
  mood: MotherMood;
  tone?: 'default' | 'success' | 'hint';
}

export interface MotherGuidanceState {
  turns: DialogueTurn[];
  activeTurnIndex: number;
}

export interface MemoryPhoto {
  id: string;
  title: string;
  era: 'then' | 'now';
  year: string;
  caption: string;
  storyEn: string;
  storyVi: string;
  src: string;
}

export const MEMORY_PHOTOS: MemoryPhoto[] = [
  {
    id: 'family-1985',
    title: 'Grandparents & Family Dinner',
    era: 'then',
    year: '1985',
    caption: 'Three generations around one table',
    storyEn:
      'Back in 1985, grandparents, parents, and children often lived under the same roof and shared every meal together.',
    storyVi:
      'Vào năm 1985, ông bà, bố mẹ và con cái thường sống chung dưới một mái nhà và quây quần bên nhau trong mỗi bữa cơm.',
    src: ASSETS.familyPast,
  },
  {
    id: 'school-1988',
    title: 'My Old Village Classroom',
    era: 'then',
    year: '1988',
    caption: 'Wooden desks & printed books',
    storyEn:
      'When I went to school in 1988, students learned mostly from printed textbooks, wooden chalkboards, and handwritten paper notebooks.',
    storyVi:
      'Khi mẹ đi học năm 1988, học sinh chủ yếu học từ sách giáo khoa giấy, bảng đen và vở viết tay.',
    src: ASSETS.classroomPast,
  },
  {
    id: 'family-today',
    title: 'Our Cozy Family Meal',
    era: 'now',
    year: 'Today',
    caption: 'Smaller household, same warm love',
    storyEn:
      'Nowadays, many families live in smaller apartments, yet sharing warm meals and caring for one another stays just as precious.',
    storyVi:
      'Ngày nay, nhiều gia đình sống trong những căn hộ nhỏ hơn, nhưng những bữa cơm ấm áp và tình yêu thương dành cho nhau vẫn luôn quý giá.',
    src: ASSETS.familyNow,
  },
  {
    id: 'school-today',
    title: 'Your Digital Classroom',
    era: 'now',
    year: 'Today',
    caption: 'Laptops, tablets & smartboards',
    storyEn:
      'In your classroom today, students use laptops, tablets, and interactive screens to explore lessons in exciting new ways.',
    storyVi:
      'Trong lớp học ngày nay của con, học sinh sử dụng máy tính xách tay, máy tính bảng và màn hình tương tác để khám phá bài học theo nhiều cách mới mẻ.',
    src: ASSETS.classroomNow,
  },
];

export type StudyGroup = 'past' | 'now';

export interface StudyItem {
  id: 'textbook' | 'notebook' | 'computer' | 'tablet';
  label: string;
  correctGroup: StudyGroup;
  hintEn: string;
  hintVi: string;
}

export const STUDY_ITEMS: StudyItem[] = [
  {
    id: 'textbook',
    label: 'Textbook',
    correctGroup: 'past',
    hintEn:
      "Here's a little hint: before digital screens, students mainly read printed textbooks. Which group does it belong to?",
    hintVi:
      'Mẹ gợi ý một chút nhé: trước khi có màn hình điện tử, học sinh chủ yếu đọc sách giáo khoa in. Đồ vật này thuộc nhóm nào nhỉ?',
  },
  {
    id: 'notebook',
    label: 'Notebook',
    correctGroup: 'past',
    hintEn:
      'Look carefully at the old classroom photo—students wrote all their lessons by hand in paper notebooks!',
    hintVi:
      'Con hãy quan sát kỹ bức ảnh lớp học xưa nhé—học sinh viết toàn bộ bài học bằng tay vào vở giấy đấy!',
  },
  {
    id: 'computer',
    label: 'Computer',
    correctGroup: 'now',
    hintEn:
      'Take another look at the modern classroom photo! Students use computers to study nowadays.',
    hintVi:
      'Con nhìn lại bức ảnh lớp học hiện đại nhé! Ngày nay học sinh sử dụng máy tính để học tập.',
  },
  {
    id: 'tablet',
    label: 'Tablet',
    correctGroup: 'now',
    hintEn:
      'Think about modern learning tools! Touch-screen tablets are used in classrooms nowadays.',
    hintVi:
      'Con hãy nghĩ về các dụng cụ học tập hiện đại nhé! Máy tính bảng cảm ứng được dùng trong lớp học ngày nay.',
  },
];

export interface FamilyChangeOption {
  id: string;
  label: string;
  isChange: boolean;
  feedbackEn: string;
  feedbackVi: string;
}

export const FAMILY_CHANGE_OPTIONS: FamilyChangeOption[] = [
  {
    id: 'smaller-family',
    label: 'Smaller family',
    isChange: true,
    feedbackEn:
      'Excellent! Nuclear families with parents and children are much more common today than large extended households.',
    feedbackVi:
      'Rất tốt! Ngày nay gia đình hạt nhân gồm bố mẹ và con cái phổ biến hơn nhiều so với đại gia đình nhiều thế hệ.',
  },
  {
    id: 'more-privacy',
    label: 'More privacy',
    isChange: true,
    feedbackEn:
      'Yes, well spotted! With smaller households and individual rooms, family members often have more personal privacy.',
    feedbackVi:
      'Đúng rồi, con quan sát rất tinh! Với gia đình ít người và phòng riêng, các thành viên thường có nhiều không gian riêng tư hơn.',
  },
  {
    id: 'same-love',
    label: 'Same family love',
    isChange: false,
    feedbackEn:
      'Not quite a change! Family love has stayed the SAME across generations—it is still warm and strong today.',
    feedbackVi:
      'Đây không phải là điểm thay đổi đâu con! Tình cảm gia đình vẫn GIỮ NGUYÊN qua các thế hệ—ngày nay vẫn luôn ấm áp và bền chặt.',
  },
  {
    id: 'different-daily-life',
    label: 'Different daily life',
    isChange: true,
    feedbackEn:
      'Right! Daily routines, work, and free-time activities have changed a lot between my childhood and yours.',
    feedbackVi:
      'Chính xác! Thói quen sinh hoạt, công việc và hoạt động giải trí hằng ngày đã thay đổi rất nhiều từ thời thơ ấu của mẹ đến nay.',
  },
];

export interface GrammarCard {
  id: string;
  verb: string;
  pattern: string;
  example: string;
  exampleVi: string;
  explanationEn: string;
  explanationVi: string;
  colorClass: string;
  tapeClass: string;
}

export const GRAMMAR_CARDS: GrammarCard[] = [
  {
    id: 'enjoy',
    verb: 'enjoy',
    pattern: '+ V-ing',
    example: 'I enjoy reading old family stories.',
    exampleVi: 'Mình thích đọc những câu chuyện gia đình xưa.',
    explanationEn: 'After "enjoy", we always use a verb ending in -ing (V-ing) to talk about hobbies.',
    explanationVi: 'Sau động từ "enjoy", chúng ta luôn dùng động từ thêm đuôi -ing (V-ing) để nói về sở thích.',
    colorClass: 'bg-[#F3DC9F]',
    tapeClass: 'washi-tape-sage',
  },
  {
    id: 'prefer',
    verb: 'prefer',
    pattern: '+ V-ing',
    example: 'Grandma prefers cooking traditional dishes.',
    exampleVi: 'Bà thích nấu các món ăn truyền thống hơn.',
    explanationEn: 'We use "prefer + V-ing" to express what someone likes doing more in general.',
    explanationVi: 'Chúng ta dùng "prefer + V-ing" để diễn tả việc ai đó thích làm hơn nói chung.',
    colorClass: 'bg-[#C9D8C0]',
    tapeClass: 'washi-tape',
  },
  {
    id: 'decide',
    verb: 'decide',
    pattern: '+ to V',
    example: 'They decided to move to a bigger city.',
    exampleVi: 'Họ đã quyết định chuyển đến một thành phố lớn hơn.',
    explanationEn: 'Remember: "decide" is followed by "to + base verb" (to V) to show a choice or plan.',
    explanationVi: 'Hãy nhớ nhé: sau "decide" là "to + động từ nguyên mẫu" (to V) để thể hiện một quyết định hay kế hoạch.',
    colorClass: 'bg-[#EFE2C8]',
    tapeClass: 'washi-tape-rose',
  },
  {
    id: 'expect',
    verb: 'expect',
    pattern: '+ to V',
    example: 'Parents expect children to respect elders.',
    exampleVi: 'Cha mẹ mong đợi con cái kính trọng người lớn tuổi.',
    explanationEn: 'After "expect" (or "expect someone"), we use "to + base verb" (to V).',
    explanationVi: 'Sau "expect" (hoặc "expect + tân ngữ"), chúng ta dùng "to + động từ nguyên mẫu" (to V).',
    colorClass: 'bg-[#F1C9BE]',
    tapeClass: 'washi-tape-sage',
  },
];

export interface ChallengeQuestion {
  id: number;
  beforeBlank: string;
  afterBlank: string;
  sentenceVi: string;
  targetVerb: string;
  options: string[];
  correctAnswer: string;
  successEn: string;
  successVi: string;
  hintEn: string;
  hintVi: string;
}

export const CHALLENGE_QUESTIONS: ChallengeQuestion[] = [
  {
    id: 1,
    beforeBlank: 'I enjoy',
    afterBlank: 'old family stories.',
    sentenceVi: 'Mình thích đọc những câu chuyện gia đình xưa.',
    targetVerb: 'enjoy',
    options: ['read', 'reading', 'to read'],
    correctAnswer: 'reading',
    successEn: 'Great! Remember: after "enjoy", we use a verb ending in -ing.',
    successVi: 'Rất tốt! Hãy nhớ rằng sau "enjoy", chúng ta sử dụng động từ có đuôi -ing.',
    hintEn: 'Not quite! Take a look at the yellow note card on the left—what form comes after "enjoy"?',
    hintVi: 'Chưa chính xác lắm! Con hãy xem lại thẻ ghi chú màu vàng bên trái—sau "enjoy" ta dùng dạng động từ nào nhé?',
  },
  {
    id: 2,
    beforeBlank: 'My grandparents prefer',
    afterBlank: 'in a peaceful village.',
    sentenceVi: 'Ông bà của mình thích sống ở một ngôi làng yên bình hơn.',
    targetVerb: 'prefer',
    options: ['live', 'living', 'to living'],
    correctAnswer: 'living',
    successEn: 'Well done! "Prefer + V-ing" expresses a general preference.',
    successVi: 'Làm tốt lắm! Cấu trúc "Prefer + V-ing" diễn tả sở thích lâu dài hoặc thói quen yêu thích hơn.',
    hintEn: 'Let us try again! Check the sage green card: "prefer" pairs with a verb ending in -ing here.',
    hintVi: 'Chúng ta thử lại nhé! Con xem thẻ màu xanh lá bên trái: "prefer" đi với động từ đuôi -ing đấy.',
  },
  {
    id: 3,
    beforeBlank: 'Last year, our family decided',
    afterBlank: 'our grandparents every weekend.',
    sentenceVi: 'Năm ngoái, gia đình mình đã quyết định về thăm ông bà vào mỗi cuối tuần.',
    targetVerb: 'decide',
    options: ['visit', 'visiting', 'to visit'],
    correctAnswer: 'to visit',
    successEn: 'Spot on! After "decide", we always use "to" plus the base verb.',
    successVi: 'Chính xác tuyệt đối! Sau "decide", chúng ta luôn dùng "to" cộng với động từ nguyên mẫu.',
    hintEn: 'Look closely at the cream note card: does "decide" take -ing or "to V"?',
    hintVi: 'Con nhìn kỹ thẻ ghi chú màu kem nhé: sau "decide" dùng -ing hay "to V" nhỉ?',
  },
  {
    id: 4,
    beforeBlank: 'Parents expect their children',
    afterBlank: 'family traditions alive.',
    sentenceVi: 'Cha mẹ mong đợi con cái sẽ giữ gìn các truyền thống gia đình.',
    targetVerb: 'expect',
    options: ['keep', 'keeping', 'to keep'],
    correctAnswer: 'to keep',
    successEn: 'Excellent! We use "expect someone + to V" to talk about hopes and expectations.',
    successVi: 'Xuất sắc! Chúng ta dùng "expect + tân ngữ + to V" để nói về sự kỳ vọng hoặc mong đợi.',
    hintEn: 'Almost! Check the pastel pink card: after "expect", we need "to" before the verb.',
    hintVi: 'Gần đúng rồi! Con xem lại thẻ màu hồng phấn nhé: sau "expect", ta cần "to" trước động từ.',
  },
];
