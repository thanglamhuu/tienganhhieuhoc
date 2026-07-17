import { useRef, ChangeEvent } from "react";
import { Upload, Download } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizRewriteImportProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizRewriteImport({
  courseId,
  lessonId,
  onRefresh,
}: QuizRewriteImportProps) {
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

        const exerciseType = parsed.type || "rewrite_correction";
        if (exerciseType !== "rewrite_correction") {
          alert(`File JSON không đúng loại. Bạn đang import ở mục 'Import Rewrite', nhưng file có type là '${exerciseType}'.`);
          return;
        }

        // Normalize each question object so it strictly has standard acceptedAnswers and explanation properties
        const normalizedQuestions = parsed.questions.map((q: any, index: number) => {
          // Robustly extract accepted answers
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
            const val = q[key];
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
            if (typeof val === "number" || typeof val === "boolean") {
              answers = [String(val)];
              foundAnswers = true;
              break;
            }
          }

          if (!foundAnswers) {
            // Fallback to first existing array or string even if empty
            for (const key of answerKeys) {
              const val = q[key];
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

          // Robustly extract explanation
          let explanation = "";
          const explanationKeys = ["explanation", "explain", "explaination"];
          for (const key of explanationKeys) {
            const val = q[key];
            if (typeof val === "string" && val.trim() !== "") {
              explanation = val.trim();
              break;
            }
          }
          if (!explanation) {
            for (const key of explanationKeys) {
              if (typeof q[key] === "string") {
                explanation = q[key].trim();
                break;
              }
            }
          }

          return {
            id: q.id || `rc_${Date.now()}_${index}`,
            originalSentence: q.originalSentence || q.original_sentence || q.sentence || "",
            boldPhrase: q.boldPhrase || q.bold_phrase || q.phrase || "",
            acceptedAnswers: answers,
            explanation: explanation,
          };
        });

        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Bài tập Viết lại câu",
            type: "rewrite_correction",
            instruction: parsed.instruction || "",
            questions: normalizedQuestions,
            createdAt: new Date().toISOString(),
          }
        );

        alert("Import bài tập Viết lại câu thành công!");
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
      title: "Bài tập viết lại cụm từ bôi đậm (Rewrite Bold Phrase)",
      type: "rewrite_correction",
      instruction: "Correct the words or phrases in bold.",
      questions: [
        {
          id: "rc1",
          originalSentence: "My dad is often getting up late on Saturday mornings.",
          boldPhrase: "is often getting up",
          acceptedAnswers: [
            "often gets up"
          ],
          explanation: "Saturday mornings chỉ thói quen lặp đi lặp lại vào sáng thứ Bảy, cần dùng hiện tại đơn (often gets up)."
        },
        {
          id: "rc2",
          originalSentence: "Are you speaking any other languages apart from English?",
          boldPhrase: "Are you speaking",
          acceptedAnswers: [
            "Do you speak"
          ],
          explanation: "Câu hỏi về khả năng ngôn ngữ lâu dài, thường trực, cần dùng hiện tại đơn (Do you speak)."
        }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_rewrite_correction.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-rewrite-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-purple-300 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/app/thum_import_session_RewriteCorrection.jpg"
            referrerPolicy="no-referrer"
            alt="Rewrite Correction Thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import Rewrite</span>
            <button
              onClick={downloadSample}
              className="text-purple-600 hover:text-purple-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng sửa lỗi sai bằng cách viết lại chỉ phần bôi đậm đúng ngữ pháp.
          </p>
        </div>
      </div>

      <div className="p-4 pt-0">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 hover:text-purple-800 px-3 py-2 rounded-xl transition font-bold text-xs border border-purple-200 cursor-pointer shadow-sm active:scale-95"
        >
          <Upload size={14} /> Chọn file Rewrite JSON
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
