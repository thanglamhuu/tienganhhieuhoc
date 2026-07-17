import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2, Check, X, ArrowRight, Brain } from "lucide-react";
import { collection, getDocs, doc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile, WordReview } from "../types";
import { trackCompleteQuiz } from "../utils/analytics";

export default function QuizPracticePage({ user }: { user: UserProfile }) {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);

  useEffect(() => {
    const fetchAndGenerateQA = async () => {
      if (!user?.uid) return;
      try {
        const reviewsRef = collection(db, `users/${user.uid}/wordReviews`);
        const snapshot = await getDocs(reviewsRef);
        const allReviews = snapshot.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() }) as WordReview,
        );

        if (allReviews.length < 4) {
          // Need at least 4 words to generate options
          setLoading(false);
          return;
        }

        // Generate questions
        const generatedQs = allReviews.slice(0, 10).map((review) => {
          // Pick 3 random wrong answers
          const otherWords = allReviews
            .filter((r) => r.id !== review.id)
            .sort(() => 0.5 - Math.random());
          const wrongOptions = otherWords.slice(0, 3).map((r) => r.vietnamese);
          const options = [review.vietnamese, ...wrongOptions].sort(
            () => 0.5 - Math.random(),
          );

          return {
            wordReviewId: review.id,
            english: review.english,
            correctAnswer: review.vietnamese,
            options,
            originalData: review,
          };
        });

        setQuestions(generatedQs);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchAndGenerateQA();
  }, [user]);

  const handleAnswer = async (answer: string) => {
    if (selectedAnswer !== null) return; // Prevent double clicking

    setSelectedAnswer(answer);
    const currentQ = questions[currentIndex];
    const correct = answer === currentQ.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      setScore((s) => s + 1);
    }

    // Live points/question-solved update for interactive feedback
    if (user?.uid) {
      import("../services/scoringService")
        .then(({ updateScoreAndLeaderboard }) => {
          updateScoreAndLeaderboard(user.uid, correct ? 1 : 0, 1);
        })
        .catch((e) => console.error("Lỗi cập nhật điểm trực tiếp:", e));
    }

    // Update SRS
    if (user?.uid) {
      const reviewRef = doc(
        db,
        `users/${user.uid}/wordReviews`,
        currentQ.wordReviewId,
      );

      let step = currentQ.originalData.step || 0;
      let interval = currentQ.originalData.interval || 1;

      if (correct) {
        step += 1;
        interval = interval * 2 + 1;
      } else {
        step = 0;
        interval = 1;
      }

      const nextDate = new Date();
      nextDate.setDate(nextDate.getDate() + interval);

      await setDoc(
        reviewRef,
        {
          nextReviewDate: nextDate.toISOString(),
          interval,
          step,
          status: step > 3 ? "mastered" : "learning",
          lastReviewedAt: new Date().toISOString(),
        },
        { merge: true },
      );
    }
  };

  const handleNext = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setFinished(true);
    }
  };

  useEffect(() => {
    if (finished && user?.uid && score > 0) {
      trackCompleteQuiz(score, questions.length, "practice");
      const updateScore = async () => {
        try {
          const { recordActivityAndAwardScore } =
            await import("../services/scoringService");
          await recordActivityAndAwardScore(
            user.uid,
            "quiz",
            score,
            questions.length,
            {},
            false, // Already awarded live per question
          );
        } catch (e) {
          console.error("Lỗi cập nhật điểm", e);
        }
      };
      updateScore();
    }
  }, [finished]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedAnswer !== null && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedAnswer, currentIndex, questions.length]);

  if (loading)
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="animate-spin text-emerald-600" size={32} />
      </div>
    );

  if (questions.length === 0)
    return (
      <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-200">
        <Brain size={64} className="mx-auto text-emerald-200 mb-6" />
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Chưa đủ dữ liệu
        </h2>
        <p className="text-slate-600 max-w-md mx-auto mb-8">
          Bạn cần học ít nhất 4 từ vựng mới (sẽ được thêm vào danh sách ôn tập)
          để hệ thống có thể tạo bài kiểm tra trắc nghiệm.
        </p>
        <button
          onClick={() => navigate("/courses")}
          className="bg-emerald-600 text-white px-6 py-3 rounded-full font-bold"
        >
          Khám phá Khoá học
        </button>
      </div>
    );

  if (finished)
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl shadow-sm border border-slate-200">
        <Check
          size={64}
          className="text-emerald-500 mb-6 bg-emerald-100 p-2 rounded-full"
        />
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
          Hoàn thành bài Test!
        </h2>
        <p className="text-slate-600 mb-8 max-w-md">
          Bạn đạt {score}/{questions.length} câu đúng (+{score} điểm). Tiến độ
          đã được lưu lại để ôn tập ngắt quãng.
        </p>
        <div className="flex gap-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="bg-slate-100 text-slate-700 px-6 py-3 rounded-full font-bold hover:bg-slate-200 transition"
          >
            Về Dashboard
          </button>
          <button
            onClick={() => window.location.reload()}
            className="bg-emerald-600 text-white px-6 py-3 rounded-full hover:bg-emerald-700 transition font-bold shadow-sm"
          >
            Làm thẻ khác
          </button>
        </div>
      </div>
    );

  const currentQ = questions[currentIndex];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
        <div className="flex items-center gap-2">
          <Brain className="text-emerald-600" />
          <span className="font-bold text-slate-800">Trắc nghiệm</span>
        </div>
        <span className="font-bold text-slate-500">
          {currentIndex + 1} / {questions.length}
        </span>
      </div>

      <div className="bg-white rounded-2xl p-8 sm:p-12 shadow-sm border border-slate-200 text-center">
        <p className="text-sm font-bold text-emerald-500 uppercase tracking-widest mb-4">
          Chọn nghĩa đúng
        </p>
        <h2 className="text-5xl font-bold text-slate-800 mb-8">
          {currentQ.english}
        </h2>

        <div className="grid grid-cols-1 gap-3 mt-8">
          {currentQ.options.map((opt: string, i: number) => {
            let btnClass =
              "w-full text-left p-4 rounded-xl border-2 font-medium transition text-lg ";

            if (selectedAnswer === opt) {
              btnClass += isCorrect
                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                : "border-red-500 bg-red-50 text-red-700";
            } else if (
              selectedAnswer !== null &&
              opt === currentQ.correctAnswer
            ) {
              btnClass += "border-emerald-500 bg-emerald-50 text-emerald-700";
            } else {
              btnClass +=
                "border-slate-200 text-slate-700 hover:border-emerald-300 hover:bg-slate-50";
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(opt)}
                disabled={selectedAnswer !== null}
                className={btnClass}
              >
                <div className="flex justify-between items-center">
                  <span>{opt}</span>
                  {selectedAnswer === opt && isCorrect && (
                    <Check className="text-emerald-500" />
                  )}
                  {selectedAnswer === opt && !isCorrect && (
                    <X className="text-red-500" />
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {selectedAnswer !== null && (
        <div className="flex justify-center mt-6">
          <button
            onClick={handleNext}
            className="flex items-center gap-2 bg-slate-800 text-white px-8 py-3 rounded-full font-bold hover:bg-slate-900 transition shadow-lg animate-fade-in-up"
          >
            Tiếp tục <ArrowRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
