import { useState, useEffect } from "react";
import { RotateCcw, Award, Check, Edit3, X, Plus, Trash2, Settings } from "lucide-react";
import { doc, getDoc, setDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebase";
import confetti from "canvas-confetti";
import InstructionMarkdown from "./InstructionMarkdown";
import RichInline, { HintTranslateBar, stripInlineTags, ExplainText } from "./RichInline";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { QuizSection, QuizQuestion, UserProfile } from "../../types";
import { trackCompleteQuiz } from "../../utils/analytics";
import { isTeacherRole } from "../../utils/roles";

export interface MultipleChoiceExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId: string | undefined;
  lessonId: string | undefined;
  initialAnswers?: Record<number, number>;
  onAnswersChange: (quizId: string, answers: Record<number, number>) => void;
  onRequireAuth?: () => void;
  pronounceQuestion?: boolean;
  pronounceAnswer?: boolean;
  onRefresh?: () => void;
  /** Chế độ bài thi: undefined = bình thường; false = đang làm (giấu đúng/sai); true = đã nộp */
  examSubmitted?: boolean;
}

export default function MultipleChoiceExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  pronounceQuestion,
  pronounceAnswer,
  onRefresh,
  examSubmitted,
}: MultipleChoiceExerciseProps) {
  const examMode = examSubmitted !== undefined;
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [isRedoMode, setIsRedoMode] = useState(false);
  const [redoActiveIdx, setRedoActiveIdx] = useState(0);
  const [redoAnswers, setRedoAnswers] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(false);

  // States for editing instruction / questions (Teacher mode)
  const [showInstructionModal, setShowInstructionModal] = useState(false);
  const [editInstructionText, setEditInstructionText] = useState(quiz.instruction || "");
  const [editingQuestionIdx, setEditingQuestionIdx] = useState<number | null>(null);
  const [editQuestionData, setEditQuestionData] = useState<QuizQuestion | null>(null);

  useEffect(() => {
    if (initialAnswers) {
      setQuizAnswers(initialAnswers);
    } else {
      setQuizAnswers({});
    }
    // Reset redo mode on section change
    setIsRedoMode(false);
    setRedoActiveIdx(0);
    setRedoAnswers({});
  }, [quiz.id, initialAnswers]);

  const totalCount = quiz.questions.length;
  const qAnswers = quizAnswers || {};
  const correctCount = quiz.questions.reduce((acc, q, idx) => {
    return acc + (qAnswers[idx] === q.correctAnswerIndex ? 1 : 0);
  }, 0);

  const answeredCount = Object.keys(qAnswers).length;

  const wrongQuestionsList = quiz.questions
    .map((q, idx) => ({ question: q, originalIdx: idx }))
    .filter(({ question, originalIdx }) => {
      const ans = qAnswers[originalIdx];
      return ans !== undefined && ans !== question.correctAnswerIndex;
    });

  const currentWrongItem = wrongQuestionsList[redoActiveIdx];

  const handleWrongAnswer = async (questionIndex: number, selectedIndex: number) => {
    if (!user || !lessonId) return;
    const question = quiz.questions[questionIndex];
    if (selectedIndex === question.correctAnswerIndex) return;

    try {
      const wrongQuestionId = `${lessonId}_${question.id}`;
      const wrongRef = doc(db, `users/${user.uid}/wrongQuestions`, wrongQuestionId);
      const existing = await getDoc(wrongRef);

      if (existing.exists()) {
        await updateDoc(wrongRef, {
          wrongCount: (existing.data().wrongCount || 0) + 1,
          wrongAt: new Date().toISOString(),
        });
      } else {
        await setDoc(wrongRef, {
          lessonId,
          question: question.question,
          options: question.options,
          correctAnswerIndex: question.correctAnswerIndex,
          wrongCount: 1,
          targetCorrects: 3,
          currentCorrects: 0,
          wrongAt: new Date().toISOString(),
        });
      }
    } catch (e) {
      console.error("Error saving wrong question:", e);
    }
  };

  const speak = (question: QuizQuestion) => {
    const playQuestion = pronounceQuestion;
    const playAnswer = pronounceAnswer;

    if (!playQuestion && !playAnswer) return;

    const speakText = (text: string, callback?: () => void) => {
      if ("speechSynthesis" in window) {
        const utterance = new SpeechSynthesisUtterance(stripInlineTags(text));
        const voices = window.speechSynthesis.getVoices();
        const selectedVoice = voices.find((v) => v.lang.startsWith("en")) || voices[0];
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }
        if (callback) {
          utterance.onend = callback;
        }
        window.speechSynthesis.speak(utterance);
      } else {
        const baiduUrl = `https://tts.baidu.com/text2audio?lan=en&ie=UTF-8&text=${encodeURIComponent(stripInlineTags(text))}`;
        const audio = new Audio(baiduUrl);
        if (callback) {
          audio.onended = callback;
        }
        audio.play().catch(console.error);
      }
    };

    if (playQuestion && playAnswer) {
      speakText(question.question, () => {
        setTimeout(() => {
          const correctText = question.options[question.correctAnswerIndex];
          if (correctText) speakText(correctText);
        }, 600);
      });
    } else if (playQuestion) {
      speakText(question.question);
    } else if (playAnswer) {
      const correctText = question.options[question.correctAnswerIndex];
      if (correctText) speakText(correctText);
    }
  };

  const handleOptionSelect = async (qIdx: number, oIdx: number) => {
    if (examMode) {
      if (examSubmitted) return;
      const upd = { ...quizAnswers, [qIdx]: oIdx };
      setQuizAnswers(upd);
      onAnswersChange(quiz.id, upd);
      return;
    }
    if (!user) {
      onRequireAuth?.();
      return;
    }
    const question = quiz.questions[qIdx];
    const isCorrect = oIdx === question.correctAnswerIndex;

    const updatedAnswers = {
      ...quizAnswers,
      [qIdx]: oIdx,
    };
    setQuizAnswers(updatedAnswers);
    onAnswersChange(quiz.id, updatedAnswers);

    // Check if finished
    if (
      Object.keys(updatedAnswers).length === quiz.questions.length &&
      Object.keys(quizAnswers).length < quiz.questions.length
    ) {
      let sectionScore = 0;
      quiz.questions.forEach((q, idx) => {
        if (updatedAnswers[idx] === q.correctAnswerIndex) sectionScore++;
      });
      const scorePercent = Math.round((sectionScore / quiz.questions.length) * 100);
      triggerHighResultConfetti(scorePercent);
      trackCompleteQuiz(sectionScore, quiz.questions.length, "lesson");
      if (user?.uid) {
        import("../../utils/userUtils")
          .then(({ recordActivityLog }) => {
            recordActivityLog(user.uid, "quiz", {
              courseId,
              lessonId,
              score: sectionScore,
              total: quiz.questions.length,
            });
          })
          .catch(console.error);
      }
    }

    if (!isCorrect) {
      handleWrongAnswer(qIdx, oIdx);
      const audio = new Audio("/whip.mp3");
      audio.play().catch(console.error);
      if (user?.uid) {
        import("../../services/scoringService")
          .then(({ updateScoreAndLeaderboard }) => {
            updateScoreAndLeaderboard(user.uid, 0, 1);
          })
          .catch(console.error);
      }
    } else {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      if (user?.uid) {
        import("../../services/scoringService")
          .then(({ updateScoreAndLeaderboard }) => {
            updateScoreAndLeaderboard(user.uid, 1, 1);
          })
          .catch(console.error);
      }

      speak(question);
    }
  };

  const openEditQuestion = (qIdx: number, question: QuizQuestion) => {
    setEditingQuestionIdx(qIdx);
    setEditQuestionData(JSON.parse(JSON.stringify(question)));
  };

  const handleDeleteOption = (optIdx: number) => {
    if (!editQuestionData) return;
    if (editQuestionData.options.length <= 2) {
      alert("Mỗi câu hỏi trắc nghiệm cần tối thiểu 2 lựa chọn.");
      return;
    }
    const newOpts = editQuestionData.options.filter((_, i) => i !== optIdx);
    let newCorrect = editQuestionData.correctAnswerIndex;
    if (optIdx === editQuestionData.correctAnswerIndex) {
      newCorrect = Math.min(optIdx, newOpts.length - 1);
    } else if (optIdx < editQuestionData.correctAnswerIndex) {
      newCorrect = editQuestionData.correctAnswerIndex - 1;
    }
    setEditQuestionData({
      ...editQuestionData,
      options: newOpts,
      correctAnswerIndex: newCorrect,
    });
  };

  const handleAddOption = () => {
    if (!editQuestionData) return;
    setEditQuestionData({
      ...editQuestionData,
      options: [...editQuestionData.options, ""],
    });
  };

  const handleSaveQuestion = async () => {
    if (!courseId || !lessonId || editingQuestionIdx === null || !editQuestionData) return;

    try {
      setLoading(true);
      const quizSectionRef = doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections`, quiz.id);
      
      const newQuestions = [...quiz.questions];
      newQuestions[editingQuestionIdx] = editQuestionData;

      await updateDoc(quizSectionRef, {
        questions: newQuestions,
      });

      alert("Lưu câu hỏi thành công!");
      setEditingQuestionIdx(null);
      setEditQuestionData(null);
      onRefresh?.();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi lưu câu hỏi");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveInstruction = async () => {
    if (!courseId || !lessonId) return;
    try {
      setLoading(true);
      const quizSectionRef = doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections`, quiz.id);
      await updateDoc(quizSectionRef, {
        instruction: editInstructionText,
      });
      alert("Lưu hướng dẫn thành công!");
      setShowInstructionModal(false);
      onRefresh?.();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi lưu hướng dẫn");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Instruction */}
      {(quiz.instruction || isTeacherRole(user?.role)) && (
        <div className="flex items-start justify-between gap-2">
          <InstructionMarkdown instruction={quiz.instruction} />
          {isTeacherRole(user?.role) && (
            <button
              onClick={() => {
                setEditInstructionText(quiz.instruction || "");
                setShowInstructionModal(true);
              }}
              className="p-1.5 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition cursor-pointer flex-shrink-0"
              title="Chỉnh sửa hướng dẫn (Giáo viên)"
            >
              <Settings size={18} />
            </button>
          )}
        </div>
      )}

      {/* Score and Redo Buttons */}
      {answeredCount > 0 && !examMode && (
        <div className="flex flex-wrap items-center justify-between gap-3 p-4 bg-slate-50 rounded-xl border border-slate-200">
          <div className="text-slate-700 text-sm font-medium">
            Trắc nghiệm đúng:{" "}
            <span className="font-bold text-lg text-emerald-600">
              {correctCount}
            </span>{" "}
            /{" "}
            <span className="font-bold text-slate-500">
              {totalCount}
            </span>{" "}
            câu
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (window.confirm("Bạn có chắc chắn muốn làm lại từ đầu phần trắc nghiệm này?")) {
                  const emptyAnswers: Record<number, number> = {};
                  setQuizAnswers(emptyAnswers);
                  onAnswersChange(quiz.id, emptyAnswers);
                  setIsRedoMode(false);
                  setRedoActiveIdx(0);
                  setRedoAnswers({});
                }
              }}
              className="tahhBtnTim"
            >
              <RotateCcw size={16} /> Làm lại
            </button>
            {correctCount < totalCount && (
              <button
                onClick={() => {
                  setIsRedoMode(!isRedoMode);
                  setRedoActiveIdx(0);
                  setRedoAnswers({});
                }}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl transition text-sm flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
              >
                <Award size={16} />
                {isRedoMode ? "Xem tất cả câu" : `Sửa ${totalCount - correctCount} câu sai`}
              </button>
            )}
          </div>
        </div>
      )}

      {isRedoMode ? (
        <div className="bg-amber-50/40 border border-amber-200 rounded-2xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-amber-100 pb-3">
            <h3 className="font-extrabold text-amber-800 text-lg">
              Sửa các câu làm sai (Trắc nghiệm)
            </h3>
            <span className="text-sm font-semibold text-amber-700 bg-amber-100/80 px-2.5 py-1 rounded-full font-mono">
              Câu {wrongQuestionsList.length > 0 ? redoActiveIdx + 1 : 0} / {wrongQuestionsList.length}
            </span>
          </div>

          {wrongQuestionsList.length === 0 ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto">
                <Check className="text-emerald-500" size={24} />
              </div>
              <p className="text-slate-600 font-medium">
                Tuyệt vời! Bạn đã sửa thành công tất cả các câu hỏi trắc nghiệm sai.
              </p>
              <button
                onClick={() => setIsRedoMode(false)}
                className="px-4 py-2 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition"
              >
                Quay lại xem tất cả câu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">
                  Đề bài
                </p>
                <p className="font-bold text-slate-800 text-base leading-relaxed whitespace-pre-line">
                  <RichInline text={currentWrongItem.question.question} />
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {currentWrongItem.question.options.map((option, oIdx) => {
                  const isCorrectOpt = oIdx === currentWrongItem.question.correctAnswerIndex;
                  const isUserSelected = redoAnswers[currentWrongItem.originalIdx] === oIdx;
                  const hasAnsweredRedo = redoAnswers[currentWrongItem.originalIdx] !== undefined;

                  let btnClass =
                    "p-2 px-2.5 text-left border border-slate-200 rounded-xl hover:bg-amber-50 hover:border-amber-200 transition text-slate-700 bg-white shadow-sm font-medium cursor-pointer text-sm";
                  let badgeClass =
                    "inline-block w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-[10px] text-center leading-5 mr-2 font-bold uppercase";

                  if (hasAnsweredRedo) {
                    if (isCorrectOpt) {
                      btnClass =
                        "p-1 px-2.5 text-left border border-emerald-500 rounded-xl bg-emerald-50 text-emerald-800 shadow-sm font-bold transition text-sm";
                      badgeClass =
                        "inline-block w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] text-center leading-5 mr-2 font-bold uppercase";
                    } else if (isUserSelected) {
                      btnClass =
                        "p-1 px-2.5 text-left border border-red-500 rounded-xl bg-red-50 text-red-800 shadow-sm font-bold transition text-sm";
                      badgeClass =
                        "inline-block w-5 h-5 rounded-full bg-red-500 text-white text-[10px] text-center leading-5 mr-2 font-bold uppercase";
                    } else {
                      btnClass =
                        "p-1 px-2.5 text-left border border-slate-200 rounded-xl bg-slate-50 text-slate-400 font-medium transition opacity-60 text-sm";
                    }
                  }

                  return (
                    <button
                      key={oIdx}
                      disabled={hasAnsweredRedo}
                      onClick={async () => {
                        const updatedRedo = {
                          ...redoAnswers,
                          [currentWrongItem.originalIdx]: oIdx,
                        };
                        setRedoAnswers(updatedRedo);

                        if (isCorrectOpt) {
                          confetti({
                            particleCount: 80,
                            spread: 50,
                            origin: { y: 0.6 },
                          });
                          const audio = new Audio("/bell.mp3");
                          audio.play().catch(() => {});

                          // 1. Update main answers
                          const updatedMain = {
                            ...quizAnswers,
                            [currentWrongItem.originalIdx]: oIdx,
                          };
                          setQuizAnswers(updatedMain);
                          onAnswersChange(quiz.id, updatedMain);

                          // 2. Delete wrong question from Firestore
                          if (user?.uid) {
                            try {
                              const wrongQuestionId = `${lessonId}_${currentWrongItem.question.id}`;
                              await deleteDoc(doc(db, `users/${user.uid}/wrongQuestions`, wrongQuestionId));
                            } catch (err) {
                              console.error("Lỗi xóa document câu sai trong Database:", err);
                            }
                          }

                          // 3. Award points
                          if (user?.uid) {
                            try {
                              const { updateScoreAndLeaderboard } = await import("../../services/scoringService");
                              await updateScoreAndLeaderboard(user.uid, 1, 0); // Correct score +1
                            } catch (err) {
                              console.error(err);
                            }
                          }
                        } else {
                          const audio = new Audio("/whip.mp3");
                          audio.play().catch(() => {});
                        }
                      }}
                      className={btnClass}
                    >
                      <span className={badgeClass}>
                        {String.fromCharCode(97 + oIdx)}
                      </span>
                      <RichInline text={option} />
                    </button>
                  );
                })}
              </div>

              {redoAnswers[currentWrongItem.originalIdx] !== undefined && (
                <div className="flex justify-end pt-3">
                  <button
                    onClick={() => {
                      if (redoActiveIdx < wrongQuestionsList.length - 1) {
                        setRedoActiveIdx(redoActiveIdx + 1);
                      } else {
                        setRedoActiveIdx(0);
                      }
                    }}
                    className="px-6 py-2.5 bg-amber-600 text-white font-bold rounded-xl hover:bg-amber-700 transition shadow-sm"
                  >
                    {redoAnswers[currentWrongItem.originalIdx] === currentWrongItem.question.correctAnswerIndex
                      ? "Tiếp tục"
                      : "Lần sau"}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-3.5 animate-fadeIn">
          {quiz.questions.map((question, qIdx) => {
            const selectedAnswer = quizAnswers[qIdx];
            const hasAnswered = examMode ? !!examSubmitted : selectedAnswer !== undefined;
            const numbered = /^\s*Câu\s*\d+/i.test(question.question || "");
            const examWrong = examMode && examSubmitted && selectedAnswer !== question.correctAnswerIndex;

            return (
              <div key={question.id} id={`q-${question.id}`} className={`space-y-1.5 ${examWrong ? "border-l-4 border-red-400 pl-2 -ml-1 rounded-sm" : ""}`}>
                <div className="flex justify-between items-start">
                  <p className="font-bold text-slate-800 leading-relaxed font-sans text-sm sm:text-base whitespace-pre-line">
                    {numbered ? null : <>Câu {qIdx + 1}{question.question ? ": " : ""}</>}
                    {question.question ? <RichInline text={question.question} /> : null}
                    {examWrong && (
                      <span className="ml-2 text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded px-1.5 py-0.5 align-middle">
                        {selectedAnswer === undefined ? "Chưa làm" : "Sai"}
                      </span>
                    )}
                  </p>
                  {isTeacherRole(user?.role) && (
                    <button
                      onClick={() => openEditQuestion(qIdx, question)}
                      className="text-slate-400 hover:text-purple-600 p-1 hover:bg-purple-50 rounded-lg transition ml-3 flex-shrink-0 cursor-pointer"
                      title="Sửa câu hỏi"
                    >
                      <Edit3 size={16} />
                    </button>
                  )}
                </div>

                <HintTranslateBar hint={question.hint} translation={question.translation} />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                  {question.options.map((option, oIdx) => {
                    let btnClass =
                      "p-2 px-2.5 text-left border border-slate-200 rounded-xl hover:bg-purple-50 hover:border-purple-200 transition text-slate-700 bg-white shadow-sm font-medium cursor-pointer text-sm";
                    let badgeClass =
                      "inline-block w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-[10px] text-center leading-5 mr-2 font-bold uppercase";

                    if (examMode && !examSubmitted && oIdx === selectedAnswer) {
                      btnClass =
                        "p-2 px-2.5 text-left border border-purple-500 rounded-xl bg-purple-50 text-purple-800 shadow-sm font-bold transition text-sm cursor-pointer";
                      badgeClass =
                        "inline-block w-5 h-5 rounded-full bg-purple-500 text-white text-[10px] text-center leading-5 mr-2 font-bold uppercase";
                    }
                    if (hasAnswered) {
                      if (oIdx === question.correctAnswerIndex) {
                        btnClass =
                          "p-1 px-2.5 text-left border border-emerald-500 rounded-xl bg-emerald-50 text-emerald-800 shadow-sm font-bold transition text-sm";
                        badgeClass =
                          "inline-block w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] text-center leading-5 mr-2 font-bold uppercase";
                      } else if (oIdx === selectedAnswer) {
                        btnClass =
                          "p-1 px-2.5 text-left border border-red-500 rounded-xl bg-red-50 text-red-700 shadow-sm font-bold transition text-sm";
                        badgeClass =
                          "inline-block w-5 h-5 rounded-full bg-red-500 text-white text-[10px] text-center leading-5 mr-2 font-bold uppercase";
                      } else {
                        btnClass =
                          "p-1 px-2.5 text-left border border-slate-200 rounded-xl bg-slate-50 text-slate-400 font-medium transition opacity-60 text-sm";
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={hasAnswered}
                        onClick={() => handleOptionSelect(qIdx, oIdx)}
                        className={btnClass}
                      >
                        <span className={badgeClass}>
                          {String.fromCharCode(97 + oIdx)}
                        </span>
                        <RichInline text={option} />
                      </button>
                    );
                  })}
                </div>

                {hasAnswered && (question.explanation || question.explain || question.explaination) && (
                  <div className="tahhGt">
                    <ExplainText text={question.explanation || question.explain || question.explaination || ""} />
                  </div>
                )}
              </div>
            );
          })}
          {!examMode && Object.keys(quizAnswers).length === quiz.questions.length && quiz.questions.length > 0 && (
            <CongratulationBanner
              scorePercent={Math.round(
                (quiz.questions.filter((q, idx) => quizAnswers[idx] === q.correctAnswerIndex).length /
                  quiz.questions.length) *
                  100
              )}
              correctCount={
                quiz.questions.filter((q, idx) => quizAnswers[idx] === q.correctAnswerIndex).length
              }
              totalCount={quiz.questions.length}
            />
          )}
        </div>
      )}

      {/* EDIT QUESTION MODAL */}
      {editingQuestionIdx !== null && editQuestionData && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-2xl p-6 shadow-2xl mx-auto flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                Sửa câu hỏi {editingQuestionIdx + 1}
              </h2>
              <button
                onClick={() => {
                  setEditingQuestionIdx(null);
                  setEditQuestionData(null);
                }}
                className="p-2 text-slate-400 hover:text-slate-600 border border-transparent hover:bg-slate-100 rounded-full transition cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            <div className="overflow-y-auto pr-2 space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Câu hỏi
                </label>
                <input
                  type="text"
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition text-sm sm:text-base"
                  value={editQuestionData.question}
                  onChange={(e) =>
                    setEditQuestionData({
                      ...editQuestionData,
                      question: e.target.value,
                    })
                  }
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-sm font-bold text-slate-700">
                    Các lựa chọn (chọn nút bên phải để đặt làm đáp án đúng)
                  </label>
                  <button
                    type="button"
                    onClick={handleAddOption}
                    className="text-xs font-bold text-purple-600 hover:text-purple-800 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-xl border border-purple-200 transition flex items-center gap-1.5 cursor-pointer shadow-sm active:scale-95"
                  >
                    <Plus size={14} /> Thêm lựa chọn
                  </button>
                </div>
                <div className="space-y-3">
                  {editQuestionData.options.map((opt, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <span className="font-bold text-slate-400 w-6 text-center text-sm sm:text-base">
                        {String.fromCharCode(97 + idx).toUpperCase()}
                      </span>
                      <input
                        type="text"
                        className="flex-1 border-2 border-slate-200 rounded-xl px-4 py-2 focus:outline-none focus:border-purple-500 transition text-sm"
                        placeholder={`Nhập lựa chọn ${String.fromCharCode(97 + idx).toUpperCase()}...`}
                        value={opt}
                        onChange={(e) => {
                          const newOpts = [...editQuestionData.options];
                          newOpts[idx] = e.target.value;
                          setEditQuestionData({
                            ...editQuestionData,
                            options: newOpts,
                          });
                        }}
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setEditQuestionData({
                            ...editQuestionData,
                            correctAnswerIndex: idx,
                          })
                        }
                        className={`p-2 rounded-xl border-2 transition cursor-pointer flex-shrink-0 ${
                          editQuestionData.correctAnswerIndex === idx
                            ? "border-emerald-500 bg-emerald-50 text-emerald-600"
                            : "border-slate-200 text-slate-400 hover:bg-slate-50"
                        }`}
                        title="Đánh dấu là đáp án đúng"
                      >
                        <Check size={20} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteOption(idx)}
                        disabled={editQuestionData.options.length <= 2}
                        className={`p-2 rounded-xl border-2 transition flex-shrink-0 ${
                          editQuestionData.options.length <= 2
                            ? "border-slate-200 text-slate-300 cursor-not-allowed opacity-50"
                            : "border-slate-200 text-slate-400 hover:text-red-600 hover:bg-red-50 hover:border-red-200 cursor-pointer"
                        }`}
                        title={editQuestionData.options.length <= 2 ? "Cần tối thiểu 2 lựa chọn" : "Xóa lựa chọn này"}
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Giải thích đáp án
                </label>
                <textarea
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition text-sm"
                  rows={3}
                  value={editQuestionData.explanation || editQuestionData.explain || editQuestionData.explaination || ""}
                  onChange={(e) =>
                    setEditQuestionData({
                      ...editQuestionData,
                      explanation: e.target.value,
                    })
                  }
                  placeholder="Nhập phần giải thích cho câu hỏi này..."
                />
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  setEditingQuestionIdx(null);
                  setEditQuestionData(null);
                }}
                className="px-6 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl transition font-bold cursor-pointer text-sm"
              >
                Hủy
              </button>
              <button
                disabled={loading}
                onClick={handleSaveQuestion}
                className="px-6 py-2.5 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl transition font-bold shadow-sm cursor-pointer text-sm disabled:opacity-50"
              >
                {loading ? "Đang lưu..." : "Lưu thay đổi"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EDIT INSTRUCTION MODAL */}
      {showInstructionModal && (
        <div className="fixed inset-0 bg-black/60 z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-lg p-6 shadow-2xl mx-auto flex flex-col">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-slate-800">Sửa hướng dẫn bài tập (Markdown)</h2>
              <button
                onClick={() => setShowInstructionModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 border border-transparent hover:bg-slate-100 rounded-full transition cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">
                  Hướng dẫn (Hỗ trợ định dạng Markdown)
                </label>
                <textarea
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500 transition text-sm font-mono text-slate-800 bg-white"
                  rows={5}
                  value={editInstructionText}
                  onChange={(e) => setEditInstructionText(e.target.value)}
                  placeholder="Nhập hướng dẫn làm bài bằng Markdown (ví dụ: **Chọn đáp án đúng nhất**)..."
                />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                onClick={() => setShowInstructionModal(false)}
                className="px-5 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl transition font-bold cursor-pointer text-sm"
              >
                Hủy
              </button>
              <button
                disabled={loading}
                onClick={handleSaveInstruction}
                className="px-5 py-2 bg-emerald-600 text-white hover:bg-emerald-700 rounded-xl transition font-bold shadow-sm cursor-pointer text-sm disabled:opacity-50"
              >
                {loading ? "Đang lưu..." : "Lưu hướng dẫn"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
