import { useRef, ChangeEvent, useState } from "react";
import { Upload, Download, AlertCircle, CheckCircle } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizImportGrammarTenseChoiceExerciseProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizImportGrammarTenseChoiceExercise({
  courseId,
  lessonId,
  onRefresh,
}: QuizImportGrammarTenseChoiceExerciseProps) {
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

        // Validation check for grammar_tense_choice exercise structure
        if (!parsed.paragraphSegments || !Array.isArray(parsed.paragraphSegments)) {
          setStatus({
            type: "error",
            message: "File JSON không đúng định dạng. Cần có mảng paragraphSegments.",
          });
          return;
        }

        const exerciseType = parsed.type || "grammar_tense_choice";
        if (exerciseType !== "grammar_tense_choice") {
          setStatus({
            type: "error",
            message: `Loại bài tập không khớp. File có type là '${exerciseType}', cần là 'grammar_tense_choice'.`,
          });
          return;
        }

        // Normalize segments
        const normalizedSegments = parsed.paragraphSegments.map((seg: any, idx: number) => {
          if (seg.type === "text") {
            return {
              type: "text",
              value: String(seg.value || ""),
            };
          } else if (seg.type === "choice") {
            const uniqueGroupId = seg.choiceGroupId || `choice_${idx}_${Date.now()}`;
            const options = (seg.options || []).map((opt: any, optIdx: number) => ({
              id: opt.id || `${uniqueGroupId}_o${optIdx + 1}`,
              text: String(opt.text || "").trim(),
              isCorrect: !!opt.isCorrect,
              explanation: opt.explanation ? String(opt.explanation).trim() : undefined,
            }));

            return {
              type: "choice",
              choiceGroupId: uniqueGroupId,
              options,
            };
          }
          return seg;
        });

        // Add to firestore under quizSections
        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Tense Contrast",
            type: "grammar_tense_choice",
            instruction: parsed.instruction || "Circle the correct word or phrase.",
            paragraphSegments: normalizedSegments,
            createdAt: new Date().toISOString(),
          }
        );

        setStatus({
          type: "success",
          message: "Import bài tập Grammar Tense Choice thành công!",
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
      id: "section_c",
      sectionLabel: "C",
      type: "grammar_tense_choice",
      instruction: "Circle the correct word or phrase.",
      title: "Dear Lisa",
      paragraphSegments: [
        {
          "type": "text",
          "value": "Dear Lisa,\nThanks for your letter. I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c1",
          "options": [
            { "id": "c1_o1", "text": "just left", "isCorrect": false, "explanation": "Sai, vì hành động xảy ra trước khi nhìn thấy người đưa thư, cần chia thì Quá khứ hoàn thành." },
            { "id": "c1_o2", "text": "had just left", "isCorrect": true, "explanation": "Đúng, dùng Quá khứ hoàn thành để tả hành động đã xảy ra trước một hành động khác trong quá khứ." }
          ]
        },
        {
          "type": "text",
          "value": " for school when I saw the postman and he "
        },
        {
          "type": "choice",
          "choiceGroupId": "c2",
          "options": [
            { "id": "c2_o1", "text": "gave", "isCorrect": true, "explanation": "Đúng, hành động xen vào hoặc xảy ra nối tiếp trong quá khứ chia Quá khứ đơn." },
            { "id": "c2_o2", "text": "had given", "isCorrect": false, "explanation": "Sai, không cần dùng thì Quá khứ hoàn thành ở đây vì hành động không xảy ra trước hành động nhìn thấy." }
          ]
        },
        {
          "type": "text",
          "value": " it to me. It was really funny! I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c3",
          "options": [
            { "id": "c3_o1", "text": "read", "isCorrect": true },
            { "id": "c3_o2", "text": "had read", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " it during maths and it "
        },
        {
          "type": "choice",
          "choiceGroupId": "c4",
          "options": [
            { "id": "c4_o1", "text": "made", "isCorrect": true },
            { "id": "c4_o2", "text": "had made", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " me laugh. I almost "
        },
        {
          "type": "choice",
          "choiceGroupId": "c5",
          "options": [
            { "id": "c5_o1", "text": "got", "isCorrect": true },
            { "id": "c5_o2", "text": "had got", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " in trouble!\nAnyway, I’m excited because I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c6",
          "options": [
            { "id": "c6_o1", "text": "had", "isCorrect": true },
            { "id": "c6_o2", "text": "had had", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " my first judo lesson yesterday. I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c7",
          "options": [
            { "id": "c7_o1", "text": "was", "isCorrect": true },
            { "id": "c7_o2", "text": "had been", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " late for the lesson because when I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c8",
          "options": [
            { "id": "c8_o1", "text": "got", "isCorrect": true },
            { "id": "c8_o2", "text": "had got", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " there, I suddenly realised I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c9",
          "options": [
            { "id": "c9_o1", "text": "left", "isCorrect": false },
            { "id": "c9_o2", "text": "had left", "isCorrect": true }
          ]
        },
        {
          "type": "text",
          "value": " my judo suit at home! So I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c10",
          "options": [
            { "id": "c10_o1", "text": "went", "isCorrect": true },
            { "id": "c10_o2", "text": "had gone", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " all the way home and when I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c11",
          "options": [
            { "id": "c11_o1", "text": "got", "isCorrect": true },
            { "id": "c11_o2", "text": "had got", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " back, the lesson "
        },
        {
          "type": "choice",
          "choiceGroupId": "c12",
          "options": [
            { "id": "c12_o1", "text": "already began", "isCorrect": false },
            { "id": "c12_o2", "text": "had already begun", "isCorrect": true }
          ]
        },
        {
          "type": "text",
          "value": ".\nThe instructor was really nice, though, and I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c13",
          "options": [
            { "id": "c13_o1", "text": "learned", "isCorrect": true },
            { "id": "c13_o2", "text": "had learned", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " how to do some basic throws. Can't wait till next time!\nWhat about you and your taekwondo? The last time I "
        },
        {
          "type": "choice",
          "choiceGroupId": "c14",
          "options": [
            { "id": "c14_o1", "text": "spoke", "isCorrect": true },
            { "id": "c14_o2", "text": "had spoken", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " to you, you "
        },
        {
          "type": "choice",
          "choiceGroupId": "c15",
          "options": [
            { "id": "c15_o1", "text": "talked", "isCorrect": true },
            { "id": "c15_o2", "text": "had talked", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": " about giving it up. What "
        },
        {
          "type": "choice",
          "choiceGroupId": "c16",
          "options": [
            { "id": "c16_o1", "text": "did you decide", "isCorrect": true },
            { "id": "c16_o2", "text": "had you decided", "isCorrect": false }
          ]
        },
        {
          "type": "text",
          "value": "?\nI think that's all for now. My mum and I are going shopping shortly, so I'd better post this.\nSpeak to you soon.\n\nLove,\nCharlotte"
        }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_grammar_tense_choice.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-grammar-tense-choice-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-emerald-400 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/app/thum3c_import_Grammar_Multiple_Choice.jpg"
            referrerPolicy="no-referrer"
            alt="Grammar Tense Choice Thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import Tense Contrast</span>
            <button
              onClick={downloadSample}
              className="text-emerald-600 hover:text-emerald-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng bài Grammar Multiple Choice - Tense Contrast: Chọn đáp án đúng giữa 2 lựa chọn động từ để hoàn thành đoạn văn hoặc email.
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
          <Upload size={14} /> Chọn file JSON Tense Contrast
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
