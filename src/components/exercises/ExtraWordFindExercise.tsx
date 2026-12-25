import { useState, useEffect, useRef } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2, HelpCircle } from "lucide-react";
import InstructionMarkdown from "./InstructionMarkdown";
import { useExerciseKeyboardShortcut } from "./useExerciseKeyboardShortcut";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { UserProfile, QuizSection, QuizQuestion } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { isTeacherRole } from "../../utils/roles";

export interface ExtraWordFindExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>; // Maps questionId -> selectedTokenId
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

export const getQuestionExtraInfo = (q: QuizQuestion) => {
  const cleanAnswer = (q.answer || "").trim();
  const isAnswerMarkedCorrect =
    cleanAnswer === "✓" ||
    cleanAnswer === "✔" ||
    cleanAnswer.toLowerCase() === "correct" ||
    cleanAnswer.toLowerCase() === "ok" ||
    cleanAnswer.toLowerCase() === "right";

  const tokenWithIsExtra = q.tokens?.find((t) => t.isExtra);
  let correctToken = tokenWithIsExtra;

  if (cleanAnswer && !isAnswerMarkedCorrect) {
    const cleanAnswerNorm = cleanAnswer.toLowerCase();
    const tokenMatchingAnswer = q.tokens?.find(
      (t) => t.text.replace(/[,.?!]/g, "").trim().toLowerCase() === cleanAnswerNorm
    );

    if (tokenMatchingAnswer) {
      if (!tokenWithIsExtra) {
        correctToken = tokenMatchingAnswer;
      } else {
        const extraTextClean = tokenWithIsExtra.text.replace(/[,.?!]/g, "").trim().toLowerCase();
        // Nếu token có isExtra bị lệch với answer tường minh (ví dụ isExtra ở "to" nhưng answer là "had"),
        // ưu tiên token khớp với answer tường minh
        if (extraTextClean !== cleanAnswerNorm) {
          correctToken = tokenMatchingAnswer;
        }
      }
    }
  }

  const hasExtraWord = !!correctToken || (cleanAnswer.length > 0 && !isAnswerMarkedCorrect);
  return { correctToken, hasExtraWord };
};

export const isUserTokenCorrect = (
  selectedTokenId: string | undefined,
  correctToken: { id: string; text: string } | undefined,
  q: QuizQuestion
) => {
  if (!selectedTokenId) return false;
  if (correctToken && selectedTokenId === correctToken.id) return true;

  const selectedToken = q.tokens?.find((t) => t.id === selectedTokenId);
  if (!selectedToken) return false;

  const selText = selectedToken.text.replace(/[,.?!]/g, "").trim().toLowerCase();
  if (correctToken) {
    const corrText = correctToken.text.replace(/[,.?!]/g, "").trim().toLowerCase();
    if (selText === corrText) return true;
  }

  const cleanAnswer = (q.answer || "").trim().toLowerCase();
  if (cleanAnswer && selText === cleanAnswer) return true;

  return false;
};

