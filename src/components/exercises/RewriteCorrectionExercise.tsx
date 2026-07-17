import { useState, useEffect } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2 } from "lucide-react";
import confetti from "canvas-confetti";
import { UserProfile, QuizSection } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { isCorrectAnswer, getQuestionAnswers } from "../../utils/quizHelpers";

export interface RewriteCorrectionExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>;
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

export default function RewriteCorrectionExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: RewriteCorrectionExerciseProps) {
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

  // Determine if all questions are correct
  const correctCount = quiz.questions.reduce((acc, q) => {
    const userAnswer = answers[q.id] || "";
    return acc + (isCorrectAnswer(userAnswer, q) ? 1 : 0);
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

    // If perfectly correct, play confetti
    if (correctCount === totalQuestions && totalQuestions > 0) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    }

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
          quizType: "rewrite_correction",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả bài tập viết lại câu:", err);
      }
    }
  };

  const handleReset = async () => {
    setAnswers({});
    setIsSubmitted(false);
    setShowAnswers(false);
    onAnswersChange?.(quiz.id, {});
  };

  const renderSentenceWithBold = (sentence: string, boldText?: string) => {
    if (!boldText) return <span className="text-slate-700">{sentence}</span>;
    const index = sentence.toLowerCase().indexOf(boldText.toLowerCase());
    if (index === -1) {
      return <span className="text-slate-700">{sentence}</span>;
    }
    const before = sentence.substring(0, index);
    const match = sentence.substring(index, index + boldText.length);
    const after = sentence.substring(index + boldText.length);
    return (
      <span className="text-slate-700">
        {before}
        <strong className="text-amber-700 font-extrabold underline decoration-2 underline-offset-4 decoration-amber-500 bg-amber-50 px-1 rounded">
          {match}
        </strong>
        {after}
      </span>
    );
  };

  // Teacher edit functions
  const handleUpdateField = (qIdx: number, field: string, value: any) => {
    const updated = [...editQuestions];
    if (field === "acceptedAnswers") {
      updated[qIdx][field] = value.split("\n").map((x: string) => x.trim()).filter(Boolean);
    } else {
      updated[qIdx][field] = value;
    }
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleAddQuestion = () => {
    const newQ = {
      id: `q_${Date.now()}`,
      originalSentence: "My dad is often getting up late on Saturday mornings.",
      boldPhrase: "is often getting up",
      acceptedAnswers: [
        "My dad often gets up late on Saturday mornings",
        "My dad often gets up late on Saturday mornings."
      ],
      explanation: "Thì hiện tại đơn diễn tả thói quen lặp đi lặp lại ở hiện tại (Saturday mornings)."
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

  return (
    <div id={`rewrite-exercise-${quiz.id}`} className="space-y-1">
      {/* Instruction Card */}
      <div className=" p-1 flex items-start justify-between">
        <h3 className="text-lg font-bold text-slate-300 leading-snug">
          {quiz.instruction || "Hãy viết lại phần bôi đậm sau khi đã sửa đúng."}
        </h3>

        {user?.role === "teacher" && (
          <button
            onClick={() => {
              setRawJson(JSON.stringify(quiz.questions || [], null, 2));
              setShowEditModal(true);
            }}
            className="p-2 text-purple-600 hover:bg-purple-100 rounded-xl transition cursor-pointer"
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

          return (
            <div
              key={q.id}
              className={`p-0 rounded-lg border transition-all duration-300 ${
                isSubmitted
                  ? isCorrect
                    ? "bg-emerald-50/40 border-emerald-200"
                    : "bg-red-50/40 border-red-200"
                  : "bg-white border-slate-200 hover:border-purple-300 shadow-sm"
              }`}
            >
              <div className="flex items-start">
                <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-600">
                  {idx + 1}
                </span>

                <div className="flex-1 space-y-0">
                  <div className="text-sm sm:text-base font-semibold leading-relaxed">
                    {renderSentenceWithBold(q.originalSentence || q.question || "", q.boldPhrase)}
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      value={userAnswer}
                      disabled={isSubmitted}
                      onChange={(e) => handleInputChange(q.id, e.target.value)}
                      placeholder="Nhập phần bôi đậm sau khi sửa đúng tại đây..."
                      className={`w-full px-3.5 rounded-lg border font-medium focus:outline-none focus:ring-2 focus:ring-offset-1 transition-all duration-200 text-sm ${
                        isSubmitted
                          ? isCorrect
                            ? "bg-emerald-50 border-emerald-500 text-emerald-900 focus:ring-emerald-200"
                            : "bg-red-50 border-red-500 text-red-900 focus:ring-red-200"
                          : "bg-slate-50/50 border-slate-200 focus:bg-white focus:border-purple-500 focus:ring-purple-200"
                      }`}
                    />
                    {isSubmitted && (
                      <span className="absolute right-3 top-2.5">
                        {isCorrect ? (
                          <Check className="text-emerald-600" size={18} />
                        ) : (
                          <X className="text-red-600" size={18} />
                        )}
                      </span>
                    )}
                  </div>

                  {/* Feedbacks / Answers */}
                  {isSubmitted && (
                    <div className="mt-2 p-1 bg-emerald-50/80 border border-emerald-200 rounded-lg text-xs text-emerald-800">
                      <div className="font-bold flex items-center justify-between gap-1.5 text-emerald-900">
                        <div className="flex items-center gap-1.5">
                          <Check size={14} /> Đáp án được chấp nhận:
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
                            <div className="absolute right-0 bottom-full mb-2 w-80 p-3 bg-slate-950 text-slate-100 text-xs rounded-xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 pointer-events-none border border-slate-800 before:content-[''] before:absolute before:top-full before:right-6 before:border-4 before:border-transparent before:border-t-slate-950">
                              <div className="font-bold text-amber-400 mb-1 flex items-center gap-1">
                                <span>💡</span> Giải thích chi tiết:
                              </div>
                              <p className="leading-relaxed font-normal text-slate-200 text-[11px]">
                                {q.explanation || q.explain || q.explaination}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                      <ul className="list-disc pl-5 font-semibold space-y-1 font-sans text-emerald-900">
                        {getQuestionAnswers(q).map((ans, aIdx) => (
                          <li key={aIdx}>{ans}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Control Buttons */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
        {isSubmitted ? (
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-slate-600">
              Điểm số: <span className="text-purple-600 font-bold text-lg">{correctCount}</span> / {totalQuestions}
            </span>
          </div>
        ) : (
          <div className="text-xs text-slate-500">
            Hãy hoàn thành tất cả các câu trước khi nộp bài.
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
              className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl transition font-bold shadow-md cursor-pointer text-sm"
            >
              Nộp bài tập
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
                <p className="text-xs text-slate-500">Cấu hình câu hỏi viết lại câu dưới dạng biểu mẫu hoặc cấu trúc JSON.</p>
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
                  activeTab === "form" ? "border-purple-600 text-purple-600" : "border-transparent text-slate-400 hover:text-slate-600"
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
                  activeTab === "json" ? "border-purple-600 text-purple-600" : "border-transparent text-slate-400 hover:text-slate-600"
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
                  Lời dẫn (Instruction)
                </label>
                <input
                  type="text"
                  value={editInstruction}
                  onChange={(e) => setEditInstruction(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-purple-500 focus:outline-none text-sm font-medium"
                  placeholder="Rewrite correctly. Change the words or phrases in bold."
                />
              </div>

              {activeTab === "form" ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Danh sách câu hỏi</h4>
                    <button
                      onClick={handleAddQuestion}
                      className="flex items-center gap-1 text-purple-600 hover:text-purple-800 font-bold text-xs bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-lg border border-purple-200"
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

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Câu gốc (originalSentence)</label>
                            <input
                              type="text"
                              value={q.originalSentence || ""}
                              onChange={(e) => handleUpdateField(qIdx, "originalSentence", e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-purple-500 text-xs bg-white"
                              placeholder="My dad is often getting up late on Saturday mornings."
                            />
                          </div>

                          <div className="space-y-1">
                            <label className="text-xs font-bold text-slate-600">Phần sai cần in đậm (boldPhrase)</label>
                            <input
                              type="text"
                              value={q.boldPhrase || ""}
                              onChange={(e) => handleUpdateField(qIdx, "boldPhrase", e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-purple-500 text-xs bg-white"
                              placeholder="is often getting up"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-600">Các đáp án đúng được chấp nhận (Mỗi đáp án 1 dòng)</label>
                          <textarea
                            value={q.acceptedAnswers?.join("\n") || ""}
                            onChange={(e) => handleUpdateField(qIdx, "acceptedAnswers", e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-purple-500 text-xs bg-white font-mono"
                            placeholder="My dad often gets up late on Saturday mornings&#10;My dad often gets up late on Saturday mornings."
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-600">Giải thích (explanation - Tùy chọn)</label>
                          <input
                            type="text"
                            value={q.explanation || ""}
                            onChange={(e) => handleUpdateField(qIdx, "explanation", e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-purple-500 text-xs bg-white"
                            placeholder="Hiện tại đơn chỉ thói quen..."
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
                    className="w-full h-full p-4 border border-slate-200 rounded-2xl font-mono text-xs focus:outline-none focus:border-purple-500 bg-slate-900 text-slate-100"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Hãy kiểm tra kỹ đáp án trước khi lưu cấu hình.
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
                  className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow transition disabled:opacity-50"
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
