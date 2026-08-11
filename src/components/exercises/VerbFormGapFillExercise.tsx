import { useState, useEffect, useRef } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2 } from "lucide-react";
import InstructionMarkdown from "./InstructionMarkdown";
import { useExerciseKeyboardShortcut } from "./useExerciseKeyboardShortcut";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { UserProfile, QuizSection } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { isCorrectAnswer, getQuestionAnswers } from "../../utils/quizHelpers";

export interface VerbFormGapFillExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>;
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

export default function VerbFormGapFillExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: VerbFormGapFillExerciseProps) {
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers || {});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  // Teacher edit states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editInstruction, setEditInstruction] = useState(quiz.instruction || "");
  const [editQuestions, setEditQuestions] = useState<any[]>(quiz.questions || []);
  const [rawJson, setRawJson] = useState("");
  const [activeTab, setActiveTab] = useState<"form" | "json">("form");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Sync edit states when quiz prop changes
  useEffect(() => {
    setEditInstruction(quiz.instruction || "");
    setEditQuestions(quiz.questions || []);
    setRawJson(JSON.stringify(quiz.questions || [], null, 2));
  }, [quiz]);

  // Sync initial answers when they change
  useEffect(() => {
    if (initialAnswers) {
      setAnswers(initialAnswers);
    }
  }, [initialAnswers]);

  // Helper to extract and normalize accepted answers (split by both newlines and commas)
  const getNormalizedAnswers = (q: any): string[] => {
    const raw = getQuestionAnswers(q);
    const result: string[] = [];
    raw.forEach((ans) => {
      if (typeof ans === "string") {
        const parts = ans.split(/[\n,]+/).map((p) => p.trim()).filter(Boolean);
        result.push(...parts);
      } else if (ans) {
        result.push(String(ans).trim());
      }
    });
    return result.length > 0 ? result : raw;
  };

  // Determine if all questions are correct
  const correctCount = quiz.questions.reduce((acc, q) => {
    const userAnswer = answers[q.id] || "";
    return acc + (isCorrectAnswer(userAnswer, getNormalizedAnswers(q)) ? 1 : 0);
  }, 0);

  const totalQuestions = quiz.questions.length;

  const handleInputChange = (questionId: string, val: string) => {
    if (isSubmitted) return;
    const updated = {
      ...answers,
      [questionId]: val,
    };
    setAnswers(updated);
    onAnswersChange?.(quiz.id, updated);
  };

  const handleSubmit = async () => {
    if (!user && onRequireAuth) {
      onRequireAuth();
      return;
    }

    setIsSubmitted(true);

    const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
    triggerHighResultConfetti(scorePercent);

    // Save progress to Firestore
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

        // Track completed points/stats
        const { updateScoreAndLeaderboard } = await import("../../services/scoringService");
        await updateScoreAndLeaderboard(user.uid, correctCount, totalQuestions);

        // Log exercise activity log
        const { recordActivityLog } = await import("../../utils/userUtils");
        await recordActivityLog(user.uid, "quiz", {
          courseId,
          lessonId,
          score: correctCount,
          total: totalQuestions,
          quizType: "verb_form_gap_fill",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả bài tập chia động từ:", err);
      }
    }
  };

  const handleReset = async () => {
    setAnswers({});
    setIsSubmitted(false);
    setShowAnswers(false);
    onAnswersChange?.(quiz.id, {});
  };

  // Teacher edit functions
  const handleUpdateField = (qIdx: number, field: string, value: any) => {
    const updated = [...editQuestions];
    updated[qIdx][field] = value;
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleAddQuestion = () => {
    const newQ = {
      id: `q_${Date.now()}`,
      beforeGap: "It’s the first time ",
      afterGap: " octopus!",
      bracketPrompt: "I / ever / eat",
      acceptedAnswers: [
        "I've ever eaten",
        "I have ever eaten"
      ],
      explanation: "Cấu trúc It's the first time + hiện tại hoàn thành."
    };
    const updated = [...editQuestions, newQ];
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleDeleteQuestion = (qIdx: number) => {
    if (!confirm("Bạn muốn xóa câu hỏi này?")) return;
    const updated = editQuestions.filter((_, idx) => idx !== qIdx);
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleSaveStructure = async () => {
    setIsSaving(true);
    setErrorMsg(null);
    try {
      let finalQuestions = editQuestions;
      if (activeTab === "json") {
        try {
          finalQuestions = JSON.parse(rawJson);
          if (!Array.isArray(finalQuestions)) {
            throw new Error("Dữ liệu JSON phải là một mảng câu hỏi");
          }
        } catch (e: any) {
          setErrorMsg("Lỗi cú pháp JSON: " + e.message);
          setIsSaving(false);
          return;
        }
      }

      // Normalize acceptedAnswers for every question
      finalQuestions = finalQuestions.map((q: any) => {
        let rawAns = q.acceptedAnswers;
        let answersArray: string[] = [];
        if (typeof rawAns === "string") {
          answersArray = rawAns.split(/[\n,]+/).map((x: string) => x.trim()).filter(Boolean);
        } else if (Array.isArray(rawAns)) {
          answersArray = rawAns.flatMap((item: any) =>
            typeof item === "string"
              ? item.split(/[\n,]+/).map((x: string) => x.trim()).filter(Boolean)
              : [String(item).trim()]
          ).filter(Boolean);
        } else {
          answersArray = getQuestionAnswers(q);
        }
        return {
          ...q,
          acceptedAnswers: answersArray,
        };
      });

      if (!courseId || !lessonId) {
        throw new Error("Thiếu courseId hoặc lessonId");
      }

      const quizRef = doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections/${quiz.id}`);
      await updateDoc(quizRef, {
        instruction: editInstruction,
        questions: finalQuestions,
      });

      setShowEditModal(false);
      onRefresh?.();
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Lỗi khi lưu dữ liệu: " + err.message);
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
    <div ref={containerRef} data-exercise-container="true" id={`gapfill-exercise-${quiz.id}`} className="space-y-0.5">
      {/* Instruction Card */}
      <div className="flex items-start justify-between gap-2">
        <InstructionMarkdown
          instruction={quiz.instruction}
          defaultText="Hãy điền dạng đúng của động từ hoặc cụm động từ trong ngoặc đơn để hoàn chỉnh câu."
        />

        {user?.role === "teacher" && (
          <button
            onClick={() => {
              setRawJson(JSON.stringify(quiz.questions || [], null, 2));
              setShowEditModal(true);
            }}
            className="p-2 text-blue-600 hover:bg-blue-100 rounded-xl transition cursor-pointer"
            title="Chỉnh sửa bộ câu hỏi"
          >
            <Settings size={20} />
          </button>
        )}
      </div>

      {/* Questions list */}
      <div className="space-y-0">
        {quiz.questions.map((q, idx) => {
          const userAnswer = answers[q.id] || "";
          const isCorrect = isCorrectAnswer(userAnswer, q);

          // Calculate visual width for dynamic sizing
          const inputLen = Math.max(12, userAnswer.length);

          return (
            <div
              key={q.id}
              className={`pt-1`}
            >
              <div className="flex items-start ">
                <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-600 mt-0.5">
                  {idx + 1}
                </span>

                <div className="flex-1">
                  {/* Inline text flow block */}
                  <div className="flex flex-wrap items-center text-sm sm:text-base font-semibold leading-relaxed text-slate-800">
                    {q.beforeGap && <span>{q.beforeGap}</span>}
                    
                    <span className="relative inline-block align-middle pl-2">
                      <input
                        type="text"
                        value={userAnswer}
                        disabled={isSubmitted}
                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                        placeholder="............"
                        className={`px-0.5 py-0.5 text-sm text-center rounded-lg border font-bold focus:outline-none transition-all duration-200 ${
                          isSubmitted
                            ? isCorrect
                              ? "border-emerald-500 tahhCorrect"
                              : " border-red-500 tahhWrong"
                            : " border-white  focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        }`}
                        style={{
                          width: `${inputLen * 10 + 35}px`,
                          minWidth: "120px",
                        }}
                      />
                    </span>

                    {q.bracketPrompt && (
                      <span className="text-blue-600 font-extrabold text-xs bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">
                        ({q.bracketPrompt})
                      </span>
                    )}

                    {q.afterGap && <span>{q.afterGap}</span>}

                    {isSubmitted && (
                      <span className="inline-block align-middle">
                        {isCorrect ? (
                          <Check className="text-emerald-600 ml-1" size={18} />
                        ) : (
                          <X className="text-red-600 ml-1" size={18} />
                        )}
                      </span>
                    )}
                  </div>

                  {/* Feedbacks / Answers */}
                  {isSubmitted && (
                    <div className="p-1 rounded-lg text-xs text-emerald-800 animate-fadeIn">
                      <div className="font-bold flex items-center justify-between tahhCorrect">
                        <div className="flex items-center gap-0.5">
                          <Check size={14} /> Đáp án được chấp nhận: {getNormalizedAnswers(q).join(' / ')}
                        </div>
                        {(q.explanation || q.explain || q.explaination) && (
                          <div className="relative inline-block group">
                            <button
                              type="button"
                              className="flex items-center gap-1 px-2.5 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 rounded-lg text-xs font-semibold cursor-help shadow-sm transition-all duration-200"
                            >
                              <span>💡</span> Giải thích
                            </button>
                            
                            {/* Hover explanation card */}
                            <div className="absolute right-0 bottom-full mb-0.5 w-80 p-3 bg-slate-950 text-slate-100 text-xs rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none border border-slate-800 before:content-[''] before:absolute before:top-full before:right-6 before:border-4 before:border-transparent before:border-t-slate-950">
                              <div className="font-bold text-amber-400 flex items-center gap-1 mb-1">
                                <span>💡</span> Giải thích chi tiết:
                              </div>
                              <p className="leading-relaxed font-normal text-slate-200 text-[11px] whitespace-pre-line">
                                {q.explanation || q.explain || q.explaination}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Control Buttons */}
      {isSubmitted && (
        <CongratulationBanner
          scorePercent={totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0}
          correctCount={correctCount}
          totalCount={totalQuestions}
        />
      )}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
        {isSubmitted ? (
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-600">
              Điểm số: <span className="text-blue-600 font-bold text-lg">{correctCount}</span> / {totalQuestions}
            </span>
          </div>
        ) : (
          <div className="text-xs text-slate-500">
            Hãy hoàn thành tất cả các chỗ trống trước khi nộp bài.
          </div>
        )}

        <div className="flex items-center gap-3">
          {isSubmitted && (
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl transition font-semibold cursor-pointer text-sm"
            >
              {showAnswers ? <EyeOff size={16} /> : <Eye size={16} />}
              {showAnswers ? "Ẩn đáp án đúng" : "Xem đáp án đúng"}
            </button>
          )}

          {isSubmitted ? (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-xl transition font-semibold shadow-sm cursor-pointer text-sm"
            >
              <RotateCcw size={16} /> Làm lại
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="tahhBtnXanh"
            >
              Nộp bài <span className="text-[10px] opacity-75 font-normal ml-1">(Ctrl+Enter)</span>
            </button>
          )}
        </div>
      </div>

      {/* Teacher Edit Structure Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-[999]">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[85vh] flex flex-col overflow-hidden shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-800">Cấu hình câu hỏi: {quiz.title}</h3>
                <p className="text-xs text-slate-500">Cấu hình câu hỏi điền dạng đúng động từ.</p>
              </div>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1.5 hover:bg-slate-200 text-slate-400 hover:text-slate-700 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Tab selection */}
            <div className="px-6 py-2 bg-slate-50/50 border-b border-slate-100 flex gap-4">
              <button
                onClick={() => setActiveTab("form")}
                className={`pb-2 text-sm font-bold border-b-2 transition-all ${
                  activeTab === "form" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                Chế độ Biểu mẫu
              </button>
              <button
                onClick={() => {
                  setRawJson(JSON.stringify(editQuestions, null, 2));
                  setActiveTab("json");
                }}
                className={`pb-2 text-sm font-bold border-b-2 transition-all ${
                  activeTab === "json" ? "border-blue-600 text-blue-600" : "border-transparent text-slate-400 hover:text-slate-600"
                }`}
              >
                Chế độ thô JSON
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {errorMsg && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-2xl flex items-center gap-2 text-sm">
                  <AlertTriangle className="flex-shrink-0" size={18} />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Lời dẫn (Instruction - Hỗ trợ Markdown & xuống dòng)
                </label>
                <textarea
                  rows={3}
                  value={editInstruction}
                  onChange={(e) => setEditInstruction(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-sm font-medium font-mono"
                  placeholder="Complete using the correct form of the verb in brackets."
                />
              </div>

              {activeTab === "form" ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Danh sách câu hỏi</h4>
                    <button
                      onClick={handleAddQuestion}
                      className="flex items-center gap-1 text-blue-600 hover:text-blue-800 font-bold text-xs bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-200"
                    >
                      <Plus size={14} /> Thêm câu hỏi mới
                    </button>
                  </div>

                  <div className="space-y-6">
                    {editQuestions.map((q, qIdx) => (
                      <div key={q.id || qIdx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 relative space-y-4">
                        <button
                          onClick={() => handleDeleteQuestion(qIdx)}
                          className="absolute top-4 right-4 text-slate-400 hover:text-red-500 p-1.5 hover:bg-slate-200/50 rounded-lg transition"
                          title="Xóa câu hỏi"
                        >
                          <Trash2 size={16} />
                        </button>

                        <div className="text-xs font-bold text-slate-400">Câu hỏi #{qIdx + 1}</div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Trước ô trống (beforeGap)</label>
                            <input
                              type="text"
                              value={q.beforeGap || ""}
                              onChange={(e) => handleUpdateField(qIdx, "beforeGap", e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 text-xs bg-white"
                              placeholder="It’s the first time "
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Gợi ý trong ngoặc (bracketPrompt)</label>
                            <input
                              type="text"
                              value={q.bracketPrompt || ""}
                              onChange={(e) => handleUpdateField(qIdx, "bracketPrompt", e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 text-xs bg-white"
                              placeholder="I / ever / eat"
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Sau ô trống (afterGap)</label>
                            <input
                              type="text"
                              value={q.afterGap || ""}
                              onChange={(e) => handleUpdateField(qIdx, "afterGap", e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 text-xs bg-white"
                              placeholder=" octopus!"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs tahhCorrect font-bold">Các đáp án đúng được chấp nhận (Mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy)</label>
                          <textarea
                            value={Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers.join("\n") : (q.acceptedAnswers || "")}
                            onChange={(e) => handleUpdateField(qIdx, "acceptedAnswers", e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 text-xs bg-white font-mono"
                            placeholder="Nhập các đáp án chấp nhận (mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy)..."
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-600">Giải thích (explanation - Tùy chọn)</label>
                          <textarea
                            value={q.explanation || q.explain || q.explaination || ""}
                            onChange={(e) => handleUpdateField(qIdx, "explanation", e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 text-xs bg-white"
                            placeholder="Nhập giải thích cho đáp án (có thể nhập nhiều dòng)..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-2 h-[45vh]">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Cấu trúc JSON thô</label>
                  <textarea
                    value={rawJson}
                    onChange={(e) => {
                      setRawJson(e.target.value);
                      try {
                        const parsed = JSON.parse(e.target.value);
                        if (Array.isArray(parsed)) {
                          setEditQuestions(parsed);
                        }
                      } catch (err) {}
                    }}
                    className="w-full h-full p-4 border border-slate-200 rounded-2xl font-mono text-xs focus:outline-none focus:border-blue-500 bg-slate-900 text-slate-100"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Hãy kiểm tra kỹ các phương án đáp án được chấp nhận.
              </span>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 bg-slate-200 hover:bg-slate-300 rounded-xl font-bold text-xs transition text-slate-700"
                >
                  Hủy bỏ
                </button>
                <button
                  onClick={handleSaveStructure}
                  disabled={isSaving}
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow transition disabled:opacity-50"
                >
                  <Save size={14} /> {isSaving ? "Đang lưu..." : "Lưu cấu hình"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
