import { useState, useEffect } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2 } from "lucide-react";
import confetti from "canvas-confetti";
import { UserProfile, QuizSection } from "../../types";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface WordFormationCapitalsExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>;
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

export default function WordFormationCapitalsExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: WordFormationCapitalsExerciseProps) {
  // answers state maps gapId -> student answer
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

  // Collect all gaps from all questions
  const allGaps = quiz.questions?.reduce((acc: any[], q: any) => {
    if (q.gaps && Array.isArray(q.gaps)) {
      return [...acc, ...q.gaps];
    }
    return acc;
  }, []) || [];

  const totalGaps = allGaps.length;

  // Determine correct count
  const getCorrectCount = () => {
    let count = 0;
    allGaps.forEach((gap) => {
      const studentAns = (answers[gap.gapId] || "").trim().toLowerCase();
      const correctAns = (gap.answer || "").trim().toLowerCase();
      if (studentAns === correctAns && correctAns !== "") {
        count++;
      }
    });
    return count;
  };

  const correctCount = getCorrectCount();

  const handleInputChange = (gapId: string, val: string) => {
    if (isSubmitted) return;
    const updated = {
      ...answers,
      [gapId]: val,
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

    // Play confetti if perfectly correct
    if (correctCount === totalGaps && totalGaps > 0) {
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
        await updateScoreAndLeaderboard(user.uid, correctCount, totalGaps);

        // Log exercise activity log
        const { recordActivityLog } = await import("../../utils/userUtils");
        await recordActivityLog(user.uid, "quiz", {
          courseId,
          lessonId,
          score: correctCount,
          total: totalGaps,
          quizType: "word_formation_capitals",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả bài tập Word Formation:", err);
      }
    }
  };

  const handleReset = () => {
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

  const handleUpdateGapField = (qIdx: number, gapIdx: number, field: string, value: any) => {
    const updated = [...editQuestions];
    if (!updated[qIdx].gaps) {
      updated[qIdx].gaps = [];
    }
    updated[qIdx].gaps[gapIdx][field] = value;
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleAddGap = (qIdx: number) => {
    const updated = [...editQuestions];
    if (!updated[qIdx].gaps) {
      updated[qIdx].gaps = [];
    }
    const gapNum = updated[qIdx].gaps.length + 1;
    updated[qIdx].gaps.push({
      gapId: `${updated[qIdx].id}_g${gapNum}`,
      answer: "",
      baseWord: "",
      explanation: "",
    });
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleDeleteGap = (qIdx: number, gapIdx: number) => {
    const updated = [...editQuestions];
    if (updated[qIdx].gaps) {
      updated[qIdx].gaps.splice(gapIdx, 1);
    }
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleAddQuestion = () => {
    const newQ = {
      id: `q_${Date.now()}`,
      number: editQuestions.length + 1,
      textBeforeGap: "It is an ",
      textAfterGap: " experience.",
      gaps: [
        {
          gapId: `q_${Date.now()}_g1`,
          answer: "unforgettable",
          baseWord: "FORGET",
          explanation: "",
        }
      ]
    };
    const updated = [...editQuestions, newQ];
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleDeleteQuestion = (qIdx: number) => {
    const updated = [...editQuestions];
    updated.splice(qIdx, 1);
    // Re-index number
    updated.forEach((q, idx) => {
      q.number = idx + 1;
    });
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleSaveStructure = async () => {
    if (!courseId || !lessonId) return;
    setIsSaving(true);
    setErrorMsg(null);

    try {
      let finalQuestions = editQuestions;
      if (activeTab === "json") {
        try {
          finalQuestions = JSON.parse(rawJson);
        } catch (err: any) {
          throw new Error("Dữ liệu JSON không hợp lệ: " + err.message);
        }
      }

      // Check structure
      if (!Array.isArray(finalQuestions)) {
        throw new Error("Câu hỏi phải là một mảng.");
      }

      const docRef = doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections/${quiz.id}`);
      await setDoc(
        docRef,
        {
          instruction: editInstruction,
          questions: finalQuestions,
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

  return (
    <div id={`word-formation-capitals-${quiz.id}`} className="bg-white ">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-1 border-b border-slate-100">
        <div>
          {quiz.instruction && (
            <p className="text-xs text-slate-500 font-medium mt-1 italic">{quiz.instruction}</p>
          )}
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          {user?.role === "teacher" && (
            <button
              onClick={() => {
                setEditInstruction(quiz.instruction || "");
                setEditQuestions(quiz.questions || []);
                setRawJson(JSON.stringify(quiz.questions || [], null, 2));
                setShowEditModal(true);
              }}
              className="text-slate-500 hover:text-indigo-600 hover:bg-slate-50 rounded-xl border border-slate-200 transition"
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

      {/* Main Exercise Content - Each line is a row styled like a paragraph or lists of lines */}
      <div className="space-y-1 font-sans text-sm md:text-base leading-loose text-slate-700">
        {quiz.questions?.map((q: any, qIdx: number) => {
          // Inside each question, we might have multiple gaps, e.g. gaps[0], gaps[1]...
          // We render the line inline-flex or wrap nicely.
          const hasExplanations = q.gaps?.some((gap: any) => gap.explanation || gap.explain || gap.explaination);

          return (
            <div key={q.id || qIdx} >
              <div 
                className="flex flex-col lg:flex-row lg:items-center justify-between   transition"
              >
                {/* Question text with inline gaps */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 flex-1">
                  {/* Line or Question number */}
                  {q.number && (
                    <span className="inline-flex items-center justify-center w-6 h-6 bg-slate-800 text-[#00D2FF] text-xs font-bold rounded-full mr-1 shrink-0">
                      {q.number}
                    </span>
                  )}

                  {/* Part 1: textBeforeGap */}
                  {q.textBeforeGap && <span className="text-slate-700 font-medium">{q.textBeforeGap}</span>}

                  {/* Render gaps & between-texts */}
                  {q.gaps?.map((gap: any, gapIdx: number) => {
                    const studentVal = answers[gap.gapId] || "";
                    const correctVal = (gap.answer || "").trim();
                    const isGapCorrect = studentVal.trim().toLowerCase() === correctVal.trim().toLowerCase();
                    
                    // Style based on state
                    let inputStyle = " focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 bg-white ";
                    let iconElement = null;

                    if (isSubmitted) {
                      if (isGapCorrect) {
                        inputStyle = "border-emerald-300 bg-emerald-50/60 text-emerald-800 focus:border-emerald-400 font-semibold";
                        iconElement = <Check size={14} className="text-emerald-600" />;
                      } else {
                        inputStyle = "border-rose-300 bg-rose-50/60 text-rose-800 focus:border-rose-400 font-semibold";
                        iconElement = <X size={14} className="text-rose-600" />;
                      }
                    } else if (studentVal.trim() !== "") {
                      inputStyle = "border-indigo-300 bg-indigo-50/20 text-indigo-900 focus:border-indigo-400";
                    }

                    // Determine input gap index/label
                    // If there is only 1 question, we might show gapIdx + 1. Or if we want global gap count...
                    // Let's just render the gap index cleanly.
                    const gapLabelNumber = gap.number || (qIdx * 2 + gapIdx + 1);

                    return (
                      <span key={gap.gapId || gapIdx} className="inline-flex items-center gap-0.5 relative">
                        <span className="text-xs font-bold text-slate-400 select-none">({gapLabelNumber})</span>
                        <div className="relative inline-block">
                          <input
                            type="text"
                            value={studentVal}
                            onChange={(e) => handleInputChange(gap.gapId, e.target.value)}
                            disabled={isSubmitted}
                            placeholder="..."
                            className={`px-3 py-0.5 text-center rounded-xl font-medium text-sm border shadow-sm transition outline-none w-36 max-w-full ${inputStyle}`}
                          />
                          {iconElement && (
                            <span className="absolute -top-2 -right-2 bg-white rounded-full p-0.5 shadow-sm border border-slate-100">
                              {iconElement}
                            </span>
                          )}
                        </div>

                        {/* If submitted & incorrect, or showAnswers is enabled, render correction below or inline */}
                        {((isSubmitted && !isGapCorrect) || showAnswers) && (
                          <span className="ml-1 px-2.5 py-1 bg-emerald-100 text-emerald-800 font-bold text-xs rounded-lg shadow-sm border border-emerald-200 animate-fade-in animate-duration-200">
                            {correctVal}
                          </span>
                        )}

                        {/* Render text between gap and next gap, if exists */}
                        {gapIdx === 0 && q.textAfterGap && (
                          <span className="text-slate-700 font-medium">{q.textAfterGap}</span>
                        )}
                        {gapIdx === 1 && q.textAfterGap2 && (
                          <span className="text-slate-700 font-medium">{q.textAfterGap2}</span>
                        )}
                      </span>
                    );
                  })}

                  {/* If gaps count is less than 1 (fallback) and we have textAfterGap */}
                  {(!q.gaps || q.gaps.length === 0) && q.textAfterGap && (
                    <span className="text-slate-700 font-medium">{q.textAfterGap}</span>
                  )}
                </div>

                {/* Base Word Badge(s) at the end of the line */}
                <div className="flex items-center gap-2 shrink-0 self-end lg:self-center">
                  {q.gaps?.map((gap: any, gapIdx: number) => {
                    if (!gap.baseWord) return null;
                    return (
                      <span 
                        key={gapIdx}
                        className="bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-black text-xs px-3 py-1 rounded-lg uppercase tracking-wider select-none transition"
                        title={`Base word for gap (${gap.number || (qIdx * 2 + gapIdx + 1)})`}
                      >
                        {gap.baseWord}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Explanations List for each gap in this question */}
              {isSubmitted && hasExplanations && (
                <div className="bg-amber-50/60 border border-amber-100 rounded-2xl p-0.5 pl-4 space-y-1.5 text-xs text-amber-900 animate-fade-in animate-duration-300">
                  <div className="font-bold text-amber-850 flex items-center gap-1 mb-1 select-none">
                    <span>💡</span> Giải thích đáp án:
                  </div>
                  {q.gaps.map((gap: any, gapIdx: number) => {
                    const gapExpl = gap.explanation || gap.explain || gap.explaination;
                    if (!gapExpl) return null;
                    const gapLabelNumber = gap.number || (qIdx * 2 + gapIdx + 1);
                    return (
                      <div key={gapIdx} className="flex items-start gap-1.5 pl-1 leading-relaxed">
                        <span className="font-extrabold text-amber-800 shrink-0 select-none">
                          ({gapLabelNumber}) {gap.baseWord ? `${gap.baseWord} ➔ ${gap.answer}` : `Chỗ trống ${gapLabelNumber}`}:
                        </span>
                        <span className="font-medium text-amber-950/80">{gapExpl}</span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Action Submit */}
      {isSubmitted ? "" :<div className="pt-1 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-1">
          <div className="text-xs text-slate-500 font-medium">
          </div>

          <button
            onClick={handleSubmit}
            disabled={isSubmitted && correctCount === totalGaps}
            className="tahh-button-xanh"
          >
            {isSubmitted ? "Cập nhật kết quả" : "Nộp bài"}
          </button>
        </div>
      }

      {/* Teacher Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-in fade-in duration-200">
            {/* Header */}
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-800">Cấu hình bài tập Word Formation</h3>
                <p className="text-xs text-slate-500 mt-1">Chỉnh sửa nội dung câu hỏi và đáp án chính xác.</p>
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
            <div className="p-6 overflow-y-auto flex-1 space-y-1">
              {activeTab === "form" ? (
                <div className="space-y-1">
                  {/* Title / Instruction */}
                  <div className="space-y-0.5">
                    <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">Yêu cầu đề bài (Instruction)</label>
                    <input
                      type="text"
                      value={editInstruction}
                      onChange={(e) => setEditInstruction(e.target.value)}
                      className="w-full px-4 py-0 .5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 text-xs font-medium"
                      placeholder="Use the word given in capitals..."
                    />
                  </div>

                  {/* Questions List */}
                  <div className="space-y-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Danh sách dòng văn bản / câu hỏi</h4>
                      <button
                        onClick={handleAddQuestion}
                        className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-bold text-xs bg-indigo-50 hover:bg-indigo-100 px-3 py-0.5 rounded-xl border border-indigo-200"
                      >
                        <Plus size={14} /> Thêm dòng mới
                      </button>
                    </div>

                    <div className="space-y-6">
                      {editQuestions.map((q, qIdx) => (
                        <div key={q.id || qIdx} className="p-5 bg-slate-50 border border-slate-200 rounded-2xl relative space-y-4">
                          <button
                            onClick={() => handleDeleteQuestion(qIdx)}
                            className="absolute top-4 right-4 text-slate-400 hover:text-red-500 p-1.5 hover:bg-slate-200/50 rounded-lg transition"
                            title="Xóa dòng"
                          >
                            <Trash2 size={16} />
                          </button>

                          <div className="text-xs font-bold text-slate-400">Dòng #{qIdx + 1} (Số thứ tự: {q.number || (qIdx + 1)})</div>

                          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-600">Trước ô trống 1</label>
                              <input
                                type="text"
                                value={q.textBeforeGap || ""}
                                onChange={(e) => handleUpdateField(qIdx, "textBeforeGap", e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-medium"
                                placeholder="It’s not always easy being a"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-600 font-mono">Giữa ô trống 1 và 2 (textAfterGap)</label>
                              <input
                                type="text"
                                value={q.textAfterGap || ""}
                                onChange={(e) => handleUpdateField(qIdx, "textAfterGap", e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-medium"
                                placeholder=". You spend half your time making"
                              />
                            </div>

                            <div className="space-y-1">
                              <label className="text-xs font-bold text-slate-600">Sau ô trống 2 (textAfterGap2)</label>
                              <input
                                type="text"
                                value={q.textAfterGap2 || ""}
                                onChange={(e) => handleUpdateField(qIdx, "textAfterGap2", e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs bg-white font-medium"
                                placeholder="."
                              />
                            </div>
                          </div>

                          {/* Gaps sub-editor */}
                          <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-150">
                            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                              <span className="text-xs font-extrabold text-slate-700">Các ô trống (Gaps)</span>
                              <button
                                onClick={() => handleAddGap(qIdx)}
                                className="flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-bold text-[11px] bg-indigo-50 px-2 py-1 rounded-lg"
                              >
                                <Plus size={12} /> Thêm ô trống
                              </button>
                            </div>

                            {(!q.gaps || q.gaps.length === 0) ? (
                              <p className="text-xs text-slate-400 italic">Chưa cấu hình ô trống nào cho dòng này.</p>
                            ) : (
                              <div className="space-y-3">
                                {q.gaps.map((gap: any, gapIdx: number) => (
                                  <div key={gapIdx} className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 relative space-y-3">
                                    <button
                                      onClick={() => handleDeleteGap(qIdx, gapIdx)}
                                      className="absolute top-2.5 right-2.5 text-slate-400 hover:text-red-500 p-1 rounded hover:bg-slate-200/50 transition"
                                      title="Xóa ô trống"
                                    >
                                      <Trash2 size={14} />
                                    </button>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pr-6">
                                      <div className="space-y-0.5">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase">Gap ID</label>
                                        <input
                                          type="text"
                                          value={gap.gapId || ""}
                                          onChange={(e) => handleUpdateGapField(qIdx, gapIdx, "gapId", e.target.value)}
                                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white font-mono"
                                          placeholder="gap_id_1"
                                        />
                                      </div>
                                      <div className="space-y-0.5">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase">Từ Gốc (Base Word)</label>
                                        <input
                                          type="text"
                                          value={gap.baseWord || ""}
                                          onChange={(e) => handleUpdateGapField(qIdx, gapIdx, "baseWord", e.target.value)}
                                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white uppercase font-bold"
                                          placeholder="TOUR"
                                        />
                                      </div>
                                      <div className="space-y-0.5">
                                        <label className="text-[10px] font-bold text-slate-500 uppercase">Đáp án đúng</label>
                                        <input
                                          type="text"
                                          value={gap.answer || ""}
                                          onChange={(e) => handleUpdateGapField(qIdx, gapIdx, "answer", e.target.value)}
                                          className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white font-semibold"
                                          placeholder="tourist"
                                        />
                                      </div>
                                    </div>

                                    {/* Explanation for this gap */}
                                    <div className="space-y-0.5">
                                      <label className="text-[10px] font-bold text-slate-500 uppercase">Giải thích (Explanation)</label>
                                      <input
                                        type="text"
                                        value={gap.explanation || gap.explain || gap.explaination || ""}
                                        onChange={(e) => handleUpdateGapField(qIdx, gapIdx, "explanation", e.target.value)}
                                        className="w-full px-2.5 py-1.5 rounded border border-slate-200 text-xs bg-white font-medium"
                                        placeholder="Giải thích tại sao lại biến đổi từ này thành dạng trên..."
                                      />
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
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
                          setEditQuestions(parsed);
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