export default function ExtraWordFindExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: ExtraWordFindExerciseProps) {
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers || {});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  // Teacher edit states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTitle, setEditTitle] = useState(quiz.title || "");
  const [editInstruction, setEditInstruction] = useState(quiz.instruction || "");
  const [editQuestions, setEditQuestions] = useState<QuizQuestion[]>(quiz.questions || []);
  const [rawJson, setRawJson] = useState("");
  const [activeTab, setActiveTab] = useState<"form" | "json">("form");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Sync initial answers
  useEffect(() => {
    if (initialAnswers) {
      setAnswers(initialAnswers);
    }
  }, [initialAnswers]);

  // Sync edit state
  useEffect(() => {
    setEditTitle(quiz.title || "");
    setEditInstruction(quiz.instruction || "");
    setEditQuestions(quiz.questions || []);
    setRawJson(JSON.stringify(quiz.questions || [], null, 2));
  }, [quiz]);

  // Scoring
  const totalLines = quiz.questions?.length || 0;
  let correctLinesCount = 0;
  if (quiz.questions) {
    quiz.questions.forEach((q) => {
      const selectedTokenId = answers[q.id];
      const { correctToken, hasExtraWord } = getQuestionExtraInfo(q);
      if (hasExtraWord) {
        if (isUserTokenCorrect(selectedTokenId, correctToken, q)) {
          correctLinesCount++;
        }
      } else {
        // Line has NO extra word (Từ thừa để trống)
        if (!selectedTokenId) {
          correctLinesCount++;
        }
      }
    });
  }

  const handleWordClick = (questionId: string, tokenId: string) => {
    if (isSubmitted) return;

    const updated = { ...answers };
    if (updated[questionId] === tokenId) {
      // Toggle off
      delete updated[questionId];
    } else {
      updated[questionId] = tokenId;
    }
    setAnswers(updated);
    onAnswersChange?.(quiz.id, updated);
  };

  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
    setShowAnswers(false);
    onAnswersChange?.(quiz.id, {});
  };

  const handleSubmit = async () => {
    if (!user && onRequireAuth) {
      onRequireAuth();
      return;
    }

    setIsSubmitted(true);

    const scorePercent = totalLines > 0 ? Math.round((correctLinesCount / totalLines) * 100) : 0;
    triggerHighResultConfetti(scorePercent);

    // Save progress to Firebase
    if (user?.uid && lessonId) {
      try {
        const docRef = doc(db, `users/${user.uid}/lessonProgress/${lessonId}`);
        await setDoc(
          docRef,
          {
            fillInAnswers: {
              [quiz.id]: answers,
            },
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );

        const { updateScoreAndLeaderboard } = await import("../../services/scoringService");
        await updateScoreAndLeaderboard(user.uid, correctLinesCount, totalLines);

        const { recordActivityLog } = await import("../../utils/userUtils");
        await recordActivityLog(user.uid, "quiz", {
          courseId,
          lessonId,
          score: correctLinesCount,
          total: totalLines,
          quizType: "extra_word_find",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả tìm từ thừa:", err);
      }
    }
  };

  // Teacher edit saving
  const handleSaveQuiz = async () => {
    if (!user || !isTeacherRole(user.role)) return;
    setIsSaving(true);
    setErrorMsg(null);

    let parsedQuestions = editQuestions;
    if (activeTab === "json") {
      try {
        const parsed = JSON.parse(rawJson);
        if (!Array.isArray(parsed)) {
          throw new Error("Dữ liệu JSON phải là một danh sách câu hỏi.");
        }
        parsedQuestions = parsed;
      } catch (err: any) {
        setErrorMsg("Lỗi cú pháp JSON: " + err.message);
        setIsSaving(false);
        return;
      }
    }

    // Tự động chuẩn hóa và đồng bộ cờ isExtra với trường answer nếu có sự mâu thuẫn
    parsedQuestions = parsedQuestions.map((q: any) => {
      const cleanAns = (q.answer || "").trim().toLowerCase();
      const isMarkedOk =
        cleanAns === "✓" ||
        cleanAns === "✔" ||
        cleanAns === "correct" ||
        cleanAns === "ok" ||
        cleanAns === "right";

      if (cleanAns && !isMarkedOk && Array.isArray(q.tokens)) {
        const hasMatchingToken = q.tokens.some(
          (t: any) => t.text?.replace(/[,.?!]/g, "").trim().toLowerCase() === cleanAns
        );
        if (hasMatchingToken) {
          return {
            ...q,
            tokens: q.tokens.map((t: any) => ({
              ...t,
              isExtra: t.text?.replace(/[,.?!]/g, "").trim().toLowerCase() === cleanAns,
            })),
          };
        }
      }
      return q;
    });

    try {
      const docRef = doc(
        db,
        `courses/${courseId}/lessons/${lessonId}/quizSections/${quiz.id}`
      );
      await updateDoc(docRef, {
        title: editTitle,
        instruction: editInstruction,
        questions: parsedQuestions,
      });

      setShowEditModal(false);
      onRefresh?.();
      alert("Cập nhật bài tập tìm từ thừa thành công!");
    } catch (err: any) {
      setErrorMsg("Lỗi khi lưu: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const containerRef = useRef<HTMLDivElement>(null);

  useExerciseKeyboardShortcut({
    containerRef,
    onSubmit: handleSubmit,
    onReset: handleReset,
    isSubmitted,
  });

  return (
    <div ref={containerRef} data-exercise-container="true" className=" overflow-hidden transition-all duration-300">
      {/* Header */}
      <div className="px-6 py-1 flex justify-between items-start gap-2">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-800 mt-2 mb-1">
            {"Phát hiện các từ bị lặp lại hoặc dùng sai ngữ pháp trong từng câu (click lên từ đó để đánh dấu)"}
          </h3>
          <InstructionMarkdown instruction={quiz.instruction} />
        </div>

        {isTeacherRole(user?.role) && (
          <button
            onClick={() => {
              setEditTitle(quiz.title || "");
              setEditInstruction(quiz.instruction || "");
              setEditQuestions(quiz.questions || []);
              setRawJson(JSON.stringify(quiz.questions || [], null, 2));
              setShowEditModal(true);
            }}
            className="p-2 text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-800 rounded-xl transition cursor-pointer"
            title="Chỉnh sửa (Giáo viên)"
          >
            <Settings size={18} />
          </button>
        )}
      </div>

      {/* Main Reading / Finding Panel */}
      <div className="p-1 ">
        <div className="p-1 ">
          {quiz.questions?.map((q, lineIdx) => {
            const selectedTokenId = answers[q.id];
            const { correctToken, hasExtraWord } = getQuestionExtraInfo(q);

            return (
              <div
                key={q.id}
                className="flex flex-col md:flex-row md:items-center gap-1 md:gap-1 border-b border-slate-800/50 last:border-0 pb-1 last:pb-0"
              >
                {/* Number indicator */}
                <div className="flex items-center gap-2 shrink-0 md:w-12">
                  <span className="text-xs font-mono font-bold text-slate-500 bg-slate-900/60 px-2 py-1 rounded-md">
                    {q.number || lineIdx + 1}
                  </span>
                </div>

                {/* Tokens line */}
                <div className="flex-1 flex flex-wrap select-none items-center">
                  {q.tokens?.map((token) => {
                    const isSelected = selectedTokenId === token.id;
                    const cleanTokenText = token.text.replace(/[,.?!]/g, "").trim().toLowerCase();
                    const cleanCorrectText = correctToken?.text.replace(/[,.?!]/g, "").trim().toLowerCase();
                    const cleanAns = (q.answer || "").trim().toLowerCase();
                    const isTokenExtra = hasExtraWord && (
                      (correctToken && token.id === correctToken.id) ||
                      (cleanCorrectText && cleanTokenText === cleanCorrectText) ||
                      (cleanAns && cleanTokenText === cleanAns)
                    );

                    let wordClass = "bg-slate-800/30 hover:bg-slate-800 border-slate-800 text-slate-300";
                    
                    if (isSubmitted) {
                      if (isSelected) {
                        if (isTokenExtra) {
                          // Correctly identified
                          wordClass = "bg-emerald-500/20 border-emerald-500 text-emerald-200 shadow-[0_0_8px_rgba(16,185,129,0.2)]";
                        } else {
                          // Incorrectly selected as extra word
                          wordClass = "bg-red-500/20 border-red-500 text-red-200 shadow-[0_0_8px_rgba(239,68,68,0.2)]";
                        }
                      } else {
                        if (isTokenExtra && showAnswers) {
                          // Correct word but not selected, show in amber/gold if showAnswers is active
                          wordClass = "bg-amber-500/10 border-amber-500/50 text-amber-300 border-dashed";
                        }
                      }
                    } else if (isSelected) {
                      // Normal active selection before submit
                      wordClass = "bg-amber-500/20 border-amber-500 text-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.2)]";
                    }

                    return (
                      <button
                        key={token.id}
                        disabled={isSubmitted}
                        onClick={() => handleWordClick(q.id, token.id)}
                        className={`px-2.5 py-1 text-sm font-medium border rounded-lg transition-all duration-150 cursor-pointer ${wordClass} ${
                          isSubmitted ? "cursor-default" : "hover:scale-105 active:scale-95"
                        }`}
                      >
                        {token.text}
                      </button>
                    );
                  })}
                </div>

                {/* Icon feedback */}
                {isSubmitted && (
                  <div className="shrink-0 flex items-center gap-2">
                    {hasExtraWord ? (
                      selectedTokenId ? (
                        isUserTokenCorrect(selectedTokenId, correctToken, q) ? (
                          <div className="flex items-center gap-1 text-emerald-400 font-bold text-xs bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                            <Check size={14} /> Correct
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 text-red-400 font-bold text-xs bg-red-500/10 px-2.5 py-1 rounded-lg">
                            <X size={14} /> Incorrect
                          </div>
                        )
                      ) : (
                        <div className="text-slate-500 font-bold text-xs bg-slate-800/40 px-2.5 py-1 rounded-lg">
                          Skipped
                        </div>
                      )
                    ) : (
                      // Line has NO extra word
                      !selectedTokenId ? (
                        <div className="flex items-center gap-1 text-emerald-400 font-bold text-xs bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                          <Check size={14} /> Correct (Không có từ thừa)
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-red-400 font-bold text-xs bg-red-500/10 px-2.5 py-1 rounded-lg">
                          <X size={14} /> Incorrect (Dòng đúng, không có từ thừa)
                        </div>
                      )
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dynamic Help Message */}
        {!isSubmitted && Object.keys(answers).length === 0 && (
          <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-xs text-amber-300 animate-pulse">
            <HelpCircle size={16} />
            <span>Đọc kỹ từng dòng và click vào đúng **một từ thừa** không cần thiết về mặt ngữ pháp/ngữ nghĩa. Nếu dòng nào không có từ thừa (câu đúng), hãy để trống.</span>
          </div>
        )}

        {/* Submitted detail list & explanations */}
        {isSubmitted && (
          <div className="space-y-3.5 bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
            <h4 className="text-sm font-bold text-slate-300 border-b border-slate-800 pb-2">
              Kết quả & Giải thích chi tiết:
            </h4>
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {quiz.questions?.map((q, idx) => {
                const selectedTokenId = answers[q.id];
                const { correctToken, hasExtraWord } = getQuestionExtraInfo(q);
                const selectedToken = q.tokens?.find((t) => t.id === selectedTokenId);
                const isCorrect = hasExtraWord
                  ? isUserTokenCorrect(selectedTokenId, correctToken, q)
                  : !selectedTokenId;

                return (
                  <div
                    key={q.id}
                    className="flex flex-col gap-1 border-b border-slate-800/50 pb-1.5 last:border-0 text-xs"
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      {isCorrect ? (
                        <Check className="text-emerald-400 shrink-0" size={14} />
                      ) : (
                        <X className="text-red-400 shrink-0" size={14} />
                      )}
                      <span className="font-bold text-slate-300">Dòng {q.number || idx + 1}:</span>
                      {hasExtraWord ? (
                        <span className="text-slate-400">
                          Từ thừa chính xác: <span className="text-emerald-400 font-bold">"{q.answer || correctToken?.text}"</span>
                        </span>
                      ) : (
                        <span className="text-slate-400">
                          Kết quả: <span className="text-emerald-400 font-bold">Không có từ thừa (Dòng đúng)</span>
                        </span>
                      )}
                      {!isCorrect && (
                        <span className="text-red-400">
                          (Bạn chọn: {selectedToken ? `"${selectedToken.text}"` : "Chưa chọn từ thừa"})
                        </span>
                      )}
                    </div>

                    {q.explanation && (
                      <div className="tahhGt">
                        Giải thích: {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      {isSubmitted && (
        <div className="px-6">
          <CongratulationBanner
            scorePercent={totalLines > 0 ? Math.round((correctLinesCount / totalLines) * 100) : 0}
            correctCount={correctLinesCount}
            totalCount={totalLines}
          />
        </div>
      )}
      <div className="px-6 py-1 flex justify-between items-center gap-4 flex-wrap">
        <div>
          {isSubmitted && (
            <p className="text-sm font-semibold text-slate-300">
              Kết quả:{" "}
              <span className="text-emerald-400 font-bold">{correctLinesCount}</span>
              {" / "}
              <span className="text-slate-400 font-bold">{totalLines}</span> dòng chính xác.
            </p>
          )}
        </div>

        <div className="flex gap-2">
          {isSubmitted ? (
            <>
              <button
                onClick={() => setShowAnswers(!showAnswers)}
                className="tahhBtnXanh"
              >
                {showAnswers ? <EyeOff size={14} /> : <Eye size={14} />}
                {showAnswers ? "Ẩn đáp án" : "Hiện đáp án thừa"}
              </button>
              <button
                onClick={handleReset}
                className="tahhBtnTim"
              >
                <RotateCcw size={14} /> Làm lại
              </button>
            </>
          ) : (
            <button
              onClick={handleSubmit}
              className="tahhBtnXanh"
            >
              <Check size={14} /> Kiểm tra kết quả <span className="text-[10px] opacity-75 font-normal ml-1">(Ctrl+Enter)</span>
            </button>
          )}
        </div>
      </div>

      {/* TEACHER EDIT MODAL */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-[#0D131F] border border-slate-800 rounded-2xl shadow-2xl max-w-3xl w-full flex flex-col max-h-[85vh] animate-fadeIn">
            {/* Header */}
            <div className="px-6 py-4 bg-[#141C2E] border-b border-slate-800 flex justify-between items-center">
              <h3 className="font-bold text-slate-100 flex items-center gap-2 text-base">
                <Settings size={18} className="text-amber-400" />
                Cấu hình Bài tập Find the Extra Word
              </h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-slate-400 hover:text-white rounded-lg p-1.5 transition cursor-pointer hover:bg-slate-800"
              >
                <X size={18} />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-800 px-6 bg-[#111827]">
              <button
                onClick={() => setActiveTab("form")}
                className={`py-3 px-4 font-bold text-xs transition border-b-2 cursor-pointer ${
                  activeTab === "form"
                    ? "border-amber-500 text-amber-400"
                    : "border-transparent text-slate-400 hover:text-slate-300"
                }`}
              >
                Giao diện biểu mẫu
              </button>
              <button
                onClick={() => {
                  setRawJson(JSON.stringify(editQuestions, null, 2));
                  setActiveTab("json");
                }}
                className={`py-3 px-4 font-bold text-xs transition border-b-2 cursor-pointer ${
                  activeTab === "json"
                    ? "border-amber-500 text-amber-400"
                    : "border-transparent text-slate-400 hover:text-slate-300"
                }`}
              >
                Chỉnh sửa trực tiếp JSON
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {errorMsg && (
                <div className="bg-red-500/15 border border-red-500/30 text-red-300 text-xs rounded-xl p-3 flex items-start gap-2.5">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {activeTab === "form" ? (
                <div className="space-y-4">
                  {/* General settings */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">
                        Tiêu đề
                      </label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full bg-[#111827] border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-400 mb-1">
                        Hướng dẫn (Instruction - Hỗ trợ Markdown & xuống dòng)
                      </label>
                      <textarea
                        rows={3}
                        value={editInstruction}
                        onChange={(e) => setEditInstruction(e.target.value)}
                        className="w-full bg-[#111827] border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none font-mono"
                        placeholder="Find the extra word in each line..."
                      />
                    </div>
                  </div>

                  {/* List of lines */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                        Danh sách Dòng text
                      </h4>
                      <button
                        onClick={() => {
                          const newLineId = `ew_${Date.now()}_${editQuestions.length}`;
                          const newLine: QuizQuestion = {
                            id: newLineId,
                            question: "Line text",
                            options: [],
                            correctAnswerIndex: 0,
                            number: editQuestions.length + 1,
                            tokens: [
                              { id: `${newLineId}_t1`, text: "I've" },
                              { id: `${newLineId}_t2`, text: "been" },
                              { id: `${newLineId}_t3`, text: "to", isExtra: true },
                              { id: `${newLineId}_t4`, text: "travelling" }
                            ],
                            answer: "to",
                            explanation: "to is extra word",
                          };
                          setEditQuestions([...editQuestions, newLine]);
                        }}
                        className="flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:text-amber-300 transition cursor-pointer"
                      >
                        <Plus size={14} /> Thêm dòng mới
                      </button>
                    </div>

                    <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
                      {editQuestions.map((q, idx) => (
                        <div
                          key={q.id}
                          className="bg-slate-900/60 border border-slate-800 rounded-xl p-3.5 space-y-3 relative group"
                        >
                          <button
                            onClick={() => {
                              setEditQuestions(
                                editQuestions.filter((item) => item.id !== q.id)
                              );
                            }}
                            className="absolute top-3 right-3 text-slate-500 hover:text-red-400 cursor-pointer transition opacity-0 group-hover:opacity-100"
                            title="Xóa dòng này"
                          >
                            <Trash2 size={14} />
                          </button>

                          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pr-6">
                            <div className="md:col-span-2">
                              <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                Số thứ tự
                              </label>
                              <input
                                type="number"
                                value={q.number || idx + 1}
                                onChange={(e) => {
                                  const updated = [...editQuestions];
                                  updated[idx] = { ...updated[idx], number: parseInt(e.target.value) || idx + 1 };
                                  setEditQuestions(updated);
                                }}
                                className="w-full bg-[#111827] border border-slate-800 focus:border-amber-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none"
                              />
                            </div>
                            <div className="md:col-span-5">
                              <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                Các Token (Nhập cách nhau bằng khoảng trắng)
                              </label>
                              <input
                                type="text"
                                defaultValue={q.tokens?.map((t) => t.text).join(" ") || ""}
                                onBlur={(e) => {
                                  const val = e.target.value.trim();
                                  if (!val) return;
                                  const words = val.split(/\s+/);
                                  const updated = [...editQuestions];
                                  const currentExtraText = q.answer || q.tokens?.find(t => t.isExtra)?.text || "";
                                  
                                  updated[idx].tokens = words.map((w, wIdx) => {
                                    const cleanWord = w.replace(/[,.?!]/g, "").trim();
                                    const isThisExtra = cleanWord.toLowerCase() === currentExtraText.toLowerCase();
                                    return {
                                      id: `${q.id}_t${wIdx}`,
                                      text: w,
                                      isExtra: isThisExtra,
                                    };
                                  });
                                  setEditQuestions(updated);
                                }}
                                className="w-full bg-[#111827] border border-slate-800 focus:border-amber-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none"
                                placeholder="I've been to travelling round Europe"
                              />
                            </div>
                            <div className="md:col-span-5">
                              <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                Từ thừa (Extra Word - Để trống nếu câu đúng)
                              </label>
                              <input
                                type="text"
                                value={q.answer || ""}
                                onChange={(e) => {
                                  const extraText = e.target.value;
                                  const cleanExtraText = extraText.trim();
                                  const updated = [...editQuestions];
                                  updated[idx].answer = extraText;
                                  // Update tokens `isExtra` flag based on this
                                  if (updated[idx].tokens) {
                                    updated[idx].tokens = updated[idx].tokens!.map((t) => {
                                      const cleanTokenText = t.text.replace(/[,.?!]/g, "").trim();
                                      return {
                                        ...t,
                                        isExtra: cleanExtraText ? cleanTokenText.toLowerCase() === cleanExtraText.toLowerCase() : false,
                                      };
                                    });
                                  }
                                  setEditQuestions(updated);
                                }}
                                className="w-full bg-[#111827] border border-slate-800 focus:border-amber-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none"
                                placeholder="Để trống nếu dòng đúng không có từ thừa"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                              Giải thích đáp án
                            </label>
                            <input
                              type="text"
                              value={q.explanation || ""}
                              onChange={(e) => {
                                const updated = [...editQuestions];
                                updated[idx] = { ...updated[idx], explanation: e.target.value };
                                setEditQuestions(updated);
                              }}
                              className="w-full bg-[#111827] border border-slate-800 focus:border-amber-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 outline-none"
                              placeholder="Lý do tại sao từ này là thừa..."
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400">
                    Cấu trúc mảng Questions JSON
                  </label>
                  <textarea
                    value={rawJson}
                    onChange={(e) => setRawJson(e.target.value)}
                    className="w-full h-80 bg-slate-950 text-amber-400 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl p-4 text-xs font-mono outline-none resize-y"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-[#141C2E] border-t border-slate-800 flex justify-between items-center">
              <span className="text-[10px] text-slate-500 font-medium">
                Dòng có từ thừa điền từ vào ô 'Từ thừa'. Nếu dòng không có từ thừa (câu đúng), hãy để trống ô 'Từ thừa'.
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 border border-slate-700 hover:border-slate-600 bg-transparent text-slate-400 hover:text-slate-300 rounded-xl transition text-xs font-bold cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  onClick={handleSaveQuiz}
                  disabled={isSaving}
                  className="flex items-center gap-1 bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-xl transition text-xs font-bold cursor-pointer shadow-lg active:scale-95"
                >
                  <Save size={14} />
                  {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
