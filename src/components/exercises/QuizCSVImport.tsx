import React, { useRef } from "react";
import Papa from "papaparse";
import { Upload, Download } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { QuizQuestion } from "../../types";

const getRandom3Char = () => {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 3; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const generateQuestionId = (lId: string) => {
  return `${lId || "BH"}c${getRandom3Char()}`;
};

export interface QuizCSVImportProps {
  courseId: string;
  lessonId: string;
  onRefresh: () => void;
}

export default function QuizCSVImport({
  courseId,
  lessonId,
  onRefresh,
}: QuizCSVImportProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        if (results.errors.length > 0) {
          alert("Lỗi đọc file CSV. Vui lòng kiểm tra lại định dạng file.");
          return;
        }

        const data = results.data as any[];
        const questions: QuizQuestion[] = data
          .map((row) => {
            const questionKey = Object.keys(row).find(k => k.toLowerCase() === 'question') || 'question';
            const correctKey = Object.keys(row).find(k => k.toLowerCase() === 'correct') || 'correct';
            const choiceAKey = Object.keys(row).find(k => k.toLowerCase() === 'choicea') || 'choiceA';
            const choiceBKey = Object.keys(row).find(k => k.toLowerCase() === 'choiceb') || 'choiceB';
            const choiceCKey = Object.keys(row).find(k => k.toLowerCase() === 'choicec') || 'choiceC';
            const choiceDKey = Object.keys(row).find(k => k.toLowerCase() === 'choiced') || 'choiceD';
            const explanationKey = Object.keys(row).find(k => k.toLowerCase() === 'explanation') || 'explanation';

            const question = row[questionKey];
            const correct = row[correctKey];
            const choiceA = row[choiceAKey];
            const choiceB = row[choiceBKey];
            const choiceC = row[choiceCKey];
            const choiceD = row[choiceDKey];
            const explanation = row[explanationKey];
            const hintKey = Object.keys(row).find(k => k.toLowerCase() === 'hint');
            const translationKey = Object.keys(row).find(k => k.toLowerCase() === 'translation');
            const instructionKey = Object.keys(row).find(k => k.toLowerCase() === 'instruction' || k.toLowerCase() === 'passage');

            return {
              rawQuestion: question,
              rawCorrect: correct,
              rawChoiceA: choiceA,
              rawChoiceB: choiceB,
              rawChoiceC: choiceC,
              rawChoiceD: choiceD,
              rawExplanation: explanation,
              rawHint: hintKey ? row[hintKey] : "",
              rawTranslation: translationKey ? row[translationKey] : "",
              rawInstruction: instructionKey ? row[instructionKey] : ""
            };
          })
          .filter((item) => {
            const hasCorrect = item.rawCorrect !== undefined && item.rawCorrect !== null && String(item.rawCorrect).trim() !== "";
            const hasChoices = Boolean(item.rawChoiceA || item.rawChoiceB || item.rawChoiceC || item.rawChoiceD);
            return hasCorrect || hasChoices;
          })
          .map((item) => {
            const rawCorrectStr = item.rawCorrect?.toString()?.trim() || "";
            const rawChoices = [
              item.rawChoiceA,
              item.rawChoiceB,
              item.rawChoiceC,
              item.rawChoiceD
            ]
              .map(val => val?.toString()?.trim())
              .filter((val): val is string => typeof val === "string" && val !== "");

            let options: string[] = [];
            if (rawChoices.length > 0) {
              if (rawChoices.includes(rawCorrectStr)) {
                options = [...rawChoices];
              } else {
                const upper = rawCorrectStr.toUpperCase();
                if (["A", "B", "C", "D"].includes(upper)) {
                  options = [...rawChoices];
                } else {
                  options = [rawCorrectStr, ...rawChoices];
                }
              }
            } else {
              const rawAll = [
                item.rawCorrect,
                item.rawChoiceA,
                item.rawChoiceB,
                item.rawChoiceC,
                item.rawChoiceD
              ]
                .map(val => val?.toString()?.trim())
                .filter((val): val is string => typeof val === "string" && val !== "");
              options = Array.from(new Set(rawAll));
            }

            options = Array.from(new Set(options.filter(Boolean)));

            let correctAnswerIndex = options.indexOf(rawCorrectStr);
            if (correctAnswerIndex === -1) {
              const upper = rawCorrectStr.toUpperCase();
              if (upper === "A" && options.length > 0) correctAnswerIndex = 0;
              else if (upper === "B" && options.length > 1) correctAnswerIndex = 1;
              else if (upper === "C" && options.length > 2) correctAnswerIndex = 2;
              else if (upper === "D" && options.length > 3) correctAnswerIndex = 3;
              else correctAnswerIndex = 0;
            }

            return {
              id: generateQuestionId(lessonId || "BH"),
              question: item.rawQuestion?.toString()?.trim() || "",
              options,
              correctAnswerIndex: correctAnswerIndex >= 0 ? correctAnswerIndex : 0,
              explanation: item.rawExplanation?.toString()?.trim() || "",
              ...(item.rawHint?.toString()?.trim() ? { hint: item.rawHint.toString().trim() } : {}),
              ...(item.rawTranslation?.toString()?.trim() ? { translation: item.rawTranslation.toString().trim() } : {}),
            };
          });

        // Cột tùy chọn "instruction"/"passage": lấy giá trị khác rỗng đầu tiên làm đề bài chung (vd. đoạn văn bài đọc)
        const csvInstruction = (data as any[])
          .map((row: any) => {
            const k = Object.keys(row || {}).find((x) => x.toLowerCase() === "instruction" || x.toLowerCase() === "passage");
            return k ? String(row[k] ?? "").trim() : "";
          })
          .find((v: string) => v) || "";

        if (!questions.length) {
          alert("Không tìm thấy câu hỏi hợp lệ trong CSV. Vui lòng kiểm tra lại tên cột (question, correct, choiceA, choiceB, choiceC, choiceD, explanation).");
          return;
        }

        try {
          await addDoc(
            collection(
              db,
              `courses/${courseId}/lessons/${lessonId}/quizSections`,
            ),
            {
              title: "Trắc nghiệm từ File CSV",
              type: "imported",
              questions,
              ...(csvInstruction ? { instruction: csvInstruction } : {}),
              createdAt: new Date().toISOString(),
            },
          );
          alert("Import câu hỏi trắc nghiệm từ file CSV thành công!");
          onRefresh();
        } catch (err) {
          console.error(err);
          alert("Đã xảy ra lỗi khi lưu trắc nghiệm vào cơ sở dữ liệu.");
        }
      },
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const downloadCSVSample = () => {
    const csvContent = "question,correct,choiceA,choiceB,choiceC,choiceD,explanation\n" +
      "\"Elizabeth usually ______ to bed at around eleven o’clock.\",\"goes\",\"is going\",\"go\",\"went\",\"\",\"Thì hiện tại đơn diễn tả một thói quen thường xuyên xảy ra ở hiện tại (usually).\"\n" +
      "\"My parents ______ in a small house in the countryside.\",\"live\",\"are living\",\"lives\",\"living\",\"\",\"Sự thật hiển nhiên/tình trạng lâu dài dùng hiện tại đơn.\"\n" +
      "\"Do you like coffee?\",\"Yes, I do\",\"No, I don't\",\"\",\"\",\"\",\"Câu hỏi Yes/No đơn giản với 2 lựa chọn.\"";

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "mau_trac_nghiem.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div id="quiz-csv-import-container" className="flex-1 bg-white border border-slate-200 p-6 rounded-2xl text-sm shadow-sm flex flex-col justify-between space-y-4">
      <div className="space-y-2">
        <h4 className="text-base font-bold text-slate-800 flex items-center justify-between">
          <span>1. Đề trắc nghiệm (.CSV)</span>
          <button
            onClick={downloadCSVSample}
            className="flex items-center gap-1.5 text-purple-600 hover:text-purple-800 font-bold hover:underline transition cursor-pointer text-xs bg-purple-50 hover:bg-purple-100 px-3 py-1 rounded-lg border border-purple-200"
          >
            <Download size={14} /> Tải file mẫu CSV
          </button>
        </h4>
        <p className="text-xs text-slate-500 leading-relaxed">
          Tải câu hỏi trắc nghiệm hỗ trợ linh hoạt 2, 3 hoặc 4 lựa chọn (cho phép để trống cột question).
        </p>
        <p className="text-xs text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded-xl border border-slate-100">
          Các cột: <code className="bg-white px-1 py-0.5 rounded font-mono text-purple-600 border border-slate-200 font-bold">question, correct, choiceA, choiceB, choiceC, choiceD, explanation</code>
        </p>
      </div>

      <div className="pt-2">
        <button
          onClick={() => fileInputRef.current?.click()}
          className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white px-4 py-2.5 rounded-xl hover:bg-purple-700 transition font-bold shadow-sm cursor-pointer"
        >
          <Upload size={18} /> Chọn file CSV tải lên
        </button>
        <input
          type="file"
          accept=".csv"
          ref={fileInputRef}
          onChange={handleImportCSV}
          className="hidden"
        />
      </div>
    </div>
  );
}
