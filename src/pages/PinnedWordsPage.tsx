import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  BookOpen,
  PinOff,
  Info,
  RefreshCw,
  Layers as LayersIcon,
  X,
  Edit3,
} from "lucide-react";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile, Word, QuizSection, QuizQuestion } from "../types";
import AudioButton from "../components/AudioButton";
import { AutoIpa, useAutoIpa } from "../components/AutoIpa";
import { Link } from "react-router-dom";
import confetti from "canvas-confetti";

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

export default function PinnedWordsPage({ user }: { user: UserProfile }) {
  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);

  // Auto Quiz
  const [quizSections, setQuizSections] = useState<QuizSection[]>([]);
  const [quizAnswers, setQuizAnswers] = useState<
    Record<string, Record<number, number>>
  >({});
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >({});

  useEffect(() => {
    fetchPinnedWords();
  }, [user]);

  const fetchPinnedWords = async () => {
    if (!user) return;
    try {
      const snap = await getDocs(
        collection(db, `users/${user.uid}/pinnedWords`),
      );
      const fetchedWords = snap.docs.map(
        (d) => ({ id: d.id, ...d.data() }) as Word,
      );
      setWords(fetchedWords);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (id: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleUnpin = async (wordId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/pinnedWords`, wordId));
      setWords((prev) => prev.filter((w) => w.id !== wordId));
      // Re-generate quizzes removing the word might be too complex, just let them be
    } catch (e) {
      console.error(e);
    }
  };

  const handleOptionSelect = async (
    quiz: QuizSection,
    qIdx: number,
    oIdx: number,
  ) => {
    const question = quiz.questions[qIdx];
    const isCorrect = oIdx === question.correctAnswerIndex;

    setQuizAnswers((prev) => ({
      ...prev,
      [quiz.id]: {
        ...(prev[quiz.id] || {}),
        [qIdx]: oIdx,
      },
    }));

    if (!isCorrect) {
      const audio = new Audio("/whip.mp3");
      audio.play().catch(console.error);
    } else {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });

      let textToPlay = question.question;
      if (quiz.type === "auto_en_vi") {
        textToPlay = question.question;
      } else if (quiz.type === "auto_vi_en") {
        textToPlay = question.options[question.correctAnswerIndex];
      }

      const speak = () => {
        if ("speechSynthesis" in window) {
          const utterance = new SpeechSynthesisUtterance(textToPlay);
          const voices = window.speechSynthesis.getVoices();
          const selectedVoice =
            voices.find((v) => v.lang.startsWith("en")) || voices[0];
          if (selectedVoice) utterance.voice = selectedVoice;
          window.speechSynthesis.speak(utterance);
        } else {
          const baiduUrl = `https://tts.baidu.com/text2audio?lan=en&ie=UTF-8&text=${encodeURIComponent(textToPlay)}`;
          const audio = new Audio(baiduUrl);
          audio.play().catch(console.error);
        }
      };

      setTimeout(speak, 300);
    }
  };

  const generateAutoQuiz = (type: "auto_en_vi" | "auto_vi_en") => {
    if (words.length < 4) {
      alert("Cần ít nhất 4 từ vựng đã ghim để tạo trắc nghiệm");
      return;
    }

    const shuffled = [...words].sort(() => Math.random() - 0.5);
    const questions: QuizQuestion[] = [];
    const numQuestions = words.length;

    for (let i = 0; i < numQuestions; i++) {
      const targetWord = shuffled[i];
      let optionsList = Array.from(words).filter((w) => w.id !== targetWord.id);
      optionsList = optionsList.sort(() => Math.random() - 0.5).slice(0, 3);
      optionsList.push(targetWord);
      optionsList = optionsList.sort(() => Math.random() - 0.5);

      const targetIndex = optionsList.findIndex((w) => w.id === targetWord.id);

      if (type === "auto_en_vi") {
        questions.push({
          id: `q_${Date.now()}_${i}`,
          question: targetWord.english,
          options: optionsList.map((w) => w.vietnamese),
          correctAnswerIndex: targetIndex,
          explanation: targetWord.explanation,
        });
      } else {
        questions.push({
          id: `q_${Date.now()}_${i}`,
          question: targetWord.vietnamese,
          options: optionsList.map((w) => w.english),
          correctAnswerIndex: targetIndex,
          explanation: targetWord.explanation,
        });
      }
    }

    const newSection: QuizSection = {
      id: `quiz_pinned_${Date.now()}`,
      lessonId: "pinned",
      title:
        type === "auto_en_vi"
          ? "Trắc nghiệm Anh - Việt"
          : "Trắc nghiệm Việt - Anh",
      type,
      questions,
      createdAt: new Date().toISOString(),
    };

    setQuizSections((prev) => [newSection, ...prev]);
  };

  if (loading) {
    return <div className="p-12 text-center text-slate-500">Đang tải...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto pb-24">
      <Link
        to="/practice"
        className={`inline-flex items-center gap-2 ${!user ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-800'} transition mb-6`}
      >
        <ArrowLeft size={20} /> Quay lại
      </Link>

      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 mb-8 border border-amber-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
          <BookOpen size={160} />
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-amber-900 mb-4 drop-shadow-sm">
          Từ vựng đã ghim
        </h1>
        <p className="text-amber-800/80 text-lg font-medium max-w-2xl leading-relaxed">
          Ôn tập và kiểm tra trí nhớ của bạn với các từ vựng bạn đã lưu trữ.
        </p>
      </div>

      <div className="flex flex-wrap gap-4 mb-8">
        <Link
          to="/practice/pinned/flashcards"
          className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition font-bold shadow-md active:scale-95"
        >
          <BookOpen size={20} /> Luyện Flashcard
        </Link>
        <Link
          to="/practice/pinned/spelling"
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition font-bold shadow-md active:scale-95"
        >
          <Edit3 size={20} /> Test Chính tả
        </Link>
        <button
          onClick={() => generateAutoQuiz("auto_en_vi")}
          className="flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-xl hover:bg-amber-700 transition font-bold shadow-md active:scale-95"
        >
          <RefreshCw size={20} /> Trắc nghiệm Anh - Việt
        </button>
        <button
          onClick={() => generateAutoQuiz("auto_vi_en")}
          className="flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-xl hover:bg-amber-700 transition font-bold shadow-md active:scale-95"
        >
          <RefreshCw size={20} /> Trắc nghiệm Việt - Anh
        </button>
      </div>

      <div className="mt-8 mb-4">
        <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-2">
            <LayersIcon className="text-amber-600" size={24} />
            <h2 className="text-xl font-bold text-slate-800">
              Danh sách từ vựng ({words.length})
            </h2>
          </div>
        </div>
      </div>

      {words.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
          <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="mt-2 text-sm font-medium text-slate-900">
            Bạn chưa ghim từ vựng nào
          </h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-12">
          {words.map((word) => (
            <div
              key={word.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col overflow-hidden group"
            >
              <div className="p-5 flex-1 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800 text-xl leading-tight group-hover:text-emerald-600 transition-colors uppercase tracking-tight">
                      {word.english}
                    </span>
                    <div className="flex items-center gap-2 mt-1">
                      <AutoIpa
                        english={word.english}
                        ipa={word.ipa}
                        className="text-slate-400 font-mono text-sm"
                      />
                      <AudioButton
                        text={word.english}
                        className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors shrink-0"
                        iconSize={16}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={(e) => handleUnpin(word.id, e)}
                      className="p-2.5 rounded-xl transition-colors shrink-0 bg-amber-100 text-amber-600 hover:bg-amber-200"
                      title="Bỏ ghim"
                    >
                      <PinOff size={20} />
                    </button>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-50">
                  <p className="text-slate-600 text-base font-medium line-clamp-2">
                    {word.vietnamese}
                  </p>
                </div>

                {word.example && (
                  <div className="pt-2 border-t border-slate-50 relative group/cardexample">
                    <div className="pr-12">
                      <p className="text-slate-800 text-sm italic line-clamp-2">
                        "{word.example}"
                      </p>
                      {word.viexample && (
                        <p className="text-slate-500 text-xs mt-1 line-clamp-2">
                          {word.viexample}
                        </p>
                      )}
                    </div>
                    {word.viexample && (
                      <div className="absolute top-2 right-0 flex flex-col gap-1 transition-opacity">
                        {word.exampleIpa && (
                          <div className="relative flex items-center justify-center group/ipa">
                            <button className="px-1.5 py-0.5 text-[10px] font-mono text-slate-500 bg-slate-100 rounded hover:bg-slate-200 transition">
                              IPA
                            </button>
                            <div className="absolute bottom-full right-0 mb-1 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover/ipa:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-10">
                              {word.exampleIpa}
                            </div>
                          </div>
                        )}
                        <AudioButton
                          text={word.example}
                          className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition-colors self-end"
                          iconSize={14}
                        />
                      </div>
                    )}
                  </div>
                )}

                <div className="flex items-center gap-2 pt-2">
                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded border border-emerald-100 uppercase tracking-wider">
                    {word.difficulty || "A1"}
                  </span>
                </div>
              </div>

              <div className="px-5 py-3 bg-slate-50/50 border-t border-slate-100 flex justify-end">
                <button
                  onClick={() => setSelectedWord(word)}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-emerald-600 transition-colors font-semibold text-sm"
                  title="Xem giải thích và ví dụ"
                >
                  <Info size={16} /> <span>Giải thích</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* QUIZ SECTIONS */}
      <div className="space-y-4">
        {quizSections.map((quiz) => (
          <div
            key={quiz.id}
            className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
          >
            <div
              className="py-3 px-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between cursor-pointer"
              onClick={() => toggleSection(quiz.id)}
            >
              <div className="flex items-center gap-2">
                <RefreshCw className="text-amber-600" size={24} />
                <h2 className="text-xl font-bold text-slate-800">
                  {quiz.title}
                </h2>
              </div>
            </div>

            {!collapsedSections[quiz.id] && (
              <div className="p-3 sm:p-4 space-y-4">
                {quiz.questions.map((question, qIdx) => {
                  const selectedAnswer = quizAnswers[quiz.id]?.[qIdx];
                  const hasAnswered = selectedAnswer !== undefined;
                  return (
                    <div key={question.id} className="space-y-2">
                      <p className="font-bold text-slate-800 leading-relaxed font-sans text-sm sm:text-base whitespace-pre-line">
                        Câu {qIdx + 1}: {question.question}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                        {question.options.map((option, oIdx) => {
                          let btnClass =
                            "p-2 px-2.5 text-left border border-slate-200 rounded-xl hover:bg-amber-50 hover:border-amber-200 transition text-slate-700 bg-white shadow-sm font-medium text-sm";
                          let badgeClass =
                            "inline-block w-5 h-5 rounded-full bg-slate-100 text-slate-500 text-[10px] text-center leading-5 mr-2 font-bold uppercase";

                          if (hasAnswered) {
                            if (oIdx === question.correctAnswerIndex) {
                              btnClass =
                                "p-2 px-2.5 text-left border border-emerald-500 rounded-xl bg-emerald-50 text-emerald-800 shadow-sm font-bold transition text-sm";
                              badgeClass =
                                "inline-block w-5 h-5 rounded-full bg-emerald-500 text-white text-[10px] text-center leading-5 mr-2 font-bold uppercase";
                            } else if (oIdx === selectedAnswer) {
                              btnClass =
                                "p-2 px-2.5 text-left border border-red-500 rounded-xl bg-red-50 text-red-800 shadow-sm font-bold transition text-sm";
                              badgeClass =
                                "inline-block w-5 h-5 rounded-full bg-red-500 text-white text-[10px] text-center leading-5 mr-2 font-bold uppercase";
                            } else {
                              btnClass =
                                "p-2 px-2.5 text-left border border-slate-200 rounded-xl bg-slate-50 text-slate-400 font-medium transition opacity-60 text-sm";
                            }
                          }

                          return (
                            <button
                              key={oIdx}
                              disabled={hasAnswered}
                              onClick={() =>
                                handleOptionSelect(quiz, qIdx, oIdx)
                              }
                              className={btnClass}
                            >
                              <span className={badgeClass}>
                                {String.fromCharCode(97 + oIdx)}
                              </span>
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>

      {selectedWord && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
          onClick={() => setSelectedWord(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                {selectedWord.english}
                <AudioButton
                  text={selectedWord.english}
                  className="text-emerald-500 hover:bg-emerald-100 p-2"
                  iconSize={20}
                />
              </h2>
              <button
                onClick={() => setSelectedWord(null)}
                className="text-slate-400 hover:text-slate-600 transition p-2 rounded-full hover:bg-slate-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4">
              <AutoIpaWrapper word={selectedWord} />

              <div>
                <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                  Nghĩa
                </h3>
                <p className="text-slate-800 text-lg mt-1">
                  {selectedWord.vietnamese}
                </p>
              </div>

              {selectedWord.example && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    Ví dụ
                  </h3>
                  <div className="flex items-start gap-2 mt-1 group/example">
                    <div className="flex-1">
                      <p className="text-slate-800 italic">
                        "{selectedWord.example}"
                      </p>
                      {selectedWord.viexample && (
                        <p className="text-slate-600 mt-1 text-sm">
                          {selectedWord.viexample}
                        </p>
                      )}
                    </div>
                    {selectedWord.viexample && (
                      <div className="flex items-center gap-1 shrink-0 relative">
                        {selectedWord.exampleIpa && (
                          <div className="relative flex items-center justify-center group/ipa">
                            <button className="px-2 py-1 text-xs font-mono text-slate-500 bg-slate-100 rounded hover:bg-slate-200 transition">
                              /IPA/
                            </button>
                            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-white text-xs rounded opacity-0 group-hover/ipa:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-10">
                              {selectedWord.exampleIpa}
                            </div>
                          </div>
                        )}
                        <AudioButton
                          text={selectedWord.example}
                          className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded transition-colors"
                          iconSize={16}
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {selectedWord.explanation && (
                <div>
                  <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wide">
                    Giải thích thêm
                  </h3>
                  <p className="text-slate-800 mt-1">
                    {selectedWord.explanation}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
