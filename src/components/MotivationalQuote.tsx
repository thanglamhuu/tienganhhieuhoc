import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Sparkles, RefreshCw } from "lucide-react";

export default function MotivationalQuote() {
  const [quote, setQuote] = useState<string>("");
  const location = useLocation();

  const loadRandomQuote = async () => {
    try {
      const response = await fetch("/cauTruyenDongLuc.txt");
      if (response.ok) {
        const text = await response.text();
        const lines = text
          .split("\n")
          .map((line) => line.trim())
          .filter((line) => line.length > 0);
        if (lines.length > 0) {
          const randomIndex = Math.floor(Math.random() * lines.length);
          setQuote(lines[randomIndex]);
        }
      }
    } catch (error) {
      console.error("Lỗi khi tải câu hỏi truyền động lực:", error);
    }
  };

  // Load a new quote on route navigation to give dynamic, fresh energy
  useEffect(() => {
    loadRandomQuote();
  }, [location.pathname]);

  const path = location.pathname;
  const isTargetPage =
    (path.startsWith("/courses") ||
    path.startsWith("/mock-exams") ||
    path.startsWith("/practice")) &&
    path !== "/dashboard" &&
    !path.startsWith("/dashboard");

  if (!isTargetPage || !quote) return null;

  return (
    <div className="mb-6 bg-gradient-to-r from-emerald-50 to-teal-50 border-l-4 border-emerald-500 rounded-r-2xl p-4 shadow-sm relative overflow-hidden group transition-all duration-300 hover:shadow-md">
      <div className="absolute right-0 top-0 translate-x-4 -translate-y-4 opacity-[0.03] pointer-events-none group-hover:opacity-[0.06] transition-opacity duration-300">
        <Sparkles size={120} className="text-emerald-500" />
      </div>

      <div className="flex items-start justify-between gap-3 relative z-10">
        <div className="flex items-start gap-3">
          <div className="bg-emerald-100 text-emerald-600 rounded-xl p-2 shrink-0 group-hover:scale-105 transition-transform duration-300">
            <Sparkles size={18} className="animate-pulse" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700 italic select-all leading-relaxed">
              "{quote}"
            </p>
            <p className="text-[10px] text-emerald-600 font-bold tracking-wider uppercase mt-1">
              Động lực học tập mỗi ngày • EngVocab
            </p>
          </div>
        </div>
        <button
          onClick={loadRandomQuote}
          title="Đổi câu truyền động lực"
          className="text-slate-400 hover:text-emerald-600 p-1.5 rounded-lg hover:bg-white hover:shadow-sm border border-transparent hover:border-slate-100 transition-all self-center shrink-0 active:scale-95"
        >
          <RefreshCw size={14} className="hover:rotate-180 transition-transform duration-500" />
        </button>
      </div>
    </div>
  );
}
