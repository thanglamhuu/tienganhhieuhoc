import { useState, useEffect } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2 } from "lucide-react";
import confetti from "canvas-confetti";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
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

  const renderSentenceWithBold = (sentence: string, boldText?: string, questionId?: string) => {
    const handleClick = (textToFill: string) => {
      if (questionId && !isSubmitted) {
        handleInputChange(questionId, textToFill);
      }
    };

    if (boldText) {
      const index = sentence.toLowerCase().indexOf(boldText.toLowerCase());
      if (index !== -1) {
        const before = sentence.substring(0, index);
        const match = sentence.substring(index, index + boldText.length);
        const after = sentence.substring(index + boldText.length);
        return (
          <span className="text-slate-700">
            {before}
            <strong
              onClick={() => handleClick(match)}
              className={`text-amber-700 font-extrabold underline decoration-2 underline-offset-4 decoration-amber-500 bg-amber-50 px-1 rounded ${
                !isSubmitted ? "cursor-pointer hover:bg-amber-200 hover:text-amber-900 transition-colors" : ""
              }`}
              title={!isSubmitted ? "Nhấp vào đây để điền nhanh vào ô trống" : undefined}
            >
              {match}
            </strong>
            {after}
          </span>
        );
      }
    }

    // Fallback: check if sentence has <b>...</b> or <strong>...</strong> or **...**
    const regex = /(<b>|<strong>|\*\*)(.*?)(<\/b>|<\/strong>|\*\*)/gi;
    const match = regex.exec(sentence);
    if (match) {
      const fullMatch = match[0];
      const boldContent = match[2];
      const index = sentence.indexOf(fullMatch);
      const before = sentence.substring(0, index);
      const after = sentence.substring(index + fullMatch.length);
      return (
        <span className="text-slate-700">
          {before}
          <strong
            onClick={() => handleClick(boldContent)}
            className={`text-amber-700 font-extrabold underline decoration-2 underline-offset-4 decoration-amber-500 bg-amber-50 px-1 rounded ${
              !isSubmitted ? "cursor-pointer hover:bg-amber-200 hover:text-amber-900 transition-colors" : ""
            }`}
            title={!isSubmitted ? "Nhấp vào đây để điền nhanh vào ô trống" : undefined}
          >
            {boldContent}
          </strong>
          {after}
        </span>
      );
    }

    return <span className="text-slate-700">{sentence}</span>;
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

      // Normalize acceptedAnswers for every question
      finalQuestions = finalQuestions.map((q: any) => {
        let rawAns = q.acceptedAnswers;
        let answersArray: string[] = [];
        if (Array.isArray(rawAns)) {
          answersArray = rawAns.flatMap((item: any) =>
            typeof item === "string"
              ? item.split(/[\n,]+/).map((x: string) => x.trim()).filter(Boolean)
              : [String(item)]
          );
        } else if (typeof rawAns === "string") {
          answersArray = rawAns.split(/[\n,]+/).map((x: string) => x.trim()).filter(Boolean);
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

  return (
    <div id={`rewrite-exercise-${quiz.id}`} >
      {/* Instruction Card */}
      <div className="flex items-start justify-between">
        <div className="text-sm sm:text-base text-slate-800 leading-snug markdown-body overflow-x-auto flex-1">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              table: ({ children }) => (
                <div className="overflow-x-auto my-3 rounded-xl border border-slate-700/80 shadow-md">
                  <table className="w-full text-left border-collapse text-sm min-w-full">
                    {children}
                  </table>
                </div>
              ),
              thead: ({ children }) => (
                <thead className="bg-slate-800/90 text-amber-400 font-bold border-b border-slate-700">
                  {children}
                </thead>
              ),
              tbody: ({ children }) => (
                <tbody className="divide-y divide-slate-700/60 bg-slate-900/40 text-slate-200 font-normal">
                  {children}
                </tbody>
              ),
              tr: ({ children }) => (
                <tr className="hover:bg-slate-800/60 transition-colors">
                  {children}
                </tr>
              ),
              th: ({ children }) => (
                <th className="px-4 py-2.5 font-bold border-r last:border-r-0 border-slate-700/80 text-amber-400">
                  {children}
                </th>
              ),
              td: ({ children }) => (
                <td className="px-4 py-2 border-r last:border-r-0 border-slate-700/80 text-slate-200">
                  {children}
                </td>
              ),
              p: ({ children }) => (
                <p className="mb-2 last:mb-0 leading-relaxed font-semibold text-slate-800">
                  {children}
                </p>
              ),
              h1: ({ children }) => (
                <h1 className="text-xl font-bold text-slate-900 my-2 border-b border-slate-200 pb-1">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-lg font-bold text-slate-900 my-2">
                  {children}
                </h2>
              ),
              h3: ({ children }) => (
                <h3 className="text-base font-bold text-slate-800 my-1.5">
                  {children}
                </h3>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-4 border-amber-500 pl-3 py-1 my-2 bg-amber-50 text-slate-800 italic rounded-r-lg">
                  {children}
                </blockquote>
              ),
              ul: ({ children }) => (
                <ul className="list-disc list-inside space-y-1 my-2 pl-2 text-slate-800">
                  {children}
                </ul>
              ),
              ol: ({ children }) => (
                <ol className="list-decimal list-inside space-y-1 my-2 pl-2 text-slate-800">
                  {children}
                </ol>
              ),
              a: ({ href, children }) => (
                <a href={href} target="_blank" rel="noopener noreferrer" className="text-purple-600 hover:underline">
                  {children}
                </a>
              ),
            }}
          >
            {quiz.instruction || "Hãy viết lại phần bôi đậm sau khi đã sửa đúng."}
          </ReactMarkdown>
        </div>

        {user?.role === "teacher" && (
          <button
            onClick={() => {
              setRawJson(JSON.stringify(quiz.questions || [], null, 2));
              setShowEditModal(true);
            }}
            className="p-2 text-purple-600 hover:bg-purple-100 rounded-xl transition cursor-pointer shrink-0 ml-2"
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
          const isCorrect = isCorrectAnswer(userAnswer, getNormalizedAnswers(q));
          const normalizedAnswers = getNormalizedAnswers(q);

          return (
            <div
              key={q.id}
              className={`p-0 rounded-lg border transition-all duration-300 ${
                isSubmitted
                  ? isCorrect
                    ? " border-emerald-200"
                    : " border-red-200"
                  : "bg-white border-slate-200 hover:border-purple-300 shadow-sm"
              }`}
            >
              <div className="flex items-start">
                <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-slate-100 flex items-center justify-center font-bold text-sm text-slate-600">
                  {idx + 1}
                </span>

                <div className="flex-1 space-y-0">
                  <div className="text-sm sm:text-base font-semibold leading-relaxed">
                    {renderSentenceWithBold(q.originalSentence || q.question || "", q.boldPhrase, q.id)}
                  </div>
                  <span className="inline-block mx-1.5 relative select-none">
                    <input
                      type="text"
                      value={userAnswer}
                      disabled={isSubmitted}
                      onChange={(e) => handleInputChange(q.id, e.target.value)}
                      placeholder="Nhập phần bôi đậm sau khi sửa đúng tại đây..."
                      className={`w-50 tahhInputGap ${
                        isSubmitted
                          ? (isSubmitted && isCorrect)
                            ? "tahhInputGapCorrect"
                            : "tahhInputGapWrong"
                          : ""
                      }`}
                    />
                    {isSubmitted && (<span className={`tahhIconResultLeft ${isSubmitted? (isCorrect ? "text-emerald-600" : "text-rose-600"):""} tahhIconResultLeftT2`} >
                      {isSubmitted && (isCorrect ? (
                        <Check size={11}  />
                      ) : (
                        <X size={11} />
                      ))}
                    </span>)}
                  </span>
                  {/* Feedbacks / Answers */}
                  {isSubmitted && (
                    <div className=" rounded-lg text-xs">
                      <div className="flex items-center justify-between gap-1.5 text-white-900">
                        <div className="flex items-center gap-1.5">
                          Đáp án được chấp nhận: {normalizedAnswers.join(' / ')}
                        </div>
                      </div>
                      {(q.explanation || q.explain || q.explaination) && (
                        <p className="tahhGt whitespace-pre-line">
                            Giải thích: {q.explanation || q.explain || q.explaination}
                        </p>
                      )}                        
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
                <textarea
                  value={editInstruction}
                  onChange={(e) => setEditInstruction(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-purple-500 focus:outline-none text-sm font-medium font-mono"
                  placeholder="Rewrite correctly. Change the words or phrases in bold."
                />
                <p className="text-[11px] text-slate-500 italic">
                  * Hỗ trợ định dạng Markdown và bảng dữ liệu (Table, ví dụ: <code>| Cột 1 | Cột 2 |</code>).
                </p>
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

                  <div className="space-y-1">
                    {editQuestions.map((q, qIdx) => (
                      <div key={q.id || qIdx} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 relative space-y-1">
                        <button
                          onClick={() => handleDeleteQuestion(qIdx)}
                          className="absolute top-4 right-4 text-slate-400 hover:text-red-500 p-1.5 hover:bg-slate-200/50 rounded-lg transition"
                          title="Xóa câu hỏi"
                        >
                          <Trash2 size={16} />
                        </button>

                        <div className="text-xs font-bold text-amber-700">Câu hỏi #{qIdx + 1}</div>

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
                          <label className="text-xs font-bold text-slate-600">Các đáp án đúng được chấp nhận (Mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy)</label>
                          <textarea
                            value={Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers.join("\n") : (q.acceptedAnswers || "")}
                            onChange={(e) => handleUpdateField(qIdx, "acceptedAnswers", e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-purple-500 text-xs bg-white font-mono"
                            placeholder="Nhập các đáp án chấp nhận (mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy)..."
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-600">Giải thích (explanation - Tùy chọn)</label>
                          <textarea
                            value={q.explanation || q.explain || q.explaination || ""}
                            onChange={(e) => handleUpdateField(qIdx, "explanation", e.target.value)}
                            rows={3}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-purple-500 text-xs bg-white"
                            placeholder="Nhập giải thích cho đáp án (có thể nhập nhiều dòng)..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-1 h-[45vh]">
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
