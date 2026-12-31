import React, { useState } from "react";
import { Lightbulb, Languages } from "lucide-react";

/** Bỏ thẻ <u>…</u> khỏi chuỗi (dùng cho đọc to, so sánh). */
export const stripInlineTags = (text: string) => (text || "").replace(/<\/?u>/gi, "").replace(/\[img:[^\]]+\]/gi, "");

/** Hiện chuỗi văn bản, phần nằm trong <u>…</u> được gạch chân (dùng cho bài ngữ âm). */
export default function RichInline({ text }: { text: string }) {
  if (!text || !/<u>|\[img:/i.test(text)) return <>{text}</>;
  const parts = text.split(/(<u>[\s\S]*?<\/u>|\[img:[^\]]+\])/gi);
  return (
    <>
      {parts.map((part, i) => {
        const im = part.match(/^\[img:([^\]]+)\]$/i);
        if (im)
          return (
            <img
              key={i}
              src={im[1].trim()}
              alt=""
              loading="lazy"
              className="block my-2 max-h-64 max-w-full rounded-lg border border-slate-200 bg-white"
            />
          );
        const m = part.match(/^<u>([\s\S]*?)<\/u>$/i);
        return m ? (
          <u key={i} className="decoration-2 underline-offset-4 decoration-purple-600">
            {m[1]}
          </u>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        );
      })}
    </>
  );
}

/** Nút "Gợi ý" và "Dịch" cho một câu hỏi; chỉ hiện nút nào có nội dung. */
export function HintTranslateBar({ hint, translation }: { hint?: string; translation?: string }) {
  const [showHint, setShowHint] = useState(false);
  const [showTrans, setShowTrans] = useState(false);
  if (!hint && !translation) return null;
  return (
    <div className="space-y-1">
      <div className="flex gap-2">
        {hint && (
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              showHint ? "bg-amber-100 border-amber-300 text-amber-800" : "bg-white border-slate-200 text-slate-500 hover:bg-amber-50"
            }`}
          >
            <Lightbulb size={13} /> Gợi ý
          </button>
        )}
        {translation && (
          <button
            type="button"
            onClick={() => setShowTrans((v) => !v)}
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
              showTrans ? "bg-sky-100 border-sky-300 text-sky-800" : "bg-white border-slate-200 text-slate-500 hover:bg-sky-50"
            }`}
          >
            <Languages size={13} /> Dịch
          </button>
        )}
      </div>
      {showHint && hint && (
        <div className="text-xs sm:text-sm bg-amber-50 border border-amber-200 text-amber-900 rounded-lg px-2.5 py-1.5 whitespace-pre-line">
          💡 {hint}
        </div>
      )}
      {showTrans && translation && (
        <div className="text-xs sm:text-sm bg-sky-50 border border-sky-200 text-sky-900 rounded-lg px-2.5 py-1.5 whitespace-pre-line">
          {translation}
        </div>
      )}
    </div>
  );
}

/** Lời giải thích: hiện **đậm** / *nghiêng*, <u>gạch chân</u>; không lặp chữ "Giải thích:" nếu nội dung đã có */
export function ExplainText({ text, label = "Giải thích: " }: { text: string; label?: string }) {
  const t = (text || "").replace(/\\n/g, "\n");
  const hasLabel = /(^|\n)\s*Giải thích\s*:/i.test(t);
  const parts = t.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g);
  return (
    <span className="whitespace-pre-line">
      {hasLabel ? null : label}
      {parts.map((p, i) =>
        /^\*\*[^*]+\*\*$/.test(p) ? (
          <b key={i}><RichInline text={p.slice(2, -2)} /></b>
        ) : /^\*[^*]+\*$/.test(p) ? (
          <i key={i}><RichInline text={p.slice(1, -1)} /></i>
        ) : (
          <RichInline key={i} text={p} />
        ),
      )}
    </span>
  );
}
