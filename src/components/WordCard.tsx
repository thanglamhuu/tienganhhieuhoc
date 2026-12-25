import React from "react";
import { Trash2, Pin, PinOff, Info } from "lucide-react";
import { Word, UserProfile } from "../types";
import { AutoIpa } from "./AutoIpa";
import AudioButton from "./AudioButton";
import Papa from "papaparse";
import { isTeacherRole } from "../utils/roles";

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

interface TuLoaiEntry {
  "Ký hiệu viết tắt": string;
  "Từ loại tiếng Anh": string;
  "Nghĩa tiếng Việt": string;
  "Giải thích & Ví dụ": string;
}

let tuLoaiCache: TuLoaiEntry[] | null = null;
let tuLoaiPromise: Promise<TuLoaiEntry[]> | null = null;

function loadTuLoai(): Promise<TuLoaiEntry[]> {
  if (tuLoaiCache) return Promise.resolve(tuLoaiCache);
  if (tuLoaiPromise) return tuLoaiPromise;

  tuLoaiPromise = fetch("/TuLoai.csv")
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch");
      return res.text();
    })
    .then((csvText) => {
      return new Promise<TuLoaiEntry[]>((resolve) => {
        Papa.parse<TuLoaiEntry>(csvText, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            tuLoaiCache = results.data;
            resolve(results.data);
          },
          error: () => {
            resolve([]);
          },
        });
      });
    })
    .catch((err) => {
      console.error("Lỗi khi tải TuLoai.csv:", err);
      return [];
    });

  return tuLoaiPromise;
}

function findMatchingTuLoai(partsOfSpeech: string, tuLoaiList: TuLoaiEntry[]): TuLoaiEntry[] {
  if (!partsOfSpeech || !tuLoaiList.length) return [];
  
  const target = partsOfSpeech.toLowerCase();
  
  // Sort entries by length descending to match longer abbreviations first (e.g., "v phr" before "v")
  const sortedEntries = [...tuLoaiList].sort((a, b) => {
    const lenA = (a["Ký hiệu viết tắt"] || "").length;
    const lenB = (b["Ký hiệu viết tắt"] || "").length;
    return lenB - lenA;
  });
  
  const matchedEntries: TuLoaiEntry[] = [];
  let remainingText = target;
  
  for (const entry of sortedEntries) {
    const abbr = (entry["Ký hiệu viết tắt"] || "").toLowerCase();
    if (!abbr) continue;
    
    const escapedAbbr = abbr.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
    const regex = new RegExp(`\\b${escapedAbbr}\\b`, "g");
    
    if (regex.test(remainingText)) {
      matchedEntries.push(entry);
      // Replace with spaces to avoid duplicate sub-matching
      remainingText = remainingText.replace(regex, " ".repeat(abbr.length));
    }
  }
  
  // Sort back by original index of occurrence in partsOfSpeech to maintain left-to-right order
  matchedEntries.sort((a, b) => {
    const indexA = target.indexOf((a["Ký hiệu viết tắt"] || "").toLowerCase());
    const indexB = target.indexOf((b["Ký hiệu viết tắt"] || "").toLowerCase());
    return indexA - indexB;
  });
  
  return matchedEntries;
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

  const [matchedTuLoai, setMatchedTuLoai] = React.useState<TuLoaiEntry[]>([]);

  React.useEffect(() => {
    if (word.partsOfSpeech) {
      loadTuLoai().then((list) => {
        const matches = findMatchingTuLoai(word.partsOfSpeech || "", list);
        setMatchedTuLoai(matches);
      });
    }
  }, [word.partsOfSpeech]);

  return (
    <div
      className={`bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col group relative ${className}`}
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
                {isTeacherRole(user?.role) && onDelete && (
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
                    className="p-1 tahhXanh hover:bg-emerald-50 rounded transition-colors shrink-0"
                    iconSize={16}
                  />
                  <AutoIpa
                    english={word.english}
                    ipa={word.ipa}
                    className="text-slate-500 text-sm leading-none"
                  />
                </div>
                {word.partsOfSpeech && (
                  <span className="text-xs text-slate-800 font-medium px-1.5 py-0.5 bg-slate-800/10 rounded cursor-help relative group/tooltip">
                    Loại từ: {word.partsOfSpeech}

                    {matchedTuLoai.length > 0 && (
                      <div className="hidden group-hover/tooltip:block absolute bottom-full right-0 mb-2 w-80 bg-white rounded-xl border border-slate-200 shadow-xl p-4 z-50 text-left cursor-default transition-all duration-200">
                        <div className="space-y-4 max-h-96 overflow-y-auto pr-1">
                          {matchedTuLoai.map((item, idx) => (
                            <div key={idx} className={idx > 0 ? "pt-3 border-t border-slate-100" : ""}>
                              <div className="flex items-center gap-2 mb-1.5">
                                <span className="text-xs font-bold px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-100 shrink-0">
                                  {item["Ký hiệu viết tắt"]}
                                </span>
                                <span className="font-bold text-slate-800 text-sm">
                                  {item["Từ loại tiếng Anh"]}
                                </span>
                                <span className="text-slate-400 text-xs">—</span>
                                <span className="font-medium text-emerald-600 text-xs">
                                  {item["Nghĩa tiếng Việt"]}
                                </span>
                              </div>
                              <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-wrap">
                                {item["Giải thích & Ví dụ"]}
                              </p>
                            </div>
                          ))}
                        </div>
                        {/* Little indicator arrow */}
                        <div className="absolute top-full right-4 w-2.5 h-2.5 bg-white border-r border-b border-slate-200 transform rotate-45 -translate-y-1/2"></div>
                      </div>
                    )}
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
                    className="p-1 tahhXanh hover:bg-emerald-50 rounded transition-colors self-end"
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
      <div className="px-4 py-2 border-t border-slate-100 flex justify-between items-center bg-slate-50/50 mt-auto rounded-b-2xl">
        <span className="tahhXanh text-[12px] font-bold select-none">
          Độ khó {word.difficulty || "A1"}
        </span>
        {onViewDetail && hasDetails && (
          <button
            onClick={() => onViewDetail(word)}
            className="flex items-center gap-1.5 tahhXanh hover:text-emerald-600 transition-colors font-semibold text-sm"
            title="Xem giải thích và ví dụ"
          >
            <Info size={16} /> <span>Giải thích</span>
          </button>
        )}
      </div>
    </div>
  );
}
