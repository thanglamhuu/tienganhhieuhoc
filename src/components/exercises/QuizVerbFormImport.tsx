import { useRef, ChangeEvent } from "react";
import { Upload, Download } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizVerbFormImportProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizVerbFormImport({
  courseId,
  lessonId,
  onRefresh,
}: QuizVerbFormImportProps) {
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

        const exerciseType = parsed.type || "verb_form_gap_fill";
        if (exerciseType !== "verb_form_gap_fill") {
          alert(`File JSON không đúng loại. Bạn đang import ở mục 'Import Verbform', nhưng file có type là '${exerciseType}'.`);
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
            id: q.id || `vfg_${Date.now()}_${index}`,
            beforeGap: q.beforeGap || q.before_gap || q.before || "",
            afterGap: q.afterGap || q.after_gap || q.after || "",
            bracketPrompt: q.bracketPrompt || q.bracket_prompt || q.prompt || "",
            acceptedAnswers: answers,
            explanation: explanation,
          };
        });

        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Bài tập Chia động từ",
            type: "verb_form_gap_fill",
            instruction: parsed.instruction || "",
            questions: normalizedQuestions,
            createdAt: new Date().toISOString(),
          }
        );

        alert("Import bài tập Chia động từ thành công!");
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
      title: "Bài tập chia động từ (Verb Form Gap Fill)",
      type: "verb_form_gap_fill",
      instruction: "Complete using the correct form of the verb in brackets.",
      questions: [
        {
          id: "vfg1",
          beforeGap: "It’s the first time ",
          afterGap: " octopus!",
          bracketPrompt: "I / ever / eat",
          acceptedAnswers: [
            "I've ever eaten",
            "I have ever eaten"
          ],
          explanation: "Cấu trúc It's the first time + S + hiện tại hoàn thành."
        },
        {
          id: "vfg2",
          beforeGap: "Sandy ",
          afterGap: " his sister since she went to university.",
          bracketPrompt: "not / see",
          acceptedAnswers: [
            "hasn't seen",
            "has not seen"
          ],
          explanation: "Có 'since' nên mệnh đề chính dùng thì hiện tại hoàn thành."
        }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_verb_form_gap_fill.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-verbform-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-purple-300 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/app/thum_import_session_VerbFormGapFill.jpg"
            referrerPolicy="no-referrer"
            alt="Verb Form Thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import Verbform</span>
            <button
              onClick={downloadSample}
              className="text-purple-600 hover:text-purple-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng chia động từ trong ngoặc theo đúng thì, dạng và cấu trúc ngữ pháp tương ứng.
          </p>
        </div>
      </div>

      <div className="p-4 pt-0">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 hover:text-purple-800 px-3 py-2 rounded-xl transition font-bold text-xs border border-purple-200 cursor-pointer shadow-sm active:scale-95"
        >
          <Upload size={14} /> Chọn file Verbform JSON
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
