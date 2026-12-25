import { useState, useEffect, useRef } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2 } from "lucide-react";
import InstructionMarkdown from "./InstructionMarkdown";
import { useExerciseKeyboardShortcut } from "./useExerciseKeyboardShortcut";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { UserProfile, QuizSection, ParagraphSegment } from "../../types";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { isTeacherRole } from "../../utils/roles";

export interface GrammarTenseChoiceExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>; // Maps choiceGroupId -> selectedOptionId
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

export default function GrammarTenseChoiceExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: GrammarTenseChoiceExerciseProps) {
  const [selections, setSelections] = useState<Record<string, string>>(initialAnswers || {});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  // Teacher edit states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTitle, setEditTitle] = useState(quiz.title || "");
  const [editInstruction, setEditInstruction] = useState(quiz.instruction || "");
  const [editSegments, setEditSegments] = useState<ParagraphSegment[]>(quiz.paragraphSegments || []);
  const [rawJson, setRawJson] = useState("");
  const [activeTab, setActiveTab] = useState<"form" | "json">("form");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Sync edits
  useEffect(() => {
    setEditTitle(quiz.title || "");
    setEditInstruction(quiz.instruction || "");
    setEditSegments(quiz.paragraphSegments || []);
    setRawJson(JSON.stringify(quiz.paragraphSegments || [], null, 2));
  }, [quiz]);

  // Sync initial selections
  useEffect(() => {
    if (initialAnswers) {
      setSelections(initialAnswers);
    }
  }, [initialAnswers]);

  // All choice segments
  const choiceSegments = quiz.paragraphSegments?.filter((seg) => seg.type === "choice") || [];
  const totalChoices = choiceSegments.length;

  const getCorrectCount = () => {
    let count = 0;
    choiceSegments.forEach((seg) => {
      if (!seg.choiceGroupId || !seg.options) return;
      const userSelectedOptionId = selections[seg.choiceGroupId];
      const correctOption = seg.options.find((opt) => opt.isCorrect);
      if (correctOption && userSelectedOptionId === correctOption.id) {
        count++;
      }
    });
    return count;
  };

  const correctCount = getCorrectCount();

  const handleOptionClick = (choiceGroupId: string, optionId: string) => {
    if (isSubmitted) return;
    const updated = {
      ...selections,
      [choiceGroupId]: optionId,
    };
    setSelections(updated);
    onAnswersChange?.(quiz.id, updated);
  };

  const handleSubmit = async () => {
    if (!user && onRequireAuth) {
      onRequireAuth();
      return;
    }

    setIsSubmitted(true);

    const scorePercent = totalChoices > 0 ? Math.round((correctCount / totalChoices) * 100) : 0;
    triggerHighResultConfetti(scorePercent);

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

        // Update score & activity
        const { updateScoreAndLeaderboard } = await import("../../services/scoringService");
        await updateScoreAndLeaderboard(user.uid, correctCount, totalChoices);

        const { recordActivityLog } = await import("../../utils/userUtils");
        await recordActivityLog(user.uid, "quiz", {
          courseId,
          lessonId,
          score: correctCount,
          total: totalChoices,
          quizType: "grammar_tense_choice",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả bài tập Grammar Tense Choice:", err);
      }
    }
  };

  const handleReset = () => {
    setSelections({});
    setIsSubmitted(false);
    setShowAnswers(false);
    onAnswersChange?.(quiz.id, {});
  };

  // Teacher actions
  const handleAddTextSegment = () => {
    const updated = [...editSegments, { type: "text" as const, value: " New text fragment... " }];
    setEditSegments(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleAddChoiceSegment = () => {
    const uniqueId = `choice_${Date.now()}`;
    const updated = [
      ...editSegments,
      {
        type: "choice" as const,
        choiceGroupId: uniqueId,
        options: [
          { id: `${uniqueId}_o1`, text: "option 1", isCorrect: true },
          { id: `${uniqueId}_o2`, text: "option 2", isCorrect: false },
        ],
      },
    ];
    setEditSegments(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleDeleteSegment = (idx: number) => {
    const updated = [...editSegments];
    updated.splice(idx, 1);
    setEditSegments(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleUpdateTextValue = (idx: number, val: string) => {
    const updated = [...editSegments];
    updated[idx].value = val;
    setEditSegments(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleUpdateChoiceOption = (segIdx: number, optIdx: number, field: string, val: any) => {
    const updated = [...editSegments];
    const seg = updated[segIdx];
    if (seg.options) {
      const opt = seg.options[optIdx];
      if (field === "isCorrect" && val === true) {
        // Unmark other options as correct
        seg.options.forEach((o, i) => {
          o.isCorrect = i === optIdx;
        });
      } else {
        (opt as any)[field] = val;
      }
    }
    setEditSegments(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleSaveStructure = async () => {
    if (!courseId || !lessonId) return;
    setIsSaving(true);
    setErrorMsg(null);

    try {
      let finalSegments = editSegments;
      if (activeTab === "json") {
        try {
          finalSegments = JSON.parse(rawJson);
        } catch (err: any) {
          throw new Error("Dữ liệu JSON không hợp lệ: " + err.message);
        }
      }

      if (!Array.isArray(finalSegments)) {
        throw new Error("Dữ liệu phân đoạn phải là một mảng.");
      }

      const docRef = doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections/${quiz.id}`);
      await setDoc(
        docRef,
        {
          title: editTitle,
          instruction: editInstruction,
          paragraphSegments: finalSegments,
        },
        { merge: true }
      );

      setShowEditModal(false);
      if (onRefresh) onRefresh();
    } catch (err: any) {
      setErrorMsg(err.message || "Đã xảy ra lỗi khi lưu.");
    } finally {
      setIsSaving(false);
    }
  };

  const containerRef = useRef<HTMLDivElement>(null);

  useExerciseKeyboardShortcut({
    containerRef,
    onSubmit: handleSubmit,
    isSubmitted,
  });

  return (
    <div ref={containerRef} data-exercise-container="true" id={`grammar-tense-choice-${quiz.id}`} className="bg-white  p-1 shadow-sm space-y-1">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between ">
        <div>
          <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
            Tense Contrast Choice
          </span>
          <h3 className="text-lg font-extrabold text-slate-800 mt-1">{quiz.title || "Tense Contrast"}</h3>
          <InstructionMarkdown instruction={quiz.instruction} />
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          {isTeacherRole(user?.role) && (
            <button
              onClick={() => {
                setEditTitle(quiz.title || "");
                setEditInstruction(quiz.instruction || "");
                setEditSegments(quiz.paragraphSegments || []);
                setRawJson(JSON.stringify(quiz.paragraphSegments || [], null, 2));
                setShowEditModal(true);
              }}
              className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-xl border border-slate-200 transition"
              title="Chỉnh sửa câu hỏi (Teacher)"
            >
              <Settings size={18} />
            </button>
          )}

          {isSubmitted && (
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-indigo-200 hover:text-indigo-700 rounded-xl text-xs font-bold text-slate-600 transition"
            >
              {showAnswers ? <EyeOff size={14} /> : <Eye size={14} />}
              {showAnswers ? "Ẩn đáp án" : "Hiện đáp án"}
            </button>
          )}

          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-200 hover:border-red-200 hover:text-red-600 rounded-xl text-xs font-bold text-slate-600 transition"
          >
            <RotateCcw size={14} />
            Làm lại
          </button>
        </div>
      </div>

      {/* Main Narrative Paragraph */}
      <div className=" rounded-2xl transition leading-relaxed text-slate-700 font-sans text-sm md:text-base whitespace-pre-line">
        {quiz.paragraphSegments?.map((seg, idx) => {
          if (seg.type === "text") {
            return <span key={idx}>{seg.value}</span>;
          }

          if (seg.type === "choice" && seg.choiceGroupId && seg.options) {
            const userSelectedOptionId = selections[seg.choiceGroupId];
            const correctOption = seg.options.find((opt) => opt.isCorrect);
            const isCorrect = userSelectedOptionId === correctOption?.id;

            // Gap index
            const gapIndex = quiz.paragraphSegments
              ? quiz.paragraphSegments.slice(0, idx).filter((s) => s.type === "choice").length + 1
              : 1;

            return (
              <span
                key={seg.choiceGroupId || idx}
                className="inline-flex flex-wrap items-center gap-1 px-1.5 py-0.5 mx-1 rounded-xl bg-white border border-slate-200 shadow-sm text-xs md:text-sm align-middle select-none relative"
              >
                <span className="text-[10px] font-bold text-slate-400 select-none">({gapIndex})</span>
                
                <div className="flex items-center gap-1 px-0.5">
                  {seg.options.map((opt, optIdx) => {
                    const isSelected = userSelectedOptionId === opt.id;

                    let btnStyle = "bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-150";

                    if (isSelected) {
                      if (isSubmitted) {
                        if (isCorrect) {
                          btnStyle = "bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-600 font-bold";
                        } else {
                          btnStyle = "bg-rose-500 hover:bg-rose-600 text-white border-rose-600 font-bold";
                        }
                      } else {
                        btnStyle = "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-700 font-bold";
                      }
                    }

                    return (
                      <span key={opt.id} className="flex items-center" title={opt.explanation || undefined}>
                        {optIdx > 0 && <span className="text-slate-300 mx-1">/</span>}
                        <button
                          onClick={() => handleOptionClick(seg.choiceGroupId!, opt.id)}
                          disabled={isSubmitted}
                          className={`px-2 py-0.5 rounded-lg border text-xs transition cursor-pointer select-none active:scale-95 disabled:active:scale-100 ${btnStyle}`}
                        >
                          {opt.text}
                        </button>
                      </span>
                    );
                  })}
                </div>

                {/* Show correct indicator check/cross */}
                {isSubmitted && (
                  <span className="inline-flex shrink-0 ml-1">
                    {isCorrect ? (
                      <Check size={14} className="text-emerald-500 font-bold" />
                    ) : (
                      <X size={14} className="text-rose-500 font-bold" />
                    )}
                  </span>
                )}

                {/* Correction bubble if wrong or showAnswers is toggled */}
                {((isSubmitted && !isCorrect) || showAnswers) && correctOption && (
                  <span className="ml-1.5 px-2 py-0.5 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-md shadow-sm border border-emerald-200 animate-fade-in animate-duration-200">
                    {correctOption.text}
                  </span>
                )}
              </span>
            );
          }

          return null;
        })}
      </div>

      {/* Detailed Explanations */}
      {isSubmitted && choiceSegments.some((seg) => seg.options?.some((opt) => opt.explanation)) && (
        <div className="mt-4 p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4 animate-fade-in">
          <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <span className="w-1.5 h-4 bg-indigo-600 rounded-full inline-block"></span>
            Giải thích lựa chọn
          </h4>
          <div className="space-y-3.5">
            {choiceSegments.map((seg, idx) => {
              const gapIndex = quiz.paragraphSegments
                ? quiz.paragraphSegments.slice(0, quiz.paragraphSegments.indexOf(seg)).filter((s) => s.type === "choice").length + 1
                : 1;

              const hasExplanations = seg.options?.some((opt) => opt.explanation);
              if (!hasExplanations) return null;

              return (
                <div key={seg.choiceGroupId || idx} className="text-xs sm:text-sm border-l-2 border-slate-200 pl-3.5 space-y-1.5">
                  <div className="font-bold text-slate-700">
                    Ô trống ({gapIndex}): {seg.options?.map((o) => o.text).join(" / ")}
                  </div>
                  <div className="space-y-1 pl-1">
                    {seg.options?.map((opt) => {
                      if (!opt.explanation) return null;
                      return (
                        <div key={opt.id} className="tahhGt">
                          <span className="font-semibold text-slate-600 not-italic">
                            + {opt.text} {opt.isCorrect && <span className="text-emerald-600 text-[10px] font-black uppercase ml-1">(Đúng)</span>}:
                          </span>{" "}
                          {opt.explanation}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Action Submit */}
      {isSubmitted && (
        <CongratulationBanner
          scorePercent={totalChoices > 0 ? Math.round((correctCount / totalChoices) * 100) : 0}
          correctCount={correctCount}
          totalCount={totalChoices}
        />
      )}
      <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-xs text-slate-500 font-medium">
          {isSubmitted ? (
            <span className="inline-flex items-center gap-1.5">
              Kết quả: <strong className={correctCount === totalChoices ? "text-emerald-600 font-black" : "text-amber-600 font-black"}>{correctCount}/{totalChoices}</strong> câu chính xác.
            </span>
          ) : (
            <span>Nhấp vào 1 trong 2 lựa chọn in đậm ở mỗi chỗ trống để hoàn thành bài tập.</span>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={isSubmitted && correctCount === totalChoices}
          className=" tahhBtnXanh"
        >
          {isSubmitted ? "Cập nhật kết quả" : "Nộp bài"} <span className="text-[10px] opacity-75 font-normal ml-1">(Ctrl+Enter)</span>
        </button>
      </div>

      {/* Teacher Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in duration-200">
            {/* Header */}
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-800">Cấu hình bài tập Tense Contrast</h3>
                <p className="text-xs text-slate-500 mt-1">Chỉnh sửa nội dung các đoạn chữ và ô chọn lựa.</p>
              </div>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Navigation tabs */}
            <div className="flex border-b border-slate-100 bg-slate-50/50 px-6">
              <button
                onClick={() => setActiveTab("form")}
                className={`py-3 px-4 font-bold text-xs border-b-2 transition ${
                  activeTab === "form"
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Giao diện chỉnh sửa nhanh
              </button>
              <button
                onClick={() => setActiveTab("json")}
                className={`py-3 px-4 font-bold text-xs border-b-2 transition ${
                  activeTab === "json"
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Cấu trúc JSON thô
              </button>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="mx-6 mt-4 p-3.5 bg-red-50 border border-red-100 text-red-800 rounded-2xl flex items-start gap-2.5 text-xs font-semibold">
                <AlertTriangle size={16} className="shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Content area */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {activeTab === "form" ? (
                <div className="space-y-6">
                  {/* Title / Instruction */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Tiêu đề bài tập</label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 text-xs font-medium"
                        placeholder="Dear Lisa"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                        Yêu cầu đề bài (Instruction - Hỗ trợ Markdown & xuống dòng)
                      </label>
                      <textarea
                        rows={3}
                        value={editInstruction}
                        onChange={(e) => setEditInstruction(e.target.value)}
                        className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 text-xs font-medium font-mono"
                        placeholder="Circle the correct word or phrase."
                      />
                    </div>
                  </div>

                  {/* Segments List */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Các mảnh văn bản & ô chọn (Segments)</h4>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={handleAddTextSegment}
                          className="flex items-center gap-1 text-slate-600 hover:text-slate-800 font-bold text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-xl border border-slate-200"
                        >
                          <Plus size={14} /> + Chữ thường
                        </button>
                        <button
                          onClick={handleAddChoiceSegment}
                          className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-bold text-xs bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl border border-indigo-200"
                        >
                          <Plus size={14} /> + Ô Chọn (2 Options)
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {editSegments.map((seg, sIdx) => {
                        const isText = seg.type === "text";
                        return (
                          <div
                            key={sIdx}
                            className={`p-4 border rounded-2xl relative flex flex-col md:flex-row items-start md:items-center gap-4 transition ${
                              isText ? "bg-slate-50 border-slate-200" : "bg-indigo-50/40 border-indigo-150"
                            }`}
                          >
                            <button
                              onClick={() => handleDeleteSegment(sIdx)}
                              className="absolute top-4 right-4 text-slate-400 hover:text-red-500 p-1 hover:bg-slate-200/40 rounded-lg transition"
                              title="Xóa phân đoạn"
                            >
                              <Trash2 size={16} />
                            </button>

                            <div className="shrink-0">
                              <span
                                className={`text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-wider ${
                                  isText ? "bg-slate-200 text-slate-600" : "bg-indigo-600 text-white"
                                }`}
                              >
                                {isText ? "Chữ (Text)" : "Ô Chọn (Choice)"}
                              </span>
                            </div>

                            {isText ? (
                              <div className="flex-1 w-full space-y-1">
                                <textarea
                                  value={seg.value || ""}
                                  rows={1}
                                  onChange={(e) => handleUpdateTextValue(sIdx, e.target.value)}
                                  className="w-full px-3 py-1.5 rounded-lg border border-slate-250 text-xs font-medium bg-white focus:outline-none focus:border-slate-400"
                                  placeholder="Nhập nội dung chữ..."
                                />
                              </div>
                            ) : (
                              <div className="flex-1 w-full space-y-3">
                                <div className="flex items-center gap-4">
                                  <div className="w-1/3 min-w-[150px] space-y-0.5">
                                    <label className="text-[10px] font-bold text-slate-500 uppercase">Group ID</label>
                                    <input
                                      type="text"
                                      value={seg.choiceGroupId || ""}
                                      onChange={(e) => {
                                        const updated = [...editSegments];
                                        updated[sIdx].choiceGroupId = e.target.value;
                                        setEditSegments(updated);
                                        setRawJson(JSON.stringify(updated, null, 2));
                                      }}
                                      className="w-full px-2 py-1 rounded border border-slate-200 text-xs bg-white font-mono"
                                    />
                                  </div>
                                  <div className="text-[10px] font-bold text-slate-500 uppercase pt-4">
                                    Các phương án lựa chọn:
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                  {seg.options?.map((opt, oIdx) => (
                                    <div key={opt.id} className="bg-white p-3 rounded-xl border border-slate-200 space-y-2 flex flex-col justify-between">
                                      <div className="flex items-center gap-2">
                                        <input
                                          type="radio"
                                          name={`correct_${sIdx}`}
                                          checked={opt.isCorrect}
                                          onChange={() => handleUpdateChoiceOption(sIdx, oIdx, "isCorrect", true)}
                                          className="text-indigo-600 focus:ring-indigo-500 h-3.5 w-3.5 cursor-pointer"
                                        />
                                        <input
                                          type="text"
                                          value={opt.text}
                                          onChange={(e) => handleUpdateChoiceOption(sIdx, oIdx, "text", e.target.value)}
                                          className="flex-1 px-1.5 py-0.5 border-b border-slate-200 hover:border-indigo-400 focus:border-indigo-500 text-xs font-semibold outline-none bg-transparent"
                                          placeholder={`Lựa chọn ${oIdx + 1}`}
                                        />
                                      </div>
                                      <div className="space-y-0.5">
                                        <label className="text-[9px] font-bold text-slate-400 uppercase">Giải thích</label>
                                        <input
                                          type="text"
                                          value={opt.explanation || ""}
                                          onChange={(e) => handleUpdateChoiceOption(sIdx, oIdx, "explanation", e.target.value)}
                                          className="w-full px-2 py-1 border border-slate-150 rounded text-[11px] font-medium focus:outline-none focus:border-indigo-500 bg-slate-50/50"
                                          placeholder="Giải thích tại sao chọn / không chọn..."
                                        />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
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
                          setEditSegments(parsed);
                        }
                      } catch (err) {}
                    }}
                    className="w-full h-full p-4 border border-slate-200 rounded-2xl font-mono text-xs focus:outline-none focus:border-indigo-500 bg-slate-900 text-slate-100"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Hãy kiểm tra kỹ cấu hình câu hỏi và các phương án trước khi lưu.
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
                  className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow transition disabled:opacity-50"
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
