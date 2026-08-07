import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, RotateCcw, AlertTriangle, Eye, EyeOff, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";
import { useExerciseKeyboardShortcut } from "./useExerciseKeyboardShortcut";

interface ScrambledQuestion {
  id: string;
  correctSentence: string;
  vietnameseMeaning: string;
}

interface WordItem {
  id: number;
  word: string;
}

export default function ScrambledSentences({
  question,
  onAnswer,
  onNext,
  onRequireAuth,
}: {
  question: ScrambledQuestion;
  onAnswer?: (isAnswerCorrect: boolean) => void;
  onNext?: () => void;
  onRequireAuth?: () => void;
}) {
  const { correctSentence, vietnameseMeaning } = question;

  const [shuffledWords, setShuffledWords] = useState<WordItem[]>([]);
  const [selectedWords, setSelectedWords] = useState<WordItem[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [shake, setShake] = useState(false);
  const [loadedQuestionId, setLoadedQuestionId] = useState<string>("");

  // Store callbacks in refs to keep them fresh without re-triggering effects
  const onNextRef = useRef(onNext);
  const onAnswerRef = useRef(onAnswer);

  useEffect(() => {
    onNextRef.current = onNext;
    onAnswerRef.current = onAnswer;
  });

  // Helper to normalize the sentence by removing all punctuation and converting to lowercase
  const normalizeSentence = (str: string) => {
    return str
      .toLowerCase()
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  };

  // Build word items and shuffle them
  useEffect(() => {
    // Split correct sentence into words, filtering out any empty string and stripping punctuation
    const originalWords = correctSentence
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, ""))
      .filter(Boolean);

    // Create word items with unique ID
    const wordItems: WordItem[] = originalWords.map((w, idx) => ({
      id: idx,
      word: w,
    }));

    // Fisher-Yates Shuffle with non-identical check
    let shuffled = [...wordItems];
    let isSame = true;
    let attempts = 0;

    while (isSame && shuffled.length > 1 && attempts < 10) {
      attempts++;
      // Shuffle
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      // Check if shuffled order is same as input order
      isSame = shuffled.every((item, index) => item.id === wordItems[index].id);
    }

    setShuffledWords(shuffled);
    setSelectedWords([]);
    setIsCorrect(null);
    setShowHint(false);
    setLoadedQuestionId(question.id);
  }, [question.id, correctSentence]);

  // Handles checking correct or incorrect when all words are selected
  useEffect(() => {
    let autoNextTimeout: NodeJS.Timeout | undefined;

    // Only run correctness check if the loaded words actually belong to the current question
    if (loadedQuestionId !== question.id) {
      return;
    }

    if (
      shuffledWords.length > 0 &&
      selectedWords.length === shuffledWords.length
    ) {
      const selectedStr = selectedWords.map((item) => item.word).join(" ");
      const isAnsCorrect =
        normalizeSentence(selectedStr) === normalizeSentence(correctSentence);

      if (isAnsCorrect) {
        setIsCorrect(true);
        const audio = new Audio("/bell.mp3");
        audio.play().catch(() => {});
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
        if (onAnswerRef.current) {
          onAnswerRef.current(true);
        }

        // Pronounce English sentence
        if ("speechSynthesis" in window) {
          try {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(correctSentence);
            utterance.lang = "en-US";
            window.speechSynthesis.speak(utterance);
          } catch (speakErr) {
            console.error("Speech Synthesis Error:", speakErr);
          }
        }

        // Auto move to next after 1 second
        autoNextTimeout = setTimeout(() => {
          if (onNextRef.current) {
            onNextRef.current();
          }
        }, 1000);
      } else {
        setIsCorrect(false);
        setShake(true);
        const audio = new Audio("/whip.mp3");
        audio.play().catch(() => {});
        setTimeout(() => setShake(false), 500); // end of shake animation
        if (onAnswerRef.current) {
          onAnswerRef.current(false);
        }
      }
    }

    return () => {
      if (autoNextTimeout) {
        clearTimeout(autoNextTimeout);
      }
    };
  }, [selectedWords, shuffledWords, correctSentence, loadedQuestionId, question.id]);

  // When clicking an unscrambled word from the pool
  const selectWord = (item: WordItem) => {
    if (onRequireAuth) {
      onRequireAuth();
      return;
    }
    if (selectedWords.some((w) => w.id === item.id) || isCorrect) return;
    setSelectedWords((prev) => [...prev, item]);
  };

  // When clicking a selected word to undo it
  const deselectWord = (item: WordItem) => {
    if (isCorrect) return;
    setSelectedWords((prev) => prev.filter((w) => w.id !== item.id));
    setIsCorrect(null);
  };

  // Reset the state to try again
  const handleReset = () => {
    setSelectedWords([]);
    setIsCorrect(null);
  };

  const containerRef = useRef<HTMLDivElement>(null);

  useExerciseKeyboardShortcut({
    containerRef,
    onSubmit: () => {
      if (isCorrect === true && onNext) {
        onNext();
      }
    },
    onReset: handleReset,
    isSubmitted: isCorrect === true,
  });

  return (
    <motion.div
      ref={containerRef}
      data-exercise-container="true"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className={`p-3 rounded-xl border transition-all duration-300 w-full max-w-2xl mx-auto shadow-sm ${
        isCorrect === true
          ? "border-emerald-500 bg-emerald-50/70"
          : isCorrect === false
            ? "border-red-500 bg-red-50/70"
            : "border-slate-200 bg-white"
      }`}
    >
      {/* 2a. Khu vực Đề bài */}
      <div className="mb-3 flex items-start justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md">
            Sắp xếp lại câu
          </span>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-800 mt-1.5 mb-0.5 leading-relaxed">
            {vietnameseMeaning}
          </h3>
        </div>
        <button
          onClick={() => {
            if (onRequireAuth) {
              onRequireAuth();
              return;
            }
            setShowHint(!showHint);
          }}
          className="text-slate-400 hover:text-slate-600 p-2 rounded-lg transition"
          title="Xem tài liệu gợi ý"
        >
          {showHint ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>

      {/* Gợi ý nếu được bật */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 text-sm text-slate-500 border-l-4 border-amber-400 pl-3 py-1 italic bg-amber-50/55 rounded-r-lg"
          >
            Từ tiếng Anh đầu tiên:{" "}
            <span className="font-bold text-slate-700">
              {correctSentence.split(/\s+/)[0]?.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2b. Khu vực Kết quả (Answer slots) */}
      <motion.div
        animate={shake ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        className={`min-h-[48px] p-2 mb-3 rounded-lg border-2 border-dashed flex flex-wrap gap-1.5 items-center justify-start transition-colors duration-200 ${
          isCorrect === true
            ? "border-emerald-300 bg-emerald-100/50"
            : isCorrect === false
              ? "border-red-300 bg-red-100/50"
              : "border-slate-200 bg-slate-50"
        }`}
      >
        {selectedWords.length === 0 ? (
          <span className="text-sm font-medium text-slate-400 select-none">
            Click vào các từ ở dưới để bắt đầu sắp xếp câu...
          </span>
        ) : (
          <AnimatePresence>
            {selectedWords.map((item) => (
              <motion.button
                key={item.id}
                layoutId={`word-card-${item.id}`}
                onClick={() => deselectWord(item)}
                className={`px-2.5 py-1 text-sm font-semibold rounded-md shadow-sm border transition text-slate-800 cursor-pointer ${
                  isCorrect === true
                    ? "bg-emerald-500 text-white border-emerald-600 hover:bg-emerald-600"
                    : isCorrect === false
                      ? "bg-red-500 text-white border-red-650 hover:bg-red-650"
                      : "bg-white border-slate-200 hover:bg-slate-100"
                }`}
              >
                {item.word}
              </motion.button>
            ))}
          </AnimatePresence>
        )}
      </motion.div>

      {/* 2c. Khu vực Từ xáo trộn (Word Pool) */}
      <div className="mb-3">
        <p className="text-xs font-semibold text-slate-400 tracking-wide mb-1.5 uppercase">
          Kho từ xáo trộn (Word Pool)
        </p>
        <div className="flex flex-wrap gap-2">
          {shuffledWords.map((item) => {
            const isSelected = selectedWords.some((w) => w.id === item.id);
            if (isSelected) return null;
            return (
              <motion.button
                key={item.id}
                layoutId={`word-card-${item.id}`}
                disabled={isCorrect === true}
                onClick={() => selectWord(item)}
                className="px-2.5 py-1 text-sm font-semibold rounded-md border shadow-sm transition bg-white text-slate-800 border-slate-200 hover:bg-slate-50 active:scale-95 duration-100 cursor-pointer"
              >
                {item.word}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Khu vực trạng thái & Nút hành động */}
      <div className="mt-3 pt-2 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div>
          {isCorrect === true ? (
            <div className="flex items-center gap-2 text-emerald-600 font-bold text-base sm:text-lg">
              <Sparkles size={22} className="animate-pulse" />
              <span>Chính xác! Bạn thật xuất sắc.</span>
            </div>
          ) : isCorrect === false ? (
            <div className="flex items-center gap-2 text-red-600 font-bold text-base sm:text-lg">
              <AlertTriangle size={22} className="animate-bounce" />
              <span>Thứ tự chưa đúng rồi!</span>
            </div>
          ) : (
            <div className="text-xs text-slate-400 font-medium">
              Hãy ghép các từ thành câu hoàn chỉnh.
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          {selectedWords.length > 0 && isCorrect !== true && (
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl transition font-bold text-sm flex items-center gap-1.5 justify-center cursor-pointer"
            >
              <RotateCcw size={16} /> Thử lại
            </button>
          )}
          {onNext && (
            <button
              onClick={onNext}
              className={`px-4 py-2 rounded-xl transition font-bold text-sm flex items-center justify-center gap-1.5 shadow-sm active:scale-95 cursor-pointer ${
                isCorrect === true
                  ? "bg-emerald-600 hover:bg-emerald-700 text-white animate-pulse"
                  : "bg-slate-150 text-slate-600 border border-slate-200 hover:bg-slate-200"
              }`}
            >
              {isCorrect === true ? (
                <>
                  Tiếp tục <Check size={16} />
                </>
              ) : (
                "Bỏ qua"
              )}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
