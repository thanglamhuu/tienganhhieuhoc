import { useRef, ChangeEvent, useState } from "react";
import { Upload, Download, AlertCircle, CheckCircle } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizImportKeyWordTransformationProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizImportKeyWordTransformation({
  courseId,
  lessonId,
  onRefresh,
}: QuizImportKeyWordTransformationProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({
    type: null,
    message: "",
  });

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        
        // Validation check for key_word_transformation structure
        if (!parsed.questions || !Array.isArray(parsed.questions)) {
          setStatus({
            type: "error",
            message: "File JSON không đúng định dạng. Cần có mảng questions.",
          });
          return;
        }

        const exerciseType = parsed.type || "key_word_transformation";
        if (exerciseType !== "key_word_transformation") {
          setStatus({
            type: "error",
            message: `Loại bài tập không khớp. File có type là '${exerciseType}', cần là 'key_word_transformation'.`,
          });
          return;
        }

        // Normalize questions: guarantee all fields are correct
        const normalizedQuestions = parsed.questions.map((q: any, idx: number) => {
          const accepted: string[] = [];
          if (q.answer) accepted.push(String(q.answer).trim());
          if (Array.isArray(q.acceptedAnswers)) {
            q.acceptedAnswers.forEach((ans: any) => {
              const cleanAns = String(ans).trim();
              if (cleanAns && !accepted.includes(cleanAns)) {
                accepted.push(cleanAns);
              }
            });
          }

          return {
            id: q.id || `transform_${Math.random().toString(36).substr(2, 9)}`,
            number: q.number || idx + 1,
            firstSentence: q.firstSentence || "",
            keyword: q.keyword || "",
            secondSentenceTemplate: q.secondSentenceTemplate || "",
            answer: q.answer || accepted[0] || "",
            acceptedAnswers: accepted,
            explanation: q.explanation || q.explain || q.explaination || "",
            ...(typeof q.hint === "string" && q.hint.trim() ? { hint: q.hint.trim() } : {}),
            ...(typeof q.translation === "string" && q.translation.trim() ? { translation: q.translation.trim() } : {}),
          };
        });

        // Add to firestore under quizSections
        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Complete each second sentence using the word given",
            type: "key_word_transformation",
            instruction: parsed.instruction || "Viết lại câu thứ hai mà giữ nguyên nghĩa với câu đầu bằng keyword đã cho, câu trả lời nằm trong giới hạn 2–5 từ.",
            questions: normalizedQuestions,
            paragraphSegments: [],
            createdAt: new Date().toISOString(),
          }
        );

        setStatus({
          type: "success",
          message: "Import bài tập Key Word Transformation thành công!",
        });
        onRefresh();
      } catch (err: any) {
        console.error(err);
        setStatus({
          type: "error",
          message: "Lỗi phân tích file JSON: " + err.message,
        });
      }
    };
    reader.readAsText(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const downloadSample = () => {
    const sampleObj = {
      id: "section_j",
      sectionLabel: "J",
      type: "key_word_transformation",
      title: "Complete each second sentence using the word given",
      instruction: "Viết lại câu thứ hai mà giữ nguyên nghĩa với câu đầu bằng keyword đã cho, câu trả lời nằm trong giới hạn 2–5 từ",
      questions: [
        {
          id: "j1",
          number: 1,
          firstSentence: "What’s the price of the tickets, Jimmy?",
          keyword: "HOW",
          secondSentenceTemplate: "How ______ ______ ______ ______ ______ , Jimmy?",
          answer: "much do the tickets cost",
          acceptedAnswers: ["much do the tickets cost"],
          explanation: "Cấu trúc: How much do/does + S + cost?"
        },
        {
          id: "j2",
          number: 2,
          firstSentence: "Are these your trainers?",
          keyword: "TO",
          secondSentenceTemplate: "Do ______ ______ ______ you?",
          answer: "these belong to",
          acceptedAnswers: ["these belong to"],
          explanation: "Cấu trúc: belong to someone (thuộc về ai đó)"
        },
        {
          id: "j3",
          number: 3,
          firstSentence: "Sasha’s not keen on team sports at all.",
          keyword: "LIKE",
          secondSentenceTemplate: "Sasha ______ ______ ______ team sports at all.",
          answer: "does not like",
          acceptedAnswers: ["does not like", "doesn't like"],
          explanation: "be keen on doing sth = like doing sth"
        }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_key_word_transformation.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-key-word-transformation-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-indigo-400 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/app/thumj_import_CompleteSecondSentence.jpg"
            referrerPolicy="no-referrer"
            alt="Key Word Transformation Thumbnail"
            className="w-full h-full object-cover"
            onError={(e) => {
              // fallback if image not found
              e.currentTarget.src = "/app/thumi_import_1Word1gap.jpg";
            }}
          />
          <div className="absolute top-2 left-2 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import Key Word Transformation</span>
            <button
              onClick={downloadSample}
              className="text-indigo-600 hover:text-indigo-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng bài viết lại câu thứ hai với keyword cố định từ 2-5 từ sao cho giữ nguyên nghĩa của câu đầu.
          </p>
        </div>
      </div>

      <div className="p-4 pt-0 space-y-3">
        {status.type && (
          <div
            className={`text-xs p-2.5 rounded-xl flex items-start gap-2 ${
              status.type === "success"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-100"
                : "bg-red-50 text-red-800 border border-red-100"
            }`}
          >
            {status.type === "success" ? (
              <CheckCircle size={14} className="shrink-0 mt-0.5" />
            ) : (
              <AlertCircle size={14} className="shrink-0 mt-0.5" />
            )}
            <span className="font-medium">{status.message}</span>
          </div>
        )}

        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 hover:text-indigo-800 px-3 py-2 rounded-xl transition font-bold text-xs border border-indigo-200 cursor-pointer shadow-sm active:scale-95"
        >
          <Upload size={14} /> Chọn file JSON Key Word Transformation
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
