import { useState, useEffect, useRef } from "react";
import { Check, X, RotateCcw, Eye, EyeOff, Settings, AlertTriangle, Save, Plus, Trash2 } from "lucide-react";
import InstructionMarkdown from "./InstructionMarkdown";
import { ExplainText } from "./RichInline";
import { useExerciseKeyboardShortcut } from "./useExerciseKeyboardShortcut";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { UserProfile, QuizSection } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { isTeacherRole } from "../../utils/roles";
  import InputGap from "./InputGap";
import { HintTranslateBar } from "./RichInline";

// Helper to extract gaps from a question
const getQuestionGaps = (q: any) => {
  if (q.gaps !== undefined) {
    return q.gaps;
  }
  // Fallback to single gap
  return [
    {
      id: "gap_main",
      acceptedAnswers: q.acceptedAnswers || [],
      explanation: q.explanation || q.explain || q.explaination || "",
    },
  ];
};

function getGapIndex(questions: any, qIdxf: number, partIdxf: number){
  var i=0,j=0, count = 0;
  for(i=0;i<=qIdxf;i++){
    var q = questions[i];
    const gaps = getQuestionGaps(q);

    const hasSentence = !!q.sentence;
    const sentenceParts = hasSentence
      ? q.sentence!.split("[gap]")
      : [q.beforeGap || "", q.afterGap || ""];

    for(j=0;j<sentenceParts.length;j++){
      if(gaps[j] && gaps[j].acceptedAnswers && gaps[j].acceptedAnswers.length > 0){
        
        count ++;
        // console.log('gaps',gaps,'j',j,'gaps[j]',gaps[j],'gaps[j].acceptedAnswers',gaps[j].acceptedAnswers,'count',count);
      }
      if(i===qIdxf && j===partIdxf ){
        // console.log('q************',q,'gaps',gaps,'qIdxf',qIdxf, 'partIdxf', partIdxf);
        return count;
      }
    }
  }
  return count;
}

export interface WordBankGapFillExerciseProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>;
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
  /** Chế độ bài thi: undefined = bình thường; false = đang làm (ẩn nút kiểm tra); true = đã nộp (hiện kết quả) */
  examSubmitted?: boolean;
}

