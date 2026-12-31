import { useEffect, useState } from "react";
import { Send, RotateCcw, Award, X, ChevronRight, Timer } from "lucide-react";
import RichInline, { stripInlineTags } from "./RichInline";
import { QuizSection } from "../../types";

export interface ExamSectionResult {
  quiz: QuizSection;
  correct: number;
  total: number;
  answered: number;
  /** Câu trắc nghiệm làm sai hoặc bỏ trống (chỉ có với dạng trắc nghiệm) */
  wrong: { id: string; label: string; yours?: string; right: string }[];
}

const fmt = (n: number) => (Math.round(n * 100) / 100).toString().replace(".", ",");

/** Thanh nộp bài nổi cho bài học dạng đề thi + bảng kết quả */
export default function ExamSubmitBar({
  results,
  scale,
  submitted,
  onSubmit,
  onRetry,
  minutes,
  timerKey,
}: {
  results: ExamSectionResult[];
  scale: number;
  submitted: boolean;
  onSubmit: () => void;
  onRetry: () => void;
  minutes?: number;
  /** khóa localStorage lưu lúc bắt đầu làm bài */
  timerKey?: string;
}) {
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(Date.now());
  const total = results.reduce((a, r) => a + r.total, 0);
  const correct = results.reduce((a, r) => a + r.correct, 0);
  const answered = results.reduce((a, r) => a + Math.min(r.answered, r.total), 0);
  const score = total ? (correct / total) * scale : 0;
  const perItem = total ? scale / total : 0;

  // Đồng hồ: bắt đầu tính khi chọn câu đầu tiên
  const startRaw = timerKey ? localStorage.getItem(timerKey) : null;
  useEffect(() => {
    if (timerKey && answered > 0 && !localStorage.getItem(timerKey)) localStorage.setItem(timerKey, String(Date.now()));
  }, [answered, timerKey]);
  useEffect(() => {
    if (!minutes || submitted) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [minutes, submitted]);
  const left = minutes && startRaw ? Math.round(minutes * 60 - (now - Number(startRaw)) / 1000) : null;
  const clock = left === null ? null : left <= 0 ? "Hết giờ" : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}`;

  const submit = () => {
    const left = total - answered;
    if (left > 0 && !window.confirm(`Còn ${left} câu chưa làm. Vẫn nộp bài?`)) return;
    onSubmit();
    setOpen(true);
  };

  const goTo = (id: string) => {
    setOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  return (
    <>
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[95] flex items-center gap-2 bg-white border border-slate-300 shadow-2xl rounded-full pl-4 pr-1.5 py-1.5">
        {!submitted ? (
          <>
            {minutes ? (
              <span className={`flex items-center gap-1 text-sm font-bold whitespace-nowrap ${left !== null && left <= 300 ? "text-red-600" : "text-slate-600"}`} title={`Thời gian làm bài ${minutes} phút, tính từ lúc chọn câu đầu tiên`}>
                <Timer size={15} /> {clock || `${minutes}:00`}
              </span>
            ) : null}
            <span className="text-sm font-semibold text-slate-600 whitespace-nowrap">
              Đã làm <b className="text-purple-700">{answered}</b>/{total}
            </span>
            <button
              onClick={submit}
              className="flex items-center gap-1.5 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-full px-4 py-2 text-sm cursor-pointer active:scale-95 transition"
            >
              <Send size={16} /> Nộp bài
            </button>
          </>
        ) : (
          <>
            <button onClick={() => setOpen(true)} className="text-sm font-semibold text-slate-700 whitespace-nowrap cursor-pointer">
              Điểm <b className="text-lg text-emerald-600">{fmt(score)}</b>/{scale}
            </button>
            <button
              onClick={() => setOpen(true)}
              className="flex items-center gap-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-full px-3 py-2 text-sm cursor-pointer"
            >
              <Award size={16} /> Kết quả
            </button>
            <button
              onClick={() => {
                if (window.confirm("Làm lại đề này từ đầu? Các câu đã chọn sẽ bị xóa.")) {
                  setOpen(false);
                  onRetry();
                }
              }}
              className="flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-full px-3 py-2 text-sm cursor-pointer"
            >
              <RotateCcw size={16} /> Làm lại
            </button>
          </>
        )}
      </div>

      {open && submitted && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[88vh] flex flex-col shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-5 border-b border-slate-100 flex items-start justify-between gap-3">
              <div>
                <div className="text-slate-500 text-sm font-semibold">Kết quả bài thi</div>
                <div className="text-4xl font-extrabold text-emerald-600">
                  {fmt(score)}
                  <span className="text-xl text-slate-400 font-bold"> / {scale} điểm</span>
                </div>
                <div className="text-sm text-slate-600 mt-1">
                  Đúng {correct}/{total} câu · mỗi câu {fmt(perItem)} điểm
                  {answered < total ? ` · bỏ trống ${total - answered} câu` : ""}
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 cursor-pointer">
                <X size={22} />
              </button>
            </div>
            <div className="overflow-y-auto p-5 space-y-4">
              {results.map((r) => (
                <div key={r.quiz.id}>
                  <button
                    onClick={() => goTo(`quiz-${r.quiz.id}`)}
                    className="w-full flex items-center justify-between text-left font-bold text-slate-800 text-sm hover:text-purple-700 cursor-pointer"
                  >
                    <span>{r.quiz.title}</span>
                    <span className={r.correct === r.total ? "text-emerald-600" : "text-amber-600"}>
                      {r.correct}/{r.total}
                    </span>
                  </button>
                  {r.wrong.length > 0 && (
                    <ul className="mt-1.5 space-y-1">
                      {r.wrong.map((w) => (
                        <li key={w.id}>
                          <button
                            onClick={() => goTo(`q-${w.id}`)}
                            className="w-full text-left text-sm flex items-start gap-2 px-2 py-1 rounded-lg hover:bg-red-50 cursor-pointer"
                          >
                            <ChevronRight size={14} className="mt-1 text-red-400 shrink-0" />
                            <span className="text-slate-700">
                              <RichInline text={w.label} />
                              <span className="ml-2 text-red-600">{w.yours ? `bạn chọn ${w.yours}` : "chưa làm"}</span>
                              <span className="ml-2 text-emerald-700">→ đáp án {w.right}</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {r.wrong.length === 0 && r.correct < r.total && (
                    <p className="text-xs text-slate-500 mt-1 ml-2">Xem đáp án và giải thích ngay dưới từng câu của phần này.</p>
                  )}
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-slate-100 text-xs text-slate-500">
              Bấm vào từng câu để đến đúng câu đó. Giải thích cách làm hiện ngay dưới mỗi câu.
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export const examQuestionLabel = (text: string, idx: number) => {
  const t = stripInlineTags(text || "").replace(/\s+/g, " ").trim();
  const m = t.match(/^Câu\s*\d+/i);
  const head = m ? m[0] : `Câu ${idx + 1}`;
  const rest = (m ? t.slice(m[0].length) : t).replace(/^[.:\s]+/, "");
  return rest ? `${head}: ${rest.length > 60 ? rest.slice(0, 60) + "…" : rest}` : head;
};
