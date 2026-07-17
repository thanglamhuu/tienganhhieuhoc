import { useState, useEffect } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2, HelpCircle } from "lucide-react";
import confetti from "canvas-confetti";
import { UserProfile, QuizSection, QuizQuestion } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface KeyWordTransformationProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>; // Maps questionId -> userValue
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

export default function KeyWordTransformation({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: KeyWordTransformationProps) {
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers || {});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(null);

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

  // Helper: Normalize clean check for answer comparison
  const cleanStr = (s: string) =>
    s.toLowerCase()
     .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "") // remove punctuation
     .replace(/\s+/g, " ") // normalize spacing
     .trim();

  // Helper: check if answer is correct
  const isQuestionCorrect = (userVal: string, q: QuizQuestion) => {
    if (!userVal) return false;
    const normalizedUser = cleanStr(userVal);
    const normalizedAnswer = cleanStr(q.answer || "");

    // Direct match
    if (normalizedUser === normalizedAnswer) return true;

    // Reconstructed match
    const template = q.secondSentenceTemplate || "";
    const matches = [...template.matchAll(/_+[\s_]*_+/g)];
    if (matches.length > 0) {
      const match = matches[0];
      const before = template.substring(0, match.index!);
      const after = template.substring(match.index! + match[0].length);

      const reconstructedUser = cleanStr(`${before}${userVal}${after}`);
      if (reconstructedUser === normalizedAnswer) return true;

      const reconstructedCorrect = cleanStr(`${before}${q.answer || ""}${after}`);
      if (cleanStr(`${before}${userVal}${after}`) === reconstructedCorrect) return true;
    }

    // Support acceptedAnswers list
    if (q.acceptedAnswers && q.acceptedAnswers.length > 0) {
      for (const ans of q.acceptedAnswers) {
        const normalizedAns = cleanStr(ans);
        if (normalizedUser === normalizedAns) return true;
        if (matches.length > 0) {
          const match = matches[0];
          const before = template.substring(0, match.index!);
          const after = template.substring(match.index! + match[0].length);
          if (cleanStr(`${before}${userVal}${after}`) === normalizedAns) return true;
          if (cleanStr(`${before}${userVal}${after}`) === cleanStr(`${before}${ans}${after}`)) return true;
        }
      }
    }

    return false;
  };

  // Counting correct answers
  const totalQuestions = quiz.questions?.length || 0;
  let correctCount = 0;
  if (quiz.questions) {
    quiz.questions.forEach((q) => {
      if (isQuestionCorrect(answers[q.id] || "", q)) {
        correctCount++;
      }
    });
  }

  const handleInputChange = (questionId: string, val: string) => {
    if (isSubmitted) return;
    setAnswers((prev) => {
      const updated = { ...prev, [questionId]: val };
      onAnswersChange?.(quiz.id, updated);
      return updated;
    });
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

    if (correctCount === totalQuestions && totalQuestions > 0) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });
    }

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
        await updateScoreAndLeaderboard(user.uid, correctCount, totalQuestions);

        const { recordActivityLog } = await import("../../utils/userUtils");
        await recordActivityLog(user.uid, "quiz", {
          courseId,
          lessonId,
          score: correctCount,
          total: totalQuestions,
          quizType: "key_word_transformation",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả Key Word Transformation:", err);
      }
    }
  };

  const handleSaveQuiz = async () => {
    if (!user || user.role !== "teacher") return;
    setIsSaving(true);
    setErrorMsg(null);

    let parsedQuestions = editQuestions;
    if (activeTab === "json") {
      try {
        const parsed = JSON.parse(rawJson);
        if (!Array.isArray(parsed)) {
          throw new Error("Dữ liệu JSON phải là một danh sách các câu hỏi.");
        }
        parsedQuestions = parsed;
      } catch (err: any) {
        setErrorMsg("Lỗi cú pháp JSON: " + err.message);
        setIsSaving(false);
        return;
      }
    }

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
      alert("Cập nhật bài tập biến đổi câu thành công!");
    } catch (err: any) {
      setErrorMsg("Lỗi khi lưu: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Word count utility
  const getWordCount = (str: string) => {
    const clean = str.trim();
    if (!clean) return 0;
    return clean.split(/\s+/).length;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden transition-all duration-300">
      {/* Header */}
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-150 flex justify-between items-center">
        <div>
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
            Key word transformation
          </span>
          <h3 className="text-lg font-bold text-slate-800 mt-2">
            {quiz.title || "Complete each second sentence using the word given"}
          </h3>
          <p className="text-xs text-slate-500 mt-1 italic leading-relaxed">
            {quiz.instruction || "Viết lại câu thứ hai mà giữ nguyên nghĩa với câu đầu bằng keyword đã cho, câu trả lời nằm trong giới hạn 2–5 từ."}
          </p>
        </div>

        {user?.role === "teacher" && (
          <button
            onClick={() => {
              setEditTitle(quiz.title || "");
              setEditInstruction(quiz.instruction || "");
              setEditQuestions(quiz.questions || []);
              setRawJson(JSON.stringify(quiz.questions || [], null, 2));
              setShowEditModal(true);
            }}
            className="p-2 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer"
            title="Chỉnh sửa (Giáo viên)"
          >
            <Settings size={18} />
          </button>
        )}
      </div>

      {/* Main Questions List */}
      <div className="p-6 space-y-6">
        <div className="space-y-6 divide-y divide-slate-100">
          {quiz.questions?.map((q, idx) => {
            const userVal = answers[q.id] || "";
            const isCorrect = isSubmitted && isQuestionCorrect(userVal, q);
            const isFocused = focusedQuestionId === q.id;
            const wordCount = getWordCount(userVal);

            // Render sentence template with input
            const template = q.secondSentenceTemplate || "______";
            const matches = [...template.matchAll(/_+[\s_]*_+/g)];
            
            let beforeText = "";
            let afterText = "";
            if (matches.length > 0) {
              const match = matches[0];
              beforeText = template.substring(0, match.index!);
              afterText = template.substring(match.index! + match[0].length);
            } else {
              beforeText = template;
            }

            // Word count styling
            const isWordCountInvalid = wordCount > 0 && (wordCount < 2 || wordCount > 5);

            // Input class matching state
            let inputBorderClass = "border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:ring-indigo-500";
            if (isSubmitted) {
              inputBorderClass = isCorrect
                ? "border-emerald-300 bg-emerald-50 text-emerald-800 font-bold"
                : "border-rose-300 bg-rose-50 text-rose-800 font-bold line-through";
            } else if (isFocused) {
              inputBorderClass = "border-indigo-500 ring-2 ring-indigo-100 bg-indigo-50/10 font-medium";
            } else if (userVal) {
              inputBorderClass = "border-slate-300 font-medium bg-slate-50";
            }

            return (
              <div
                key={q.id}
                className={`pt-5 first:pt-0 flex flex-col md:flex-row gap-4 items-start justify-between transition-all duration-200 ${
                  isSubmitted
                    ? isCorrect
                      ? "bg-emerald-50/10 -mx-4 px-4 py-3 rounded-xl"
                      : "bg-rose-50/10 -mx-4 px-4 py-3 rounded-xl"
                    : ""
                }`}
              >
                {/* Left Side: Number & Sentences */}
                <div className="flex-1 space-y-3.5 w-full">
                  <div className="flex items-start gap-3">
                    {/* Number Badge */}
                    <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-slate-100 text-xs font-bold text-slate-500 shrink-0 mt-0.5">
                      {q.number || idx + 1}
                    </span>

                    <div className="space-y-2 w-full">
                      {/* Original Sentence */}
                      <p className="text-slate-700 font-medium text-base select-text leading-relaxed">
                        {q.firstSentence}
                      </p>

                      {/* Highlighted Keyword Capsule */}
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Keyword:
                        </span>
                        <span className="font-mono bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold uppercase px-2.5 py-0.5 rounded-lg text-xs tracking-wider">
                          {q.keyword}
                        </span>
                      </div>

                      {/* Second Sentence with Gap */}
                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-2 flex-wrap leading-relaxed select-none">
                        {beforeText && (
                          <span className="text-slate-600 font-medium text-base">
                            {beforeText}
                          </span>
                        )}

                        <div className="relative inline-block">
                          <input
                            type="text"
                            placeholder="Nhập 2-5 từ..."
                            disabled={isSubmitted}
                            value={userVal}
                            onFocus={() => setFocusedQuestionId(q.id)}
                            onBlur={() => setFocusedQuestionId(null)}
                            onChange={(e) => handleInputChange(q.id, e.target.value)}
                            className={`w-full sm:w-80 px-3.5 py-1.5 text-center font-medium rounded-xl border focus:outline-none focus:ring-2 transition-all duration-200 text-sm ${inputBorderClass}`}
                          />

                          {/* Floating Status Check/X Icons */}
                          {isSubmitted && (
                            <span className="absolute -top-3.5 -right-1 bg-white rounded-full p-0.5 border shadow-sm flex items-center justify-center z-10">
                              {isCorrect ? (
                                <Check size={12} className="text-emerald-600 stroke-[3]" />
                              ) : (
                                <X size={12} className="text-rose-600 stroke-[3]" />
                              )}
                            </span>
                          )}

                          {/* Dynamic Word Count Indicator */}
                          {!isSubmitted && userVal.trim().length > 0 && (
                            <span
                              className={`absolute -bottom-4 right-2 text-[9px] font-bold px-1.5 py-0.1 rounded ${
                                isWordCountInvalid
                                  ? "text-rose-500 bg-rose-50"
                                  : "text-slate-400 bg-slate-50"
                              }`}
                              title={isWordCountInvalid ? "Độ dài đề xuất từ 2 đến 5 từ" : ""}
                            >
                              {wordCount} {wordCount === 1 ? "word" : "words"}
                              {isWordCountInvalid && " ⚠️"}
                            </span>
                          )}
                        </div>

                        {afterText && (
                          <span className="text-slate-600 font-medium text-base">
                            {afterText}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Feedback explanation or correction show */}
                  {isSubmitted && (
                    <div className="pl-9 space-y-1.5">
                      {!isCorrect && (
                        <p className="text-xs text-rose-700">
                          Đáp án đúng:{" "}
                          <span className="font-semibold select-all font-mono bg-rose-50/50 px-2 py-0.5 rounded border border-rose-100">
                            {q.answer}
                          </span>
                        </p>
                      )}
                      {(q.explanation || q.explain || q.explaination) && (
                        <p className="text-xs text-slate-500 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                          Giải thích: {q.explanation || q.explain || q.explaination}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Informational Help Box */}
        {!isSubmitted && (
          <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-150 rounded-xl p-3.5 text-xs text-indigo-700">
            <HelpCircle size={16} className="shrink-0" />
            <span>Viết lại câu sử dụng đúng keyword cho sẵn mà không được thay đổi dạng của keyword. Câu hoàn chỉnh phải chứa từ 2 đến 5 từ trong phần chỗ trống.</span>
          </div>
        )}

        {/* Explanations list on demand */}
        {isSubmitted && showAnswers && (
          <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-2xl p-5 animate-slideUp">
            <h4 className="text-sm font-bold text-slate-700 border-b border-slate-200 pb-2 flex items-center gap-2">
              <span>💡</span> Xem tất cả đáp án đúng:
            </h4>
            <div className="space-y-2">
              {quiz.questions?.map((q, idx) => (
                <div key={q.id} className="text-xs flex items-start gap-2 text-slate-600">
                  <span className="font-bold text-slate-500">Câu {idx + 1}:</span>
                  <div>
                    <span className="font-semibold text-indigo-600">{q.answer}</span>
                    {q.acceptedAnswers && q.acceptedAnswers.length > 1 && (
                      <span className="text-slate-400">
                        {" "}
                        (Chấp nhận thêm: {q.acceptedAnswers.slice(1).join(", ")})
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer Controls */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-150 flex justify-between items-center gap-4 flex-wrap">
        <div>
          {isSubmitted && (
            <p className="text-sm font-semibold text-slate-700">
              Kết quả:{" "}
              <span className="text-emerald-600 font-bold">{correctCount}</span>
              {" / "}
              <span className="text-slate-500 font-bold">{totalQuestions}</span> câu chính xác.
            </p>
          )}
        </div>

        <div className="flex gap-2">
          {isSubmitted ? (
            <>
              <button
                onClick={() => setShowAnswers(!showAnswers)}
                className="flex items-center justify-center gap-1.5 border border-slate-200 hover:border-slate-300 bg-white text-slate-700 px-4 py-2 rounded-xl transition font-bold text-xs cursor-pointer active:scale-95"
              >
                {showAnswers ? <EyeOff size={14} /> : <Eye size={14} />}
                {showAnswers ? "Ẩn đáp án" : "Xem đáp án"}
              </button>
              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-1.5 border border-slate-200 hover:border-slate-300 bg-white text-slate-700 px-4 py-2 rounded-xl transition font-bold text-xs cursor-pointer active:scale-95"
              >
                <RotateCcw size={14} /> Làm lại
              </button>
            </>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length === 0}
              className={`flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl transition font-bold text-xs cursor-pointer active:scale-95 shadow-sm ${
                Object.keys(answers).length === 0
                  ? "bg-slate-200 text-slate-400 cursor-not-allowed"
                  : "bg-indigo-600 hover:bg-indigo-700 text-white"
              }`}
            >
              <Check size={14} /> Kiểm tra kết quả
            </button>
          )}
        </div>
      </div>

      {/* TEACHER CONFIGURATION MODAL */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl max-w-3xl w-full flex flex-col max-h-[85vh] animate-fadeIn">
            {/* Modal Header */}
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-150 flex justify-between items-center">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 text-base">
                <Settings size={18} className="text-indigo-600" />
                Cấu hình Bài tập Key Word Transformation
              </h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="text-slate-400 hover:text-slate-600 rounded-lg p-1.5 transition cursor-pointer hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="flex border-b border-slate-150 px-6 bg-slate-50">
              <button
                onClick={() => setActiveTab("form")}
                className={`py-3 px-4 font-bold text-xs transition border-b-2 cursor-pointer ${
                  activeTab === "form"
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-500 hover:text-slate-700"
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
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                Chỉnh sửa trực tiếp JSON
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-4 flex-1">
              {errorMsg && (
                <div className="bg-red-50 border border-red-150 text-red-700 text-xs rounded-xl p-3 flex items-start gap-2.5">
                  <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {activeTab === "form" ? (
                <div className="space-y-4">
                  {/* General Title and Instructions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">
                        Tiêu đề bài tập
                      </label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-500 mb-1">
                        Hướng dẫn (Instruction)
                      </label>
                      <input
                        type="text"
                        value={editInstruction}
                        onChange={(e) => setEditInstruction(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none"
                      />
                    </div>
                  </div>

                  {/* List of Questions */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Danh sách câu hỏi
                      </h4>
                      <button
                        onClick={() => {
                          const newQ: QuizQuestion = {
                            id: `transform_${Date.now()}`,
                            number: editQuestions.length + 1,
                            question: "Key Word Transformation Question",
                            options: [],
                            correctAnswerIndex: 0,
                            firstSentence: "First sentence goes here",
                            keyword: "KEYWORD",
                            secondSentenceTemplate: "Second sentence ______ here",
                            answer: "Second sentence fits here",
                            acceptedAnswers: ["Second sentence fits here"]
                          };
                          setEditQuestions([...editQuestions, newQ]);
                        }}
                        className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 transition cursor-pointer"
                      >
                        <Plus size={12} /> Thêm câu hỏi mới
                      </button>
                    </div>

                    <div className="space-y-4 max-h-[40vh] overflow-y-auto pr-1">
                      {editQuestions.map((q, idx) => (
                        <div
                          key={q.id}
                          className="border border-slate-150 rounded-xl p-4 space-y-3 relative group bg-slate-50/50"
                        >
                          <button
                            onClick={() => {
                              setEditQuestions(editQuestions.filter((item) => item.id !== q.id));
                            }}
                            className="absolute top-3 right-3 text-slate-400 hover:text-red-500 cursor-pointer transition opacity-0 group-hover:opacity-100"
                            title="Xóa câu hỏi này"
                          >
                            <Trash2 size={14} />
                          </button>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="md:col-span-2 grid grid-cols-3 gap-2">
                              <div>
                                <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                  Số thứ tự
                                </label>
                                <input
                                  type="number"
                                  value={q.number || idx + 1}
                                  onChange={(e) => {
                                    const updated = [...editQuestions];
                                    const matchIdx = updated.findIndex((item) => item.id === q.id);
                                    if (matchIdx !== -1) {
                                      updated[matchIdx].number = parseInt(e.target.value) || (idx + 1);
                                      setEditQuestions(updated);
                                    }
                                  }}
                                  className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                                />
                              </div>
                              <div className="col-span-2">
                                <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                  ID câu hỏi
                                </label>
                                <input
                                  type="text"
                                  value={q.id}
                                  disabled
                                  className="w-full bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none text-slate-400 cursor-not-allowed"
                                />
                              </div>
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                Câu gốc (First Sentence)
                              </label>
                              <input
                                type="text"
                                value={q.firstSentence || ""}
                                onChange={(e) => {
                                  const updated = [...editQuestions];
                                  const matchIdx = updated.findIndex((item) => item.id === q.id);
                                  if (matchIdx !== -1) {
                                    updated[matchIdx].firstSentence = e.target.value;
                                    setEditQuestions(updated);
                                  }
                                }}
                                className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                Keyword (Từ khóa)
                              </label>
                              <input
                                type="text"
                                value={q.keyword || ""}
                                onChange={(e) => {
                                  const updated = [...editQuestions];
                                  const matchIdx = updated.findIndex((item) => item.id === q.id);
                                  if (matchIdx !== -1) {
                                    updated[matchIdx].keyword = e.target.value.toUpperCase();
                                    setEditQuestions(updated);
                                  }
                                }}
                                className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs outline-none font-mono font-bold"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                Mẫu câu thứ hai (Second Sentence Template)
                              </label>
                              <input
                                type="text"
                                value={q.secondSentenceTemplate || ""}
                                onChange={(e) => {
                                  const updated = [...editQuestions];
                                  const matchIdx = updated.findIndex((item) => item.id === q.id);
                                  if (matchIdx !== -1) {
                                    updated[matchIdx].secondSentenceTemplate = e.target.value;
                                    setEditQuestions(updated);
                                  }
                                }}
                                className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                                placeholder="Do ______ ______ ______ you?"
                              />
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                Đáp án đúng (Phần điền vào chỗ trống hoặc toàn bộ câu biến đổi)
                              </label>
                              <input
                                type="text"
                                value={q.acceptedAnswers?.join(", ") || q.answer || ""}
                                onChange={(e) => {
                                  const parts = e.target.value.split(",").map((p) => p.trim());
                                  const updated = [...editQuestions];
                                  const matchIdx = updated.findIndex((item) => item.id === q.id);
                                  if (matchIdx !== -1) {
                                    updated[matchIdx].answer = parts[0] || "";
                                    updated[matchIdx].acceptedAnswers = parts;
                                    setEditQuestions(updated);
                                  }
                                }}
                                className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                                placeholder="Do these belong to, do these belong"
                              />
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                Giải thích đáp án
                              </label>
                              <input
                                type="text"
                                value={q.explanation || q.explain || ""}
                                onChange={(e) => {
                                  const updated = [...editQuestions];
                                  const matchIdx = updated.findIndex((item) => item.id === q.id);
                                  if (matchIdx !== -1) {
                                    updated[matchIdx].explanation = e.target.value;
                                    setEditQuestions(updated);
                                  }
                                }}
                                className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                                placeholder="Cấu trúc: belong to sb (thuộc về ai đó)"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-500">
                    Cấu trúc mảng questions JSON
                  </label>
                  <textarea
                    value={rawJson}
                    onChange={(e) => setRawJson(e.target.value)}
                    className="w-full h-80 bg-slate-950 text-indigo-400 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl p-4 text-xs font-mono outline-none resize-y"
                  />
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-150 flex justify-between items-center">
              <span className="text-[10px] text-slate-400 font-medium">
                Sử dụng form hoặc chỉnh trực tiếp JSON để thiết lập các câu hỏi cho bài tập biến đổi câu.
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 border border-slate-200 hover:border-slate-300 bg-white text-slate-600 rounded-xl transition text-xs font-bold cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  onClick={handleSaveQuiz}
                  disabled={isSaving}
                  className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition text-xs font-bold cursor-pointer shadow-sm active:scale-95"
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