export default function WordBankGapFillExercise({
  quiz,
  user,
  courseId,
  lessonId,
  initialAnswers,
  onAnswersChange,
  onRequireAuth,
  onRefresh,
  examSubmitted,
}: WordBankGapFillExerciseProps) {
  const examMode = examSubmitted !== undefined;
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers || {});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  // Interaction states for clicking to fill
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [activeGapKey, setActiveGapKey] = useState<string | null>(null);

  // Teacher edit states
  const [showEditModal, setShowEditModal] = useState(false);
  const [editInstruction, setEditInstruction] = useState(quiz.instruction || "");
  const [editWordBank, setEditWordBank] = useState<string[]>(quiz.wordBank || []);
  const [editReuseAllowed, setEditReuseAllowed] = useState<boolean>(
    quiz.reuseAllowed !== undefined ? quiz.reuseAllowed : true
  );
  const [editParagraphMode, setEditParagraphMode] = useState<boolean>(
    quiz.isParagraphMode !== undefined ? quiz.isParagraphMode : false
  );
  const [editQuestions, setEditQuestions] = useState<any[]>(quiz.questions || []);
  const [rawJson, setRawJson] = useState("");
  const [activeTab, setActiveTab] = useState<"form" | "json">("form");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Sync edit states when quiz prop changes
  useEffect(() => {
    setEditInstruction(quiz.instruction || "");
    setEditWordBank(quiz.wordBank || []);
    setEditReuseAllowed(quiz.reuseAllowed !== undefined ? quiz.reuseAllowed : true);
    setEditParagraphMode(quiz.isParagraphMode !== undefined ? quiz.isParagraphMode : false);
    setEditQuestions(quiz.questions || []);
    setRawJson(JSON.stringify(quiz.questions || [], null, 2));
  }, [quiz]);

  // Sync initial answers when they change
  useEffect(() => {
    if (initialAnswers) {
      setAnswers(initialAnswers);
    }
  }, [initialAnswers]);

  // Generate word bank list
  const getWordBankWords = (): string[] => {
    if (quiz.wordBank && quiz.wordBank.length > 0) {
      return quiz.wordBank;
    } else {
      return [];
    }
    // Auto-generate from correct answers across all questions
    // const collected = new Set<string>();
    // quiz.questions.forEach((q) => {
    //   const gaps = getQuestionGaps(q);
    //   gaps.forEach((gap: any) => {
    //     if (gap.acceptedAnswers && gap.acceptedAnswers.length > 0) {
    //       collected.add(gap.acceptedAnswers[0].trim().toLowerCase());
    //     }
    //   });
    // });
    // return Array.from(collected);
  };

  const wordBankWords = getWordBankWords();
  const reuseAllowed = quiz.reuseAllowed !== undefined ? quiz.reuseAllowed : true;

  // Track usage counts for word bank words (if reuseAllowed is false)
  const getWordUsageCount = (word: string) => {
    const targetWord = word.toLowerCase().trim();
    let count = 0;
    Object.values(answers).forEach((ans) => {
      if ((ans || "").toLowerCase().trim() === targetWord) {
        count++;
      }
    });
    return count;
  };

  // Scoring
  let totalGapsCount = 0;
  let correctGapsCount = 0;

  quiz.questions.forEach((q) => {
    const gaps = getQuestionGaps(q);
    gaps.forEach((gap: any, gapIdx: number) => {
      totalGapsCount++;
      const gapKey = `${q.id}_${gap.id || gapIdx}`;
      const userAns = (answers[gapKey] || "").trim().toLowerCase();
      const isCorrect = (gap.acceptedAnswers || []).some(
        (ans: string) => ans.trim().toLowerCase() === userAns
      );
      if (isCorrect) {
        correctGapsCount++;
      }
    });
  });

  const handleGapClick = (gapKey: string) => {
    if (isSubmitted) return;

    // Dual flow:
    // 1. If we have a selected word, fill this gap with that word
    if (selectedWord) {
      const updated = {
        ...answers,
        [gapKey]: selectedWord,
      };
      setAnswers(updated);
      onAnswersChange?.(quiz.id, updated);
      setSelectedWord(null);
      setActiveGapKey(null);
    } else {
      // 2. If no selected word, toggle active state of this gap
      if (activeGapKey === gapKey) {
        setActiveGapKey(null);
      } else {
        setActiveGapKey(gapKey);
      }
    }
  };

  const handleWordSelect = (word: string) => {
    if (isSubmitted) return;

    // Check if word is already used and reuse is not allowed
    if (!reuseAllowed && getWordUsageCount(word) > 0) {
      // If we clicked on a used word, let's still allow selecting it if they want to reuse or modify
      // but let's encourage them
    }

    // Dual flow:
    // 1. If there's an active gap, fill that gap immediately
    if (activeGapKey) {
      const updated = {
        ...answers,
        [activeGapKey]: word,
      };
      setAnswers(updated);
      onAnswersChange?.(quiz.id, updated);
      setActiveGapKey(null);
      setSelectedWord(null);
    } else {
      // 2. If no active gap, toggle selection of this word
      if (selectedWord === word) {
        setSelectedWord(null);
      } else {
        setSelectedWord(word);
      }
    }
  };

  const handleInputChange = (gapKey: string, val: string) => {
    if (isSubmitted) return;
    const updated = {
      ...answers,
      [gapKey]: val,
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
    setSelectedWord(null);
    setActiveGapKey(null);

    const scorePercent = totalGapsCount > 0 ? Math.round((correctGapsCount / totalGapsCount) * 100) : 0;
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

        // Track stats/scores
        const { updateScoreAndLeaderboard } = await import("../../services/scoringService");
        await updateScoreAndLeaderboard(user.uid, correctGapsCount, totalGapsCount);

        // Log exercise activity log
        const { recordActivityLog } = await import("../../utils/userUtils");
        await recordActivityLog(user.uid, "quiz", {
          courseId,
          lessonId,
          score: correctGapsCount,
          total: totalGapsCount,
          quizType: "word_bank_gap_fill",
        } as any);
      } catch (err) {
        console.error("Lỗi khi lưu kết quả bài tập Word Bank:", err);
      }
    }
  };

  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
    setShowAnswers(false);
    setSelectedWord(null);
    setActiveGapKey(null);
    onAnswersChange?.(quiz.id, {});
  };

  // Teacher actions
  const handleUpdateQuestionField = (qIdx: number, field: string, value: any) => {
    const updated = [...editQuestions];
    updated[qIdx] = {
      ...updated[qIdx],
      [field]: value,
    };
    setEditQuestions(updated);
    setRawJson(JSON.stringify(updated, null, 2));
  };

  const handleAddQuestion = () => {
    const newQ = {
      id: `q_${Date.now()}`,
      sentence: "Have you [gap] dreamed of winning the lottery?",
      gaps: [
        {
          id: "gap_0",
          acceptedAnswers: ["ever"],
          explanation: "ever dùng trong câu hỏi hiện tại hoàn thành để hỏi về trải nghiệm.",
        },
      ],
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
            throw new Error("Dữ liệu JSON phải là một mảng các câu hỏi.");
          }
        } catch (e: any) {
          setErrorMsg("Lỗi cú pháp JSON: " + e.message);
          setIsSaving(false);
          return;
        }
      }

      // Normalize acceptedAnswers for every gap in every question
      finalQuestions = finalQuestions.map((q: any) => {
        const rawGaps = q.gaps || [];
        const normalizedGaps = rawGaps.map((gap: any) => {
          let rawAns = gap.acceptedAnswers;
          let answersArray: string[] = [];
          if (typeof rawAns === "string") {
            answersArray = rawAns.split(/[\n,]+/).map((x: string) => x.trim()).filter(Boolean);
          } else if (Array.isArray(rawAns)) {
            answersArray = rawAns.flatMap((item: any) =>
              typeof item === "string"
                ? item.split(/[\n,]+/).map((x: string) => x.trim()).filter(Boolean)
                : [String(item).trim()]
            ).filter(Boolean);
          }
          return {
            ...gap,
            acceptedAnswers: answersArray,
          };
        });
        return {
          ...q,
          gaps: normalizedGaps,
        };
      });

      if (!courseId || !lessonId) {
        throw new Error("Thiếu courseId hoặc lessonId");
      }

      const quizRef = doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections/${quiz.id}`);
      await updateDoc(quizRef, {
        instruction: editInstruction,
        wordBank: editWordBank,
        reuseAllowed: editReuseAllowed,
        isParagraphMode: editParagraphMode,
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
    disabled: examMode,
  });

  useEffect(() => {
    if (examSubmitted === undefined) return;
    setIsSubmitted(examSubmitted);
    setShowAnswers(examSubmitted);
  }, [examSubmitted]);

  return (
    <div ref={containerRef} data-exercise-container="true" id={`wordbank-exercise-${quiz.id}`} className="space-y-1">
      {/* Instruction Card */}
      <div className="p-1 flex items-start justify-between gap-2">
        <InstructionMarkdown
          instruction={quiz.instruction}
          defaultText="Click vào từ trong hộp, sau đó click vào ô trống để điền, hoặc gõ trực tiếp đáp án của bạn."
        />

        {isTeacherRole(user?.role) && (
          <button
            onClick={() => {
              setRawJson(JSON.stringify(quiz.questions || [], null, 2));
              setShowEditModal(true);
            }}
            className="text-amber-600 hover:bg-amber-100 rounded-xl transition cursor-pointer"
            title="Chỉnh sửa bộ câu hỏi"
          >
            <Settings size={20} />
          </button>
        )}
      </div>

      {/* Word Bank Area */}
      {wordBankWords.length > 0 && (
        <div className="bg-white border border-slate-200/80 shadow-sm rounded-xl p-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <span>💡</span> Hộp từ vựng / Word Box
            </span>
            {!reuseAllowed && (
              <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-lg border border-amber-100">
                Mỗi từ chỉ dùng 1 lần
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {wordBankWords.map((word, idx) => {
              return (
                <button
                  key={`${word}_${idx}`}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => handleWordSelect(word)}
                  className="px-2.5 py-1 rounded-lg text-sm font-semibold transition-all duration-200 shadow-sm border select-none cursor-pointer bg-amber-50/50 hover:bg-amber-50 text-slate-700 border-amber-100 hover:border-amber-200 active:scale-95"
                >
                  {quiz.wordBankImages?.[idx] && (
                    <img src={quiz.wordBankImages[idx]} alt="" className="w-24 sm:w-28 rounded-md mb-1 mx-auto" />
                  )}
                  {word}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Questions list */}
      {quiz.isParagraphMode ? (
        <div className="bg-white ">
          <div className="text-slate-800 text-base md:text-[17px] leading-loose font-normal">
            {quiz.questions.map((q, qIdx) => {
              const gaps = getQuestionGaps(q);
              const hasSentence = !!q.sentence;
              const sentenceParts = hasSentence
                ? q.sentence!.split("[gap]")
                : [q.beforeGap || "", q.afterGap || ""];

              return (
                <span key={q.id || qIdx} className="mr-2 inline">
                  {sentenceParts.map((part, partIdx) => {
                    const isLast = partIdx === sentenceParts.length - 1;
                    const gap = gaps[partIdx];
                    const gapKey = `${q.id}_${gap?.id || partIdx}`;
                    const userVal = answers[gapKey] || "";

                    // Evaluate correct/incorrect if submitted
                    const isGapCorrectVal =
                      isSubmitted &&
                      (gap?.acceptedAnswers || []).some(
                        (ans: string) => ans.trim().toLowerCase() === userVal.trim().toLowerCase()
                      );

                    return (
                      <span key={partIdx} className="inline">
                        <span className="whitespace-pre-wrap">{part}</span>
                        {!isLast && gap && (
                          <InputGap userVal={userVal} handleInputChange={handleInputChange} handleGapClick={handleGapClick} 
                           gapKey={gapKey} text={`${getGapIndex(quiz.questions, qIdx, partIdx)}`}  isSubmitted={isSubmitted} isGapCorrectVal={isGapCorrectVal} />
                        )}
                      </span>
                    );
                  })}
                </span>
              );
            })}
          </div>

          {/* Individual Gap Explanations & Correct Answers list */}
          {isSubmitted && showAnswers && (
            <div className="space-y-0.5 mt-1 pt-1 border-t border-dashed border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-1">
              {quiz.questions.map((q, qIdx) => {
                const gaps = getQuestionGaps(q);
                return gaps.map((gap: any, gapIdx: number) => {
                  const gapKey = `${q.id}_${gap.id || gapIdx}`;
                  const userVal = answers[gapKey] || "";
                  const isGapCorrectVal = (gap.acceptedAnswers || []).some(
                    (ans: string) => ans.trim().toLowerCase() === userVal.trim().toLowerCase()
                  );

                  // Extract number pattern like (1), (2), etc.
                  const gapLabel = `Chỗ trống (${getGapIndex(quiz.questions, qIdx, gapIdx)})`;

                  if(!gap.acceptedAnswers || gap.acceptedAnswers.length === 0){
                    return ('');
                  }

                  return (
                    <div
                      key={gapKey}
                      className={`p-1 border border-emerald-100 rounded-xl text-xs ${isGapCorrectVal?"tahhCorrect":"tahhWrong"}`}
                    >
                      <div className="flex items-center justify-between font-bold ">
                        <div className="flex items-center gap-1.5">
                          {isGapCorrectVal ? (
                            <Check size={14} className="text-emerald-600" />
                          ) : (
                            <X size={14} className="text-rose-600" />
                          )}
                          <span>
                            {gapLabel}:
                          </span>
                          <span className=" px-2 py-0.5 rounded font-mono text-[11px] border border-emerald-200 ml-1 tahhCorrect">
                            Đáp án đúng: {(gap.acceptedAnswers || []).join(" / ")}
                          </span>
                        </div>
                        {isGapCorrectVal ? (
                          <div className="tahhCorrect">
                            Đáp án của bạn: <span className="font-mono">{userVal || "(bỏ trống)"}</span>
                          </div>
                        ) : (
                          <div className="tahhWrong relative inline-block group">
                            Đáp án của bạn: <span className="line-through font-mono">{userVal || "(bỏ trống)"}</span>
                          </div>
                        )}
                      </div>
                      <div className="tahhGt whitespace-pre-line">
                        <span>💡</span> <ExplainText text={gap.explanation || gap.explain || gap.explaination || ""} />
                      </div>

                    </div>
                  );
                });
              })}
            </div>
          )}
        </div>
      ) : (
        <div className="">
          {quiz.questions.map((q, idx) => {
            const gaps = getQuestionGaps(q);
            const hasSentence = !!q.sentence;
            const sentenceParts = hasSentence
              ? q.sentence!.split("[gap]")
              : [q.beforeGap || "", q.afterGap || ""];

            return (
              <div
                key={q.id || idx}
                className="bg-white px-1 shadow-sm hover:shadow-md transition-all duration-300 "
              >
                {/* Question text with inline gaps */}
                <div className="text-slate-800 text-[15px] leading-loose font-medium flex flex-wrap items-center">
                  <span className="text-slate-400 font-mono font-bold mr-2">
                    {idx + 1}.
                  </span>

                  {sentenceParts.map((part, partIdx) => {
                    const isLast = partIdx === sentenceParts.length - 1;
                    const gap = gaps[partIdx];
                    const gapKey = `${q.id}_${gap?.id || partIdx}`;
                    const userVal = answers[gapKey] || "";

                    // Evaluate correct/incorrect if submitted
                    const isGapCorrectVal =
                      isSubmitted &&
                      (gap?.acceptedAnswers || []).some(
                        (ans: string) => ans.trim().toLowerCase() === userVal.trim().toLowerCase()
                      );

                    return (
                      <span key={partIdx} className="inline flex items-center">
                        <span>{part}</span>
                        {!isLast && gap && (
                          <InputGap userVal={userVal} handleInputChange={handleInputChange} handleGapClick={handleGapClick} 
                           gapKey={gapKey} text={`${idx+1}${sentenceParts.length<=2? '' : ('.' +(partIdx+1))}`}  isSubmitted={isSubmitted} isGapCorrectVal={isGapCorrectVal} topIcon="tahhIconResultLeftT6"/>
                        )}
                      </span>
                    );
                  })}

                  {/* Bracket Prompt if available */}
                  {q.bracketPrompt && (
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-lg ml-2 font-mono">
                      ( {q.bracketPrompt} )
                    </span>
                  )}
                </div>

                <HintTranslateBar hint={q.hint} translation={q.translation} />

                {/* Individual Gap Explanations & Correct Answers list */}
                {isSubmitted && showAnswers && (
                  <div className=" ">
                    {gaps.map((gap: any, gapIdx: number) => {
                      const gapKey = `${q.id}_${gap.id || gapIdx}`;
                      const userVal = answers[gapKey] || "";
                      const isGapCorrectVal = (gap.acceptedAnswers || []).some(
                        (ans: string) => ans.trim().toLowerCase() === userVal.trim().toLowerCase()
                      );

                      return (
                        <div
                          key={gapKey}
                          className="px-1 text-xs text-[#ffffff]"
                        >
                          <div className="flex items-center justify-between font-bold text-[#ffffff]">
                            <div className="flex items-center gap-0.5">
                              {isGapCorrectVal ? (
                                <Check size={14} className="text-emerald-600" />
                              ) : (
                                <X size={14} className="text-rose-600" />
                              )}
                              <span className="tahhGt inline">
                                {gaps.length > 1 ? `Chỗ trống ${gapIdx + 1}:` : `Đáp án đúng: ${(gap.acceptedAnswers || []).join(" / ")}. `}
                                <ExplainText text={gap.explanation || gap.explain || gap.explaination || ""} />
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Control Buttons */}
      {isSubmitted && !examMode && (
        <CongratulationBanner
          scorePercent={totalGapsCount > 0 ? Math.round((correctGapsCount / totalGapsCount) * 100) : 0}
          correctCount={correctGapsCount}
          totalCount={totalGapsCount}
        />
      )}
      {!examMode && <div className="flex items-center gap-3 pt-3">
        {!isSubmitted ? (
          <button
            onClick={handleSubmit}
            className="tahhBtnXanh"
          >
            Nộp bài <span className="text-[10px] opacity-75 font-normal ml-1">(Ctrl+Enter)</span>
          </button>
        ) : (
          <>
            <button
              onClick={handleReset}
              className="tahhBtnXanh"
            >
              <RotateCcw size={18} />
              <span>Làm lại / Try again</span>
            </button>
            <button
              onClick={() => setShowAnswers(!showAnswers)}
              className="tahhBtnXanh"
            >
              {showAnswers ? <EyeOff size={18} /> : <Eye size={18} />}
              <span>{showAnswers ? "Ẩn đáp án" : "Hiện đáp án"}</span>
            </button>
          </>
        )}

        {isSubmitted && (
          <div className="ml-auto text-sm font-bold text-slate-500 bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl">
            Điểm số:{" "}
            <span
              className={
                correctGapsCount === totalGapsCount ? "text-emerald-600" : "text-amber-600"
              }
            >
              {correctGapsCount}
            </span>{" "}
            / {totalGapsCount} (gaps)
          </div>
        )}
      </div>}

      {/* Teacher Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-slate-100">
            {/* Header */}
            <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  Cấu hình Bài tập Word Bank Gap Fill
                </h3>
                <p className="text-xs text-slate-500">
                  Chỉnh sửa tiêu đề, danh sách từ vựng, và cấu trúc câu hỏi.
                </p>
              </div>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-slate-100 px-6 bg-slate-50/50">
              <button
                onClick={() => setActiveTab("form")}
                className={`py-3.5 px-4 font-bold text-sm border-b-2 transition ${
                  activeTab === "form"
                    ? "border-amber-500 text-amber-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Giao diện trực quan
              </button>
              <button
                onClick={() => setActiveTab("json")}
                className={`py-3.5 px-4 font-bold text-sm border-b-2 transition ${
                  activeTab === "json"
                    ? "border-amber-500 text-amber-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                Chỉnh sửa JSON
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {errorMsg && (
                <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-start gap-3 text-red-800 text-sm">
                  <AlertTriangle className="text-red-600 shrink-0 mt-0.5" size={18} />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Common metadata config */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Yêu cầu đề bài (Instruction - Hỗ trợ Markdown & xuống dòng)
                  </label>
                  <textarea
                    rows={3}
                    value={editInstruction}
                    onChange={(e) => setEditInstruction(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 font-mono"
                    placeholder="E.g. Complete using the words in the box."
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">
                    Hộp từ vựng (Word Bank - phân tách bằng dấu phẩy)
                  </label>
                  <input
                    type="text"
                    value={editWordBank.join(", ")}
                    onChange={(e) =>
                      setEditWordBank(
                        e.target.value
                          .split(",")
                          .map((x) => x.trim())
                          .filter(Boolean)
                      )
                    }
                    className="w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500"
                    placeholder="E.g. already, before, ever, for, just, since"
                  />
                  <p className="text-[10px] text-slate-400">
                    Bỏ trống để tự động tạo từ danh sách đáp án đúng.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 mt-2 md:col-span-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="reuse-allowed-checkbox"
                      checked={editReuseAllowed}
                      onChange={(e) => setEditReuseAllowed(e.target.checked)}
                      className="rounded border-slate-300 text-amber-600 focus:ring-amber-500 h-4 w-4"
                    />
                    <label
                      htmlFor="reuse-allowed-checkbox"
                      className="text-xs font-bold text-slate-600 select-none cursor-pointer"
                    >
                      Cho phép dùng lại từ nhiều lần (Reuse Allowed)
                    </label>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="paragraph-mode-checkbox"
                      checked={editParagraphMode}
                      onChange={(e) => setEditParagraphMode(e.target.checked)}
                      className="rounded border-slate-300 text-amber-600 focus:ring-amber-500 h-4 w-4"
                    />
                    <label
                      htmlFor="paragraph-mode-checkbox"
                      className="text-xs font-bold text-slate-600 select-none cursor-pointer"
                    >
                      Chế độ Đoạn văn (Paragraph Mode)
                    </label>
                  </div>
                </div>
              </div>

              {activeTab === "form" ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-700">
                      Danh sách câu hỏi ({editQuestions.length})
                    </span>
                    <button
                      onClick={handleAddQuestion}
                      className="flex items-center gap-1 text-xs font-bold bg-amber-50 text-amber-700 hover:bg-amber-100 px-3 py-1.5 rounded-xl border border-amber-200 transition"
                    >
                      <Plus size={14} /> Thêm câu hỏi
                    </button>
                  </div>

                  <div className="space-y-4">
                    {editQuestions.map((q, qIdx) => {
                      return (
                        <div
                          key={q.id || qIdx}
                          className="p-4 bg-white border border-slate-200 rounded-2xl relative space-y-4 shadow-xs"
                        >
                          <button
                            onClick={() => handleDeleteQuestion(qIdx)}
                            className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                            title="Xóa câu"
                          >
                            <Trash2 size={16} />
                          </button>

                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">
                              Câu chứa chỗ trống (Dùng [gap] làm ký hiệu blank)
                            </label>
                            <input
                              type="text"
                              value={q.sentence || ""}
                              onChange={(e) =>
                                handleUpdateQuestionField(qIdx, "sentence", e.target.value)
                              }
                              className="w-full px-3 py-2 text-sm bg-slate-5/50 border border-slate-200 rounded-xl focus:outline-none focus:border-amber-500 font-medium text-slate-800"
                              placeholder="E.g. Have you [gap] dreamed of winning?"
                            />
                          </div>

                          <div className="space-y-3 pl-4 border-l-2 border-amber-200">
                            <span className="text-[11px] font-bold text-amber-700">
                              Cấu hình Gaps cho câu này
                            </span>

                            {/* List gaps */}
                            {(q.gaps || []).map((gap: any, gapIdx: number) => (
                              <div
                                key={gapIdx}
                                className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-amber-50/20 p-3 rounded-xl border border-amber-100"
                              >
                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase">
                                    Đáp án được chấp nhận (Gap {gapIdx + 1}) - Mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy
                                  </label>
                                  <textarea
                                    value={typeof gap.acceptedAnswers === "string" ? gap.acceptedAnswers : (Array.isArray(gap.acceptedAnswers) ? gap.acceptedAnswers.join("\n") : "")}
                                    onChange={(e) => {
                                      const updatedGaps = [...(q.gaps || [])];
                                      updatedGaps[gapIdx] = {
                                        ...updatedGaps[gapIdx],
                                        acceptedAnswers: e.target.value,
                                      };
                                      handleUpdateQuestionField(qIdx, "gaps", updatedGaps);
                                    }}
                                    rows={3}
                                    className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg font-mono"
                                    placeholder="Nhập các đáp án chấp nhận (mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy)..."
                                  />
                                </div>

                                <div className="space-y-1">
                                  <label className="text-[10px] font-bold text-slate-400 uppercase">
                                    Giải thích chi tiết (Gap {gapIdx + 1}) - Có thể nhập nhiều dòng
                                  </label>
                                  <textarea
                                    value={gap.explanation || gap.explain || gap.explaination || ""}
                                    onChange={(e) => {
                                      const updatedGaps = [...(q.gaps || [])];
                                      updatedGaps[gapIdx] = {
                                        ...updatedGaps[gapIdx],
                                        explanation: e.target.value,
                                      };
                                      handleUpdateQuestionField(qIdx, "gaps", updatedGaps);
                                    }}
                                    rows={3}
                                    className="w-full px-2 py-1 text-xs bg-white border border-slate-200 rounded-lg"
                                    placeholder="Nhập giải thích chi tiết (có thể nhập nhiều dòng)..."
                                  />
                                </div>
                              </div>
                            ))}

                            <button
                              type="button"
                              onClick={() => {
                                const currentGaps = q.gaps || [];
                                const updatedGaps = [
                                  ...currentGaps,
                                  {
                                    id: `gap_${currentGaps.length}`,
                                    acceptedAnswers: [],
                                    explanation: "",
                                  },
                                ];
                                handleUpdateQuestionField(qIdx, "gaps", updatedGaps);
                              }}
                              className="text-[11px] font-bold text-amber-600 hover:text-amber-800 flex items-center gap-1"
                            >
                              <Plus size={12} /> Thêm một Gap cấu hình
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-1 h-full flex flex-col">
                  <label className="text-xs font-bold text-slate-400 uppercase">
                    Cấu trúc câu hỏi JSON (Mảng)
                  </label>
                  <textarea
                    value={rawJson}
                    onChange={(e) => setRawJson(e.target.value)}
                    className="w-full flex-1 min-h-[300px] p-4 text-xs font-mono bg-slate-900 text-slate-200 border border-slate-800 rounded-2xl focus:outline-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                    placeholder="[ { 'id': 'q1', 'sentence': '...', 'gaps': [...] } ]"
                  />
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="px-4 py-2 bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold rounded-xl text-sm transition"
              >
                Hủy
              </button>
              <button
                type="button"
                disabled={isSaving}
                onClick={handleSaveStructure}
                className="flex items-center gap-1.5 px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-xl text-sm shadow-md transition disabled:opacity-50"
              >
                <Save size={16} />
                <span>{isSaving ? "Đang lưu..." : "Lưu cấu hình"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
