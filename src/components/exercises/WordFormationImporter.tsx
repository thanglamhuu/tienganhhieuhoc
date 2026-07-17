import { useRef, ChangeEvent, useState } from "react";
import { Upload, Download, AlertCircle, CheckCircle } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface WordFormationImporterProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function WordFormationImporter({
  courseId,
  lessonId,
  onRefresh,
}: WordFormationImporterProps) {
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
        
        // Validation check for word_formation_capitals exercise structure
        if (!parsed.questions || !Array.isArray(parsed.questions)) {
          setStatus({
            type: "error",
            message: "File JSON không đúng định dạng. Cần có mảng questions.",
          });
          return;
        }

        const exerciseType = parsed.type || "word_formation_capitals";
        if (exerciseType !== "word_formation_capitals") {
          setStatus({
            type: "error",
            message: `Loại bài tập không khớp. File có type là '${exerciseType}', cần là 'word_formation_capitals'.`,
          });
          return;
        }

        // Normalize questions
        const normalizedQuestions = parsed.questions.map((q: any, idx: number) => {
          const gaps = (q.gaps || []).map((gap: any, gapIdx: number) => ({
            gapId: gap.gapId || `${q.id || "q_" + idx}_g${gapIdx + 1}`,
            answer: String(gap.answer || "").trim(),
            baseWord: String(gap.baseWord || "").trim().toUpperCase(),
            number: gap.number || (idx * 2 + gapIdx + 1),
            explanation: String(gap.explanation || gap.explain || gap.explaination || "").trim(),
          }));

          return {
            id: q.id || `q_${Math.random().toString(36).substr(2, 9)}`,
            number: q.number || idx + 1,
            textBeforeGap: q.textBeforeGap || "",
            textAfterGap: q.textAfterGap || "",
            textAfterGap2: q.textAfterGap2 || "",
            gaps,
          };
        });

        // Add to firestore under quizSections
        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Word Formation",
            type: "word_formation_capitals",
            instruction: parsed.instruction || "Use the word given in capitals to form a word that fits the gap.",
            questions: normalizedQuestions,
            createdAt: new Date().toISOString(),
          }
        );

        setStatus({
          type: "success",
          message: "Import bài tập Word Formation (Capitals) thành công!",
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
      type: "word_formation_capitals",
      instruction: "Use the word given in capitals to form a word that fits the gap.",
      title: "Word Formation",
      questions: [
        {
          id: "h1",
          number: 1,
          textBeforeGap: "It’s not always easy being a",
          textAfterGap: ". You spend half your time making",
          textAfterGap2: " for your holiday.",
          gaps: [
            {
              gapId: "h1_g1",
              answer: "tourist",
              baseWord: "TOUR",
              explanation: "being a + danh từ chỉ người ở số ít (tourist)."
            },
            {
              gapId: "h1_g2",
              answer: "arrangements",
              baseWord: "ARRANGE",
              explanation: "make arrangements for (sắp xếp cho cái gì) - danh từ số nhiều."
            }
          ]
        },
        {
          id: "h2",
          number: 2,
          textBeforeGap: "and the other half worrying about sticking to the",
          textAfterGap: ". I think it’s relaxing sometimes.",
          gaps: [
            {
              gapId: "h2_g1",
              answer: "timetable",
              baseWord: "TIME",
              explanation: "sticking to the timetable (tuân thủ thời gian biểu) - danh từ ghép."
            }
          ]
        },
        {
          id: "h3",
          number: 3,
          textBeforeGap: "There are no",
          textAfterGap: " problems, you don't need someone to be the",
          textAfterGap2: " and you know that the local",
          gaps: [
            {
              gapId: "h3_g1",
              answer: "cultural",
              baseWord: "CULTURE"
            },
            {
              gapId: "h3_g2",
              answer: "photographer",
              baseWord: "PHOTOGRAPH"
            }
          ]
        },
        {
          id: "h4",
          number: 4,
          textBeforeGap: "inhabitants",
          textAfterGap: " are always friendly!",
          gaps: [
            {
              gapId: "h4_g1",
              answer: "inhabitants",
              baseWord: "INHABIT"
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
    link.setAttribute("download", "mau_word_formation_capitals.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-word-formation-capitals-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-indigo-400 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/app/thum2h_import_session_WordFormartion.jpg"
            referrerPolicy="no-referrer"
            alt="Word Formation Thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-indigo-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import Word Formation</span>
            <button
              onClick={downloadSample}
              className="text-indigo-600 hover:text-indigo-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng bài Word Formation: Biến đổi từ gốc IN HOA ở cuối dòng thành dạng từ phù hợp (danh/động/tính/trạng) để điền vào ô trống.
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
          <Upload size={14} /> Chọn file JSON Word Formation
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
