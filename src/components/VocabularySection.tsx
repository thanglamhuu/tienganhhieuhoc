import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  ChevronUp,
  Layers,
  Edit3,
  Upload,
  Plus,
  Trash2,
  BookOpen,
  Check,
  X,
  Edit2,
} from "lucide-react";
import { addDoc, collection, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { Word, UserProfile, Difficulty } from "../types";
import WordCard from "./WordCard";

interface VocabularySectionProps {
  user: UserProfile | null;
  courseId: string;
  lessonId: string;
  words: Word[];
  isCollapsed: boolean;
  onToggle: () => void;
  pinnedWordIds: Set<string>;
  onTogglePin: (word: Word, e: React.MouseEvent) => void;
  onViewDetail: (w: Word) => void;
  onRefresh: () => void;
  onAddScrambled: () => void;
  vocabularyTitle?: string;
}

export default function VocabularySection({
  user,
  courseId,
  lessonId,
  words,
  isCollapsed,
  onToggle,
  pinnedWordIds,
  onTogglePin,
  onViewDetail,
  onRefresh,
  onAddScrambled,
  vocabularyTitle,
}: VocabularySectionProps) {
  // Add word state
  const [isAdding, setIsAdding] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [newEnglish, setNewEnglish] = useState("");
  const [newIPA, setNewIPA] = useState("");
  const [newVietnamese, setNewVietnamese] = useState("");
  const [newPartsOfSpeech, setNewPartsOfSpeech] = useState("");
  const [newExample, setNewExample] = useState("");
  const [newViexample, setNewViexample] = useState("");
  const [newExampleIpa, setNewExampleIpa] = useState("");
  const [newExplanation, setNewExplanation] = useState("");
  const [newDifficulty, setNewDifficulty] = useState<Difficulty>("A1");

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState("");

  useEffect(() => {
    setTempTitle(vocabularyTitle || "Từ vựng");
  }, [vocabularyTitle]);

  const handleSaveTitle = async () => {
    if (!tempTitle.trim() || user?.role !== "teacher" || !courseId || !lessonId) return;
    try {
      await updateDoc(doc(db, `courses/${courseId}/lessons`, lessonId), {
        vocabularyTitle: tempTitle.trim(),
      });
      setIsEditingTitle(false);
      onRefresh();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi lưu tiều đề từ vựng");
    }
  };

  const handleAddWord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newEnglish.trim() ||
      !newVietnamese.trim() ||
      user?.role !== "teacher" ||
      !courseId ||
      !lessonId
    )
      return;
    try {
      await addDoc(
        collection(db, `courses/${courseId}/lessons/${lessonId}/words`),
        {
          english: newEnglish.trim(),
          vietnamese: newVietnamese.trim(),
          ipa: newIPA.trim(),
          partsOfSpeech: newPartsOfSpeech.trim(),
          difficulty: newDifficulty,
          example: newExample.trim(),
          viexample: newViexample.trim(),
          exampleIpa: newExampleIpa.trim(),
          explanation: newExplanation.trim(),
          lessonId,
          createdAt: new Date().toISOString(),
        },
      );
      setNewEnglish("");
      setNewVietnamese("");
      setNewIPA("");
      setNewPartsOfSpeech("");
      setNewExample("");
      setNewViexample("");
      setNewExampleIpa("");
      setNewExplanation("");
      setIsAdding(false);
      onRefresh();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteAllWords = async () => {
    if (!courseId || !lessonId || user?.role !== "teacher" || words.length === 0)
      return;
    if (
      !confirm(
        "Bạn có chắc chắn muốn xóa TẤT CẢ từ vựng trong bài học này không? Hành động này không thể hoàn tác!",
      )
    )
      return;

    try {
      setIsDeleting(true);
      for (const word of words) {
        await deleteDoc(
          doc(db, `courses/${courseId}/lessons/${lessonId}/words`, word.id),
        );
      }
      alert(`Đã xóa ${words.length} từ vựng!`);
    } catch (e) {
      console.error("Lỗi khi xóa từ vựng:", e);
      alert("Đã xảy ra lỗi khi xóa từ vựng");
    } finally {
      setIsDeleting(false);
      onRefresh();
    }
  };

  const handleDeleteWord = async (wordId: string) => {
    if (!courseId || !lessonId || user?.role !== "teacher") return;
    if (!confirm("Bạn có chắc chắn muốn xóa từ vựng này không?")) return;
    try {
      await deleteDoc(
        doc(db, `courses/${courseId}/lessons/${lessonId}/words`, wordId)
      );
      onRefresh();
    } catch (e) {
      console.error("Lỗi khi xóa từ vựng:", e);
      alert("Đã xảy ra lỗi khi xóa từ vựng");
    }
  };

  if (user?.role !== "teacher" && words.length === 0) {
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
            <Layers className="tahh_textXanh" size={24} />
            {isEditingTitle && user?.role === "teacher" ? (
              <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                <input
                  type="text"
                  value={tempTitle}
                  onChange={(e) => setTempTitle(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveTitle();
                    if (e.key === "Escape") setIsEditingTitle(false);
                  }}
                  className="px-2 py-1 text-sm border-2 border-emerald-500 rounded-lg focus:outline-none font-bold text-slate-800 bg-white"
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
                    setTempTitle(vocabularyTitle || "Từ vựng");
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
                  {vocabularyTitle || "Từ vựng"} ({words.length})
                </h2>
                {user?.role === "teacher" && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setTempTitle(vocabularyTitle || "Từ vựng");
                      setIsEditingTitle(true);
                    }}
                    className="p-1 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded opacity-0 group-hover:opacity-100 transition cursor-pointer"
                    title="Sửa tiêu đề"
                  >
                    <Edit2 size={14} />
                  </button>
                )}
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
              <Link
                to={`/courses/${courseId}/lessons/${lessonId}/flashcards`}
                className="flex items-center gap-1 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition font-medium shadow-sm"
              >
                <Layers size={18} /> Flashcards
              </Link>
              <Link
                to={`/courses/${courseId}/lessons/${lessonId}/spelling`}
                className="flex items-center gap-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow-sm"
              >
                <Edit3 size={18} /> Test Chính tả
              </Link>
            </div>
            {user?.role === "teacher" && (
              <div
                className="flex gap-2 flex-wrap"
                onClick={(e) => e.stopPropagation()}
              >
                <Link
                  to={`/courses/${courseId}/lessons/${lessonId}/import`}
                  className="flex items-center gap-1 bg-white border border-emerald-200 text-emerald-700 px-4 py-2 rounded-lg hover:bg-emerald-50 transition font-medium"
                >
                  <Upload size={18} /> Import CSV
                </Link>
                <button
                  onClick={onAddScrambled}
                  className="flex items-center gap-1 bg-purple-100 text-purple-700 px-4 py-2 rounded-lg hover:bg-purple-200 transition font-medium"
                  title="Tạo bộ câu hỏi sắp xếp câu từ ví dụ từ vựng"
                >
                  <Plus size={18} /> Thêm Scrambled
                </button>
                <button
                  onClick={() => setIsAdding(!isAdding)}
                  className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg hover:bg-emerald-200 transition font-medium"
                >
                  <Plus size={18} /> Thêm mới
                </button>
                {words.length > 0 && (
                  <button
                    onClick={handleDeleteAllWords}
                    disabled={isDeleting}
                    className="flex items-center gap-1 bg-white border border-red-200 text-red-600 px-4 py-2 rounded-lg hover:bg-red-50 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Trash2 size={18} />{" "}
                    {isDeleting ? "Đang xóa..." : "Xóa tất cả"}
                  </button>
                )}
              </div>
            )}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-700 transition">
              <span>{isCollapsed ? "Hiện nội dung" : "Thu gọn"}</span>
              {isCollapsed ? (
                <ChevronDown
                  size={18}
                  className="text-amber-600"
                  strokeWidth={3}
                />
              ) : (
                <ChevronUp size={18} className="text-amber-600" strokeWidth={3} />
              )}
            </div>
          </div>
        </div>
      </div>

      {!isCollapsed && (
        <>
          {isAdding && (
            <form
              onSubmit={handleAddWord}
              className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-sm space-y-4 mb-6"
            >
              <h3 className="font-bold text-slate-800">Thêm từ vựng</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Tiếng Anh
                  </label>
                  <input
                    type="text"
                    value={newEnglish}
                    onChange={(e) => setNewEnglish(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="e.g. hello"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Phiên âm (IPA)
                  </label>
                  <input
                    type="text"
                    value={newIPA}
                    onChange={(e) => setNewIPA(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="e.g. həˈloʊ"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Tiếng Việt
                  </label>
                  <input
                    type="text"
                    value={newVietnamese}
                    onChange={(e) => setNewVietnamese(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="e.g. xin chào"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Từ loại
                  </label>
                  <input
                    type="text"
                    value={newPartsOfSpeech}
                    onChange={(e) => setNewPartsOfSpeech(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="e.g. noun, verb, adj..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Độ khó
                  </label>
                  <select
                    value={newDifficulty}
                    onChange={(e) =>
                      setNewDifficulty(e.target.value as Difficulty)
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                  >
                    {["A1", "A2", "B1", "B2", "C1", "C2"].map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Ví dụ
                </label>
                <textarea
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Hello, how are you?"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Nghĩa của ví dụ
                  </label>
                  <textarea
                    value={newViexample}
                    onChange={(e) => setNewViexample(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="Xin chào, bạn có khỏe không?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    IPA của ví dụ
                  </label>
                  <input
                    type="text"
                    value={newExampleIpa}
                    onChange={(e) => setNewExampleIpa(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                    placeholder="həˈloʊ, haʊ ɑr ju?"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Giải thích / Ghi chú
                </label>
                <textarea
                  value={newExplanation}
                  onChange={(e) => setNewExplanation(e.target.value)}
                  rows={2}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Dùng khi chào hỏi thông thường"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Huỷ
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                >
                  Lưu
                </button>
              </div>
            </form>
          )}

          {words.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
              <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
              <h3 className="mt-2 text-sm font-medium text-slate-900">
                Chưa có từ vựng nào
              </h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-2">
              {words.map((word, index) => (
                <WordCard
                  key={word.id}
                  word={word}
                  index={index}
                  user={user}
                  pinnedWordIds={pinnedWordIds}
                  onDelete={handleDeleteWord}
                  onTogglePin={onTogglePin}
                  onViewDetail={(w) => {
                    console.log("Opening detail for:", w.english);
                    onViewDetail(w);
                  }}
                />
              ))}
            </div>
          )}
        </>
      )}
    </>
  );
}
