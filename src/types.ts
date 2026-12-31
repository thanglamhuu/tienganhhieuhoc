export interface MockExam {
  id: string;
  title: string;
  year: number;
  type: string;
  isOfficial: boolean;
  createdAt: string;
  createdBy?: string;
}

export interface MockExamSection {
  id: string;
  examId: string;
  title: string;
  type: "multiple_choice" | "error_correction" | "text" | "video" | "link";
  pointsPerQuestion: number;
  order: number;
  content?: string;
  url?: string;
  showTitle?: boolean;
  createdAt: string;
}

export interface MultipleChoiceQuestion {
  id: string;
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: "A" | "B" | "C" | "D";
  explanation?: string;
  order: number;
}

export interface ErrorCorrectionItem {
  id: string;
  mistake: string;
  correction: string;
  order: number;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: "student" | "teacher" | "tadmin";
  lastLoginDate?: string;
  streak?: number;
  consecutiveDays?: number;
  score?: number;
  questionsSolved?: number;
  createdAt?: string;
}

export interface InboxMember {
  email: string;
  addedAt: string;
  duration: "1_year" | "5_years" | "lifetime";
  expiresAt?: string | null;
}

export interface Course {
  id: string;
  title: string;
  description?: string;
  thumbnail?: string;
  isHidden?: boolean;
  /** Riêng tư: chỉ email trong inboxMembers còn hạn mới thấy và mở được. */
  isPrivate?: boolean;
  /** Email của inboxMembers dạng phẳng, dùng cho firestore.rules. */
  viewerEmails?: string[];
  /** Vị trí trong danh sách khóa học. */
  order?: number;
  accessMode?: "free" | "inbox";
  inboxMembers?: InboxMember[];
  createdAt: string;
  createdBy: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description?: string;
  thumbnail?: string;
  order: number;
  accessType?: "free" | "inbox";
  readingContent?: string;
  readingVideoUrl?: string;
  readingAudioUrl?: string;
  readingImageUrl?: string;
  readingTitle?: string;
  /** Bài học là một đề thi: nộp bài mới chấm, điểm theo thang `scale` (mặc định 10) */
  exam?: { scale?: number; minutes?: number };
  /** Mục lục bài tập của bài (do gói nhập ghi), để lọc bài tập theo dạng mà không phải đọc từng section */
  quizIndex?: { id: string; title: string; tags?: string[]; n?: number; tc?: Record<string, number> }[];
  vocabularyTitle?: string;
  sentencesTitle?: string;
  sentencesConfig?: {
    urlCsv: string;
    urlFolderAudio: string;
  };
  vocabSections?: VocabSection[];
  createdAt: string;
}

export interface VocabSection {
  id: string;
  title: string;
  sortOrder?: number;
  createdAt?: string;
}

export interface ReadingSection {
  id: string;
  content: string;
  videoUrl?: string;
  audioUrl?: string;
  imageUrl?: string;
}

export type Difficulty = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export interface Word {
  id: string;
  english: string;
  vietnamese: string;
  ipa?: string;
  explanation?: string;
  audioUrl?: string;
  thumbnail?: string;
  example?: string;
  viexample?: string;
  exampleIpa?: string;
  difficulty?: Difficulty;
  partsOfSpeech?: string;
  lessonId: string;
  sectionId?: string;
  createdAt: string;
}

export interface InlineChoiceOption {
  id: string;
  text: string;
  isCorrect: boolean;
}

export interface InlineChoiceSegment {
  type: "text" | "choice";
  value?: string;
  choiceGroupId?: string;
  options?: InlineChoiceOption[];
}

export interface QuizQuestion {
  /** Thẻ dạng bài (Phát âm, Trọng âm, Giao tiếp, Đọc hiểu, Viết lại câu, Word form…) để lọc sau này */
  tags?: string[];
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation?: string;
  explain?: string;
  explaination?: string;
  /** Gợi ý làm bài (nút "Gợi ý", hiện trước khi trả lời) */
  hint?: string;
  /** Bản dịch / nghĩa tiếng Việt (nút "Dịch") */
  translation?: string;
  segments?: InlineChoiceSegment[];
  
  // Fields for rewrite_correction
  originalSentence?: string;
  boldPhrase?: string;
  
  // Fields for verb_form_gap_fill
  beforeGap?: string;
  afterGap?: string;
  bracketPrompt?: string;

  // Fields for word_bank_gap_fill
  sentence?: string;
  gaps?: {
    id?: string;
    gapId?: string; // for word_formation_capitals
    answer?: string; // for word_formation_capitals
    baseWord?: string; // for word_formation_capitals
    acceptedAnswers?: string[];
    explanation?: string;
  }[];

