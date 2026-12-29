import React, { useState, useEffect } from "react";
import { X, Plus, Upload, Trash2, Volume2, Layers, Check } from "lucide-react";
import {
  collection,
  query,
  orderBy,
  getDocs,
  addDoc,
  doc,
  deleteDoc,
  setDoc,
} from "firebase/firestore";
import Papa from "papaparse";
import confetti from "canvas-confetti";
import { db } from "../../firebase";
import { UserProfile, Word, Difficulty, QuizQuestion } from "../../types";
import WordCard from "../WordCard";
import { isTeacherRole } from "../../utils/roles";

interface SectionWordsModalProps {
  examId: string;
  sectionId: string;
  sectionTitle: string;
  user: UserProfile | null;
  onClose: () => void;
}

export default function SectionWordsModal({
  examId,
  sectionId,
  sectionTitle,
  user,
  onClose,
}: SectionWordsModalProps) {
  const [activeTab, setActiveTab] = useState<
    "list" | "flashcards" | "spelling" | "quiz_en_vi" | "quiz_vi_en"
  >("list");
  const [words, setWords] = useState<Word[]>([]);
  const ALL_DIFFICULTIES: Difficulty[] = ["A1", "A2", "B1", "B2", "C1", "C2"];
  const [selectedDifficulties, setSelectedDifficulties] = useState<
    Set<Difficulty>
  >(new Set(ALL_DIFFICULTIES));

  const filteredWords = words.filter((w) =>
    selectedDifficulties.has(w.difficulty || "A1"),
  );

  const difficultyCounts = words.reduce(
    (acc, word) => {
      const diff = word.difficulty || "A1";
      acc[diff] = (acc[diff] || 0) + 1;
      return acc;
    },
    {} as Record<Difficulty, number>,
  );

  const handleDifficultyToggle = (diff: Difficulty) => {
    setSelectedDifficulties((prev) => {
      const next = new Set(prev);
      if (next.has(diff)) {
        next.delete(diff);
      } else {
        next.add(diff);
      }
      return next;
    });
  };

  const [isAdding, setIsAdding] = useState(false);
  const [pinnedWordIds, setPinnedWordIds] = useState<Set<string>>(new Set());

  // Quiz state
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  // Add word state
  const [newEnglish, setNewEnglish] = useState("");
  const [newIPA, setNewIPA] = useState("");
  const [newVietnamese, setNewVietnamese] = useState("");
  const [newExample, setNewExample] = useState("");
  const [newViexample, setNewViexample] = useState("");
  const [newDifficulty, setNewDifficulty] = useState<Difficulty>("A1");

  // Flashcards state
  const [shuffledWords, setShuffledWords] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [practiceFinished, setPracticeFinished] = useState(false);

  // Spelling state
  const [spellingInput, setSpellingInput] = useState("");
  const [spellingResult, setSpellingResult] = useState<
    "correct" | "wrong" | null
  >(null);
  const [isShowingHint, setIsShowingHint] = useState(false);

  // Auto-check spelling
  useEffect(() => {
    if (
      activeTab === "spelling" &&
      !practiceFinished &&
      spellingInput.trim().toLowerCase() ===
        shuffledWords[currentIndex]?.english.toLowerCase()
    ) {
      handleCheckSpellingSuccess();
    }
  }, [spellingInput, activeTab, practiceFinished, currentIndex, shuffledWords]);

  const handleCheckSpellingSuccess = () => {
    setSpellingResult("correct");
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });

    // Play audio automatically
    playAudio(shuffledWords[currentIndex].english);

    setTimeout(() => {
      if (currentIndex < shuffledWords.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setSpellingInput("");
        setSpellingResult(null);
      } else {
        setPracticeFinished(true);
      }
    }, 2000);
  };

  const wordsCollectionPath = `mockExams/${examId}/sections/${sectionId}/words`;

  const getMaskedHint = (word: string) => {
    return word
      .split("")
      .map((char, index) => {
        if (char === " ") return " ";
        return index % 2 === 0 ? char : "*";
      })
      .join("");
  };

  const fetchWords = async () => {
    try {
      const q = query(
        collection(db, wordsCollectionPath),
        orderBy("createdAt", "asc"),
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() }) as Word,
      );
      setWords(data);

      if (user) {
        const pinSnap = await getDocs(
          collection(db, `users/${user.uid}/pinnedWords`),
        );
        setPinnedWordIds(new Set(pinSnap.docs.map((d) => d.id)));
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchWords();
  }, [examId, sectionId]);

  const handleAddWord = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEnglish.trim() || !newVietnamese.trim() || !isTeacherRole(user?.role))
      return;
    try {
      await addDoc(collection(db, wordsCollectionPath), {
        english: newEnglish.trim(),
        vietnamese: newVietnamese.trim(),
        ipa: newIPA.trim(),
        difficulty: newDifficulty,
        example: newExample.trim(),
        viexample: newViexample.trim(),
        createdAt: new Date().toISOString(),
        lessonId: sectionId, // Reuse field for simplicity
      });
      setNewEnglish("");
      setNewVietnamese("");
      setNewIPA("");
      setNewExample("");
      setNewViexample("");
      setIsAdding(false);
      fetchWords();
    } catch (e) {
      console.error(e);
    }
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !isTeacherRole(user?.role)) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        const data = results.data as any[];
        for (const row of data) {
          if (row.english && row.vietnamese) {
            await addDoc(collection(db, wordsCollectionPath), {
              english: row.english.trim(),
              vietnamese: row.vietnamese.trim(),
              ipa: (row.ipa || "").trim(),
              difficulty: (row.difficulty || "A1") as Difficulty,
              example: (row.example || "").trim(),
              viexample: (row.viexample || "").trim(),
              createdAt: new Date().toISOString(),
              lessonId: sectionId,
            });
          }
        }
        fetchWords();
      },
    });
  };

  const deleteWord = async (wordId: string) => {
    if (!confirm("Xóa từ này?")) return;
    try {
      await deleteDoc(doc(db, wordsCollectionPath, wordId));
      fetchWords();
    } catch (e) {
      console.error(e);
    }
  };

  const togglePin = async (word: Word, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;
    const isPinned = pinnedWordIds.has(word.id);
    const pinRef = doc(db, `users/${user.uid}/pinnedWords`, word.id);
    try {
      if (isPinned) {
        await deleteDoc(pinRef);
        setPinnedWordIds((prev) => {
          const next = new Set(prev);
          next.delete(word.id);
          return next;
        });
      } else {
        await setDoc(pinRef, {
          ...word,
          originalId: word.id,
          pinnedAt: new Date().toISOString(),
        });
        setPinnedWordIds((prev) => {
          const next = new Set(prev);
          next.add(word.id);
          return next;
        });
      }
    } catch (e) {
      console.error(e);
    }
  };

  const startPractice = (tab: "flashcards" | "spelling") => {
    if (filteredWords.length === 0) return;
    setShuffledWords([...filteredWords].sort(() => Math.random() - 0.5));
    setCurrentIndex(0);
    setIsFlipped(false);
    setPracticeFinished(false);
    setSpellingInput("");
    setSpellingResult(null);
    setActiveTab(tab);
  };

  const handleNextFlashcard = () => {
    if (currentIndex < shuffledWords.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      setPracticeFinished(true);
    }
  };

  const playAudio = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      window.speechSynthesis.speak(utterance);
    }
  };

  const startQuiz = (type: "quiz_en_vi" | "quiz_vi_en") => {
    if (filteredWords.length < 4) {
      alert(
        "Cần ít nhất 4 từ vựng (trong các cấp độ đã chọn) để tạo bài kiểm tra",
      );
      return;
    }

    const shuffledWords = [...filteredWords].sort(() => Math.random() - 0.5);
    const questions: QuizQuestion[] = shuffledWords.map((word) => {
      const distractors = filteredWords
        .filter((w) => w.id !== word.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

      const options = [...distractors, word].sort(() => Math.random() - 0.5);
      const correctAnswerIndex = options.findIndex((o) => o.id === word.id);

      return {
        id: Math.random().toString(36).substr(2, 9),
        question: type === "quiz_en_vi" ? word.english : word.vietnamese,
        options: options.map((o) =>
          type === "quiz_en_vi" ? o.vietnamese : o.english,
        ),
        correctAnswerIndex,
        explanation: `Đáp án đúng là: ${type === "quiz_en_vi" ? word.vietnamese : word.english}`,
      };
    });

    setQuizQuestions(questions);
    setQuizAnswers({});
    setActiveTab(type);
  };

  const handleQuizOptionSelect = (qIdx: number, oIdx: number) => {
    const question = quizQuestions[qIdx];
    const isCorrect = oIdx === question.correctAnswerIndex;

    setQuizAnswers((prev) => ({
      ...prev,
      [qIdx]: oIdx,
    }));

    if (isCorrect) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
      });

      let textToPlay = question.question;
      if (activeTab === "quiz_en_vi") {
        textToPlay = question.question;
      } else if (activeTab === "quiz_vi_en") {
        textToPlay = question.options[question.correctAnswerIndex];
      }
      playAudio(textToPlay);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md">
      <div className="bg-slate-50 rounded-3xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden border border-white/20">
        {/* Header */}
        <div className="p-6 bg-white border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
              <Layers size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800">
                Từ vựng & Luyện tập
              </h2>
              <p className="text-slate-500 font-medium">
                Section: {sectionTitle}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-3 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all"
          >
            <X size={28} />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 py-2 bg-white border-b border-slate-100 flex gap-4 overflow-x-auto">
          <button
            onClick={() => setActiveTab("list")}
            className={`px-6 py-3 font-bold text-sm whitespace-nowrap transition-all border-b-4 ${activeTab === "list" ? "border-emerald-600 text-emerald-600" : "border-transparent text-slate-400 hover:text-slate-600"}`}
          >
            DANH SÁCH TỪ ({filteredWords.length})
          </button>
          <button
            onClick={() => startPractice("flashcards")}
            className={`px-6 py-3 font-bold text-sm whitespace-nowrap transition-all border-b-4 ${activeTab === "flashcards" ? "border-emerald-600 text-emerald-600" : "border-transparent text-slate-400 hover:text-slate-600"}`}
          >
            FLASHCARDS
          </button>
          <button
            onClick={() => startQuiz("quiz_en_vi")}
            className={`px-6 py-3 font-bold text-sm whitespace-nowrap transition-all border-b-4 ${activeTab === "quiz_en_vi" ? "border-emerald-600 text-emerald-600" : "border-transparent text-slate-400 hover:text-slate-600"}`}
          >
            TRẮC NGHIỆM A-V
          </button>
          <button
            onClick={() => startQuiz("quiz_vi_en")}
            className={`px-6 py-3 font-bold text-sm whitespace-nowrap transition-all border-b-4 ${activeTab === "quiz_vi_en" ? "border-emerald-600 text-emerald-600" : "border-transparent text-slate-400 hover:text-slate-600"}`}
          >
            TRẮC NGHIỆM V-A
          </button>
          <button
            onClick={() => startPractice("spelling")}
            className={`px-6 py-3 font-bold text-sm whitespace-nowrap transition-all border-b-4 ${activeTab === "spelling" ? "border-emerald-600 text-emerald-600" : "border-transparent text-slate-400 hover:text-slate-600"}`}
          >
            TEST CHÍNH TẢ
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "list" && (
            <div className="space-y-6">
              {/* Filters */}
              <div className="flex flex-wrap items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <span className="text-sm font-bold text-slate-500 uppercase">
                  Lọc độ khó:
                </span>
                <div className="flex flex-wrap gap-4">
                  {ALL_DIFFICULTIES.map((diff) => (
                    <label
                      key={diff}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={selectedDifficulties.has(diff)}
                        onChange={() => handleDifficultyToggle(diff)}
                        className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                      />
                      <span className="text-sm font-medium text-slate-700">
                        {diff}{" "}
                        <span className="text-slate-400 font-normal">
                          ({difficultyCounts[diff] || 0})
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {isTeacherRole(user?.role) && (
                <div className="flex flex-wrap gap-3 mb-4">
                  <button
                    onClick={() => setIsAdding(!isAdding)}
                    className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition shadow-md"
                  >
                    <Plus size={20} /> Thêm từ mới
                  </button>
                  <label className="flex items-center gap-2 bg-white border border-emerald-200 text-emerald-700 px-5 py-2.5 rounded-xl font-bold hover:bg-emerald-50 transition cursor-pointer shadow-sm">
                    <Upload size={20} /> Import CSV
                    <input
                      type="file"
                      accept=".csv"
                      onChange={handleImportCSV}
                      className="hidden"
                    />
                  </label>
                  {words.length > 0 && (
                    <button
                      onClick={async () => {
                        if (confirm("Xóa sạch?")) {
                          for (const w of words)
                            await deleteDoc(doc(db, wordsCollectionPath, w.id));
                          fetchWords();
                        }
                      }}
                      className="flex items-center gap-2 text-red-600 px-5 py-2.5 rounded-xl font-bold hover:bg-red-50 transition border border-red-100"
                    >
                      <Trash2 size={20} /> Xóa tất cả
                    </button>
                  )}
                </div>
              )}

              {isAdding && (
                <form
                  onSubmit={handleAddWord}
                  className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-xl space-y-4 animate-in zoom-in-95 duration-200"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <input
                      type="text"
                      value={newEnglish}
                      onChange={(e) => setNewEnglish(e.target.value)}
                      placeholder="Tiếng Anh"
                      required
                      className="w-full px-4 py-2 border rounded-xl"
                    />
                    <input
                      type="text"
                      value={newIPA}
                      onChange={(e) => setNewIPA(e.target.value)}
                      placeholder="IPA"
                      className="w-full px-4 py-2 border rounded-xl"
                    />
                    <input
                      type="text"
                      value={newVietnamese}
                      onChange={(e) => setNewVietnamese(e.target.value)}
                      placeholder="Tiếng Việt"
                      required
                      className="w-full px-4 py-2 border rounded-xl"
                    />
                    <select
                      value={newDifficulty}
                      onChange={(e) => setNewDifficulty(e.target.value as any)}
                      className="w-full px-4 py-2 border rounded-xl"
                    >
                      <option value="A1">Level A1</option>
                      <option value="A2">Level A2</option>
                      <option value="B1">Level B1</option>
                      <option value="B2">Level B2</option>
                      <option value="C1">Level C1</option>
                      <option value="C2">Level C2</option>
                    </select>
                    <input
                      type="text"
                      value={newExample}
                      onChange={(e) => setNewExample(e.target.value)}
                      placeholder="Ví dụ"
                      className="w-full px-4 py-2 border rounded-xl col-span-1 md:col-span-2"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsAdding(false)}
                      className="px-5 py-2 text-slate-500 font-bold"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="bg-emerald-600 text-white px-8 py-2 rounded-xl font-bold hover:bg-emerald-700"
                    >
                      Lưu
                    </button>
                  </div>
                </form>
              )}

              {filteredWords.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-400">
                  <Layers size={64} className="mb-4 opacity-20" />
                  <p className="text-xl font-medium">
                    Chưa có từ vựng nào (hoặc đã bị lọc ẩn đi)
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
                  {filteredWords.map((word, index) => (
                    <WordCard
                      key={word.id}
                      word={word}
                      index={index}
                      user={user}
                      pinnedWordIds={pinnedWordIds}
                      onTogglePin={togglePin}
                      onDelete={deleteWord}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "flashcards" && (
            <div className="h-full flex flex-col items-center justify-center max-w-lg mx-auto">
              {!practiceFinished ? (
                <>
                  <div className="w-full mb-8 flex justify-between items-center px-2">
                    <span className="text-slate-400 font-bold">
                      Từ {currentIndex + 1} / {shuffledWords.length}
                    </span>
                    <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full transition-all"
                        style={{
                          width: `${((currentIndex + 1) / shuffledWords.length) * 100}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                  <div
                    className="w-full aspect-[4/3] relative cursor-pointer perspective-1000"
                    onClick={() => setIsFlipped(!isFlipped)}
                  >
                    <div
                      className={`w-full h-full relative preserve-3d transition-transform duration-500 ${isFlipped ? "rotate-y-180" : ""}`}
                    >
                      <div className="absolute inset-0 backface-hidden bg-white rounded-3xl border-4 border-emerald-100 shadow-2xl flex flex-col items-center justify-center p-10 text-center">
                        <h3 className="text-5xl font-black text-slate-800 uppercase tracking-tight mb-4">
                          {shuffledWords[currentIndex].english}
                        </h3>
                        <p className="text-xl text-slate-400 font-mono mb-6">
                          {shuffledWords[currentIndex].ipa}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            playAudio(shuffledWords[currentIndex].english);
                          }}
                          className="p-4 bg-emerald-50 text-emerald-600 rounded-full hover:bg-emerald-100 transition shadow-sm"
                        >
                          <Volume2 size={32} />
                        </button>
                        <p className="absolute bottom-6 text-xs font-bold text-slate-400 uppercase tracking-widest animate-pulse">
                          Chạm để xem nghĩa
                        </p>
                      </div>
                      <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-800 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-10 text-center text-white">
                        <h3 className="text-5xl font-black mb-8 leading-tight">
                          {shuffledWords[currentIndex].vietnamese}
                        </h3>
                        {shuffledWords[currentIndex].example && (
                          <p className="text-lg text-slate-400 italic mb-4 max-w-sm">
                            "{shuffledWords[currentIndex].example}"
                          </p>
                        )}
                        <p className="absolute bottom-6 text-xs font-bold text-emerald-400 uppercase tracking-widest">
                          Chạm để quay lại
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-12 flex gap-4 w-full">
                    <button
                      onClick={handleNextFlashcard}
                      className="flex-1 bg-emerald-600 text-white py-5 rounded-2xl font-black text-xl shadow-lg hover:bg-emerald-700 active:scale-95 transition-all"
                    >
                      TIẾP THEO
                    </button>
                  </div>
                </>
              ) : (
                <div className="text-center">
                  <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
                    <Check size={48} />
                  </div>
                  <h3 className="text-3xl font-black text-slate-800 mb-4">
                    HOÀN THÀNH!
                  </h3>
                  <p className="text-slate-500 mb-10 text-lg">
                    Bạn đã ôn tập xong {shuffledWords.length} từ vựng của
                    section này.
                  </p>
                  <button
                    onClick={() => startPractice("flashcards")}
                    className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-black text-xl shadow-lg hover:bg-emerald-700 transition"
                  >
                    LUYỆN TẬP LẠI
                  </button>
                </div>
              )}
            </div>
          )}

          {activeTab === "spelling" && (
            <div className="h-full flex flex-col items-center justify-center max-w-xl mx-auto">
              {!practiceFinished ? (
                <div className="w-full space-y-8">
                  <div className="text-center space-y-4">
                    <p className="text-5xl font-black text-emerald-800 animate-in fade-in slide-in-from-bottom-4 duration-500">
                      {shuffledWords[currentIndex].vietnamese}
                    </p>
                    <p className="text-slate-400 text-lg">
                      Dịch từ trên sang tiếng Anh tương ứng
                    </p>
                  </div>

                  <div className="space-y-6">
                    <div className="relative">
                      <input
                        autoFocus
                        type="text"
                        value={
                          isShowingHint
                            ? getMaskedHint(shuffledWords[currentIndex].english)
                            : spellingInput
                        }
                        onChange={(e) => setSpellingInput(e.target.value)}
                        readOnly={isShowingHint || spellingResult === "correct"}
                        className={`w-full text-center text-4xl p-6 rounded-3xl border-4 font-black tracking-widest outline-none transition-all ${spellingResult === "correct" ? "border-emerald-500 bg-emerald-50 text-emerald-700" : spellingResult === "wrong" ? "border-red-500 bg-red-50 text-red-700 shake" : "border-slate-200 bg-white focus:border-blue-500"} ${isShowingHint ? "text-slate-300" : ""}`}
                        placeholder="NHẬP TỪ..."
                      />
                      {spellingResult === "correct" && (
                        <Check
                          className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-500 animate-in zoom-in duration-300"
                          size={48}
                        />
                      )}
                    </div>
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onMouseDown={() => setIsShowingHint(true)}
                        onMouseUp={() => setIsShowingHint(false)}
                        onMouseLeave={() => setIsShowingHint(false)}
                        onTouchStart={() => setIsShowingHint(true)}
                        onTouchEnd={() => setIsShowingHint(false)}
                        className="px-10 py-5 bg-slate-100 text-slate-500 font-bold rounded-2xl hover:bg-slate-200 transition select-none active:scale-95 shadow-sm"
                      >
                        GỢI Ý (BẤM GIỮ)
                      </button>
                    </div>
                  </div>
                  <div className="flex justify-center items-center gap-4">
                    <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="bg-emerald-500 h-full transition-all duration-500"
                        style={{
                          width: `${((currentIndex + 1) / shuffledWords.length) * 100}%`,
                        }}
                      ></div>
                    </div>
                    <span className="text-slate-400 font-black text-sm uppercase tracking-widest">
                      {currentIndex + 1} / {shuffledWords.length}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-600">
                    <Check size={48} />
                  </div>
                  <h3 className="text-3xl font-black text-slate-800 mb-4">
                    XUẤT SẮC!
                  </h3>
                  <p className="text-slate-500 mb-10 text-lg">
                    Bạn đã viết đúng tất cả từ vựng trong section này.
                  </p>
                  <button
                    onClick={() => startPractice("spelling")}
                    className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-black text-xl shadow-lg hover:bg-blue-700 transition"
                  >
                    THỬ LẠI
                  </button>
                </div>
              )}
            </div>
          )}
          {(activeTab === "quiz_en_vi" || activeTab === "quiz_vi_en") && (
            <div className="space-y-6 max-w-3xl mx-auto pb-10">
              {quizQuestions.length === 0 ? (
                <div className="text-center py-20 text-slate-400 font-medium">
                  Không đủ từ vựng để tạo bài trắc nghiệm. Cần ít nhất 4 từ.
                </div>
              ) : (
                <div className="p-6 space-y-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                    <h2 className="text-xl font-bold text-slate-800">
                      {activeTab === "quiz_en_vi"
                        ? "Trắc nghiệm A-V"
                        : "Trắc nghiệm V-A"}
                    </h2>
                    <span className="bg-emerald-100 text-emerald-800 text-sm font-bold px-3 py-1 rounded-full">
                      {quizQuestions.length} câu hỏi
                    </span>
                  </div>

                  {quizQuestions.map((question, qIdx) => {
                    const selectedAnswer = quizAnswers[qIdx];
                    const hasAnswered = selectedAnswer !== undefined;
                    return (
                      <div
                        key={question.id}
                        className="space-y-2 pt-3 first:pt-0"
                      >
                        <p className="font-bold text-slate-800 leading-relaxed text-sm sm:text-base whitespace-pre-line">
                          Câu {qIdx + 1}: {question.question}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {question.options.map((option, oIdx) => {
                            let btnClass =
                              "p-2.5 text-left border-2 border-slate-100 rounded-xl hover:bg-emerald-50 hover:border-emerald-200 transition text-slate-700 bg-white shadow-sm font-semibold flex items-center gap-3 text-sm cursor-pointer";
                            let badgeClass =
                              "w-6 h-6 rounded-full bg-slate-100 text-slate-500 text-xs flex items-center justify-center font-black uppercase shrink-0";

                            if (hasAnswered) {
                              if (oIdx === question.correctAnswerIndex) {
                                btnClass =
                                  "p-2.5 text-left border-2 border-emerald-500 rounded-xl bg-emerald-50 text-emerald-800 shadow-sm font-bold flex items-center gap-3 text-sm";
                                badgeClass =
                                  "w-6 h-6 rounded-full bg-emerald-500 text-white text-xs flex items-center justify-center font-black uppercase shrink-0";
                              } else if (oIdx === selectedAnswer) {
                                btnClass =
                                  "p-2.5 text-left border-2 border-red-500 rounded-xl bg-red-50 text-red-800 shadow-sm font-bold flex items-center gap-3 text-sm";
                                badgeClass =
                                  "w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-black uppercase shrink-0";
                              } else {
                                btnClass =
                                  "p-2.5 text-left border-2 border-slate-100 rounded-xl bg-slate-50 text-slate-400 font-semibold opacity-60 flex items-center gap-3 text-sm";
                              }
                            }

                            return (
                              <button
                                key={oIdx}
                                disabled={hasAnswered}
                                onClick={() =>
                                  handleQuizOptionSelect(qIdx, oIdx)
                                }
                                className={btnClass}
                              >
                                <span className={badgeClass}>
                                  {String.fromCharCode(65 + oIdx)}
                                </span>
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}

                  {Object.keys(quizAnswers).length === quizQuestions.length &&
                    quizQuestions.length > 0 && (
                      <div className="mt-8 pt-6 border-t border-slate-100 text-center animate-in fade-in slide-in-from-bottom-4">
                        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-600">
                          <Check size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-800 mb-2">
                          Hoàn thành bài kiểm tra!
                        </h3>
                        <button
                          onClick={() =>
                            startQuiz(activeTab as "quiz_en_vi" | "quiz_vi_en")
                          }
                          className="mt-4 bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold shadow-md hover:bg-emerald-700 transition"
                        >
                          Làm lại bộ mới
                        </button>
                      </div>
                    )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
      `}</style>
    </div>
  );
}
