import { X } from "lucide-react";
import AudioButton from "./AudioButton";
import { useAutoIpa } from "./AutoIpa";
import { Word } from "../types";

interface WordInfoModalProps {
  word: Word | null;
  onClose: () => void;
}

const AutoIpaWrapper = ({ word }: { word: Word }) => {
  const displayIpa = useAutoIpa(word.english, word.ipa);
  if (!displayIpa) return null;
  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
        Phát âm (IPA)
      </h3>
      <p className="text-slate-800 text-lg mt-1 font-mono">
        {displayIpa.replace(/\//g, "")}
      </p>
    </div>
  );
};

export default function WordInfoModal({ word, onClose }: WordInfoModalProps) {
  if (!word) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-2xl font-bold flex items-center gap-3">
            {word.english}
            <AudioButton
              text={word.english}
              className="text-emerald-500 hover:bg-emerald-100 p-2"
              iconSize={20}
            />
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 transition p-2 rounded-full hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          <AutoIpaWrapper word={word} />

          <div>
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
              Nghĩa
            </h3>
            <p className="text-slate-800 text-lg mt-1">{word.vietnamese}</p>
          </div>

          {word.example && (
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Ví dụ
              </h3>
              <div className="flex items-start gap-2 mt-1 group/example">
                <div className="flex-1">
                  <p className="text-slate-800 italic">"{word.example}"</p>
                  {word.viexample && (
                    <p className="text-slate-600 mt-1 text-sm">
                      {word.viexample}
                    </p>
                  )}
                </div>
                {word.viexample && (
                  <div className="flex items-center gap-1 shrink-0 relative">
                    {word.exampleIpa && (
                      <div className="relative flex items-center justify-center group/ipa">
                        <button className="px-2 py-1 text-xs font-mono text-slate-500 bg-slate-100 rounded hover:bg-slate-200 transition">
                          /IPA/
                        </button>
                        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover/ipa:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-10">
                          {word.exampleIpa}
                        </div>
                      </div>
                    )}
                    <AudioButton
                      text={word.example}
                      className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                      iconSize={16}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {word.explanation && (
            <div>
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                Giải thích thêm
              </h3>
              <p className="text-slate-800 mt-1">{word.explanation}</p>
            </div>
          )}
        </div>

        <div className="p-6 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-100 text-slate-700 font-medium hover:bg-slate-200 rounded-xl transition"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
