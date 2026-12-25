import { useState, useEffect, useRef } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2, HelpCircle } from "lucide-react";
import InstructionMarkdown from "./InstructionMarkdown";
import { useExerciseKeyboardShortcut } from "./useExerciseKeyboardShortcut";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { UserProfile, QuizSection, QuizQuestion } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { isTeacherRole } from "../../utils/roles";

export interface SentenceMatchExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>; // Maps leftQuestionId -> rightQuestionId
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
}

interface ShuffledEnding {
  id: string; // The original question ID
  text: string;
}

interface ConnectionLine {
  leftId: string;
  rightId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  isCorrect?: boolean;
  isWrong?: boolean;
}

export default function SentenceMatchExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
}: SentenceMatchExerciseProps) {
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers || {});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  // Selection states for connecting
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [selectedRightId, setSelectedRightId] = useState<string | null>(null);

  // Shuffled right endings
  const [shuffledEndings, setShuffledEndings] = useState<ShuffledEnding[]>([]);

  // SVG lines tracking state
  const containerRef = useRef<HTMLDivElement>(null);
  const [connectionLines, setConnectionLines] = useState<ConnectionLine[]>([]);

  // Teacher edit states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editTitle, setEditTitle] = useState(quiz.title || "");
  const [editInstruction, setEditInstruction] = useState(quiz.instruction || "");
  const [editQuestions, setEditQuestions] = useState<QuizQuestion[]>(quiz.questions || []);
  const [rawJson, setRawJson] = useState("");
  const [activeTab, setActiveTab] = useState<"form" | "json">("form");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Shuffle right endings on mount or quiz change
  useEffect(() => {
    if (quiz.questions && quiz.questions.length > 0) {
      const endings: ShuffledEnding[] = quiz.questions.map((q) => ({
        id: q.id,
        text: q.right || "",
      }));
      
      // Fisher-Yates shuffle
      const shuffled = [...endings];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      setShuffledEndings(shuffled);
    }
  }, [quiz]);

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
  const totalPairs = quiz.questions?.length || 0;
  let correctPairsCount = 0;
  if (quiz.questions) {
    quiz.questions.forEach((q) => {
      if (answers[q.id] === q.id) {
        correctPairsCount++;
      }
    });
  }

  // Recalculate SVG lines
  const updateLines = () => {
    if (!containerRef.current) return;
    const containerRect = containerRef.current.getBoundingClientRect();
    const lines: ConnectionLine[] = [];

    Object.entries(answers).forEach(([leftId, rightId]) => {
      const leftDot = document.getElementById(`dot-left-${leftId}`);
      const rightDot = document.getElementById(`dot-right-${rightId}`);

      if (leftDot && rightDot) {
        const leftRect = leftDot.getBoundingClientRect();
        const rightRect = rightDot.getBoundingClientRect();

        const x1 = leftRect.left + leftRect.width / 2 - containerRect.left;
        const y1 = leftRect.top + leftRect.height / 2 - containerRect.top;
        const x2 = rightRect.left + rightRect.width / 2 - containerRect.left;
        const y2 = rightRect.top + rightRect.height / 2 - containerRect.top;

        let isCorrect: boolean | undefined = undefined;
        let isWrong: boolean | undefined = undefined;

        if (isSubmitted) {
          if (leftId === rightId) {
            isCorrect = true;
          } else {
            isWrong = true;
          }
        }

        lines.push({
          leftId,
          rightId,
          x1,
          y1,
          x2,
          y2,
          isCorrect,
          isWrong,
        });
      }
    });

    setConnectionLines(lines);
  };

  // Recalculate lines on interaction or screen change
  useEffect(() => {
    // Small timeout to allow DOM layout to settle
    const timer = setTimeout(() => {
      updateLines();
    }, 50);

    window.addEventListener("resize", updateLines);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", updateLines);
    };
  }, [answers, isSubmitted, shuffledEndings]);

  // Handle connection click
  const handleLeftClick = (leftId: string) => {
    if (isSubmitted) return;

    // If already has match, allow clearing it or replacing it
    if (selectedRightId) {
      // Connect them!
      const updated = { ...answers };
      // Enforce: each right side is used once
      Object.keys(updated).forEach((k) => {
        if (updated[k] === selectedRightId) {
          delete updated[k];
        }
      });
      updated[leftId] = selectedRightId;
      setAnswers(updated);
      onAnswersChange?.(quiz.id, updated);
      setSelectedLeftId(null);
      setSelectedRightId(null);
    } else {
      setSelectedLeftId(selectedLeftId === leftId ? null : leftId);
    }
  };

  const handleRightClick = (rightId: string) => {
    if (isSubmitted) return;

    if (selectedLeftId) {
      // Connect them!
      const updated = { ...answers };
      // Enforce: each right side is used once
      Object.keys(updated).forEach((k) => {
        if (updated[k] === rightId) {
          delete updated[k];
        }
      });
      updated[selectedLeftId] = rightId;
      setAnswers(updated);
      onAnswersChange?.(quiz.id, updated);
      setSelectedLeftId(null);
      setSelectedRightId(null);
    } else {
      setSelectedRightId(selectedRightId === rightId ? null : rightId);
    }
  };

  // Clear single match
  const handleClearMatch = (leftId: string) => {
    if (isSubmitted) return;
    const updated = { ...answers };
    delete updated[leftId];
    setAnswers(updated);
    onAnswersChange?.(quiz.id, updated);
  };

  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
    setShowAnswers(false);
    setSelectedLeftId(null);
    setSelectedRightId(null);
    onAnswersChange?.(quiz.id, {});
  };

  const handleSubmit = async () => {
    if (!user && onRequireAuth) {
      onRequireAuth();
      return;
    }

    setIsSubmitted(true);
    setSelectedLeftId(null);
    setSelectedRightId(null);

    const scorePercent = totalPairs > 0 ? Math.round((correctPairsCount / totalPairs) * 100) : 0;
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
        await updateScoreAndLeaderboard(user.uid, correctPairsCount, totalPairs);

        const { recordActivityLog } = await import("../../utils/userUtils");
        await recordActivityLog(user.uid, "quiz", {
          courseId,
          lessonId,
          score: correctPairsCount,
          total: totalPairs,
          quizType: "sentence_matching",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả ghép câu:", err);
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
      alert("Cập nhật bài tập ghép câu thành công!");
    } catch (err: any) {
      setErrorMsg("Lỗi khi lưu: " + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  useExerciseKeyboardShortcut({
    containerRef,
    onSubmit: handleSubmit,
    onReset: handleReset,
    isSubmitted,
  });

  return (
    <div data-exercise-container="true" className="bg-[#0D131F] border border-slate-800/80 rounded-2xl shadow-xl overflow-hidden transition-all duration-300">
      {/* Header */}
      <div className="px-6 py-4 bg-[#141C2E] border-b border-slate-800 flex justify-between items-start gap-2">
        <InstructionMarkdown
          instruction={quiz.instruction}
          defaultText="Click vế trái rồi click vế phải tương ứng để chọn thành câu"
          isDark={true}
        />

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

      {/* Main Connection Panel */}
      <div className="p-6 relative">
        <div ref={containerRef} className="relative grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-6">
          
          {/* SVG layer for drawing connections */}
          <svg className="hidden md:block absolute inset-0 pointer-events-none w-full h-full z-10 overflow-visible">
            {connectionLines.map((line, idx) => {
              let strokeColor = "#3B82F6"; // blue
              if (line.isCorrect) strokeColor = "#10B981"; // green
              if (line.isWrong) strokeColor = "#EF4444"; // red

              // Curved Bezier curve path
              const dx = Math.abs(line.x2 - line.x1);
              const controlDist = Math.min(dx * 0.5, 120);
              const pathD = `M ${line.x1} ${line.y1} C ${line.x1 + controlDist} ${line.y1}, ${line.x2 - controlDist} ${line.y2}, ${line.x2} ${line.y2}`;

              return (
                <g key={idx}>
                  <path
                    d={pathD}
                    stroke={strokeColor}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    fill="none"
                    className="opacity-90 animate-dash"
                  />
                  {/* Outer shadow glow line */}
                  <path
                    d={pathD}
                    stroke={strokeColor}
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                    className="opacity-15 blur-[2px]"
                  />
                </g>
              );
            })}
          </svg>

          {/* LEFT COLUMN: Sentence Starters */}
          <div className="space-y-4 z-20">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
              Sentence Starters
            </h4>
            <div className="space-y-3">
              {quiz.questions?.map((q, index) => {
                const isSelected = selectedLeftId === q.id;
                const matchRightId = answers[q.id];
                const hasMatch = !!matchRightId;

                // Color themes
                let cardClass = "border-slate-800 bg-[#111827]/60 hover:border-slate-700 text-slate-200";
                if (isSelected) {
                  cardClass = "border-blue-500 bg-blue-500/10 text-blue-200 shadow-[0_0_12px_rgba(59,130,246,0.2)]";
                } else if (hasMatch) {
                  if (isSubmitted) {
                    if (q.id === matchRightId) {
                      cardClass = "border-emerald-500 bg-emerald-500/10 text-emerald-200";
                    } else {
                      cardClass = "border-red-500 bg-red-500/10 text-red-200";
                    }
                  } else {
                    cardClass = "border-slate-700 bg-slate-800/40 text-slate-300";
                  }
                }

                return (
                  <div
                    key={q.id}
                    className={`flex items-center justify-between border rounded-xl p-3.5 transition-all duration-200 select-none relative ${cardClass}`}
                  >
                    <div
                      onClick={() => handleLeftClick(q.id)}
                      className="flex-1 flex items-center gap-3 cursor-pointer pr-4"
                    >
                      <span className="text-xs font-mono font-bold text-slate-500 bg-slate-900/60 px-2 py-0.5 rounded-md">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium leading-relaxed">{q.left}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Badge matching letter shown as indicator */}
                      {hasMatch && (
                        <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-700 text-[11px] font-mono font-bold px-2.5 py-1 rounded-lg">
                          <span className="text-slate-400">matched</span>
                          <span className="text-blue-400">
                            {String.fromCharCode(
                              65 +
                                shuffledEndings.findIndex(
                                  (se) => se.id === matchRightId
                                )
                            )}
                          </span>
                          {!isSubmitted && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleClearMatch(q.id);
                              }}
                              className="text-slate-500 hover:text-red-400 cursor-pointer ml-1"
                              title="Hủy ghép"
                            >
                              <X size={12} />
                            </button>
                          )}
                        </div>
                      )}

                      {/* Connection Dot anchor */}
                      <div
                        id={`dot-left-${q.id}`}
                        className={`hidden md:block w-3 h-3 rounded-full border-2 transition-all duration-200 ${
                          isSelected
                            ? "bg-blue-500 border-blue-400 scale-125"
                            : hasMatch
                            ? isSubmitted
                              ? q.id === matchRightId
                                ? "bg-emerald-500 border-emerald-400"
                                : "bg-red-500 border-red-400"
                              : "bg-blue-400 border-slate-700"
                            : "bg-slate-800 border-slate-700"
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Sentence Endings */}
          <div className="space-y-4 z-20">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
              Sentence Endings
            </h4>
            <div className="space-y-3">
              {shuffledEndings.map((ending, index) => {
                const isSelected = selectedRightId === ending.id;
                
                // Find if any left item matches this ending
                const matchedLeftEntry = Object.entries(answers).find(
                  ([_, rId]) => rId === ending.id
                );
                const isMatched = !!matchedLeftEntry;
                const matchedLeftId = matchedLeftEntry?.[0];

                let cardClass = "border-slate-800 bg-[#111827]/60 hover:border-slate-700 text-slate-200";
                if (isSelected) {
                  cardClass = "border-blue-500 bg-blue-500/10 text-blue-200 shadow-[0_0_12px_rgba(59,130,246,0.2)]";
                } else if (isMatched) {
                  if (isSubmitted) {
                    if (matchedLeftId === ending.id) {
                      cardClass = "border-emerald-500 bg-emerald-500/10 text-emerald-200";
                    } else {
                      cardClass = "border-red-500 bg-red-500/10 text-red-200";
                    }
                  } else {
                    cardClass = "border-slate-700 bg-slate-800/40 text-slate-400";
                  }
                }

                return (
                  <div
                    key={ending.id}
                    className={`flex items-center gap-3 border rounded-xl p-3.5 transition-all duration-200 select-none relative ${cardClass}`}
                  >
                    {/* Connection Dot anchor */}
                    <div
                      id={`dot-right-${ending.id}`}
                      className={`hidden md:block w-3 h-3 rounded-full border-2 transition-all duration-200 mr-1 ${
                        isSelected
                          ? "bg-blue-500 border-blue-400 scale-125"
                          : isMatched
                          ? isSubmitted
                            ? matchedLeftId === ending.id
                              ? "bg-emerald-500 border-emerald-400"
                              : "bg-red-500 border-red-400"
                            : "bg-blue-400 border-slate-700"
                          : "bg-slate-800 border-slate-700"
                      }`}
                    />

                    <div
                      onClick={() => handleRightClick(ending.id)}
                      className="flex-1 flex items-center gap-3 cursor-pointer"
                    >
                      <span className="text-xs font-mono font-bold text-slate-500 bg-slate-900/60 px-2 py-0.5 rounded-md">
                        {String.fromCharCode(65 + index)}
                      </span>
                      <span className="text-sm font-medium leading-relaxed">{ending.text}</span>
                    </div>

                    {/* Matched Starter label (useful for small mobile layouts where SVG is hidden) */}
                    {isMatched && (
                      <span className="md:hidden text-[10px] font-bold bg-slate-800 border border-slate-700 text-slate-400 px-1.5 py-0.5 rounded-md">
                        starter {quiz.questions.findIndex((q) => q.id === matchedLeftId) + 1}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Display inline help on matches */}
        {!isSubmitted && (selectedLeftId || selectedRightId) && (
          <div className="mt-6 flex items-center gap-2 bg-blue-500/10 border border-blue-500/30 rounded-xl p-3 text-xs text-blue-300 animate-pulse">
            <HelpCircle size={16} />
            <span>
              {selectedLeftId && !selectedRightId && "Chọn một vế câu bên PHẢI để hoàn thành ghép nối."}
              {!selectedLeftId && selectedRightId && "Chọn một vế câu bên TRÁI để hoàn thành ghép nối."}
              {selectedLeftId && selectedRightId && "Click lại để bắt đầu ghép nối mới."}
            </span>
          </div>
        )}

        {/* Submited explanation box */}
        {isSubmitted && (
          <div className="mt-8 space-y-3.5 bg-slate-900/80 border border-slate-800 rounded-2xl p-5">
            <h4 className="text-sm font-bold text-slate-300 border-b border-slate-800 pb-2">
              Kết quả & Giải thích chi tiết:
            </h4>
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {quiz.questions.map((q, idx) => {
                const matchRightId = answers[q.id];
                const isCorrect = q.id === matchRightId;
                
                // Get matching ending label
                const correctEndingIndex = shuffledEndings.findIndex((se) => se.id === q.id);
                const correctEndingChar = String.fromCharCode(65 + correctEndingIndex);

                const selectedEndingIndex = shuffledEndings.findIndex((se) => se.id === matchRightId);
                const selectedEndingChar = selectedEndingIndex >= 0 ? String.fromCharCode(65 + selectedEndingIndex) : "None";

                return (
                  <div
                    key={q.id}
                    className="flex flex-col gap-1 border-b border-slate-800/50 pb-2 text-xs"
                  >
                    <div className="flex items-center gap-2">
                      {isCorrect ? (
                        <Check className="text-emerald-400 shrink-0" size={14} />
                      ) : (
                        <X className="text-red-400 shrink-0" size={14} />
                      )}
                      <span className="font-bold text-slate-300">
                        Câu {idx + 1}:
                      </span>
                      <span className="text-slate-400">
                        {q.left} —{" "}
                        <span className={isCorrect ? "text-emerald-400" : "text-red-400"}>
                          {isCorrect
                            ? `Đúng (${correctEndingChar})`
                            : `Sai (Chọn: ${selectedEndingChar}, Đúng: ${correctEndingChar})`}
                        </span>
                      </span>
                    </div>

                    <div className="pl-6 text-slate-300 font-medium">
                      Đáp án đầy đủ: <span className="text-slate-100">{q.left} {q.right}</span>
                    </div>

                    {q.explanation && (
                      <div className="pl-6 text-[11px] text-slate-400 mt-0.5 leading-relaxed italic bg-[#141C2E] p-1.5 rounded-lg border border-slate-800">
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
        <div className="px-6 bg-[#141C2E]">
          <CongratulationBanner
            scorePercent={totalPairs > 0 ? Math.round((correctPairsCount / totalPairs) * 100) : 0}
            correctCount={correctPairsCount}
            totalCount={totalPairs}
          />
        </div>
      )}
      <div className="px-6 py-4 bg-[#141C2E] border-t border-slate-800 flex justify-between items-center gap-4 flex-wrap">
        <div>
          {isSubmitted && (
            <p className="text-sm font-semibold text-slate-300">
              Kết quả:{" "}
              <span className="text-emerald-400 font-bold">{correctPairsCount}</span>
              {" / "}
              <span className="text-slate-400 font-bold">{totalPairs}</span> cặp ghép chính xác.
            </p>
          )}
        </div>

        <div className="flex gap-2">
          {isSubmitted ? (
            <>
              <button
                onClick={() => setShowAnswers(!showAnswers)}
                className="flex items-center justify-center gap-1.5 border border-slate-700 hover:border-slate-600 bg-[#0D131F] hover:bg-slate-800 text-slate-300 px-4 py-2 rounded-xl transition font-bold text-xs cursor-pointer active:scale-95"
              >
                {showAnswers ? <EyeOff size={14} /> : <Eye size={14} />}
                {showAnswers ? "Ẩn đáp án" : "Hiện đáp án"}
              </button>
              <button
                onClick={handleReset}
                className="flex items-center justify-center gap-1.5 border border-slate-700 hover:border-slate-600 bg-[#0D131F] hover:bg-slate-800 text-slate-300 px-4 py-2 rounded-xl transition font-bold text-xs cursor-pointer active:scale-95"
              >
                <RotateCcw size={14} /> Làm lại
              </button>
            </>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length === 0}
              className={`flex items-center justify-center gap-1.5 px-5 py-2 rounded-xl transition font-bold text-xs cursor-pointer active:scale-95 shadow-lg ${
                Object.keys(answers).length === 0
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-800"
                  : "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white shadow-emerald-500/10 border border-emerald-500"
              }`}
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
                <Settings size={18} className="text-emerald-400" />
                Cấu hình Bài tập Sentence Matching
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
                    ? "border-emerald-500 text-emerald-400"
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
                    ? "border-emerald-500 text-emerald-400"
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
                        className="w-full bg-[#111827] border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none"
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
                        className="w-full bg-[#111827] border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none font-mono"
                        placeholder="Match the sentence starters on the left with the correct endings on the right..."
                      />
                    </div>
                  </div>

                  {/* List of pairs */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wide">
                        Danh sách Cặp câu ghép
                      </h4>
                      <button
                        onClick={() => {
                          const newPair: QuizQuestion = {
                            id: `sm_${Date.now()}_${editQuestions.length}`,
                            question: "",
                            options: [],
                            correctAnswerIndex: 0,
                            left: "Vế mở đầu mới",
                            right: "Vế kết thúc tương ứng",
                            explanation: "",
                          };
                          setEditQuestions([...editQuestions, newPair]);
                        }}
                        className="flex items-center gap-1 text-[11px] font-bold text-emerald-400 hover:text-emerald-300 transition cursor-pointer"
                      >
                        <Plus size={14} /> Thêm cặp mới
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
                            title="Xóa cặp này"
                          >
                            <Trash2 size={14} />
                          </button>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pr-6">
                            <div>
                              <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                Vế Trái (Left Starter {idx + 1})
                              </label>
                              <input
                                type="text"
                                value={q.left || ""}
                                onChange={(e) => {
                                  const updated = [...editQuestions];
                                  updated[idx] = { ...updated[idx], left: e.target.value };
                                  setEditQuestions(updated);
                                }}
                                className="w-full bg-[#111827] border border-slate-800 focus:border-emerald-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-slate-500 mb-0.5">
                                Vế Phải (Right Ending {idx + 1})
                              </label>
                              <input
                                type="text"
                                value={q.right || ""}
                                onChange={(e) => {
                                  const updated = [...editQuestions];
                                  updated[idx] = { ...updated[idx], right: e.target.value };
                                  setEditQuestions(updated);
                                }}
                                className="w-full bg-[#111827] border border-slate-800 focus:border-emerald-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none"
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
                              className="w-full bg-[#111827] border border-slate-800 focus:border-emerald-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-300 outline-none"
                              placeholder="Lý do tại sao cặp này ghép với nhau..."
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
                    className="w-full h-80 bg-slate-950 text-emerald-400 border border-slate-800 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 rounded-xl p-4 text-xs font-mono outline-none resize-y"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-[#141C2E] border-t border-slate-800 flex justify-between items-center">
              <span className="text-[10px] text-slate-500 font-medium">
                Mỗi vế trái sẽ ghép tương ứng với vế phải ở cùng vị trí index.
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
                  className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-xl transition text-xs font-bold cursor-pointer shadow-lg active:scale-95"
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