  // Fields for word_formation_capitals
  textBeforeGap?: string;
  textAfterGap?: string;
  textAfterGap2?: string;

  // Fields for key_word_transformation
  firstSentence?: string;
  keyword?: string;
  secondSentenceTemplate?: string;

  // General accepted answers for fill-in types
  acceptedAnswers?: string[];
  left?: string;
  right?: string;

  // Fields for extra_word_find
  tokens?: {
    id: string;
    text: string;
    isExtra?: boolean;
  }[];
  sentenceSegments?: {
    type: "text" | "italic";
    value: string;
  }[];
  answer?: string;
  number?: number;

  // Các dạng bài có tranh (picture_*, open_answer)
  imageUrl?: string;
  pictureOptions?: PictureOption[];
  /** Câu ví dụ đã có sẵn đáp án, không tính điểm */
  isExample?: boolean;
  /** picture_label: nhân vật không có tên trong bài, không tính điểm */
  isDecoy?: boolean;
  /** Vị trí trên tranh, tính theo % chiều rộng / chiều cao; r theo % chiều rộng */
  x?: number;
  y?: number;
  r?: number;
  /** picture_colour: đường viền của vật cần tô (một hoặc nhiều mảng) */
  areas?: { points: { x: number; y: number }[] }[];
  kind?: "colour" | "write";
  sampleAnswer?: string;
  /** Câu tiếng Anh máy sẽ đọc khi bấm loa */
  speak?: string;
}

export interface PictureOption {
  id: string;
  imageUrl?: string;
  text?: string;
}

export interface ParagraphSegmentOption {
  id: string;
  text: string;
  isCorrect: boolean;
  explanation?: string;
}

export interface ParagraphSegment {
  type: "text" | "gap" | "choice";
  value?: string;
  id?: string;
  answer?: string;
  acceptedAnswers?: string[];
  explanation?: string;
  // Fields for grammar_tense_choice
  choiceGroupId?: string;
  options?: ParagraphSegmentOption[];
}

export interface QuizSection {
  /** Các thẻ dạng bài có trong phần này */
  tags?: string[];
  id: string;
  lessonId: string;
  title: string;
  type:
    | "manual"
    | "auto_en_vi"
    | "auto_vi_en"
    | "imported"
    | "sentences_en_vi"
    | "sentences_vi_en"
    | "scrambled_sentences"
    | "inline_choice"
    | "rewrite_correction"
    | "verb_form_gap_fill"
    | "word_bank_gap_fill"
    | "sentence_matching"
    | "extra_word_find"
    | "one_word_gap_fill"
    | "key_word_transformation"
    | "word_formation_capitals"
    | "grammar_tense_choice"
    | "phrasal_verb_transformation"
    | "picture_label"
    | "picture_find"
    | "picture_match"
    | "picture_choice"
    | "picture_colour"
    | "open_answer";
  questions: QuizQuestion[];
  createdAt: string;
  instruction?: string;
  wordBank?: string[];
  reuseAllowed?: boolean;
  isParagraphMode?: boolean;
  paragraphSegments?: ParagraphSegment[];
  sortOrder?: number;
  parentSectionId?: string;
  pronounceQuestion?: boolean;
  pronounceAnswer?: boolean;
  // Tranh, audio, lời thoại đi kèm (dùng được cho mọi dạng bài)
  imageUrl?: string;
  imageUrl2?: string;
  imageUrls?: string[];
  audioUrl?: string;
  transcript?: string;
  pictureOptions?: PictureOption[];
  /** Tranh cho từng từ trong wordBank (cùng thứ tự) */
  wordBankImages?: string[];
}

export interface PinnedWord {
  id: string; // wordId
  english: string;
  vietnamese: string;
  ipa?: string;
  pinnedAt: string;
}

export interface WrongQuestion {
  id: string; // questionId
  lessonId: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  wrongCount: number;
  targetCorrects: number;
  currentCorrects: number;
  wrongAt: string;
}

export type ReviewStatus = "learning" | "reviewing" | "mastered";

export interface WordReview {
  id: string; // wordId
  english: string;
  vietnamese: string;
  difficulty: Difficulty;
  nextReviewDate: string;
  interval: number;
  step: number;
  status: ReviewStatus;
  lastReviewedAt: string;
}

export interface UserGoal {
  id: string;
  title: string;
  iconName: string;
  dueDate: string; // "YYYY-MM-DD"
  createdAt: string;
}

