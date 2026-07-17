import React from "react";
import { Trash2, Pin, PinOff, Info } from "lucide-react";
import { Word, UserProfile } from "../types";
import { AutoIpa } from "./AutoIpa";
import AudioButton from "./AudioButton";

interface WordCardProps {
  word: Word;
  index?: number;
  user: UserProfile | null;
  pinnedWordIds?: Set<string>;
  onDelete?: (id: string) => void;
  onTogglePin?: (word: Word, e: React.MouseEvent) => void;
  onViewDetail?: (word: Word) => void;
  className?: string; // Additional classes for customization if needed
}

export default function WordCard({
  word,
  index,
  user,
  pinnedWordIds = new Set(),
  onDelete,
  onTogglePin,
  onViewDetail,
  className = "",
}: WordCardProps) {
  // Check if we have additional details
  const hasDetails = word.example || word.viexample || word.explanation;

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden group relative ${className}`}
    >
      <div className="px-3 pt-3 flex-1 space-y-3">
        <div className="flex flex-col gap-2">
          {/* Main content layer */}
          <div className="flex flex-col relative z-10 w-full">
            <div className="flex items-center justify-between gap-2 w-full">
              <span className="font-bold tahh_textTim text-xl leading-tight group-hover:text-emerald-600 transition-colors uppercase tracking-tight">
                {index !== undefined ? `${index + 1}. ` : ""}
                {word.english}
              </span>

              <div className="flex items-center gap-1 shrink-0">
                {user?.role === "teacher" && onDelete && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(word.id);
                    }}
                    className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="Xóa từ"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
                {onTogglePin && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onTogglePin(word, e);
                    }}
                    className={`p-1.5 rounded-lg transition-colors shrink-0 ${
                      pinnedWordIds.has(word.id)
                        ? "bg-amber-100 text-amber-600 hover:bg-amber-200"
                        : "bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-600 opacity-0 group-hover:opacity-100"
                    }`}
                    title={pinnedWordIds.has(word.id) ? "Bỏ ghim" : "Ghim từ"}
                  >
                    {pinnedWordIds.has(word.id) ? (
                      <PinOff size={16} />
                    ) : (
                      <Pin size={16} />
                    )}
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1 mt-2 w-full">
              <div className="flex items-center justify-between gap-2 w-full">
                <div className="flex items-center gap-2">
                  <AudioButton
                    text={word.english}
                    className="p-1 tahh_textXanh hover:bg-emerald-50 rounded transition-colors shrink-0"
                    iconSize={16}
                  />
                  <AutoIpa
                    english={word.english}
                    ipa={word.ipa}
                    className="text-slate-500 text-sm leading-none"
                  />
                </div>
                {word.partsOfSpeech && (
                  <span className="text-xs text-slate-800 font-medium px-1.5 py-0.5 bg-slate-800/10 rounded">
                    Loại từ: {word.partsOfSpeech}
                  </span>
                )}
              </div>
              <p className="text-slate-800 text-sm font-medium line-clamp-2 leading-tight mt-1">
                {word.vietnamese}
              </p>
            </div>
          </div>
        </div>

        {word.example && (
          <div className="pt-2 border-t border-slate-50 relative group/cardexample">
            <div className="">
              <div>
                <p className="text-slate-800 text-sm italic line-clamp-2">
                  "{word.example}"
                </p>
                <div className="flex items-center gap-0.5">
                  <span className="text-slate-500 text-xs mt-1 line-clamp-2">
                    {word.exampleIpa}
                  </span>
                  <AudioButton
                    text={word.example}
                    className="p-1 tahh_textXanh hover:bg-emerald-50 rounded transition-colors self-end"
                    iconSize={16}
                  />
                </div>
              </div>
              {word.viexample && (
                <p className="text-[#ffffff] text-xs mt-1 line-clamp-2">
                  {word.viexample}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Thumbnail on the right */}
      {word.thumbnail && (
        <div className="px-3 pb-3">
          <div className="shrink-0 w-full bg-slate-100 rounded-lg overflow-hidden border border-slate-200">
            <img
              src={word.thumbnail}
              alt={word.english}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Bottom Footer Area */}
      <div className="px-4 py-2 border-t border-slate-100 flex justify-between items-center bg-slate-50/50 mt-auto">
        <span className="tahh_textXanh text-[12px] font-bold select-none">
          Độ khó {word.difficulty || "A1"}
        </span>
        {onViewDetail && hasDetails && (
          <button
            onClick={() => onViewDetail(word)}
            className="flex items-center gap-1.5 tahh_textXanh hover:text-emerald-600 transition-colors font-semibold text-sm"
            title="Xem giải thích và ví dụ"
          >
            <Info size={16} /> <span>Giải thích</span>
          </button>
        )}
      </div>
    </div>
  );
}
