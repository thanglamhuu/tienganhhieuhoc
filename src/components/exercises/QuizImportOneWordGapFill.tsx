import { useRef, ChangeEvent, useState } from "react";
import { Upload, Download, AlertCircle, CheckCircle } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizImportOneWordGapFillProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizImportOneWordGapFill({
  courseId,
  lessonId,
  onRefresh,
}: QuizImportOneWordGapFillProps) {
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
        
        // Validation check for one_word_gap_fill exercise structure
        if (!parsed.paragraphSegments || !Array.isArray(parsed.paragraphSegments)) {
          setStatus({
            type: "error",
            message: "File JSON không đúng định dạng. Cần có mảng paragraphSegments.",
          });
          return;
        }

        const exerciseType = parsed.type || "one_word_gap_fill";
        if (exerciseType !== "one_word_gap_fill") {
          setStatus({
            type: "error",
            message: `Loại bài tập không khớp. File có type là '${exerciseType}', cần là 'one_word_gap_fill'.`,
          });
          return;
        }

        // Normalize segments: guarantee acceptedAnswers is populated for each gap
        const normalizedSegments = parsed.paragraphSegments.map((seg: any) => {
          if (seg.type === "gap") {
            const accepted: string[] = [];
            if (seg.answer) accepted.push(String(seg.answer).trim());
            if (Array.isArray(seg.acceptedAnswers)) {
              seg.acceptedAnswers.forEach((ans: any) => {
                const cleanAns = String(ans).trim();
                if (cleanAns && !accepted.includes(cleanAns)) {
                  accepted.push(cleanAns);
                }
              });
            } else if (typeof seg.acceptedAnswers === "string") {
              const cleanAns = String(seg.acceptedAnswers).trim();
              if (cleanAns && !accepted.includes(cleanAns)) {
                accepted.push(cleanAns);
              }
            }

            return {
              type: "gap",
              id: seg.id || `gap_${Math.random().toString(36).substr(2, 9)}`,
              answer: seg.answer || accepted[0] || "",
              acceptedAnswers: accepted,
              explanation: seg.explanation || "",
            };
          } else {
            return {
              type: "text",
              value: seg.value || "",
            };
          }
        });

        // Add to firestore under quizSections
        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Holiday Blues",
            type: "one_word_gap_fill",
            instruction: parsed.instruction || "Điền MỘT TỪ vào mỗi gap để hoàn thành đoạn văn có nghĩa và đúng ngữ pháp.",
            paragraphSegments: normalizedSegments,
            questions: [], // One word gap fill uses paragraphSegments, but we can set questions as empty to comply with type
            createdAt: new Date().toISOString(),
          }
        );

        setStatus({
          type: "success",
          message: "Import bài tập Write one word in each gap thành công!",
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
      id: "section_i",
      sectionLabel: "I",
      type: "one_word_gap_fill",
      title: "Holiday Blues",
      instruction: "Điền MỘT TỪ vào mỗi gap để hoàn thành đoạn văn có nghĩa và đúng ngữ pháp.",
      paragraphSegments: [
        { "type": "text", "value": "‘You’ve (1) " },
        { "type": "gap", "id": "i1", "answer": "been", "acceptedAnswers": ["been"], "explanation": "We use been in present perfect continuous tense." },
        { "type": "text", "value": " looking at that timetable for the last ten minutes. It can’t be that confusing!’ said Sheila angrily.\n‘I (2) " },
        { "type": "gap", "id": "i2", "answer": "do", "acceptedAnswers": ["do", "only"], "explanation": "We can use 'do' to emphasize verbs: 'I do wish...'" },
        { "type": "text", "value": " wish you’d be quiet! I’ve (3) " },
        { "type": "gap", "id": "i3", "answer": "got", "acceptedAnswers": ["got", "had"], "explanation": "'have got a headache' or 'have had a headache'." },
        { "type": "text", "value": " a splitting headache thanks to you!’ replied Matt.\n‘Mum! Dad! Please!’ said Alison. ‘You’re both (4) " },
        { "type": "gap", "id": "i4", "answer": "being", "acceptedAnswers": ["being"], "explanation": "'you are being very silly' describes a temporary behavior." },
        { "type": "text", "value": " very silly. (5) " },
        { "type": "gap", "id": "i5", "answer": "There", "acceptedAnswers": ["There"], "explanation": "'There is no point' is a standard idiom." },
        { "type": "text", "value": " is no point at all in blaming each other. That’s not going to help us find out what time the next train to Budapest is due to leave.’\n‘You (6) " },
        { "type": "gap", "id": "i6", "answer": "are", "acceptedAnswers": ["are"], "explanation": "'You are quite right' is standard." },
        { "type": "text", "value": " quite right, darling. I (7) " },
        { "type": "gap", "id": "i7", "answer": "am", "acceptedAnswers": ["am"], "explanation": "'I am sorry' is standard." },
        { "type": "text", "value": " sorry,’ said Sheila.\n‘Me too,’ mumbled Matt. ‘Now, let’s have another look at this timetable. Well, it (8) " },
        { "type": "gap", "id": "i8", "answer": "looks", "acceptedAnswers": ["looks", "seems"], "explanation": "'looks like' or 'seems like' means appears." },
        { "type": "text", "value": " like we (9) " },
        { "type": "gap", "id": "i9", "answer": "have", "acceptedAnswers": ["have"], "explanation": "'we have definitely missed' is present perfect." },
        { "type": "text", "value": " definitely missed the last train today. That was the 18.20 we just missed, wasn’t it?’" }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_one_word_gap_fill.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-one-word-gapfill-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-indigo-400 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/app/thumi_import_1Word1gap.jpg"
            referrerPolicy="no-referrer"
            alt="One Word Gap Fill Thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import One Word Gap Fill</span>
            <button
              onClick={downloadSample}
              className="text-indigo-600 hover:text-indigo-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng bài Cloze test: đọc một đoạn văn hoàn chỉnh và tự điền đúng MỘT TỪ duy nhất vào mỗi chỗ trống.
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
          <Upload size={14} /> Chọn file JSON One Word Gap Fill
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
