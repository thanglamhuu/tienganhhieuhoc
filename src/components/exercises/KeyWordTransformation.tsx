import { useState, useEffect, useRef } from "react";
import { ExplainText } from "./RichInline";
import { Check, X, RotateCcw, Settings, AlertTriangle, Save, Plus, Trash2, HelpCircle } from "lucide-react";
import InstructionMarkdown from "./InstructionMarkdown";
import { useExerciseKeyboardShortcut } from "./useExerciseKeyboardShortcut";
import { CongratulationBanner, triggerHighResultConfetti } from "./CongratulationBanner";
import { UserProfile, QuizSection, QuizQuestion } from "../../types";
import { doc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { isTeacherRole } from "../../utils/roles";
import { HintTranslateBar } from "./RichInline";

export interface KeyWordTransformationProps {
  quiz: QuizSection;
  user: UserProfile | null;
  courseId?: string;
  lessonId?: string;
  initialAnswers?: Record<string, string>; // Maps questionId -> userValue
  onAnswersChange?: (quizId: string, answers: Record<string, string>) => void;
  onRequireAuth?: () => void;
  onRefresh?: () => void;
  /** Chế độ bài thi: undefined = bình thường; false = đang làm (ẩn nút kiểm tra); true = đã nộp (hiện kết quả) */
  examSubmitted?: boolean;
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
  examSubmitted,
}: KeyWordTransformationProps) {
  const examMode = examSubmitted !== undefined;
  const [answers, setAnswers] = useState<Record<string, string>>(initialAnswers || {});
  const [isSubmitted, setIsSubmitted] = useState(false);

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
    const rawAccepted: any = q.acceptedAnswers || [];
    const normalizedAcceptedList: string[] = [];
    if (typeof rawAccepted === "string") {
      normalizedAcceptedList.push(...rawAccepted.split(/[\n,]+/).map((x: string) => x.trim()).filter(Boolean));
    } else if (Array.isArray(rawAccepted)) {
      rawAccepted.forEach((item: any) => {
        if (typeof item === "string") {
          // Mỗi phần tử mảng là một đáp án trọn vẹn (có thể chứa dấu phẩy) → chỉ tách theo xuống dòng
          normalizedAcceptedList.push(...item.split(/\n+/).map((x: string) => x.trim()).filter(Boolean));
        } else if (item) {
          normalizedAcceptedList.push(String(item).trim());
        }
      });
    }

    if (normalizedAcceptedList.length > 0) {
      for (const ans of normalizedAcceptedList) {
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
    const updated = { ...answers, [questionId]: val };
    setAnswers(updated);
    onAnswersChange?.(quiz.id, updated);
  };

  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
    onAnswersChange?.(quiz.id, {});
  };

  const handleSubmit = async () => {
    if (!user && onRequireAuth) {
      onRequireAuth();
      return;
    }

    setIsSubmitted(true);

    const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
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
    if (!user || !isTeacherRole(user.role)) return;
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

    // Normalize acceptedAnswers for every question
    parsedQuestions = parsedQuestions.map((q: any) => {
      let rawAns = q.acceptedAnswers;
      let answersArray: string[] = [];
      if (typeof rawAns === "string") {
        answersArray = rawAns.split(/[\n,]+/).map((x: string) => x.trim()).filter(Boolean);
      } else if (Array.isArray(rawAns)) {
        answersArray = rawAns.flatMap((item: any) =>
          typeof item === "string"
            ? item.split(/\n+/).map((x: string) => x.trim()).filter(Boolean)
            : [String(item).trim()]
        ).filter(Boolean);
      } else if (q.answer) {
        answersArray = [q.answer];
      }
      return {
        ...q,
        answer: answersArray[0] || q.answer || "",
        acceptedAnswers: answersArray,
      };
    });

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
  }, [examSubmitted]);

  return (
    <div ref={containerRef} data-exercise-container="true" className="transition-all duration-300">
      {/* Header */}
      <div className="px-1 py-1 flex justify-between items-start gap-2">
        <div className="flex-1">
          <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase tracking-wider inline-block mb-1">
            Key word transformation
          </span>
          <InstructionMarkdown
            instruction={quiz.instruction}
            defaultText="Viết lại câu thứ hai mà giữ nguyên nghĩa với câu đầu bằng keyword đã cho, câu trả lời nằm trong giới hạn 2–5 từ."
          />
        </div>

        {isTeacherRole(user?.role) && (
          <button
            onClick={() => {
              setEditTitle(quiz.title || "");
              setEditInstruction(quiz.instruction || "");
              setEditQuestions(quiz.questions || []);
              setRawJson(JSON.stringify(quiz.questions || [], null, 2));
              setShowEditModal(true);
            }}
            className="p-2 text-slate-800 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer"
            title="Chỉnh sửa (Giáo viên)"
          >
            <Settings size={18} />
          </button>
        )}
      </div>

      {/* Main Questions List */}
      <div className="p-2 ">
        <div className="">
          {quiz.questions?.map((q, idx) => {
            const userVal = answers[q.id] || "";
            const isCorrect = isSubmitted && isQuestionCorrect(userVal, q);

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

            // Input class matching state
            let inputBorderClass = "tahhInputGap";
            if (isSubmitted) {
              inputBorderClass = isCorrect
                ? "tahhInputGapCorrect"
                : "tahhInputGapWrong";
            } 

            return (
              <div
                key={q.id}
                className={` first:pt-0 flex flex-col md:flex-row gap-1 items-start justify-between transition-all duration-200 ${
                  isSubmitted
                    ? isCorrect
                      ? "-mx-4 px-4 py-1 rounded-xl"
                      : "-mx-4 px-4 py-1 rounded-xl"
                    : ""
                }`}
              >
                {/* Left Side: Number & Sentences */}
                <div className="flex-1 full">
                  <div className="flex items-start ">
                    {/* Number Badge */}
                    <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-slate-100 text-xs font-bold text-slate-500 shrink-0 mt-0.5">
                      {q.number || idx + 1}
                    </span>

                    <div className=" w-full">
                      {/* Original Sentence */}
                      <div className="text-slate-700 font-medium text-base select-text leading-relaxed">
                        {q.firstSentence}
                        {q.keyword && <span className="ml-3 font-mono bg-indigo-50 border border-indigo-100 text-indigo-700 font-extrabold uppercase px-2.5 py-0.5 rounded-lg text-xs tracking-wider inline-block">
                          {q.keyword}
                        </span>}
                      </div>


                      {/* Second Sentence with Gap */}
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 flex-wrap leading-relaxed select-none">
                        {beforeText && (
                          <span className="text-slate-600 font-medium text-base">
                            {beforeText}
                          </span>
                        )}

                        <div className="relative inline-block">
                          <input
                            type="text"
                            placeholder={q.keyword ? "Nhập 2-5 từ..." : "Viết tiếp câu..."}
                            disabled={isSubmitted}
                            value={userVal}
                            onChange={(e) => handleInputChange(q.id, e.target.value)}
                            className={`tahhInputGap ${q.keyword ? "w-60" : "w-full sm:w-[28rem]"}  ${inputBorderClass}`}
                          />

                          {/* Floating Status Check/X Icons */}
                          {isSubmitted && (
                            <span className="absolute top-1 right-1 bg-white rounded-full p-0.5 border shadow-sm flex items-center justify-center z-10">
                              {isCorrect ? (
                                <Check size={12} className="text-emerald-600 stroke-[3]" />
                              ) : (
                                <X size={12} className="text-rose-600 stroke-[3]" />
                              )}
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

                  <div className="pl-7"><HintTranslateBar hint={q.hint} translation={q.translation} /></div>

                  {/* Feedback explanation or correction show */}
                  {isSubmitted && (
                    <div className="pl-9 space-y-1">
                      <p className="tahhGt">
                        Đáp án đúng: {(() => {
                          const list = Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers : [];
                          // Bài viết lại câu (không keyword): chỉ hiện các câu đầy đủ, bỏ biến thể "phần tiếp theo"
                          const full = !q.keyword && beforeText.trim()
                            ? list.filter((a) => cleanStr(a).startsWith(cleanStr(beforeText)))
                            : [];
                          return full.length ? full.join(" / ") : (list.length ? list.join(" / ") : (q.answer || ""));
                        })()}
                      </p>
                      {(q.explanation || q.explain || q.explaination) && (
                        <p className="tahhGt whitespace-pre-line">
                          <ExplainText text={q.explanation || q.explain || q.explaination || ""} />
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
            <span>{quiz.questions?.some((q) => q.keyword)
              ? "Viết lại câu sử dụng đúng keyword cho sẵn mà không được thay đổi dạng của keyword. Câu hoàn chỉnh phải chứa từ 2 đến 5 từ trong phần chỗ trống."
              : "Viết tiếp câu thứ hai sao cho nghĩa không đổi so với câu gốc. Không cần gõ lại phần đầu câu đã cho; dấu câu và chữ hoa không ảnh hưởng kết quả."}</span>
          </div>
        )}


      </div>

      {/* Footer Controls */}
      {isSubmitted && !examMode && (
        <div className="px-6 pt-2">
          <CongratulationBanner
            scorePercent={totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0}
            correctCount={correctCount}
            totalCount={totalQuestions}
          />
        </div>
      )}
      {!examMode && <div className="px-6 py-4 bg-slate-50 border-t border-slate-150 flex justify-between items-center gap-4 flex-wrap">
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
                onClick={handleReset}
                className="tahhBtnTim"
              >
                <RotateCcw size={14} /> Làm lại
              </button>
            </>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length === 0}
              className={`tahhBtnXanh ${
                Object.keys(answers).length === 0
                  ? "bg-slate-200 text-slate-800 cursor-not-allowed"
                  : ""
              }`}
            >
              <Check size={14} /> Kiểm tra kết quả <span className="text-[10px] opacity-75 font-normal ml-1">(Ctrl+Enter)</span>
            </button>
          )}
        </div>
      </div>}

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
                className="text-slate-800 hover:text-slate-600 rounded-lg p-1.5 transition cursor-pointer hover:bg-slate-100"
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
                        Hướng dẫn (Instruction - Hỗ trợ Markdown & xuống dòng)
                      </label>
                      <textarea
                        rows={3}
                        value={editInstruction}
                        onChange={(e) => setEditInstruction(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-3 py-2 text-xs text-slate-800 outline-none font-mono"
                        placeholder="Complete the second sentence so that it has a similar meaning to the first sentence..."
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
                          className="border border-slate-150 rounded-xl p-4 space-y-3 relative group"
                        >
                          <button
                            onClick={() => {
                              setEditQuestions(editQuestions.filter((item) => item.id !== q.id));
                            }}
                            className="absolute top-3 right-3 text-slate-800 hover:text-red-500 cursor-pointer transition opacity-0 group-hover:opacity-100"
                            title="Xóa câu hỏi này"
                          >
                            <Trash2 size={14} />
                          </button>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <div className="md:col-span-2 grid grid-cols-3 gap-2">
                              <div>
                                <label className="block text-[10px] font-bold text-slate-800 mb-0.5">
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
                                <label className="block text-[10px] font-bold text-slate-800 mb-0.5">
                                  ID câu hỏi
                                </label>
                                <input
                                  type="text"
                                  value={q.id}
                                  disabled
                                  className="w-full bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs outline-none text-slate-800 cursor-not-allowed"
                                />
                              </div>
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-[10px] font-bold text-slate-800 mb-0.5">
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
                              <label className="block text-[10px] font-bold text-slate-800 mb-0.5">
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
                              <label className="block text-[10px] font-bold text-slate-800 mb-0.5">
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
                              <label className="block text-[10px] font-bold text-slate-800 mb-0.5">
                                Các đáp án đúng được chấp nhận (Mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy)
                              </label>
                              <textarea
                                value={typeof q.acceptedAnswers === "string" ? q.acceptedAnswers : (Array.isArray(q.acceptedAnswers) ? q.acceptedAnswers.join("\n") : (q.answer || ""))}
                                onChange={(e) => {
                                  const updated = [...editQuestions];
                                  const matchIdx = updated.findIndex((item) => item.id === q.id);
                                  if (matchIdx !== -1) {
                                    updated[matchIdx].acceptedAnswers = e.target.value as any;
                                    setEditQuestions(updated);
                                  }
                                }}
                                rows={3}
                                className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs outline-none font-mono"
                                placeholder="Nhập các đáp án chấp nhận (mỗi đáp án 1 dòng hoặc cách nhau dấu phẩy)..."
                              />
                            </div>

                            <div className="md:col-span-2">
                              <label className="block text-[10px] font-bold text-slate-800 mb-0.5">
                                Giải thích đáp án (có thể nhập nhiều dòng)
                              </label>
                              <textarea
                                value={q.explanation || q.explain || q.explaination || ""}
                                onChange={(e) => {
                                  const updated = [...editQuestions];
                                  const matchIdx = updated.findIndex((item) => item.id === q.id);
                                  if (matchIdx !== -1) {
                                    updated[matchIdx].explanation = e.target.value;
                                    setEditQuestions(updated);
                                  }
                                }}
                                rows={3}
                                className="w-full bg-white border border-slate-200 focus:border-indigo-500 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                                placeholder="Nhập giải thích cho đáp án (có thể nhập nhiều dòng)..."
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
              <span className="text-[10px] text-slate-800 font-medium">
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
