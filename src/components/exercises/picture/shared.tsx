// Phần dùng chung cho các dạng bài có tranh (khóa thiếu nhi, ví dụ Movers).
// Câu trả lời lưu ở fillInAnswers: { [questionId]: string }.
import { ReactNode, useEffect, useRef, useState } from "react";
import { Check, FileText, Headphones, RotateCcw, X } from "lucide-react";
import { QuizQuestion, QuizSection, UserProfile } from "../../../types";
import InstructionMarkdown from "../InstructionMarkdown";
import { HintTranslateBar } from "../RichInline";
import { CongratulationBanner, triggerHighResultConfetti } from "../CongratulationBanner";
import { useExerciseKeyboardShortcut } from "../useExerciseKeyboardShortcut";
import { isCorrectAnswer } from "../../../utils/quizHelpers";

export const PICTURE_TYPES = [
  "picture_label",
  "picture_find",
  "picture_match",
  "picture_choice",
  "picture_colour",
  "open_answer",
];

export const isPictureType = (type: string) => PICTURE_TYPES.includes(type);

/** Câu có tính điểm: bỏ câu ví dụ và các nhân vật "gây nhiễu" không có tên. */
export const isScored = (q: QuizQuestion) => !q.isExample && !q.isDecoy;

export const isPictureCorrect = (type: string, q: QuizQuestion, value?: string) => {
  if (!value) return false;
  if (type === "open_answer") return value.trim().length > 0;
  if (type === "picture_find") return value === "1";
  return isCorrectAnswer(value, [q.answer || "", ...(q.acceptedAnswers || [])].filter(Boolean));
};

export const pictureStats = (quiz: QuizSection, answers: Record<string, string> = {}) => {
  const scored = (quiz.questions || []).filter(isScored);
  return {
    total: scored.length,
    correct: scored.filter((q) => isPictureCorrect(quiz.type, q, answers[q.id])).length,
  };
};

export interface PictureExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>;
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
}

/** Trạng thái làm bài: trả lời, nộp, làm lại, lưu điểm. */
export function usePictureExercise({
  quiz, user, courseId, lessonId, initialAnswers, onAnswersChange, onRequireAuth,
}: PictureExerciseProps) {
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers || {});
  const [submitted, setSubmitted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialAnswers) setAnswers(initialAnswers);
  }, [initialAnswers]);

  const update = (next: Record<string, string>) => {
    setAnswers(next);
    onAnswersChange?.(quiz.id, next);
  };
  const setAnswer = (id: string, value: string) => {
    if (submitted) return;
    const next = { ...answers };
    if (value) next[id] = value;
    else delete next[id];
    update(next);
  };

  const stats = pictureStats(quiz, answers);

  const submit = async () => {
    if (!user && onRequireAuth) {
      onRequireAuth();
      return;
    }
    setSubmitted(true);
    triggerHighResultConfetti(stats.total ? Math.round((stats.correct / stats.total) * 100) : 0);
    if (!user?.uid || !lessonId) return;
    try {
      const { updateScoreAndLeaderboard } = await import("../../../services/scoringService");
      await updateScoreAndLeaderboard(user.uid, stats.correct, stats.total);
      const { recordActivityLog } = await import("../../../utils/userUtils");
      await recordActivityLog(user.uid, "quiz", {
        courseId, lessonId, score: stats.correct, total: stats.total, quizType: quiz.type,
      } as any);
    } catch (err) {
      console.error("Lỗi khi lưu kết quả bài tập có tranh:", err);
    }
  };
  const reset = () => {
    setSubmitted(false);
    update({});
  };

  useExerciseKeyboardShortcut({ containerRef, onSubmit: submit, onReset: reset, isSubmitted: submitted });

  return { answers, update, setAnswer, submitted, submit, reset, stats, containerRef };
}

type Exercise = ReturnType<typeof usePictureExercise>;

