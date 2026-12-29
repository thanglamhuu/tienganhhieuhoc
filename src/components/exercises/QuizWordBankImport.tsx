import { useRef, ChangeEvent } from "react";
import { Upload, Download } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizWordBankImportProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizWordBankImport({
  courseId,
  lessonId,
  onRefresh,
}: QuizWordBankImportProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (!parsed.title || !parsed.questions || !Array.isArray(parsed.questions)) {
          alert("File JSON không đúng định dạng. Cần có { title, type, questions: [...] }");
          return;
        }

        const exerciseType = parsed.type || "word_bank_gap_fill";
        if (exerciseType !== "word_bank_gap_fill") {
          alert(`File JSON không đúng loại. Bạn đang import ở mục 'Import Word Bank', nhưng file có type là '${exerciseType}'.`);
          return;
        }

        // Normalize each question object
        const normalizedQuestions = parsed.questions.map((q: any, index: number) => {
          const sentence = q.sentence || q.text || "";
          
          // Normalize gaps
          let gapsList: any[] = [];
          if (Array.isArray(q.gaps)) {
            gapsList = q.gaps.map((gap: any, gapIdx: number) => {
              let answers: string[] = [];
              const answerKeys = [
                "acceptedAnswers",
                "accepted_answers",
                "correctAnswers",
                "correct_answers",
                "answers",
                "correctAnswer",
                "correct_answer",
                "answer",
                "acceptedAnswer",
                "accepted_answer"
              ];
              
              let foundAnswers = false;
              for (const key of answerKeys) {
                const val = gap[key];
                if (Array.isArray(val) && val.length > 0) {
                  answers = val.map((a: any) => String(a).trim());
                  foundAnswers = true;
                  break;
                }
                if (typeof val === "string" && val.trim() !== "") {
                  answers = [val.trim()];
                  foundAnswers = true;
                  break;
                }
              }

              if (!foundAnswers) {
                for (const key of answerKeys) {
                  const val = gap[key];
                  if (val !== undefined && val !== null) {
                    if (Array.isArray(val)) {
                      answers = val.map((a: any) => String(a).trim());
                      break;
                    }
                    if (typeof val === "string") {
                      answers = [val.trim()];
                      break;
                    }
                  }
                }
              }

              let explanation = "";
              const explanationKeys = ["explanation", "explain", "explaination"];
              for (const key of explanationKeys) {
                const val = gap[key];
                if (typeof val === "string" && val.trim() !== "") {
                  explanation = val.trim();
                  break;
                }
              }

              return {
                id: gap.id || `gap_${gapIdx}`,
                acceptedAnswers: answers,
                explanation: explanation,
              };
            });
          } else {
            // Fallback: If no gaps array but has acceptedAnswers directly on question
            let answers: string[] = [];
            const answerKeys = [
              "acceptedAnswers",
              "accepted_answers",
              "correctAnswers",
              "correct_answers",
              "answers",
              "correctAnswer",
              "correct_answer",
              "answer"
            ];
            for (const key of answerKeys) {
              const val = q[key];
              if (Array.isArray(val) && val.length > 0) {
                answers = val.map((a: any) => String(a).trim());
                break;
              }
              if (typeof val === "string" && val.trim() !== "") {
                answers = [val.trim()];
                break;
              }
            }

            let explanation = "";
            const explanationKeys = ["explanation", "explain", "explaination"];
            for (const key of explanationKeys) {
              const val = q[key];
              if (typeof val === "string" && val.trim() !== "") {
                explanation = val.trim();
                break;
              }
            }

            gapsList = [
              {
                id: "gap_0",
                acceptedAnswers: answers,
                explanation: explanation,
              }
            ];
          }

          return {
            id: q.id || `wb_${Date.now()}_${index}`,
            sentence: sentence,
            gaps: gapsList,
            ...(typeof q.hint === "string" && q.hint.trim() ? { hint: q.hint.trim() } : {}),
            ...(typeof q.translation === "string" && q.translation.trim() ? { translation: q.translation.trim() } : {}),
          };
        });

        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Bài tập Word Bank",
            type: "word_bank_gap_fill",
            instruction: parsed.instruction || "Complete using the words in the box.",
            wordBank: Array.isArray(parsed.wordBank) ? parsed.wordBank.map((w: any) => String(w).trim()) : [],
            reuseAllowed: parsed.reuseAllowed !== undefined ? parsed.reuseAllowed : true,
            questions: normalizedQuestions,
            createdAt: new Date().toISOString(),
          }
        );

        alert("Import bài tập Word Bank thành công!");
        onRefresh();
      } catch (err) {
        console.error(err);
        alert("Lỗi phân tích file JSON. Vui lòng kiểm tra lại cú pháp.");
      }
    };
    reader.readAsText(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const downloadSample = () => {
    const sampleObj = {
      title: "Bài tập điền từ vào hộp (Word Bank)",
      type: "word_bank_gap_fill",
      instruction: "Complete using the words in the box.",
      wordBank: [
        "already",
        "before",
        "ever",
        "for",
        "just",
        "rarely",
        "since",
        "so",
        "still",
        "yet"
      ],
      reuseAllowed: true,
      questions: [
        {
          id: "wb1",
          sentence: "Have you [gap] dreamed of winning the lottery?",
          gaps: [
            {
              id: "gap_0",
              acceptedAnswers: ["ever"],
              explanation: "ever dùng trong câu hỏi của thì hiện tại hoàn thành."
            }
          ]
        },
        {
          id: "wb2",
          sentence: "I haven't worked out how to set the timer on the video [gap].",
          gaps: [
            {
              id: "gap_0",
              acceptedAnswers: ["yet"],
              explanation: "yet thường đứng cuối câu phủ định của thì hiện tại hoàn thành."
            }
          ]
        }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_word_bank_gap_fill.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-wordbank-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-amber-300 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/app/thumd_import_session_WordBank.jpg"
            referrerPolicy="no-referrer"
            alt="Word Bank Thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import Word Bank</span>
            <button
              onClick={downloadSample}
              className="text-amber-600 hover:text-amber-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng bài tập điền từ cho sẵn vào các chỗ trống tương ứng của đoạn văn hoặc từng câu.
          </p>
        </div>
      </div>

      <div className="p-4 pt-0">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 hover:text-amber-800 px-3 py-2 rounded-xl transition font-bold text-xs border border-amber-200 cursor-pointer shadow-sm active:scale-95"
        >
          <Upload size={14} /> Chọn file Word Bank JSON
        </button>
        <input
          type="file"
          accept=".json"
          ref={fileInputRef}
          onChange={handleImport}
          className="hidden"
        />
      </div>
    </div>
  );
}
