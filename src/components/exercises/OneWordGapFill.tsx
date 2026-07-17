import { useState, useEffect } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2, HelpCircle } from "lucide-react";
import confetti from "canvas-confetti";
import { UserProfile, QuizSection, ParagraphSegment } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface OneWordGapFillProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>; // Maps gapId -> userValue
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

export default function OneWordGapFill({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: OneWordGapFillProps) {
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers || {});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);
  const [focusedGapId, setFocusedGapId] = useState<string | null>(null);

  // Teacher edit states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTitle, setEditTitle] = useState(quiz.title || "");
  const [editInstruction, setEditInstruction] = useState(quiz.instruction || "");
  const [editSegments, setEditSegments] = useState<ParagraphSegment[]>(quiz.paragraphSegments || []);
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
    setEditSegments(quiz.paragraphSegments || []);
    setRawJson(JSON.stringify(quiz.paragraphSegments || [], null, 2));
  }, [quiz]);

  // List of all gaps in the quiz
  const gaps = quiz.paragraphSegments?.filter((seg) => seg.type === "gap") || [];
  const totalGaps = gaps.length;

  // Calculate correct answers count
  let correctGapsCount = 0;
  gaps.forEach((gap) => {
    if (!gap.id) return;
    const userVal = (answers[gap.id] || "").trim().toLowerCase();
    
    // Check if correct (can be matched against gap.answer or gap.acceptedAnswers)
    const possibleAnswers: string[] = [];
    if (gap.answer) possibleAnswers.push(gap.answer.trim().toLowerCase());
    if (gap.acceptedAnswers) {
      gap.acceptedAnswers.forEach((ans) => {
        if (ans) possibleAnswers.push(ans.trim().toLowerCase());
      });
    }

    if (userVal && possibleAnswers.includes(userVal)) {
      correctGapsCount++;
    }
  });

  const handleInputChange = (gapId: string, val: string) => {
    if (isSubmitted) return;
    
    // Write one word: block spaces, keep only alphanumeric or punctuation but NO whitespace
    const cleanVal = val.replace(/\s/g, "");

    setAnswers((prev) => {
      const updated = { ...prev, [gapId]: cleanVal };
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

    if (correctGapsCount === totalGaps && totalGaps > 0) {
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
        await updateScoreAndLeaderboard(user.uid, correctGapsCount, totalGaps);

        const { recordActivityLog } = await import("../../utils/userUtils");
        await recordActivityLog(user.uid, "quiz", {
          courseId,
          lessonId,
          score: correctGapsCount,
          total: totalGaps,
          quizType: "one_word_gap_fill",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả One Word Gap Fill:", err);
      }
    }
  };

  // Teacher edit saving
  const handleSaveQuiz = async () => {
    if (!user || user.role !== "teacher") return;
    setIsSaving(true);
    setErrorMsg(null);

    let parsedSegments = editSegments;
    if (activeTab === "json") {
      try {
        const parsed = JSON.parse(rawJson);
        if (!Array.isArray(parsed)) {
          throw new Error("Dữ liệu JSON phải là một danh sách các phân đoạn.");
        }
        parsedSegments = parsed;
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
        paragraphSegments: parsedSegments,
      });

      setShowEditModal(false);
      onRefresh?.();
      alert("Cập nhật bài tập điền một từ thành công!");
    } catch (err: any) {
      setErrorMsg("Lỗi khi lưu: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  // Get index of a gap segment
  const getGapIndex = (gapId: string) => {
    return gaps.findIndex((g) => g.id === gapId) + 1;
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden transition-all duration-300">
      {/* Header */}
      <div className="px-6 py-4 bg-slate-50 border-b border-slate-150 flex justify-between items-center">
        <div>
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
            Cloze Test - Write one word in each gap
          </span>
          <h3 className="text-lg font-bold text-slate-800 mt-2">
            {quiz.title || "Holiday Blues"}
          </h3>
          <p className="text-xs text-slate-500 mt-1 italic">
            {quiz.instruction || "Điền MỘT TỪ vào mỗi gap để hoàn thành đoạn văn có nghĩa và đúng ngữ pháp."}
          </p>
        </div>

        {user?.role === "teacher" && (
          <button
            onClick={() => {
              setEditTitle(quiz.title || "");
              setEditInstruction(quiz.instruction || "");
              setEditSegments(quiz.paragraphSegments || []);
              setRawJson(JSON.stringify(quiz.paragraphSegments || [], null, 2));
              setShowEditModal(true);
            }}
            className="p-2 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer"
            title="Chỉnh sửa (Giáo viên)"
          >
            <Settings size={18} />
          </button>
        )}
      </div>

      {/* Main Paragraph Display Panel */}
      <div className="p-6 space-y-6">
        <div className="bg-slate-50/50 rounded-2xl p-6 md:p-8 border border-slate-200/60 leading-loose text-slate-800 text-base md:text-[17px] font-normal select-text">
          {quiz.paragraphSegments?.map((seg, idx) => {
            if (seg.type === "text") {
              return (
                <span key={idx} className="whitespace-pre-wrap">
                  {seg.value}
                </span>
              );
            }

            const gapId = seg.id || `gap_${idx}`;
            const userVal = answers[gapId] || "";
            const isGapFocused = focusedGapId === gapId;
            const gapNum = getGapIndex(gapId);

            // Correct/Incorrect calculation for this gap
            const possibleAnswers: string[] = [];
            if (seg.answer) possibleAnswers.push(seg.answer.trim().toLowerCase());
            if (seg.acceptedAnswers) {
              seg.acceptedAnswers.forEach((ans) => {
                if (ans) possibleAnswers.push(ans.trim().toLowerCase());
              });
            }

            const isGapCorrect =
              isSubmitted &&
              userVal &&
              possibleAnswers.includes(userVal.trim().toLowerCase());

            // Styling state classes
            let inputClass = "bg-white border-slate-200 hover:border-slate-300 text-slate-800 focus:border-indigo-500 focus:ring-indigo-500";
            if (isSubmitted) {
              if (isGapCorrect) {
                inputClass = "bg-emerald-50 border-emerald-300 text-emerald-800 font-bold focus:ring-0 cursor-default";
              } else {
                inputClass = "bg-rose-50 border-rose-300 text-rose-800 font-bold line-through focus:ring-0 cursor-default";
              }
            } else if (isGapFocused) {
              inputClass = "bg-indigo-50/30 border-indigo-500 ring-2 ring-indigo-100 text-indigo-900 font-bold shadow-sm";
            } else if (userVal) {
              inputClass = "bg-slate-50 border-slate-300 text-slate-900 font-bold";
            }

            return (
              <span key={idx} className="inline-block mx-1 relative align-baseline select-none">
                {/* Micro gap number above input */}
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[10px] font-extrabold text-slate-400 font-mono">
                  ({gapNum})
                </span>
                <input
                  type="text"
                  placeholder="..."
                  disabled={isSubmitted}
                  value={userVal}
                  onChange={(e) => handleInputChange(gapId, e.target.value)}
                  onFocus={() => setFocusedGapId(gapId)}
                  onBlur={() => setFocusedGapId(null)}
                  className={`w-28 text-center px-2 py-0.5 font-semibold rounded-lg border focus:outline-none focus:ring-2 transition-all duration-200 inline-block align-middle text-sm ${inputClass}`}
                />
                {/* Floating check/x indicators after submit */}
                {isSubmitted && (
                  <span className="absolute -top-4 -right-1 bg-white rounded-full p-0.5 border shadow-sm flex items-center justify-center z-10">
                    {isGapCorrect ? (
                      <Check size={10} className="text-emerald-600 stroke-[3]" />
                    ) : (
                      <X size={10} className="text-rose-600 stroke-[3]" />
                    )}
                  </span>
                )}
              </span>
            );
          })}
        </div>

        {/* Informational Help Box */}
        {!isSubmitted && Object.keys(answers).length === 0 && (
          <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-150 rounded-xl p-3.5 text-xs text-indigo-700">
            <HelpCircle size={16} className="shrink-0" />
            <span>Điền đúng 1 từ duy nhất vào mỗi chỗ trống được đánh số. Bấm phím **Space** sẽ không tạo khoảng trắng vì mỗi gap chỉ nhận một từ duy nhất.</span>
          </div>
        )}

        {/* Explanations & Correct answers list on submission */}
        {isSubmitted && showAnswers && (
          <div className="space-y-3 bg-slate-50 border border-slate-200 rounded-2xl p-5">
            <h4 className="text-sm font-bold text-slate-700 border-b border-slate-200 pb-2 flex items-center gap-2">
              <span>💡</span> Giải thích & Đáp án chi tiết:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {gaps.map((gap, idx) => {
                if (!gap.id) return null;
                const userVal = answers[gap.id] || "";
                
                const possibleAnswers: string[] = [];
                if (gap.answer) possibleAnswers.push(gap.answer);
                if (gap.acceptedAnswers) {
                  gap.acceptedAnswers.forEach((ans) => {
                    if (ans) possibleAnswers.push(ans);
                  });
                }

                const isCorrect = possibleAnswers.map(x => x.toLowerCase()).includes(userVal.trim().toLowerCase());
                const correctAnswerDisplay = possibleAnswers.join(" / ");

                return (
                  <div
                    key={gap.id}
                    className={`p-3 border rounded-xl space-y-1.5 text-xs ${
                      isCorrect
                        ? "bg-emerald-50/60 border-emerald-100 text-emerald-800"
                        : "bg-rose-50/50 border-rose-100 text-rose-800"
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold">
                      <div className="flex items-center gap-1.5">
                        {isCorrect ? (
                          <Check size={14} className="text-emerald-600" />
                        ) : (
                          <X size={14} className="text-rose-600" />
                        )}
                        <span>Chỗ trống ({idx + 1}):</span>
                      </div>
                      <span className="bg-white px-2 py-0.5 rounded border font-mono text-[10px]">
                        {correctAnswerDisplay}
                      </span>
                    </div>

                    {!isCorrect && (
                      <p className="text-[10px] text-rose-700">
                        Bạn nhập: <span className="font-mono italic font-bold">"{userVal || "(bỏ trống)"}"</span>
                      </p>
                    )}

                    {gap.explanation && (
                      <p className="text-[10px] text-slate-500 italic leading-relaxed pt-1 border-t border-slate-100">
                        Giải thích: {gap.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Control Action Footer */}
      <div className="px-6 py-4 bg-slate-50 border-t border-slate-150 flex justify-between items-center gap-4 flex-wrap">
        <div>
          {isSubmitted && (
            <p className="text-sm font-semibold text-slate-700">
              Kết quả:{" "}
              <span className="text-emerald-600 font-bold">{correctGapsCount}</span>
              {" / "}
              <span className="text-slate-500 font-bold">{totalGaps}</span> chính xác.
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
                {showAnswers ? "Ẩn đáp án" : "Hiện đáp án"}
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
                Cấu hình Bài tập One Word Gap Fill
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
                  setRawJson(JSON.stringify(editSegments, null, 2));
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
                        Tiêu đề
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

                  {/* List of Segments */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                        Danh sách các phân đoạn đoạn văn (Paragraph Segments)
                      </h4>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            const newText: ParagraphSegment = {
                              type: "text",
                              value: " ",
                            };
                            setEditSegments([...editSegments, newText]);
                          }}
                          className="flex items-center gap-1 text-[11px] font-bold text-slate-600 hover:text-slate-800 transition cursor-pointer"
                        >
                          <Plus size={12} /> Thêm Text
                        </button>
                        <button
                          onClick={() => {
                            const gapId = `gap_${Date.now()}`;
                            const newGap: ParagraphSegment = {
                              type: "gap",
                              id: gapId,
                              answer: "correct_word",
                              acceptedAnswers: ["correct_word"],
                            };
                            setEditSegments([...editSegments, newGap]);
                          }}
                          className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 hover:text-indigo-800 transition cursor-pointer"
                        >
                          <Plus size={12} /> Thêm Chỗ trống (Gap)
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-1">
                      {editSegments.map((seg, idx) => (
                        <div
                          key={idx}
                          className={`border rounded-xl p-3 space-y-2 relative group flex flex-col md:flex-row gap-3 items-start justify-between ${
                            seg.type === "gap"
                              ? "bg-indigo-50/40 border-indigo-100"
                              : "bg-slate-50/60 border-slate-100"
                          }`}
                        >
                          <button
                            onClick={() => {
                              setEditSegments(editSegments.filter((_, i) => i !== idx));
                            }}
                            className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-500 cursor-pointer transition opacity-0 group-hover:opacity-100"
                            title="Xóa phân đoạn này"
                          >
                            <Trash2 size={14} />
                          </button>

                          <div className="flex-1 w-full space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white border border-slate-200">
                                Segment {idx + 1}: {seg.type.toUpperCase()}
                              </span>
                            </div>

                            {seg.type === "text" ? (
                              <div>
                                <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                  Nội dung text
                                </label>
                                <textarea
                                  value={seg.value || ""}
                                  rows={2}
                                  onChange={(e) => {
                                    const updated = [...editSegments];
                                    updated[idx] = { ...updated[idx], value: e.target.value };
                                    setEditSegments(updated);
                                  }}
                                  className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg p-2 text-xs text-slate-800 outline-none resize-none"
                                />
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                  <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                    Mã Gap ID
                                  </label>
                                  <input
                                    type="text"
                                    value={seg.id || ""}
                                    onChange={(e) => {
                                      const updated = [...editSegments];
                                      updated[idx] = { ...updated[idx], id: e.target.value };
                                      setEditSegments(updated);
                                    }}
                                    className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2 py-1 text-xs outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                    Đáp án đúng (ngăn cách bằng dấu phẩy)
                                  </label>
                                  <input
                                    type="text"
                                    value={seg.acceptedAnswers?.join(", ") || seg.answer || ""}
                                    onChange={(e) => {
                                      const parts = e.target.value.split(",").map((p) => p.trim());
                                      const updated = [...editSegments];
                                      updated[idx] = {
                                        ...updated[idx],
                                        answer: parts[0] || "",
                                        acceptedAnswers: parts,
                                      };
                                      setEditSegments(updated);
                                    }}
                                    className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2 py-1 text-xs outline-none"
                                    placeholder="correct_word, alternative_word"
                                  />
                                </div>
                                <div className="md:col-span-2">
                                  <label className="block text-[10px] font-bold text-slate-400 mb-0.5">
                                    Giải thích đáp án
                                  </label>
                                  <input
                                    type="text"
                                    value={seg.explanation || ""}
                                    onChange={(e) => {
                                      const updated = [...editSegments];
                                      updated[idx] = { ...updated[idx], explanation: e.target.value };
                                      setEditSegments(updated);
                                    }}
                                    className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2 py-1 text-xs outline-none"
                                    placeholder="Giải thích vì sao từ này chính xác..."
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-500">
                    Cấu trúc mảng paragraphSegments JSON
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
                Mỗi phân đoạn có thể là một đoạn text hoặc là 1 chỗ trống (Gap) duy nhất.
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
