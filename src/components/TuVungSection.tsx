import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Papa from "papaparse";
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
  Sparkles,
  Loader2,
} from "lucide-react";
import { addDoc, collection, doc, deleteDoc, updateDoc, getDocs, query } from "firebase/firestore";
import { db } from "../firebase";
import { Word, UserProfile, Difficulty, VocabSection } from "../types";
import WordCard from "./WordCard";
import { isTeacherRole } from "../utils/roles";

interface TuVungSectionProps {
  user: UserProfile | null;
  courseId: string;
  lessonId: string;
  section: VocabSection;
  words: Word[];
  isCollapsed: boolean;
  onToggle: () => void;
  pinnedWordIds: Set<string>;
  onTogglePin: (word: Word, e: React.MouseEvent) => void;
  onViewDetail: (w: Word) => void;
  onRefresh: () => void;
  onAddScrambled: (sectionId: string, sectionWords: Word[]) => void;
  onAddAutoQuiz: (type: "auto_en_vi" | "auto_vi_en", sectionId: string, sectionWords: Word[]) => void;
  onDeleteSection?: (sectionId: string) => void;
  onUpdateTitle?: (sectionId: string, newTitle: string) => void;
  canDeleteSection?: boolean;
}

export default function TuVungSection({
  user,
  courseId,
  lessonId,
  section,
  words,
  isCollapsed,
  onToggle,
  pinnedWordIds,
  onTogglePin,
  onViewDetail,
  onRefresh,
  onAddScrambled,
  onAddAutoQuiz,
  onDeleteSection,
  onUpdateTitle,
  canDeleteSection = false,
}: TuVungSectionProps) {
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

  // Title editing state
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(section.title);

  // Inline CSV import state
  const [showCsvModal, setShowCsvModal] = useState(false);
  const [importData, setImportData] = useState<any[]>([]);
  const [isImportingCsv, setIsImportingCsv] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const csvFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTempTitle(section.title);
  }, [section.title]);

  const handleSaveTitle = async () => {
    if (!tempTitle.trim() || !isTeacherRole(user?.role)) return;
    if (onUpdateTitle) {
      await onUpdateTitle(section.id, tempTitle.trim());
    }
    setIsEditingTitle(false);
  };

  const handleAddWord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !newEnglish.trim() ||
      !newVietnamese.trim() ||
      !isTeacherRole(user?.role) ||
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
          sectionId: section.id,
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
      console.error("Lỗi khi thêm từ vựng:", e);
    }
  };

  const handleDeleteAllWords = async () => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role) || words.length === 0)
      return;
    if (
      !confirm(
        `Bạn có chắc chắn muốn xóa TẤT CẢ ${words.length} từ vựng trong section "${section.title}" không? Hành động này không thể hoàn tác!`,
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
    if (!courseId || !lessonId || !isTeacherRole(user?.role)) return;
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

  // CSV Import handling
  const handleCSVSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => {
        const cleaned = header.toLowerCase().replace(/[\s_-]/g, "");
        const headerMapping: Record<string, string> = {
          english: "english",
          vietnamese: "vietnamese",
          ipa: "ipa",
          difficulty: "difficulty",
          partsofspeech: "partsOfSpeech",
          partofspeech: "partsOfSpeech",
          example: "example",
          viexample: "viexample",
          exampleipa: "exampleIpa",
          explanation: "explanation",
          thumbnail: "thumbnail",
        };
        return headerMapping[cleaned] || cleaned;
      },
      complete: (results) => {
        if (results.errors.length > 0) {
          alert("Lỗi đọc file CSV. Vui lòng kiểm tra định dạng file.");
          console.error(results.errors);
          return;
        }

        const validWords = results.data.filter(
          (row: any) => row.english && row.vietnamese,
        );
        if (validWords.length === 0) {
          alert("Không tìm thấy từ vựng hợp lệ. Cột bắt buộc: english, vietnamese.");
          return;
        }

        setImportData(validWords);
        setShowCsvModal(true);
      },
    });

    if (csvFileInputRef.current) csvFileInputRef.current.value = "";
  };

  const fetchIpa = async (word: string): Promise<string> => {
    try {
      const wordToFetch = word.trim().split(" ")[0];
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(wordToFetch)}`,
      );
      if (res.ok) {
        const data = await res.json();
        const phonetics = data[0]?.phonetics || [];
        const textPhonetic = phonetics.find((p: any) => p.text)?.text;
        return textPhonetic || data[0]?.phonetic || "";
      }
    } catch (error) {
      console.error("Error fetching IPA:", error);
    }
    return "";
  };

  const confirmCsvImport = async () => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role) || !importData.length)
      return;

    try {
      setIsImportingCsv(true);

      const wordsQuery = query(
        collection(db, `courses/${courseId}/lessons/${lessonId}/words`),
      );
      const existingSnapshot = await getDocs(wordsQuery);
      const existingWordsMap = new Map<string, string>();
      existingSnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.english && (data.sectionId || "default") === section.id) {
          existingWordsMap.set(data.english.trim().toLowerCase(), doc.id);
        }
      });

      let count = 0;
      let newCount = 0;
      let updateCount = 0;

      for (const word of importData) {
        const englishObj = word.english.trim();
        const wordKey = englishObj.toLowerCase();

        let ipa = word.ipa?.trim();
        if (!ipa) {
          ipa = await fetchIpa(englishObj);
        }

        let exampleIpa = word.exampleIpa?.trim();
        if (!exampleIpa && word.example) {
          exampleIpa = await fetchIpa(word.example);
        }

        const wordData = {
          english: englishObj,
          vietnamese: word.vietnamese.trim(),
          ipa: ipa || "",
          difficulty: word.difficulty?.trim() || "A1",
          partsOfSpeech: word.partsOfSpeech?.trim() || word.partOfSpeech?.trim() || "",
          example: word.example?.trim() || "",
          viexample: word.viexample?.trim() || "",
          exampleIpa: exampleIpa || "",
          explanation: word.explanation?.trim() || "",
          thumbnail: word.thumbnail?.trim() || "",
          lessonId,
          sectionId: section.id,
        };

        const existingDocId = existingWordsMap.get(wordKey);

        if (existingDocId) {
          await updateDoc(
            doc(db, `courses/${courseId}/lessons/${lessonId}/words`, existingDocId),
            {
              ...wordData,
              updatedAt: new Date().toISOString(),
            },
          );
          updateCount++;
        } else {
          const newDoc = await addDoc(
            collection(db, `courses/${courseId}/lessons/${lessonId}/words`),
            {
              ...wordData,
              createdAt: new Date().toISOString(),
            },
          );
          existingWordsMap.set(wordKey, newDoc.id);
          newCount++;
        }

        count++;
        setImportProgress(Math.round((count / importData.length) * 100));
      }

      alert(
        `Đã import ${importData.length} từ vào section "${section.title}"!\nThêm mới: ${newCount} từ.\nCập nhật: ${updateCount} từ.`,
      );
      setShowCsvModal(false);
      setImportData([]);
      onRefresh();
    } catch (err) {
      console.error(err);
      alert("Xảy ra lỗi khi import CSV!");
    } finally {
      setIsImportingCsv(false);
      setImportProgress(0);
    }
  };

  if (!isTeacherRole(user?.role) && words.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 mb-4">
      {/* Hidden file input for CSV */}
      <input
        type="file"
        ref={csvFileInputRef}
        onChange={handleCSVSelect}
        accept=".csv"
        className="hidden"
      />

      {/* CSV Import Modal */}
      {showCsvModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
              <div className="flex items-center gap-2">
                <Upload className="text-emerald-600" size={22} />
                <h3 className="font-bold text-lg text-slate-800">
                  Import CSV vào "{section.title}"
                </h3>
              </div>
              <button
                onClick={() => {
                  if (!isImportingCsv) {
                    setShowCsvModal(false);
                    setImportData([]);
                  }
                }}
                disabled={isImportingCsv}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X size={20} />
              </button>
            </div>

            <p className="text-sm text-slate-600 mb-4">
              Tìm thấy <span className="font-bold text-emerald-600">{importData.length}</span> từ vựng hợp lệ trong file CSV. Các từ vựng này sẽ được thêm vào section <span className="font-bold text-slate-800">"{section.title}"</span>.
            </p>

            {/* Preview list */}
            <div className="max-h-48 overflow-y-auto bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5 mb-4 text-xs">
              {importData.slice(0, 5).map((w, idx) => (
                <div key={idx} className="flex items-center justify-between py-1 border-b border-slate-200/60 last:border-0">
                  <span className="font-semibold text-slate-800">{w.english}</span>
                  <span className="text-slate-500 italic">{w.vietnamese}</span>
                </div>
              ))}
              {importData.length > 5 && (
                <p className="text-center text-slate-400 font-medium pt-1">
                  ...và {importData.length - 5} từ khác
                </p>
              )}
            </div>

            {isImportingCsv && (
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Đang xử lý & lấy IPA...</span>
                  <span>{importProgress}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-emerald-600 h-2 rounded-full transition-all duration-200"
                    style={{ width: `${importProgress}%` }}
                  ></div>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  setShowCsvModal(false);
                  setImportData([]);
                }}
                disabled={isImportingCsv}
                className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg font-medium"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={confirmCsvImport}
                disabled={isImportingCsv}
                className="flex items-center gap-2 px-5 py-2 text-sm bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-semibold shadow-sm disabled:opacity-50"
              >
                {isImportingCsv ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Đang Import...
                  </>
                ) : (
                  <>
                    <Upload size={16} /> Xác nhận Import ({importData.length} từ)
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SECTION HEADER */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div
          className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 cursor-pointer hover:bg-slate-50/50 transition"
          onClick={onToggle}
        >
          {/* Section Title & Info */}
          <div className="flex items-center gap-2">
            <Layers className="tahhXanh" size={24} />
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
                    setTempTitle(section.title);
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
                  {section.title} ({words.length})
                </h2>
                {isTeacherRole(user?.role) && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setTempTitle(section.title);
                      setIsEditingTitle(true);
                    }}
                    className="p-1 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded opacity-0 group-hover:opacity-100 transition cursor-pointer"
                    title="Sửa tiêu đề section"
                  >
                    <Edit2 size={14} />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Action Buttons Header Bar */}
          <div className="flex flex-wrap items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {/* Student & Teacher Core Buttons */}
            <Link
              to={`/courses/${courseId}/lessons/${lessonId}/flashcards?sectionId=${section.id}`}
              className="flex items-center gap-1 bg-emerald-600 text-white px-3.5 py-1.5 rounded-lg hover:bg-emerald-700 transition text-sm font-medium shadow-sm"
              title="Xem Flashcards của phần từ vựng này"
            >
              <Layers size={16} /> Flashcards
            </Link>
            <Link
              to={`/courses/${courseId}/lessons/${lessonId}/spelling?sectionId=${section.id}`}
              className="flex items-center gap-1 bg-blue-600 text-white px-3.5 py-1.5 rounded-lg hover:bg-blue-700 transition text-sm font-medium shadow-sm"
              title="Làm bài kiểm tra chính tả từ vựng section này"
            >
              <Edit3 size={16} /> Test Chính tả
            </Link>

            {/* Teacher Specific Buttons */}
            {isTeacherRole(user?.role) && (
              <>
                {/* Import CSV */}
                <button
                  onClick={() => {
                    if (csvFileInputRef.current) csvFileInputRef.current.click();
                  }}
                  className="flex items-center gap-1 bg-white border border-emerald-200 text-emerald-700 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition text-xs font-semibold cursor-pointer"
                  title="Import CSV từ vựng cho riêng section này"
                >
                  <Upload size={15} /> Import CSV
                </button>

                {/* Auto Quiz: Anh-Việt */}
                <button
                  onClick={() => onAddAutoQuiz("auto_en_vi", section.id, words)}
                  className="flex items-center gap-1 bg-purple-600 text-white px-3 py-1.5 rounded-lg hover:bg-purple-700 transition text-xs font-semibold cursor-pointer shadow-sm"
                  title="Tạo bài trắc nghiệm Anh - Việt tự động từ từ vựng section này"
                >
                  <Sparkles size={15} /> Tự động Anh-Việt
                </button>

                {/* Auto Quiz: Việt-Anh */}
                <button
                  onClick={() => onAddAutoQuiz("auto_vi_en", section.id, words)}
                  className="flex items-center gap-1 bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 transition text-xs font-semibold cursor-pointer shadow-sm"
                  title="Tạo bài trắc nghiệm Việt - Anh tự động từ từ vựng section này"
                >
                  <Sparkles size={15} /> Tự động Việt-Anh
                </button>

                {/* Thêm Scrambled */}
                <button
                  onClick={() => onAddScrambled(section.id, words)}
                  className="flex items-center gap-1 bg-amber-500 text-white px-3 py-1.5 rounded-lg hover:bg-amber-600 transition text-xs font-semibold cursor-pointer shadow-sm"
                  title="Tạo bài tập sắp xếp câu từ ví dụ từ vựng của section này"
                >
                  <Plus size={15} /> Thêm Scrambled
                </button>

                {/* Thêm Mới Word */}
                <button
                  onClick={() => setIsAdding(!isAdding)}
                  className="flex items-center gap-1 bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-lg hover:bg-emerald-200 transition text-xs font-semibold cursor-pointer"
                >
                  <Plus size={15} /> Thêm mới
                </button>

                {/* Xóa tất cả words */}
                {words.length > 0 && (
                  <button
                    onClick={handleDeleteAllWords}
                    disabled={isDeleting}
                    className="flex items-center gap-1 bg-white border border-red-200 text-red-600 px-2.5 py-1.5 rounded-lg hover:bg-red-50 transition text-xs font-medium disabled:opacity-50 cursor-pointer"
                    title="Xóa tất cả từ vựng trong section này"
                  >
                    <Trash2 size={15} />
                    {isDeleting ? "Đang xóa..." : "Xóa tất cả từ"}
                  </button>
                )}

                {/* Delete Section */}
                {canDeleteSection && onDeleteSection && (
                  <button
                    onClick={() => onDeleteSection(section.id)}
                    className="flex items-center gap-1 bg-red-50 text-red-600 border border-red-200 px-2.5 py-1.5 rounded-lg hover:bg-red-100 transition text-xs font-medium cursor-pointer"
                    title="Xóa cả section từ vựng này"
                  >
                    <Trash2 size={15} /> Xóa Section
                  </button>
                )}
              </>
            )}

            {/* Collapse Toggle */}
            <div
              className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-amber-700 transition ml-2 cursor-pointer"
              onClick={onToggle}
            >
              <span>{isCollapsed ? "Hiện" : "Thu gọn"}</span>
              {isCollapsed ? (
                <ChevronDown size={18} className="text-amber-600" strokeWidth={2.5} />
              ) : (
                <ChevronUp size={18} className="text-amber-600" strokeWidth={2.5} />
              )}
            </div>
          </div>
        </div>

        {/* SECTION CONTENT */}
        {!isCollapsed && (
          <div className="p-5 border-t border-slate-200/80 bg-slate-50/30">
            {/* Add Word Form */}
            {isAdding && (
              <form
                onSubmit={handleAddWord}
                className="bg-white p-6 rounded-2xl border border-emerald-200 shadow-sm space-y-4 mb-6"
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <h3 className="font-bold text-slate-800 text-base">Thêm từ vựng vào "{section.title}"</h3>
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Tiếng Anh *
                    </label>
                    <input
                      type="text"
                      value={newEnglish}
                      onChange={(e) => setNewEnglish(e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-sm"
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
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                      placeholder="e.g. həˈloʊ"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Tiếng Việt *
                    </label>
                    <input
                      type="text"
                      value={newVietnamese}
                      onChange={(e) => setNewVietnamese(e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-sm"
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
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-sm"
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
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-sm bg-white"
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
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-sm"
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
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-sm"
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
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-sm"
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
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                    placeholder="Dùng khi chào hỏi thông thường"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium"
                  >
                    Huỷ
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm font-semibold shadow-sm"
                  >
                    Lưu từ vựng
                  </button>
                </div>
              </form>
            )}

            {words.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
                <BookOpen className="mx-auto h-12 w-12 text-slate-300 mb-2" />
                <h3 className="text-sm font-medium text-slate-700">
                  Chưa có từ vựng nào trong section này
                </h3>
                {isTeacherRole(user?.role) && (
                  <p className="text-xs text-slate-500 mt-1">
                    Hãy bấm nút "Thêm mới" hoặc "Import CSV" để thêm từ vựng.
                  </p>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {words.map((word, index) => (
                  <WordCard
                    key={word.id}
                    word={word}
                    index={index}
                    user={user}
                    pinnedWordIds={pinnedWordIds}
                    onDelete={handleDeleteWord}
                    onTogglePin={onTogglePin}
                    onViewDetail={(w) => onViewDetail(w)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
