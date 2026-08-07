import { useState } from "react";
import { Check, Award, RotateCcw } from "lucide-react";
import ScrambledSentences from "./ScrambledSentences";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { UserProfile } from "../../types";
import { db } from "../../firebase";
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";

export interface ScrambledQuestionItem {
  id: string;
  correctSentence: string;
  vietnameseMeaning: string;
}

export interface ScrambledSentencesListProps {
  quizId: string;
  questionList: ScrambledQuestionItem[];
  user?: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, boolean>;
  onAnswersChange?: (quizId: string, answers: Record<string, boolean>) => void;
  onRequireAuth?: () => void;
}

export default function ScrambledSentencesList({
  quizId,
  questionList,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
}: ScrambledSentencesListProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<
    Record<string, boolean>
  >(initialAnswers || {});
  const [isFinished, setIsFinished] = useState(false);

  // Redo Wrong mode state
  const [isRedoMode, setIsRedoMode] = useState(false);
  const [redoActiveIndex, setRedoActiveIndex] = useState(0);

  const currentQuestion = questionList[activeIndex];

  const handleScrambledAnswer = async (isCorrect: boolean) => {
    let nextAnswers: Record<string, boolean>;
    if (isCorrect) {
      nextAnswers = {
        ...answeredCorrectly,
        [currentQuestion.id]: true,
      };
      setAnsweredCorrectly(nextAnswers);
    } else {
      nextAnswers = {
        ...answeredCorrectly,
        [currentQuestion.id]: false,
      };
      setAnsweredCorrectly(nextAnswers);

      // Log/Save wrong scrambled sentences to Firestore
      if (user?.uid && lessonId) {
        try {
          const wrongQuestionId = `${lessonId}_${currentQuestion.id}`;
          const wrongRef = doc(
            db,
            `users/${user.uid}/wrongQuestions`,
            wrongQuestionId,
          );
          const existing = await getDoc(wrongRef);

          if (existing.exists()) {
            await updateDoc(wrongRef, {
              wrongCount: (existing.data().wrongCount || 0) + 1,
              wrongAt: new Date().toISOString(),
            });
          } else {
            await setDoc(wrongRef, {
              lessonId,
              question: currentQuestion.vietnameseMeaning,
              options: [currentQuestion.correctSentence],
              correctAnswerIndex: 0,
              wrongCount: 1,
              targetCorrects: 3,
              currentCorrects: 0,
              wrongAt: new Date().toISOString(),
            });
          }
        } catch (error) {
          console.error("Lỗi khi lưu câu hỏi ghép sai:", error);
        }
      }
    }

    // Live points/question-solved update for interactive feedback
    if (user?.uid) {
      try {
        const { updateScoreAndLeaderboard } =
          await import("../../services/scoringService");
        await updateScoreAndLeaderboard(user.uid, isCorrect ? 1 : 0, 1);
      } catch (e) {
        console.error("Lỗi cập nhật điểm trực tiếp:", e);
      }
    }

    onAnswersChange?.(quizId, nextAnswers);
  };

  const handleScrambledNext = async () => {
    const isLast = activeIndex === questionList.length - 1;

    if (isLast) {
      const scoreVal = Object.values(answeredCorrectly).filter(Boolean).length;
      setIsFinished(true);

      const scorePercent = questionList.length > 0 ? Math.round((scoreVal / questionList.length) * 100) : 0;
      triggerHighResultConfetti(scorePercent);

      if (user?.uid) {
        try {
          const { recordActivityAndAwardScore } =
            await import("../../services/scoringService");
          await recordActivityAndAwardScore(
            user.uid,
            "scrambled",
            scoreVal,
            questionList.length,
            { courseId, lessonId },
            false, // Already awarded live per question
          );
        } catch (error) {
          console.error("Lỗi khi kết thúc bài tập Sắp xếp câu:", error);
        }
      }
    } else {
      setActiveIndex((prev) => prev + 1);
    }
  };

  const handleRetry = () => {
    setActiveIndex(0);
    setAnsweredCorrectly({});
    onAnswersChange?.(quizId, {});
    setIsFinished(false);
    setIsRedoMode(false);
    setRedoActiveIndex(0);
  };

  if (questionList.length === 0) {
    return (
      <div className="text-center text-slate-500 py-6">
        Không có câu hỏi nào.
      </div>
    );
  }

  // Derive score and wrong lists
  const totalSentences = questionList.length;
  const answeredIds = Object.keys(answeredCorrectly);
  const correctSentencesCount =
    Object.values(answeredCorrectly).filter(Boolean).length;
  const wrongSentencesList = questionList.filter(
    (q) => answeredCorrectly[q.id] === false,
  );

  if (isFinished) {
    const scorePercent = totalSentences > 0 ? Math.round((correctSentencesCount / totalSentences) * 100) : 0;
    return (
      <div className="p-6 text-center">
        <CongratulationBanner
          scorePercent={scorePercent}
          correctCount={correctSentencesCount}
          totalCount={totalSentences}
        />
        <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 mt-2">
          <Check className="text-emerald-500" size={32} />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-1">
          Hoàn thành bài tập Sắp xếp câu!
        </h3>
        <p className="text-slate-500 mb-4 text-sm">
          Bạn đã hoàn thành tất cả {questionList.length} câu. Điểm số ghi nhận:{" "}
          {correctSentencesCount} / {questionList.length}.
        </p>
        <div className="flex justify-center gap-3">
          <button
            onClick={handleRetry}
            className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition text-sm cursor-pointer"
          >
            Làm lại từ đầu
          </button>
          {correctSentencesCount < totalSentences && (
            <button
              onClick={() => {
                setIsFinished(false);
                setIsRedoMode(true);
                setRedoActiveIndex(0);
              }}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition text-sm cursor-pointer flex items-center gap-1.5"
            >
              <Award size={16} /> Sửa {totalSentences - correctSentencesCount}{" "}
              câu sai
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Score and Redo Buttons */}
      {answeredIds.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-slate-700 text-sm font-medium">
            Sắp xếp câu đúng:{" "}
            <span className="font-bold text-lg text-emerald-600">
              {correctSentencesCount}
            </span>{" "}
            / <span className="font-bold text-slate-500">{totalSentences}</span>{" "}
            câu
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (
                  window.confirm(
                    "Bạn có chắc chắn muốn làm lại từ đầu phần sắp xếp câu này?",
                  )
                ) {
                  handleRetry();
                }
              }}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl transition text-sm flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
            >
              <RotateCcw size={16} /> Làm lại
            </button>
            {correctSentencesCount < totalSentences && (
              <button
                onClick={() => {
                  setIsRedoMode(!isRedoMode);
                  setRedoActiveIndex(0);
                }}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition text-sm flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
              >
                <Award size={16} />
                {isRedoMode
                  ? "Xem tất cả câu"
                  : `Sửa ${totalSentences - correctSentencesCount} câu sai`}
              </button>
            )}
          </div>
        </div>
      )}

      {isRedoMode ? (
        <div className="bg-amber-50/40 border border-amber-200 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-amber-100 pb-3">
            <h3 className="font-extrabold text-amber-800 text-lg">
              Sửa các câu làm sai
            </h3>
            <span className="text-sm font-semibold text-amber-700 bg-amber-100/80 px-2.5 py-1 rounded-full">
              Câu {wrongSentencesList.length > 0 ? redoActiveIndex + 1 : 0} /{" "}
              {wrongSentencesList.length}
            </span>
          </div>

          {wrongSentencesList.length === 0 ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <Check className="text-emerald-500" size={24} />
              </div>
              <p className="text-slate-600 font-medium">
                Tuyệt vời! Bạn đã sửa thành công tất cả các câu viết sai.
              </p>
              <button
                onClick={() => {
                  setIsRedoMode(false);
                }}
                className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition"
              >
                Quay lại xem tiến trình
              </button>
            </div>
          ) : (
            <div>
              <ScrambledSentences
                question={{
                  id: wrongSentencesList[redoActiveIndex].id,
                  correctSentence:
                    wrongSentencesList[redoActiveIndex].correctSentence,
                  vietnameseMeaning:
                    wrongSentencesList[redoActiveIndex].vietnameseMeaning,
                }}
                onRequireAuth={!user ? onRequireAuth : undefined}
                onAnswer={async (isCorrect) => {
                  if (isCorrect) {
                    // Update state to correct
                    const nextAnswers = {
                      ...answeredCorrectly,
                      [wrongSentencesList[redoActiveIndex].id]: true,
                    };
                    setAnsweredCorrectly(nextAnswers);
                    onAnswersChange?.(quizId, nextAnswers);

                    // Delete wrong sentence from Firestore
                    if (user?.uid && lessonId) {
                      try {
                        const wrongQuestionId = `${lessonId}_${wrongSentencesList[redoActiveIndex].id}`;
                        await deleteDoc(
                          doc(
                            db,
                            `users/${user.uid}/wrongQuestions`,
                            wrongQuestionId,
                          ),
                        );
                      } catch (err) {
                        console.error("Lỗi xóa câu sai trong Database:", err);
                      }
                    }

                    // Award points
                    if (user?.uid) {
                      try {
                        const { updateScoreAndLeaderboard } =
                          await import("../../services/scoringService");
                        await updateScoreAndLeaderboard(user.uid, 1, 0); // Correct score +1
                      } catch (err) {
                        console.error(err);
                      }
                    }
                  }
                }}
                onNext={() => {
                  // If corrected, it automatically gets excluded, so the indices recalculate
                  // We can just stay at 0 or advance if remaining count is still high
                  if (redoActiveIndex < wrongSentencesList.length - 1) {
                    setRedoActiveIndex((prev) => prev + 1);
                  } else {
                    setRedoActiveIndex(0);
                  }
                }}
              />
            </div>
          )}
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold tracking-wide uppercase">
            <span>Tiến trình bài tập</span>
            <span>
              Câu {activeIndex + 1} / {questionList.length}
            </span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all duration-300"
              style={{
                width: `${((activeIndex + 1) / questionList.length) * 100}%`,
              }}
            ></div>
          </div>
          <div className="pt-4">
            <ScrambledSentences
              question={{
                id: currentQuestion.id,
                correctSentence: currentQuestion.correctSentence,
                vietnameseMeaning: currentQuestion.vietnameseMeaning,
              }}
              onRequireAuth={!user ? onRequireAuth : undefined}
              onAnswer={handleScrambledAnswer}
              onNext={handleScrambledNext}
            />
          </div>
        </>
      )}
    </div>
  );
}