/** Khung chung: hướng dẫn ở trên, nút Nộp bài / Làm lại ở dưới. */
export function PictureFrame({ quiz, ex, children }: { quiz: QuizSection; ex: Exercise; children: ReactNode }) {
  const percent = ex.stats.total ? Math.round((ex.stats.correct / ex.stats.total) * 100) : 0;
  return (
    <div ref={ex.containerRef} data-exercise-container="true" className="space-y-4">
      <InstructionMarkdown instruction={quiz.instruction} />
      {children}
      {ex.submitted && (
        <CongratulationBanner scorePercent={percent} correctCount={ex.stats.correct} totalCount={ex.stats.total} />
      )}
      <div className="flex flex-wrap items-center gap-3 pt-1">
        {ex.submitted ? (
          <button type="button" onClick={ex.reset} className="tahhBtnXanh">
            <RotateCcw size={18} /> <span>Làm lại</span>
          </button>
        ) : (
          <button type="button" onClick={ex.submit} className="tahhBtnXanh">Nộp bài</button>
        )}
        {ex.submitted && (
          <span className="ml-auto text-sm font-bold text-slate-600">
            Điểm: {ex.stats.correct} / {ex.stats.total}
          </span>
        )}
      </div>
    </div>
  );
}

/** Kết quả một câu sau khi nộp: đúng/sai, đáp án, giải thích. */
export function PictureResult({ q, ok, answerText }: { q: QuizQuestion; ok: boolean; answerText?: string }) {
  return (
    <div className={`rounded-xl px-3 py-2 text-sm ${ok ? "tahhCorrect" : "tahhWrong"}`}>
      <div className="flex items-center gap-1.5 font-bold">
        {ok ? <Check size={16} /> : <X size={16} />}
        {ok ? "Đúng rồi!" : "Chưa đúng."}
        {answerText && <span>Đáp án: {answerText}</span>}
      </div>
      {q.explanation && <div className="whitespace-pre-line mt-1 font-normal">{q.explanation}</div>}
    </div>
  );
}

export function QuestionText({ q, number }: { q: QuizQuestion; number?: number }) {
  return (
    <div className="space-y-1">
      <p className="font-semibold text-slate-800 text-base sm:text-lg whitespace-pre-line">
        {q.isExample ? (
          <span className="text-xs font-bold text-amber-800 bg-amber-100 rounded-md px-2 py-0.5 mr-2">Ví dụ</span>
        ) : (
          number !== undefined && <span className="text-emerald-700 mr-2">{number}.</span>
        )}
        {q.question}
      </p>
      <HintTranslateBar hint={q.hint} translation={q.translation} />
    </div>
  );
}

/** Audio, tranh và lời thoại đi kèm một phần bài tập (dùng được cho mọi dạng bài). */
export function SectionMedia({ quiz }: { quiz: QuizSection }) {
  const [showScript, setShowScript] = useState(false);
  // Các dạng dưới đây tự vẽ tranh bên trong bài.
  const drawsOwnImage = ["picture_label", "picture_find", "picture_colour"].includes(quiz.type);
  const images = [...(quiz.imageUrl && !drawsOwnImage ? [quiz.imageUrl] : []), ...(quiz.imageUrls || [])];
  if (!quiz.audioUrl && !images.length) return null;
  return (
    <div className="space-y-3 mb-4">
      {quiz.audioUrl && (
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3 space-y-2">
          <div className="flex items-center gap-2">
            <Headphones className="text-sky-700 shrink-0" size={24} />
            <audio controls preload="none" src={quiz.audioUrl} className="w-full" />
          </div>
          {quiz.transcript && (
            <button
              type="button"
              onClick={() => setShowScript((v) => !v)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-800 cursor-pointer"
            >
              <FileText size={16} /> {showScript ? "Ẩn lời thoại" : "Xem lời thoại (sau khi nghe)"}
            </button>
          )}
          {showScript && quiz.transcript && (
            <div className="max-h-96 overflow-y-auto bg-white rounded-xl p-3">
              <InstructionMarkdown instruction={quiz.transcript} />
            </div>
          )}
        </div>
      )}
      {images.length > 0 && (
        <div className="flex flex-wrap justify-center gap-3">
          {images.map((src) => (
            <img key={src} src={src} alt="" loading="lazy" className="max-w-full max-h-[35vh] rounded-2xl border border-slate-200" />
          ))}
        </div>
      )}
    </div>
  );
}
