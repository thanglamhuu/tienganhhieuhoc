import { useRef, ChangeEvent, useState } from "react";
import { Upload, Download, AlertCircle, CheckCircle } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";

export interface QuizImportPhrasalVerbTransformationProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizImportPhrasalVerbTransformation({
  courseId,
  lessonId,
  onRefresh,
}: QuizImportPhrasalVerbTransformationProps) {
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
        
        // Validation check for phrasal_verb_transformation exercise structure
        if (!parsed.questions || !Array.isArray(parsed.questions)) {
          setStatus({
            type: "error",
            message: "File JSON không đúng định dạng. Cần có mảng questions.",
          });
          return;
        }

        const exerciseType = parsed.type || "phrasal_verb_transformation";
        if (exerciseType !== "phrasal_verb_transformation") {
          setStatus({
            type: "error",
            message: `Loại bài tập không khớp. File có type là '${exerciseType}', cần là 'phrasal_verb_transformation'.`,
          });
          return;
        }

        // Normalize questions
        const normalizedQuestions = parsed.questions.map((q: any, index: number) => {
          const accepted: string[] = [];
          if (q.answer) accepted.push(String(q.answer).trim());
          if (Array.isArray(q.acceptedAnswers)) {
            q.acceptedAnswers.forEach((ans: any) => {
              const cleanAns = String(ans).trim();
              if (cleanAns && !accepted.includes(cleanAns)) {
                accepted.push(cleanAns);
              }
            });
          } else if (typeof q.acceptedAnswers === "string") {
            const cleanAns = String(q.acceptedAnswers).trim();
            if (cleanAns && !accepted.includes(cleanAns)) {
              accepted.push(cleanAns);
            }
          }

          return {
            id: q.id || `q_pv_${Date.now()}_${index}`,
            number: q.number || index + 1,
            sentenceSegments: q.sentenceSegments || [
              { type: "text", value: q.sentence || "" }
            ],
            acceptedAnswers: accepted,
            explanation: q.explanation || q.explain || "",
          };
        });

        // Add to firestore under quizSections
        await addDoc(
          collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
          {
            title: parsed.title || "Phrasal Verb Transformation",
            type: "phrasal_verb_transformation",
            instruction: parsed.instruction || "Write a phrasal verb in the correct form to replace the words in italics. Add any other words you need.",
            questions: normalizedQuestions,
            createdAt: new Date().toISOString(),
          }
        );

        setStatus({
          type: "success",
          message: `Import bài tập Phrasal Verb Transformation thành công (${normalizedQuestions.length} câu)!`,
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
      id: "section_d",
      sectionLabel: "D",
      type: "phrasal_verb_transformation",
      title: "Phrasal Verb Transformation",
      instruction: "Write a phrasal verb in the correct form to replace the words in italics. Add any other words you need.",
      questions: [
        {
          id: "pv1",
          number: 1,
          sentenceSegments: [
            { "type": "text", "value": "We can " },
            { "type": "italic", "value": "start our journey" },
            { "type": "text", "value": " towards the mountains at dawn." }
          ],
          acceptedAnswers: ["set off", "set out"],
          explanation: "Set off/set out nghĩa là bắt đầu một chuyến đi."
        },
        {
          id: "pv2",
          number: 2,
          sentenceSegments: [
            { "type": "text", "value": "Dad fetched the luggage while Mum " },
            { "type": "italic", "value": "registered" },
            { "type": "text", "value": " at the hotel." }
          ],
          acceptedAnswers: ["checked in"],
          explanation: "Check in nghĩa là làm thủ tục nhận phòng ở khách sạn."
        },
        {
          id: "pv3",
          number: 3,
          sentenceSegments: [
            { "type": "text", "value": "I asked the taxi driver to " },
            { "type": "italic", "value": "let me get out" },
            { "type": "text", "value": " outside the train station." }
          ],
          acceptedAnswers: ["drop me off"],
          explanation: "Drop someone off nghĩa là chở ai đến một nơi rồi cho họ xuống xe."
        },
        {
          id: "pv4",
          number: 4,
          sentenceSegments: [
            { "type": "text", "value": "Oh, no! I've forgotten my passport! We'll have to " },
            { "type": "italic", "value": "go back" },
            { "type": "text", "value": " and get it!" }
          ],
          acceptedAnswers: ["turn round", "turn around"],
          explanation: "Turn round/turn around nghĩa là quay lại hoặc đổi hướng để trở về."
        },
        {
          id: "pv5",
          number: 5,
          sentenceSegments: [
            { "type": "text", "value": "The most exciting moment is when the plane " },
            { "type": "italic", "value": "leaves the ground" },
            { "type": "text", "value": "." }
          ],
          acceptedAnswers: ["takes off"],
          explanation: "Take off nghĩa là cất cánh, dùng cho máy bay rời khỏi mặt đất."
        },
        {
          id: "pv6",
          number: 6,
          sentenceSegments: [
            { "type": "text", "value": "Stop the car! I think we've " },
            { "type": "italic", "value": "hit" },
            { "type": "text", "value": " a dog." }
          ],
          acceptedAnswers: ["run over"],
          explanation: "Run over nghĩa là đâm hoặc cán phải ai/cái gì bằng xe."
        },
        {
          id: "pv7",
          number: 7,
          sentenceSegments: [
            { "type": "text", "value": "I don't think a horse can ever " },
            { "type": "italic", "value": "stay at the same speed as" },
            { "type": "text", "value": " a car." }
          ],
          acceptedAnswers: ["keep up with"],
          explanation: "Keep up with nghĩa là theo kịp hoặc giữ cùng tốc độ với ai/cái gì."
        }
      ]
    };

    const jsonContent = JSON.stringify(sampleObj, null, 2);
    const blob = new Blob([jsonContent], { type: "application/json;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "sample_phrasal_verb_transformation.json");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-4">
      <div className="flex items-start gap-4">
        {/* Thumbnail Preview with Fallback */}
        <div className="w-32 h-24 bg-slate-200 rounded-xl border overflow-hidden shrink-0">
          <img
            src="/app/thum2d_import_1Cau1Word1gap.jpg"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/public/app/thum2d_import_1Cau1Word1gap.jpg";
            }}
            alt="Phrasal Verb Transformation Import Thumbnail"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-1">
          <h4 className="font-bold text-slate-800 text-sm md:text-base">
            Dạng bài: Phrasal Verb Transformation
          </h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Học viên sẽ thay thế các cụm từ in nghiêng bằng phrasal verb thích hợp và chia đúng thì/chủ ngữ.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            <button
              onClick={downloadSample}
              className="flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 font-semibold rounded-xl text-xs border border-slate-200 transition shadow-sm active:scale-95 cursor-pointer"
            >
              <Download size={14} /> Tải file mẫu
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs transition shadow-sm hover:shadow active:scale-95 cursor-pointer"
            >
              <Upload size={14} /> Chọn file JSON
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImport}
              accept=".json"
              className="hidden"
            />
          </div>
        </div>
      </div>

      {status.type && (
        <div
          className={`p-3.5 rounded-xl text-xs md:text-sm flex items-start gap-2.5 transition animate-fade-in ${
            status.type === "success"
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-red-50 border border-red-200 text-red-800"
          }`}
        >
          {status.type === "success" ? (
            <CheckCircle className="text-emerald-600 shrink-0 mt-0.5" size={16} />
          ) : (
            <AlertCircle className="text-red-600 shrink-0 mt-0.5" size={16} />
          )}
          <span className="font-medium">{status.message}</span>
        </div>
      )}
    </div>
  );
}
