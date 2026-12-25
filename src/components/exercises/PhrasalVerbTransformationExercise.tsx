import { useState, useEffect, useRef } from "react";
import { Check, X, RotateCcw, Settings, AlertTriangle, Save, Plus, Trash2 } from "lucide-react";
import InstructionMarkdown from "./InstructionMarkdown";
import { useExerciseKeyboardShortcut } from "./useExerciseKeyboardShortcut";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { UserProfile, QuizSection } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { isCorrectAnswer } from "../../utils/quizHelpers";
import { isTeacherRole } from "../../utils/roles";

export interface PhrasalVerbTransformationExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>;
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

const segmentToString = (segments?: { type: string; value: string }[]) => {
  if (!segments) return "";
  return segments
    .map((s) => (s.type === "italic" ? `[${s.value}]` : s.value))
    .join("");
};

const stringToSegments = (str: string) => {
  const segments: { type: "text" | "italic"; value: string }[] = [];
  const regex = /\[([^\]]+)\]/g;
  let lastIndex = 0;
  let match;
  while ((match = regex.exec(str)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: "text",
        value: str.substring(lastIndex, match.index),
      });
    }
    segments.push({
      type: "italic",
      value: match[1],
    });
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < str.length) {
    segments.push({
      type: "text",
      value: str.substring(lastIndex),
    });
  }
  return segments;
};

export default function PhrasalVerbTransformationExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: PhrasalVerbTransformationExerciseProps) {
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
    const raw: any[] = Array.isArray(q.acceptedAnswers)
      ? q.acceptedAnswers
      : typeof q.acceptedAnswers === "string"
      ? [q.acceptedAnswers]
      : [];
    const result: string[] = [];
    raw.forEach((ans: any) => {
      if (typeof ans === "string") {
        const parts = ans.split(/[\n,]+/).map((p: string) => p.trim()).filter(Boolean);
        result.push(...parts);
      } else if (ans) {
        result.push(String(ans).trim());
      }
    });
    return result.length > 0 ? result : raw.map((x) => String(x));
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
          quizType: "phrasal_verb_transformation",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả bài tập phrasal verb transformation:", err);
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
    if (field === "sentenceInput") {
      updated[qIdx]["sentenceSegments"] = stringToSegments(value);
    } else {
      updated[qIdx][field] = value;
    }
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleAddQuestion = () => {
    const newQ = {
      id: `q_${Date.now()}`,
      sentenceSegments: [
        { type: "text", value: "Dad fetched the luggage while Mum " },
        { type: "italic", value: "registered" },
        { type: "text", value: " at the hotel." }
      ],
      acceptedAnswers: ["checked in"],
      explanation: "Checked in means registered at a hotel."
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
          answersArray = [];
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
    <div ref={containerRef} data-exercise-container="true" id={`phrasal-verb-transformation-${quiz.id}`} className="space-y-1">
      {/* Instruction Card */}
      <div className="flex items-start justify-between p-1 gap-2">
        <InstructionMarkdown
          instruction={quiz.instruction}
          defaultText="Write a phrasal verb in the correct form to replace the words in italics. Add any other words you need."
        />

        {isTeacherRole(user?.role) && (
          <button
            onClick={() => {
              setRawJson(JSON.stringify(quiz.questions || [], null, 2));
              setShowEditModal(true);
            }}
            className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
            title="Chỉnh sửa bộ câu hỏi"
          >
            <Settings size={18} />
          </button>
        )}
      </div>

      {/* Questions list */}
      <div className="space-y-1">
        {quiz.questions.map((q, idx) => {
          const userAnswer = answers[q.id] || "";
          const isCorrect = isCorrectAnswer(userAnswer, q);

          return (
            <div
              key={q.id}
              className={`p-1 rounded-xl border`}
            >
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-slate-200 flex items-center justify-center font-bold text-xs text-[#111111] mt-0.5">
                  {idx + 1}
                </span>

                <div className="flex-1">
                  {/* Original Sentence with Italicized highlighted words */}
                  <div className="text-sm md:text-base text-slate-800 leading-relaxed">
                    {q.sentenceSegments?.map((seg, sIdx) => {
                      if (seg.type === "italic") {
                        return (
                          <span
                            key={sIdx}
                            className="inline-block italic text-purple-700 font-semibold px-2 py-0.5 rounded mx-1 select-none"
                          >
                            {seg.value}
                          </span>
                        );
                      }
                      return <span key={sIdx}>{seg.value}</span>;
                    })}
                  </div>

                  {/* Input Box and verification status */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative flex-1 max-w-md min-w-[200px]">
                      <input
                        type="text"
                        disabled={isSubmitted}
                        value={userAnswer}
                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                        placeholder="Nhập phrasal verb thay thế..."
                        className={`w-full text-sm font-medium px-1.5 py-1 rounded-xl border transition border-emerald-800 outline-none ${
                          isSubmitted
                            ? isCorrect
                              ? "bg-emerald-50 text-emerald-800"
                              : "bg-red-50 text-[#ff0000]"
                            : "focus:border-purple-500 focus:ring-1 focus:ring-purple-200"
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
                  </div>

                  {/* Show explanation if requested */}
                  {(showAnswers || isSubmitted) && (q.explanation || q.explain || q.explaination) && (
                    <div className="tahhGt whitespace-pre-line">
                      Giải thích: {q.explanation || q.explain || q.explaination}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Buttons */}
      {isSubmitted && (
        <CongratulationBanner
          scorePercent={totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0}
          correctCount={correctCount}
          totalCount={totalQuestions}
        />
      )}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              className="tahhBtnXanh"
            >
              Nộp bài <span className="text-[10px] opacity-75 font-normal ml-1">(Ctrl+Enter)</span>
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl text-sm transition active:scale-95 cursor-pointer"
            >
              <RotateCcw size={16} /> Làm lại
            </button>
          )}
{/* 
          <button
            onClick={() => setShowAnswers(!showAnswers)}
            className="flex items-center gap-1.5 px-3 py-2 bg-white hover:bg-slate-50 text-slate-600 font-semibold rounded-xl text-sm border border-slate-200 transition active:scale-95 cursor-pointer"
          >
            {showAnswers ? <EyeOff size={16} /> : <Eye size={16} />}
            {showAnswers ? "Ẩn đáp án" : "Hiện đáp án"}
          </button> */}
        </div>

        {isSubmitted && (
          <div className="text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-lg">
            Đúng {correctCount}/{totalQuestions} câu ({Math.round((correctCount / totalQuestions) * 100)}%)
          </div>
        )}
      </div>

      {/* Teacher Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[85vh] flex flex-col overflow-hidden border border-slate-100">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <Settings className="text-blue-500" size={20} />
                Chỉnh sửa Bài tập Phrasal Verb Transformation
              </h3>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-100 bg-slate-50 px-4">
              <button
                onClick={() => setActiveTab("form")}
                className={`px-4 py-2.5 font-semibold text-sm transition-all border-b-2 -mb-px cursor-pointer ${
                  activeTab === "form"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                Chế độ Nhập Form
              </button>
              <button
                onClick={() => setActiveTab("json")}
                className={`px-4 py-2.5 font-semibold text-sm transition-all border-b-2 -mb-px cursor-pointer ${
                  activeTab === "json"
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                Chế độ JSON trực tiếp
              </button>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="mx-6 mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-start gap-2 animate-shake">
                <AlertTriangle className="flex-shrink-0 mt-0.5" size={16} />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Content Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {/* Common Instruction */}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Yêu cầu đề bài (Instruction - Hỗ trợ Markdown & xuống dòng)
                </label>
                <textarea
                  rows={3}
                  value={editInstruction}
                  onChange={(e) => setEditInstruction(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none font-mono"
                  placeholder="Ví dụ: Write a phrasal verb in the correct form to replace the words in italics..."
                />
              </div>

              {activeTab === "form" ? (
                <div className="space-y-4 pt-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-700">Danh sách câu hỏi</h4>
                    <button
                      onClick={handleAddQuestion}
                      className="flex items-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 font-semibold rounded-lg text-xs transition cursor-pointer"
                    >
                      <Plus size={14} /> Thêm câu hỏi
                    </button>
                  </div>

                  <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                    {editQuestions.map((q, qIdx) => {
                      const sentenceStr = segmentToString(q.sentenceSegments);

                      return (
                        <div key={q.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 relative space-y-3">
                          <button
                            onClick={() => handleDeleteQuestion(qIdx)}
                            className="absolute right-3 top-3 p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition"
                            title="Xóa câu này"
                          >
                            <Trash2 size={16} />
                          </button>

                          <div className="text-xs font-bold text-slate-400">Câu hỏi #{qIdx + 1}</div>

                          <div className="grid grid-cols-1 gap-3">
                            {/* Sentence edit input with tag hint */}
                            <div>
                              <label className="block text-xs font-semibold text-slate-500 mb-1">
                                Câu gốc (Dùng dấu ngoặc vuông [] để đánh dấu cụm in nghiêng cần thay thế)
                              </label>
                              <input
                                type="text"
                                value={sentenceStr}
                                onChange={(e) => handleUpdateField(qIdx, "sentenceInput", e.target.value)}
                                className="w-full border border-slate-200 rounded-xl px-3 py-1.5 text-sm outline-none focus:border-blue-500"
                                placeholder="Ví dụ: We can [start our journey] towards the mountains at dawn."
                              />
                            </div>

                            {/* Accepted answers text area */}
                            <div>
                              <label className="block text-xs font-semibold text-slate-500 mb-1">
                                Danh sách đáp án được chấp nhận (Mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy)
                              </label>
                              <textarea
                                value={Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers.join("\n") : (q.acceptedAnswers || "")}
                                onChange={(e) => handleUpdateField(qIdx, "acceptedAnswers", e.target.value)}
                                className="w-full border border-slate-200 rounded-xl px-3 py-1.5 text-sm outline-none focus:border-blue-500 font-mono"
                                rows={3}
                                placeholder="Nhập các đáp án chấp nhận (mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy)..."
                              />
                            </div>

                            {/* Explanation */}
                            <div>
                              <label className="block text-xs font-semibold text-slate-500 mb-1">
                                Giải thích đáp án (Optional)
                              </label>
                              <textarea
                                value={q.explanation || q.explain || q.explaination || ""}
                                onChange={(e) => handleUpdateField(qIdx, "explanation", e.target.value)}
                                rows={3}
                                className="w-full border border-slate-200 rounded-xl px-3 py-1.5 text-sm outline-none focus:border-blue-500"
                                placeholder="Nhập giải thích cho học sinh (có thể nhập nhiều dòng)..."
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="pt-2">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Dữ liệu mảng JSON câu hỏi (Questions Array)
                  </label>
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
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-mono focus:border-blue-500 focus:ring-1 focus:ring-blue-200 outline-none"
                    rows={15}
                    placeholder="[ { 'id': 'pv1', 'sentenceSegments': [ ... ], 'acceptedAnswers': [ ... ] } ]"
                  />
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between bg-slate-50">
              <div className="text-xs text-slate-400 font-medium">
                Sẽ cập nhật cấu trúc và lưu trực tiếp vào cơ sở dữ liệu.
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 text-sm font-semibold text-slate-500 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition cursor-pointer"
                >
                  Hủy bỏ
                </button>
                <button
                  type="button"
                  onClick={handleSaveStructure}
                  disabled={isSaving}
                  className="px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-xl shadow-sm transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Save size={16} />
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
