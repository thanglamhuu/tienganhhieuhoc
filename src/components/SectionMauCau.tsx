import { useState, useEffect } from "react";
import {
  BookOpen,
  Plus,
  ChevronDown,
  ChevronUp,
  Loader2,
  Volume2,
  Snail,
  Sparkles,
  Shuffle,
  Check,
  X,
  Edit2,
} from "lucide-react";
import { updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile } from "../types";
import { isTeacherRole } from "../utils/roles";

interface SectionMauCauProps {
  user: UserProfile | null;
  sentencesData: { stt: string; en: string; vi: string; ipa: string }[];
  loadingSentences: boolean;
  isCollapsed: boolean;
  onToggle: () => void;

  isConfigOpen: boolean;
  onToggleConfig: () => void;

  csvUrl: string;
  onCsvUrlChange: (val: string) => void;
  audioFolder: string;
  onAudioFolderChange: (val: string) => void;

  onSaveConfig: () => void;
  onCancelConfig: () => void;

  onCreateEnglishVietnameseQuiz?: () => void;
  onCreateVietnameseEnglishQuiz?: () => void;
  onCreateScrambledSentences?: () => void;

  courseId?: string;
  lessonId?: string;
  sentencesTitle?: string;
  onRefresh?: () => void;
}

export default function SectionMauCau({
  user,
  sentencesData,
  loadingSentences,
  isCollapsed,
  onToggle,
  isConfigOpen,
  onToggleConfig,
  csvUrl,
  onCsvUrlChange,
  audioFolder,
  onAudioFolderChange,
  onSaveConfig,
  onCancelConfig,
  onCreateEnglishVietnameseQuiz,
  onCreateVietnameseEnglishQuiz,
  onCreateScrambledSentences,
  courseId,
  lessonId,
  sentencesTitle,
  onRefresh,
}: SectionMauCauProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState("");

  useEffect(() => {
    setTempTitle(sentencesTitle || "Mẫu câu");
  }, [sentencesTitle]);

  const handleSaveTitle = async () => {
    if (!tempTitle.trim() || !isTeacherRole(user?.role) || !courseId || !lessonId) return;
    try {
      await updateDoc(doc(db, `courses/${courseId}/lessons`, lessonId), {
        sentencesTitle: tempTitle.trim(),
      });
      setIsEditingTitle(false);
      onRefresh?.();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi lưu tiêu đề mẫu câu");
    }
  };

  if (
    !((sentencesData && sentencesData.length > 0) || isTeacherRole(user?.role))
  ) {
    return null;
  }

  return (
    <>
      <div className="mt-8 mb-4">
        <div
          className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex items-center justify-between cursor-pointer"
          onClick={onToggle}
        >
          <div className="flex items-center gap-2">
            <BookOpen className="text-blue-600" size={24} />
            {isEditingTitle && isTeacherRole(user?.role) ? (
              <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                <input
                  type="text"
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveTitle();
                    if (e.key === "Escape") setIsEditingTitle(false);
                  }}
                  className="px-2 py-1 text-sm border-2 border-blue-500 rounded-lg focus:outline-none font-bold text-slate-800 bg-white"
                  autoFocus
                />
                <button
                  onClick={handleSaveTitle}
                  className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition cursor-pointer"
                >
                  <Check size={16} />
                </button>
                <button
                  onClick={() => {
                    setTempTitle(sentencesTitle || "Mẫu câu");
                    setIsEditingTitle(false);
                  }}
                  className="p-1 text-red-500 hover:bg-red-50 rounded transition cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 group">
                <h2 className="text-xl font-bold text-slate-800">
                  {sentencesTitle || "Mẫu câu"} ({sentencesData.length})
                </h2>
                {isTeacherRole(user?.role) && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setTempTitle(sentencesTitle || "Mẫu câu");
                      setIsEditingTitle(true);
                    }}
                    className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded opacity-0 group-hover:opacity-100 transition cursor-pointer"
                    title="Sửa tiêu đề"
                  >
                    <Edit2 size={14} />
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            {isTeacherRole(user?.role) && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleConfig();
                }}
                className="flex items-center gap-1 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition font-medium"
              >
                <Plus size={18} /> Thêm / Sửa Section Câu Mẫu
              </button>
            )}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-700 transition">
              <span>{isCollapsed ? "Hiện nội dung" : "Thu gọn"}</span>
              {isCollapsed ? (
                <ChevronDown size={18} className="text-amber-600" strokeWidth={3} />
              ) : (
                <ChevronUp size={18} className="text-amber-600" strokeWidth={3} />
              )}
            </div>
          </div>
        </div>
      </div>

      {!isCollapsed && (
        <>
          {isConfigOpen && isTeacherRole(user?.role) && (
            <div className="bg-white p-6 rounded-2xl border border-blue-200 shadow-sm space-y-4 mb-6">
              <h3 className="font-bold text-slate-800">Cấu hình Mẫu Câu</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    URL File CSV
                  </label>
                  <input
                    type="text"
                    value={csvUrl}
                    onChange={(e) => onCsvUrlChange(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    placeholder="https://.../data.csv"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Cấu trúc CSV: stt, en, vi, ipa
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    URL Thư mục gốc Âm thanh
                  </label>
                  <input
                    type="text"
                    value={audioFolder}
                    onChange={(e) => onAudioFolderChange(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                    placeholder="https://.../audio_folder"
                  />
                  <p className="text-xs text-slate-500 mt-1">
                    Sẽ phát file: url_thu_muc/stt.mp3
                  </p>
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onCancelConfig}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Huỷ
                </button>
                <button
                  type="button"
                  onClick={onSaveConfig}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Lưu thiết lập
                </button>
              </div>
            </div>
          )}

          {isTeacherRole(user?.role) && sentencesData.length > 0 && (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 mb-6">
              <h4 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-1.5">
                <Sparkles size={16} className="text-purple-600 animate-pulse" />
                Công cụ của Giáo viên (Thiết lập bài tập & đề thi từ Mẫu câu)
              </h4>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={onCreateEnglishVietnameseQuiz}
                  className="px-4 py-2 text-xs font-bold text-white bg-purple-600 rounded-xl hover:bg-purple-700 transition flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                >
                  <Shuffle size={14} /> Tạo trắc nghiệm Anh-Việt
                </button>
                <button
                  onClick={onCreateVietnameseEnglishQuiz}
                  className="px-4 py-2 text-xs font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                >
                  <Shuffle size={14} /> Tạo trắc nghiệm Việt-Anh
                </button>
                <button
                  onClick={onCreateScrambledSentences}
                  className="px-4 py-2 text-xs font-bold text-white bg-amber-600 rounded-xl hover:bg-amber-700 transition flex items-center gap-1.5 shadow-sm active:scale-95 cursor-pointer"
                >
                  <Plus size={14} /> Tạo section Sắp xếp lại câu (Scrambled Sentences)
                </button>
              </div>
            </div>
          )}

          {loadingSentences ? (
            <div className="flex justify-center p-8 bg-white border border-slate-200 rounded-2xl">
              <Loader2 className="animate-spin text-blue-600" size={32} />
            </div>
          ) : sentencesData.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
              <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="mt-2 text-sm font-medium text-slate-900">
                Chưa có dữ liệu câu mẫu
              </h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {sentencesData.map((sentence, index) => {
                const audioUrl =
                  audioFolder && sentence.stt
                    ? `${audioFolder.replace(/\/$/, "")}/${sentence.stt}.mp3`
                    : "";

                // Remove all '/' characters from ipa
                const cleanIpa = sentence.ipa
                  ? sentence.ipa.replace(/\//g, "")
                  : "";

                return (
                  <div
                    key={index}
                    // Reduced padding from p-4 to p-3
                    className="bg-white p-3 rounded-xl border border-slate-200 flex gap-4 hover:shadow-md transition-shadow items-start relative"
                  >
                    <div className="flex flex-col items-center gap-1 shrink-0 pt-0">
                      <div className="w-6 h-6 bg-blue-100 flex items-center text-[12px] justify-center rounded-full text-blue-700 font-bold">
                        {sentence.stt}
                      </div>
                      {audioUrl && (
                        <>
                          <button
                            onClick={() => {
                              const audio = new Audio(audioUrl);
                              audio.playbackRate = 0.65;
                              audio
                                .play()
                                .catch((e) =>
                                  console.error("Could not play audio", e),
                                );
                            }}
                            className="p-0 text-blue-500 hover:bg-blue-100 rounded-full transition-colors"
                            title="Nghe phát âm chậm"
                          >
                            <Snail size={20} />
                          </button>
                          <button
                            onClick={() => {
                              const audio = new Audio(audioUrl);
                              audio
                                .play()
                                .catch((e) =>
                                  console.error("Could not play audio", e),
                                );
                            }}
                            className="p-0 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                            title="Nghe phát âm bình thường"
                          >
                            <Volume2 size={20} />
                          </button>
                        </>
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-800 font-bold text-[17px] leading-tight">
                        {sentence.en}
                      </p>
                      {cleanIpa && (
                        <p className="text-slate-500 font-mono text-sm my-1 leading-tight">
                          {cleanIpa}
                        </p>
                      )}
                      <p className="text-slate-600 leading-snug">
                        {sentence.vi}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </>
  );
}
