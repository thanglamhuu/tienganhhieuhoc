import React, { useState, useEffect, useRef } from "react";
import { Check, X, RotateCcw, Edit3, Settings, AlertTriangle, Save, Plus, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import InstructionMarkdown from "./InstructionMarkdown";
import { useExerciseKeyboardShortcut } from "./useExerciseKeyboardShortcut";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { UserProfile, QuizSection, InlineChoiceSegment, InlineChoiceOption } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { isTeacherRole } from "../../utils/roles";

export interface InlineChoiceExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>;
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

// Helper to parse selected option IDs from string or array
const parseSelectedOptionIds = (raw: any): string[] => {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw.map((s) => String(s).trim()).filter(Boolean);
  if (typeof raw === "string") {
    return raw.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return [String(raw).trim()].filter(Boolean);
};

export default function InlineChoiceExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: InlineChoiceExerciseProps) {
  // Store user selections: record of choiceGroupId -> comma-separated string of optionIds
  const [selections, setSelections] = useState<Record<string, string>>(initialAnswers || {});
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

  const handleUpdateTextSegment = (qIdx: number, segIdx: number, value: string) => {
    const updated = [...editQuestions];
    updated[qIdx].segments[segIdx].value = value;
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleUpdateChoiceOptionText = (qIdx: number, segIdx: number, optIdx: number, text: string) => {
    const updated = [...editQuestions];
    updated[qIdx].segments[segIdx].options[optIdx].text = text;
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleToggleChoiceOptionCorrect = (qIdx: number, segIdx: number, optIdx: number) => {
    const updated = [...editQuestions];
    const current = !!updated[qIdx].segments[segIdx].options[optIdx].isCorrect;
    updated[qIdx].segments[segIdx].options[optIdx].isCorrect = !current;
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleAddChoiceOption = (qIdx: number, segIdx: number) => {
    const updated = [...editQuestions];
    const seg = updated[qIdx].segments[segIdx];
    const groupId = seg.choiceGroupId || `g_${Date.now()}`;
    if (!seg.options) seg.options = [];
    seg.options.push({
      id: `${groupId}_o${Date.now()}_${seg.options.length + 1}`,
      text: "Lựa chọn mới",
      isCorrect: false,
    });
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleDeleteChoiceOption = (qIdx: number, segIdx: number, optIdx: number) => {
    const updated = [...editQuestions];
    const opts = updated[qIdx].segments[segIdx].options;
    if (opts && opts.length > 1) {
      opts.splice(optIdx, 1);
      setEditQuestions(updated);
      setRawJson(JSON.stringify(updated, null, 2));
    }
  };

  const handleUpdateExplanation = (qIdx: number, explanation: string) => {
    const updated = [...editQuestions];
    updated[qIdx].explanation = explanation;
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleAddQuestion = () => {
    const newQ = {
      id: `q_${Date.now()}`,
      segments: [
        { type: "text", value: "Elizabeth " },
        {
          type: "choice",
          choiceGroupId: `g_${Date.now()}`,
          options: [
            { id: `o1_${Date.now()}`, text: "goes", isCorrect: true },
            { id: `o2_${Date.now()}`, text: "go", isCorrect: false }
          ]
        },
        { type: "text", value: " to school." }
      ],
      explanation: "Giải thích đáp án"
    };
    const updated = [...editQuestions, newQ];
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleDeleteQuestion = (qIdx: number) => {
    if (!confirm("Bạn chắc chắn muốn xóa câu hỏi này?")) return;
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
            throw new Error("Questions must be an array");
          }
        } catch (e: any) {
          setErrorMsg("Lỗi định dạng JSON: " + e.message);
          setIsSaving(false);
          return;
        }
      }

      if (!courseId || !lessonId) {
        throw new Error("Không tìm thấy courseId hoặc lessonId");
      }

      // Update in Firestore
      const quizRef = doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections/${quiz.id}`);
      await updateDoc(quizRef, {
        instruction: editInstruction,
        questions: finalQuestions,
      });

      setShowEditModal(false);
      onRefresh?.();
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Lỗi khi lưu: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Sync initial answers when they change
  useEffect(() => {
    if (initialAnswers) {
      setSelections(initialAnswers);
    }
  }, [initialAnswers]);

  // Extract all choice groups in the quiz to compute scores
  const allChoiceGroups: {
    groupId: string;
    correctOptIds: string[];
    options: InlineChoiceOption[];
    questionId: string;
  }[] = [];

  quiz.questions.forEach((q) => {
    q.segments?.forEach((seg) => {
      if (seg.type === "choice" && seg.choiceGroupId && seg.options) {
        const correctOptIds = seg.options.filter((o) => o.isCorrect).map((o) => o.id);
        allChoiceGroups.push({
          groupId: seg.choiceGroupId,
          correctOptIds,
          options: seg.options,
          questionId: q.id,
        });
      }
    });
  });

  const totalGroups = allChoiceGroups.length;

  // Calculate score based on selections
  const correctCount = allChoiceGroups.reduce((acc, group) => {
    const userSelectedIds = parseSelectedOptionIds(selections[group.groupId]);
    const isCorrect =
      group.correctOptIds.length > 0 &&
      userSelectedIds.length === group.correctOptIds.length &&
      group.correctOptIds.every((id) => userSelectedIds.includes(id));

    return acc + (isCorrect ? 1 : 0);
  }, 0);

  const handleSelectOption = (groupId: string, optionId: string) => {
    if (isSubmitted) return; // Prevent change after submit
    const currentIds = parseSelectedOptionIds(selections[groupId]);
    let newIds: string[];
    if (currentIds.includes(optionId)) {
      // Toggle OFF
      newIds = currentIds.filter((id) => id !== optionId);
    } else {
      // Toggle ON
      newIds = [...currentIds, optionId];
    }
    const newSelections = {
      ...selections,
      [groupId]: newIds.join(","),
    };
    setSelections(newSelections);
    onAnswersChange?.(quiz.id, newSelections);
  };

  const handleSubmit = async () => {
    if (!user && onRequireAuth) {
      onRequireAuth();
      return;
    }

    setIsSubmitted(true);

    const scorePercent = totalGroups > 0 ? Math.round((correctCount / totalGroups) * 100) : 0;
    triggerHighResultConfetti(scorePercent);

    // Save progress to Firestore
    if (user?.uid && lessonId) {
      try {
        const docRef = doc(db, `users/${user.uid}/lessonProgress/${lessonId}`);
        await setDoc(
          docRef,
          {
            inlineChoiceAnswers: {
              [quiz.id]: selections,
            },
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );

        // Track completed points/stats
        const { updateScoreAndLeaderboard } = await import("../../services/scoringService");
        await updateScoreAndLeaderboard(user.uid, correctCount, totalGroups);

        // Log exercise activity log
        const { recordActivityLog } = await import("../../utils/userUtils");
        await recordActivityLog(user.uid, "quiz", {
          courseId,
          lessonId,
          score: correctCount,
          total: totalGroups,
          quizType: "inline_choice",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả bài tập Inline Choice:", err);
      }
    }
  };

  const handleReset = async () => {
    setSelections({});
    setIsSubmitted(false);
    setShowAnswers(false);
    onAnswersChange?.(quiz.id, {});
  };

  // Helper to render inline segment correctly
  const renderSegment = (seg: InlineChoiceSegment) => {
    if (seg.type === "text") {
      return (
        <span className="inline font-medium text-slate-700 whitespace-pre-wrap leading-relaxed align-middle">
          <ReactMarkdown components={{ p: "span" }}>{seg.value || ""}</ReactMarkdown>
        </span>
      );
    }

    if (seg.type === "choice" && seg.choiceGroupId && seg.options) {
      const groupId = seg.choiceGroupId;
      const userSelectedIds = parseSelectedOptionIds(selections[groupId]);
      const correctOptIds = seg.options.filter((o) => o.isCorrect).map((o) => o.id);
      const isGroupCorrect =
        correctOptIds.length > 0 &&
        userSelectedIds.length === correctOptIds.length &&
        correctOptIds.every((id) => userSelectedIds.includes(id));

      let statusIcon = null;
      if (isSubmitted) {
        if (isGroupCorrect) {
          statusIcon = <Check size={16} className="tahhCorrect inline ml-1" />;
        } else {
          statusIcon = <X size={16} className="tahhWrong inline ml-1" />;
        }
      }

      return (
        <div className="pr-2 inline-flex items-center">
          <span
            className={`inline-flex flex-wrap items-center gap-1 mx-1 px-1.5 py-0.5 rounded-lg border transition-all duration-200 align-middle select-none ${
              isSubmitted
                ? isGroupCorrect
                  ? "bg-emerald-50 border-emerald-500 text-emerald-800"
                  : userSelectedIds.length > 0
                  ? "border-red-500 text-red-800 bg-red-50/30"
                  : "bg-amber-50 border-amber-300 text-amber-800"
                : "bg-slate-50 border-slate-200"
            }`}
            style={{ minHeight: "32px" }}
          >
            {seg.options.map((opt, idx) => {
              const isSelected = userSelectedIds.includes(opt.id);
              const isOptCorrect = !!opt.isCorrect;

              let buttonClass = "";

              if (isSubmitted) {
                if (isSelected) {
                  if (isOptCorrect) {
                    // Selected & Correct
                    buttonClass = "tahhCorrect px-2.5 py-0.5 rounded-md font-bold";
                  } else {
                    // Selected & Incorrect
                    buttonClass = "tahhWrong line-through font-bold";
                  }
                } else {
                  if (isOptCorrect && (showAnswers || userSelectedIds.length > 0)) {
                    // Not selected, but is correct (highlight missed correct answer)
                    buttonClass = "tahhCorrectNotSelect border border-dashed border-emerald-400 bg-emerald-50/60 text-emerald-700 px-2 py-0.5 rounded-md font-semibold";
                  } else {
                    buttonClass = "text-slate-400 opacity-60 px-1.5 py-0.5";
                  }
                }
              } else {
                // Regular state
                if (isSelected) {
                  buttonClass = "font-bold bg-blue-100 border border-blue-400 text-blue-700 shadow-sm px-2.5 py-0.5 rounded-md";
                } else {
                  buttonClass =
                    "font-semibold text-slate-700 hover:text-blue-600 border-b border-dashed border-slate-400 hover:border-blue-500 px-1.5 py-0.5 rounded-sm hover:bg-blue-50/40 transition cursor-pointer";
                }
              }

              return (
                <React.Fragment key={opt.id}>
                  {idx > 0 && <span className="text-slate-300 font-medium select-none">/</span>}
                  <button
                    disabled={isSubmitted}
                    onClick={() => handleSelectOption(groupId, opt.id)}
                    className={`text-sm focus:outline-none transition-all duration-150 active:scale-95 ${buttonClass}`}
                  >
                    {opt.text}
                  </button>
                </React.Fragment>
              );
            })}
          </span>
          {statusIcon}
        </div>
      );
    }

    return null;
  };

  const containerRef = useRef<HTMLDivElement>(null);

  useExerciseKeyboardShortcut({
    containerRef,
    onSubmit: handleSubmit,
    onReset: handleReset,
    isSubmitted,
  });

  return (
    <div ref={containerRef} data-exercise-container="true" className="space-y-1">
      {/* Exercise Instruction Header */}
      <div className="p-1 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
        <InstructionMarkdown
          instruction={quiz.instruction}
          defaultText="Chọn từ/cụm từ đúng"
        />

        <div className="flex items-center gap-3 shrink-0">
          {isTeacherRole(user?.role) && (
            <button
              onClick={() => {
                setEditInstruction(quiz.instruction || "");
                setEditQuestions(quiz.questions || []);
                setRawJson(JSON.stringify(quiz.questions || [], null, 2));
                setShowEditModal(true);
              }}
              className="px-1 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 hover:border-purple-300 font-extrabold text-xs rounded-xl flex items-center gap-1 transition shadow-sm cursor-pointer"
            >
              <Edit3 size={13} /> Chỉnh sửa bài tập
            </button>
          )}

          {isSubmitted && (
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-slate-600">Điểm số đạt được:</span>
              <span className="px-3 py-1 font-extrabold text-base rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                {correctCount} / {totalGroups}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Questions List */}
      <div className=" bg-white rounded-xl">
        {quiz.questions.map((q, qIdx) => {
          return (
            <div
              key={q.id}
              className="flex items-start  rounded-2xl border border-transparent hover:border-slate-100 hover:bg-slate-50/40 transition"
            >
              {/* Question Number Badge */}
              <span className="mt-0.5 w-6 h-6 shrink-0 bg-slate-100 text-slate-600 font-bold text-xs rounded-full flex items-center justify-center border border-slate-200/50">
                {qIdx + 1}
              </span>

              {/* Inline Sentence content wrapping naturally */}
              <div className="flex-1 leading-relaxed text-slate-800 text-base py-0.5">
                {q.segments && q.segments.length > 0 ? (
                  <div className="inline-flex flex-wrap items-center  max-w-full">
                    {q.segments.map((seg, sIdx) => (
                      <React.Fragment key={sIdx}>
                        {renderSegment(seg)}
                      </React.Fragment>
                    ))}
                  </div>
                ) : (
                  <span className="text-slate-400 italic">Câu hỏi trống</span>
                )}

                {/* Explanation text after submitted */}
                {isSubmitted && (q.explanation || q.explain || q.explaination) && (
                  <div className="text-[12px] italic text-slate-500 bg-slate-50 flex items-start mt-1 p-1 rounded-lg">
                    <p className="tahhGt whitespace-pre-line leading-relaxed">
                      Giải thích: {(q.explanation || q.explain || q.explaination || "").replace(/\\n/g, "\n")}
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Control Actions Footer */}
      {isSubmitted && (
        <CongratulationBanner
          scorePercent={totalGroups > 0 ? Math.round((correctCount / totalGroups) * 100) : 0}
          correctCount={correctCount}
          totalCount={totalGroups}
        />
      )}
      <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              className="tahhBtnXanh  cursor-pointer"
            >
              <Check size={18} /> Nộp bài (Submit) <span className="text-[10px] opacity-75 font-normal ml-1">(Ctrl+Enter)</span>
            </button>
          ) : (
            <button
              onClick={handleReset}
              className="tahhBtnTim cursor-pointer active:scale-95"
            >
              <RotateCcw size={18} /> Làm lại (Reset)
            </button>
          )}
        </div>

        {!isSubmitted && (
          <p className="text-xs text-slate-400 italic font-medium">
            * Nhấp vào đáp án để bật/tắt lựa chọn (có thể chọn nhiều đáp án đúng nếu có) rồi nhấn nút Nộp bài để xem kết quả.
          </p>
        )}
      </div>

      {/* TEACHER EDIT MODAL */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-4xl p-6 shadow-2xl mx-auto flex flex-col max-h-[90vh]">
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Settings className="text-purple-600" size={24} />
                <h2 className="text-2xl font-bold text-slate-800">
                  Cấu hình Bài tập Inline Choice
                </h2>
              </div>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 border border-transparent hover:bg-slate-100 rounded-full transition cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex gap-2 mb-4 bg-slate-100 p-1.5 rounded-xl self-start">
              <button
                onClick={() => setActiveTab("form")}
                className={`px-4 py-1.5 font-bold text-sm rounded-lg transition-all ${
                  activeTab === "form"
                    ? "bg-white text-slate-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Chỉnh sửa nhanh
              </button>
              <button
                onClick={() => setActiveTab("json")}
                className={`px-4 py-1.5 font-bold text-sm rounded-lg transition-all ${
                  activeTab === "json"
                    ? "bg-white text-slate-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Chỉnh sửa JSON nâng cao
              </button>
            </div>

            <div className="overflow-y-auto pr-2 flex-1 space-y-4">
              {/* Instruction Edit */}
              <div>
                <label className="block text-sm font-extrabold text-slate-700 mb-1">
                  Yêu cầu bài tập (Instruction - Hỗ trợ Markdown & xuống dòng)
                </label>
                <textarea
                  rows={3}
                  className="w-full border-2 border-slate-200 rounded-xl px-4 py-2 focus:outline-none focus:border-purple-500 transition font-medium text-sm font-mono"
                  value={editInstruction}
                  onChange={(e) => setEditInstruction(e.target.value)}
                  placeholder="Ví dụ: Circle the correct word or phrase."
                />
              </div>

              {activeTab === "form" ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-extrabold text-slate-700">
                      Danh sách câu hỏi ({editQuestions.length})
                    </label>
                    <button
                      onClick={handleAddQuestion}
                      className="px-4 py-1.5 bg-purple-600 text-white font-bold text-xs rounded-xl hover:bg-purple-700 transition flex items-center gap-1 shadow-sm cursor-pointer"
                    >
                      <Plus size={14} /> Thêm câu hỏi
                    </button>
                  </div>

                  <div className="space-y-4">
                    {editQuestions.map((q, qIdx) => (
                      <div key={q.id || qIdx} className="border border-slate-200 rounded-2xl p-4 bg-slate-50/50 space-y-3 relative">
                        <div className="flex justify-between items-center border-b border-slate-150 pb-2">
                          <span className="font-extrabold text-slate-800 text-sm">
                            Câu hỏi #{qIdx + 1}
                          </span>
                          <button
                            onClick={() => handleDeleteQuestion(qIdx)}
                            className="p-1.5 text-red-500 hover:bg-red-50 hover:text-red-700 rounded-lg transition cursor-pointer"
                            title="Xóa câu hỏi này"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>

                        {/* Segments list inside question */}
                        <div className="space-y-3">
                          <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                            Cấu trúc đoạn text & lựa chọn
                          </span>
                          {q.segments?.map((seg: any, segIdx: number) => (
                            <div key={segIdx} className="pl-3 border-l-2 border-slate-200 space-y-2">
                              {seg.type === "text" ? (
                                <div>
                                  <span className="text-[11px] font-bold text-slate-500">Phần text thường</span>
                                  <input
                                    type="text"
                                    className="w-full border border-slate-300 rounded-lg px-3 py-1 text-sm bg-white focus:outline-none focus:border-purple-500"
                                    value={seg.value || ""}
                                    onChange={(e) => handleUpdateTextSegment(qIdx, segIdx, e.target.value)}
                                  />
                                </div>
                              ) : (
                                <div className="space-y-1.5 bg-blue-50/40 p-2.5 rounded-xl border border-blue-100">
                                  <div className="flex items-center justify-between">
                                    <span className="text-[11px] font-extrabold text-blue-700">Vị trí lựa chọn (Choice Group: {seg.choiceGroupId})</span>
                                    <button
                                      type="button"
                                      onClick={() => handleAddChoiceOption(qIdx, segIdx)}
                                      className="px-2 py-0.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-[10px] rounded-md transition flex items-center gap-1 cursor-pointer"
                                    >
                                      <Plus size={10} /> Thêm lựa chọn
                                    </button>
                                  </div>
                                  <div className="space-y-2">
                                    {seg.options?.map((opt: any, optIdx: number) => (
                                      <div key={opt.id || optIdx} className="flex gap-2 items-center">
                                        <input
                                          type="text"
                                          className="flex-1 border border-slate-300 rounded-lg px-3 py-1 text-xs bg-white focus:outline-none focus:border-purple-500 font-medium"
                                          value={opt.text || ""}
                                          onChange={(e) => handleUpdateChoiceOptionText(qIdx, segIdx, optIdx, e.target.value)}
                                        />
                                        <button
                                          type="button"
                                          onClick={() => handleToggleChoiceOptionCorrect(qIdx, segIdx, optIdx)}
                                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${
                                            opt.isCorrect
                                              ? "bg-emerald-100 border-emerald-400 text-emerald-800"
                                              : "bg-white border-slate-300 text-slate-500 hover:bg-slate-50"
                                          }`}
                                        >
                                          {opt.isCorrect ? "✓ Đáp án đúng" : "Đặt làm đúng"}
                                        </button>
                                        {seg.options.length > 1 && (
                                          <button
                                            type="button"
                                            onClick={() => handleDeleteChoiceOption(qIdx, segIdx, optIdx)}
                                            className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded transition cursor-pointer"
                                            title="Xóa lựa chọn này"
                                          >
                                            <Trash2 size={13} />
                                          </button>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Explanation input */}
                        <div className="pt-2 border-t border-slate-200/60">
                          <label className="block text-xs font-bold text-slate-500 mb-1">
                            Giải thích lựa chọn đúng (Hỗ trợ nhiều dòng / xuống dòng)
                          </label>
                          <textarea
                            rows={2}
                            className="w-full border border-slate-300 bg-white rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:border-purple-500 font-sans"
                            value={q.explanation || q.explain || q.explaination || ""}
                            onChange={(e) => handleUpdateExplanation(qIdx, e.target.value)}
                            placeholder="Nhập giải thích chi tiết vì sao chọn từ đó (hỗ trợ xuống dòng)..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-extrabold text-slate-700">
                      Mã câu hỏi JSON
                    </label>
                    <span className="text-xs text-slate-400 font-medium">
                      (Chỉnh sửa trực tiếp danh sách câu hỏi dạng Array JSON)
                    </span>
                  </div>
                  <textarea
                    className="w-full h-80 font-mono text-xs border-2 border-slate-200 rounded-xl p-3 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 bg-slate-900 text-slate-100 leading-relaxed"
                    value={rawJson}
                    onChange={(e) => setRawJson(e.target.value)}
                  />
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200 text-[11px] text-slate-500 font-medium leading-relaxed">
                    <p className="font-bold text-slate-700 mb-1">Cấu trúc mẫu của một câu hỏi JSON:</p>
                    <pre className="bg-white p-2 rounded border border-slate-100 overflow-x-auto text-slate-600">
{`{
  "id": "q1",
  "segments": [
    { "type": "text", "value": "Elizabeth " },
    {
      "type": "choice",
      "choiceGroupId": "q1_g1",
      "options": [
        { "id": "q1_g1_o1", "text": "usually goes", "isCorrect": true },
        { "id": "q1_g1_o2", "text": "is usually going", "isCorrect": false }
      ]
    },
    { "type": "text", "value": " to bed." }
  ],
  "explanation": "Động từ chia thì hiện tại đơn..."
}`}
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {errorMsg && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl flex items-center gap-2 text-sm text-red-700 font-semibold animate-pulse">
                <AlertTriangle size={18} className="shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3 pt-3 border-t border-slate-100 bg-white">
              <button
                onClick={() => setShowEditModal(false)}
                className="px-6 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl transition font-bold cursor-pointer"
                disabled={isSaving}
              >
                Hủy
              </button>
              <button
                onClick={handleSaveStructure}
                className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl transition font-bold shadow-sm flex items-center gap-1.5 cursor-pointer"
                disabled={isSaving}
              >
                <Save size={16} />
                {isSaving ? "Đang lưu..." : "Lưu thay đổi"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
