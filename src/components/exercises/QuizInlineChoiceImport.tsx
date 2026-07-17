import { useRef, ChangeEvent } from "react";
import { Upload, Download } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizInlineChoiceImportProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizInlineChoiceImport({
  courseId,
  lessonId,
  onRefresh,
}: QuizInlineChoiceImportProps) {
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

        const exerciseType = parsed.type || "inline_choice";
        if (exerciseType !== "inline_choice") {
          alert(`File JSON không đúng loại. Bạn đang import ở mục 'Import Inline Choice', nhưng file có type là '${exerciseType}'.`);
          return;
        }

        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Bài tập Inline Choice",
            type: "inline_choice",
            instruction: parsed.instruction || "",
            questions: parsed.questions,
            createdAt: new Date().toISOString(),
          }
        );

        alert("Import bài tập Inline Choice thành công!");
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
      title: "Bài tập Lựa chọn từ/cụm từ đúng",
      type: "inline_choice",
      instruction: "Circle the correct word or phrase.",
      questions: [
        {
          id: "q1",
          segments: [
            { type: "text", value: "Elizabeth " },
            {
              type: "choice",
              choiceGroupId: "q1_g1",
              options: [
                { id: "q1_g1_o1", text: "usually goes", isCorrect: true },
                { id: "q1_g1_o2", text: "is usually going", isCorrect: false }
              ]
            },
            { type: "text", value: " to bed at around eleven o’clock." }
          ],
          explanation: "usually + hiện tại đơn chỉ hành động lặp đi lặp lại như một thói quen."
        },
        {
          id: "q2",
          segments: [
            { type: "text", value: "I don’t go / I’m not going out much during the week but " },
            {
              type: "choice",
              choiceGroupId: "q2_g1",
              options: [
                { id: "q2_g1_o1", text: "I always try", isCorrect: true },
                { id: "q2_g1_o2", text: "I’m always trying", isCorrect: false }
              ]
            },
            { type: "text", value: " to go out somewhere on Saturday night." }
          ],
          explanation: "always try diễn tả một nỗ lực đều đặn, thói quen tốt."
        }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_inline_choice.json");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="quiz-inline-choice-import-card"
      className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between hover:border-purple-300 transition duration-300"
    >
      <div>
        <div className="relative h-36 bg-slate-100 overflow-hidden border-b border-slate-100">
          <img
            src="/app/thum_import_session_InlineChoice.jpg"
            referrerPolicy="no-referrer"
            alt="Inline Choice Thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute top-2 left-2 bg-purple-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md uppercase tracking-wide">
            JSON
          </div>
        </div>
        <div className="p-4 space-y-2">
          <h4 className="text-sm font-bold text-slate-800 flex items-center justify-between">
            <span>Import Inline Choice</span>
            <button
              onClick={downloadSample}
              className="text-purple-600 hover:text-purple-800 transition cursor-pointer"
              title="Tải file mẫu"
            >
              <Download size={16} />
            </button>
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Dạng chọn từ hoặc cụm từ chính xác giữa các phương án hiển thị trong câu.
          </p>
        </div>
      </div>

      <div className="p-4 pt-0">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-1.5 bg-purple-50 hover:bg-purple-100 text-purple-700 hover:text-purple-800 px-3 py-2 rounded-xl transition font-bold text-xs border border-purple-200 cursor-pointer shadow-sm active:scale-95"
        >
          <Upload size={14} /> Chọn file Inline Choice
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
