import { useRef, ChangeEvent, useState } from "react";
import { Upload, Download, AlertCircle, CheckCircle } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizImportSentenceMatchExerciseProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizImportSentenceMatchExercise({
  courseId,
  lessonId,
  onRefresh,
}: QuizImportSentenceMatchExerciseProps) {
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
        
        // Validation check for matching exercise structure
        if (!parsed.leftItems || !parsed.rightItems || !Array.isArray(parsed.leftItems) || !Array.isArray(parsed.rightItems)) {
          setStatus({
            type: "error",
            message: "File JSON không đúng định dạng. Cần có leftItems và rightItems làm danh sách vế câu.",
          });
          return;
        }

        const exerciseType = parsed.type || "sentence_match";
        if (exerciseType !== "sentence_match" && exerciseType !== "sentence_matching") {
          setStatus({
            type: "error",
            message: `Loại bài tập không khớp. File có type là '${exerciseType}', cần là 'sentence_match'.`,
          });
          return;
        }

        // Pair left items with right items based on matchId
        const normalizedQuestions = parsed.leftItems.map((leftItem: any, index: number) => {
          // Find corresponding right item where rightItem.matchId equals leftItem.id
          const rightItem = parsed.rightItems.find(
            (r: any) => String(r.matchId).trim() === String(leftItem.id).trim()
          );

          return {
            id: leftItem.id || `sm_${Date.now()}_${index}`,
            left: String(leftItem.text || "").trim(),
            right: rightItem ? String(rightItem.text || "").trim() : "",
            explanation: rightItem?.explanation || rightItem?.explain || leftItem?.explanation || "",
          };
        });

        // Add to firestore under quizSections
        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Match to make sentences",
            type: "sentence_matching",
            instruction: parsed.instruction || "Match the sentence starters on the left with the correct endings on the right.",
            questions: normalizedQuestions,
            createdAt: new Date().toISOString(),
          }
        );

        setStatus({
          type: "success",
          message: "Import bài tập Match to make sentences thành công!",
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
      id: "section_g",
      sectionLabel: "G",
      type: "sentence_match",
      title: "G. Match to make sentences.",
      instruction: "Match to make sentences.",
      leftItems: [
        { "id": "g1", "text": "I think" },
        { "id": "g2", "text": "I'm thinking" },
        { "id": "g3", "text": "Phil's looking" },
        { "id": "g4", "text": "Phil looks" },
        { "id": "g5", "text": "Claire has" },
        { "id": "g6", "text": "Claire is having" },
        { "id": "g7", "text": "Andy is" },
        { "id": "g8", "text": "Andy is being" }
      ],
      rightItems: [
        { "id": "A", "text": "darker hair than her sister.", "matchId": "g5", "explanation": "'has' represents possession of a feature." },
        { "id": "B", "text": "I'm going to buy the new Racetrack CD.", "matchId": "g1", "explanation": "Because 'think' is a state verb expressing a sudden opinion/belief." },
        { "id": "C", "text": "a haircut at the moment.", "matchId": "g6", "explanation": "'is having' represents an action happening now." },
        { "id": "D", "text": "for his glasses. Have you seen them?", "matchId": "g3", "explanation": "'is looking for' means searching." },
        { "id": "E", "text": "not old enough to drive a car.", "matchId": "g7", "explanation": "'is' describes a permanent state or age characteristic." },
        { "id": "F", "text": "of getting Dad a CD for his birthday.", "matchId": "g2", "explanation": "'am thinking of' expresses a mental process/action." },
        { "id": "G", "text": "very annoying at the moment!", "matchId": "g8", "explanation": "'is being' describes temporary behavior." },
        { "id": "H", "text": "like he needs a holiday!", "matchId": "g4", "explanation": "'looks' as a linking verb means appears." }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_sentence_matching.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-sentence-match-grammar-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-emerald-400 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/app/thumg_import_session_MatchMakeSentence.jpg"
            referrerPolicy="no-referrer"
            alt="Grammar Sentence Matching Thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import Grammar Sentence Matching</span>
            <button
              onClick={downloadSample}
              className="text-emerald-600 hover:text-emerald-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng bài ghép hai vế câu đầu và sau để kiểm tra cấu trúc ngữ pháp và ngữ nghĩa.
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
          className="w-full flex items-center justify-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 hover:text-emerald-800 px-3 py-2 rounded-xl transition font-bold text-xs border border-emerald-200 cursor-pointer shadow-sm active:scale-95"
        >
          <Upload size={14} /> Chọn file Matching JSON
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
