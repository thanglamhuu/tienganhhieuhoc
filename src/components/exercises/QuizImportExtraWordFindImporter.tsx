import { useRef, ChangeEvent, useState } from "react";
import { Upload, Download, AlertCircle, CheckCircle } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizImportExtraWordFindImporterProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizImportExtraWordFindImporter({
  courseId,
  lessonId,
  onRefresh,
}: QuizImportExtraWordFindImporterProps) {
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
        
        // Validation check for extra word finder exercise structure
        if (!parsed.questions || !Array.isArray(parsed.questions)) {
          setStatus({
            type: "error",
            message: "File JSON không đúng định dạng. Cần có mảng questions.",
          });
          return;
        }

        const exerciseType = parsed.type || "extra_word_find";
        if (exerciseType !== "extra_word_find") {
          setStatus({
            type: "error",
            message: `Loại bài tập không khớp. File có type là '${exerciseType}', cần là 'extra_word_find'.`,
          });
          return;
        }

        // Chuẩn hóa và đồng bộ cờ isExtra với trường answer nếu có sự mâu thuẫn
        const sanitizedQuestions = parsed.questions.map((q: any) => {
          const cleanAns = (q.answer || "").trim().toLowerCase();
          const isMarkedOk =
            cleanAns === "✓" ||
            cleanAns === "✔" ||
            cleanAns === "correct" ||
            cleanAns === "ok" ||
            cleanAns === "right";

          if (cleanAns && !isMarkedOk && Array.isArray(q.tokens)) {
            const hasMatchingToken = q.tokens.some(
              (t: any) => t.text?.replace(/[,.?!]/g, "").trim().toLowerCase() === cleanAns
            );
            if (hasMatchingToken) {
              return {
                ...q,
                tokens: q.tokens.map((t: any) => ({
                  ...t,
                  isExtra: t.text?.replace(/[,.?!]/g, "").trim().toLowerCase() === cleanAns,
                })),
              };
            }
          }
          return q;
        });

        // Add to firestore under quizSections
        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "International friends",
            type: "extra_word_find",
            instruction: parsed.instruction || "Find the extra word in each line.",
            questions: sanitizedQuestions,
            createdAt: new Date().toISOString(),
          }
        );

        setStatus({
          type: "success",
          message: "Import bài tập Find the extra word thành công!",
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
      id: "section_h",
      sectionLabel: "H",
      type: "extra_word_find",
      instruction: "Find the extra word in each line.",
      title: "International friends",
      questions: [
        {
          id: "h1",
          number: 1,
          tokens: [
            { "id": "h1_t1", "text": "I've" },
            { "id": "h1_t2", "text": "been" },
            { "id": "h1_t3", "text": "to", "isExtra": true },
            { "id": "h1_t4", "text": "travelling" },
            { "id": "h1_t5", "text": "round" },
            { "id": "h1_t6", "text": "Europe" },
            { "id": "h1_t7", "text": "all" },
            { "id": "h1_t8", "text": "summer." }
          ],
          answer: "to",
          explanation: "In present continuous/perfect continuous we do not use 'to' before travelling. 'travelling' is the verb-ing."
        }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_extra_word_find.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-extra-word-find-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-amber-400 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/public/app/thumh_import_session_WordFindeExtra.jpg"
            onError={(e) => {
              // Fallback if the path is actually /app/thumh_import_session_WordFindeExtra.jpg
              (e.target as HTMLImageElement).src = "/app/thumh_import_session_WordFindeExtra.jpg";
            }}
            referrerPolicy="no-referrer"
            alt="Find Extra Word Thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import Find the Extra Word</span>
            <button
              onClick={downloadSample}
              className="text-amber-600 hover:text-amber-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng bài đọc từng câu, tìm và loại bỏ một từ thừa không đúng ngữ pháp/ngữ nghĩa.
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
          className="w-full flex items-center justify-center gap-1.5 bg-amber-50 hover:bg-amber-100 text-amber-700 hover:text-amber-800 px-3 py-2 rounded-xl transition font-bold text-xs border border-amber-200 cursor-pointer shadow-sm active:scale-95"
        >
          <Upload size={14} /> Chọn file JSON Extra Word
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
