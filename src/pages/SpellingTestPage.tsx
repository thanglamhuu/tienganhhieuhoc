import { useState, useEffect } from "react";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { collection, query, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { ArrowLeft, Check, FastForward, Lightbulb } from "lucide-react";
import { UserProfile, Word } from "../types";
import { trackCompleteSpelling } from "../utils/analytics";

export default function SpellingTestPage({
  user,
  mode = "lesson",
}: {
  user: UserProfile;
  mode?: "lesson" | "pinned" | "course";
}) {
  const { courseId, lessonId } = useParams<{
    courseId: string;
    lessonId: string;
  }>();
  const [searchParams] = useSearchParams();
  const sectionId = searchParams.get("sectionId");
  const navigate = useNavigate();

  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [correctAnswers, setCorrectAnswers] = useState(0);

  const [isHoldingHint, setIsHoldingHint] = useState(false);

  useEffect(() => {
    const fetchWords = async () => {
      if (mode === "lesson" && (!courseId || !lessonId)) return;
      if (mode === "course" && !courseId) return;
      try {
        let snapshot;
        if (mode === "pinned") {
          snapshot = await getDocs(
            collection(db, `users/${user.uid}/pinnedWords`),
          );
          const data = snapshot.docs.map(
            (doc) => ({ id: doc.id, ...doc.data() }) as Word,
          );
          setWords(data.sort(() => Math.random() - 0.5));
        } else if (mode === "course") {
          const lessonsQuery = query(
            collection(db, `courses/${courseId}/lessons`),
          );
          const lessonsSnapshot = await getDocs(lessonsQuery);
          let allWords: Word[] = [];
          for (const lDoc of lessonsSnapshot.docs) {
            const wSnapshot = await getDocs(
              collection(db, `courses/${courseId}/lessons/${lDoc.id}/words`),
            );
            allWords = [
              ...allWords,
              ...wSnapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as Word),
            ];
          }
          setWords(allWords.sort(() => Math.random() - 0.5));
        } else {
          const q = query(
            collection(db, `courses/${courseId}/lessons/${lessonId}/words`),
          );
          snapshot = await getDocs(q);
          let data = snapshot.docs.map(
            (doc) => ({ id: doc.id, ...doc.data() }) as Word,
          );
          if (mode === "lesson" && sectionId) {
            data = data.filter((w) => (w.sectionId || "default") === sectionId);
          }
          setWords(data.sort(() => Math.random() - 0.5));
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchWords();
  }, [courseId, lessonId, user, mode]);

  useEffect(() => {
    if (words.length > 0 && currentIndex < words.length) {
      const currentWord = words[currentIndex].english.toLowerCase().trim();
      if (inputValue.toLowerCase().trim() === currentWord) {
        handleCorrect();
      }
    }
  }, [inputValue]);

  useEffect(() => {
    if (isFinished && user?.uid && correctAnswers > 0) {
      trackCompleteSpelling(correctAnswers, words.length, mode || "lesson");
      const updateScore = async () => {
        try {
          const { recordActivityAndAwardScore } =
            await import("../services/scoringService");
          await recordActivityAndAwardScore(
            user.uid,
            "spelling",
            correctAnswers,
            words.length,
            {
              courseId:
                mode === "course" || mode === "lesson" ? courseId : undefined,
              lessonId: mode === "lesson" ? lessonId : undefined,
            },
            false, // Already awarded live on correct answer
          );
        } catch (e) {
          console.error("Lỗi cập nhật điểm", e);
        }
      };
      updateScore();
    }
  }, [isFinished]);

  const handleCorrect = () => {
    setIsCorrect(true);
    setCorrectAnswers((prev) => prev + 1);

    // Live points update on correct spelling (2 points per spelling)
    if (user?.uid) {
      import("../services/scoringService")
        .then(({ updateScoreAndLeaderboard }) => {
          updateScoreAndLeaderboard(user.uid, 2, 1);
        })
        .catch((e) => console.error("Lỗi cập nhật điểm trực tiếp:", e));
    }

    const audioText = words[currentIndex].english;
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(audioText);
      const voices = window.speechSynthesis.getVoices();
      const selectedVoice =
        voices.find((v) => v.lang.startsWith("en")) || voices[0];
      if (selectedVoice) utterance.voice = selectedVoice;
      window.speechSynthesis.speak(utterance);
    } else {
      const baiduUrl = `https://tts.baidu.com/text2audio?lan=en&ie=UTF-8&text=${encodeURIComponent(audioText)}`;
      const audio = new Audio(baiduUrl);
      audio.play().catch(console.error);
    }

    setTimeout(() => {
      handleNext();
    }, 1500);
  };

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setInputValue("");
      setIsCorrect(false);
      setIsHoldingHint(false);
    } else {
      setIsFinished(true);
    }
  };

  const currentWord = words[currentIndex];

  const renderHint = () => {
    if (!currentWord) return "";
    const word = currentWord.english;
    let hintStr = "";
    // Show 1/2 of characters (excluding spaces), rest are *
    // Random 1/2 characters? The prompt said "ngẫu nhiên 1/2 số kí tự lên 1/2 kí tự bị thay thế bằng dấu *"

    // Calculate which positions to reveal based on word id and index so it doesn't flicker on re-render
    let seed = 0;
    for (let i = 0; i < word.length; i++) {
      seed += word.charCodeAt(i);
    }

    // We'll deterministically decide which characters to show.
    // Or we could just use a simple random that is generated once.
    // Let's just generate a simple pattern: every other character, or fixed first half.
    // Prompt says "ngẫu nhiên 1/2 số kí tự".
    const chars = word.split("");
    const revealCount = Math.floor(chars.length / 2);
    // Fisher-Yates shuffle the indices
    const indices = chars.map((_, i) => i);
    // Simple deterministic PRNG
    let s = seed + currentIndex;
    const random = () => {
      const x = Math.sin(s++) * 10000;
      return x - Math.floor(x);
    };

    for (let i = indices.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [indices[i], indices[j]] = [indices[j], indices[i]];
    }
    const revealedIndices = new Set(indices.slice(0, revealCount));

    for (let i = 0; i < chars.length; i++) {
      if (chars[i] === " ") {
        hintStr += " ";
      } else if (revealedIndices.has(i)) {
        hintStr += chars[i];
      } else {
        hintStr += "*";
      }
    }
    return hintStr;
  };

  const getBackPath = () => {
    if (mode === "pinned") return "/practice/pinned";
    if (mode === "course") return `/courses/${courseId}`;
    return `/courses/${courseId}/lessons/${lessonId}`;
  };

  const getBackText = () => {
    if (mode === "pinned") return "Từ vựng đã ghim";
    if (mode === "course") return "Khoá học";
    return "Bài học";
  };

  if (loading)
    return <div className="p-12 text-center text-slate-500">Đang tải...</div>;
  if (words.length === 0)
    return <div className="p-12 text-center">Không có từ vựng nào.</div>;
  if (isFinished)
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Check size={64} className="text-emerald-500 mb-6" />
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Tuyệt vời!</h2>
        <p className="text-slate-600 mb-8 max-w-md">
          Bạn đã hoàn thành bài kiểm tra chính tả. Bạn đạt được {correctAnswers}{" "}
          câu đúng (+{correctAnswers * 2} điểm).
        </p>
        <button
          onClick={() => navigate(getBackPath())}
          className="bg-emerald-600 text-white px-6 py-3 rounded-full hover:bg-emerald-700 transition font-bold shadow-sm"
        >
          Trở về {getBackText()}
        </button>
      </div>
    );

  return (
    <div className="min-h-[500px] flex flex-col max-w-3xl mx-auto w-full">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => navigate(getBackPath())}
          className={`flex items-center gap-2 ${!user ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-800'} transition font-medium`}
        >
          <ArrowLeft size={20} /> Quay lại
        </button>
        <div className="text-slate-400 font-bold tracking-widest text-sm uppercase">
          {currentIndex + 1} / {words.length}
        </div>
      </div>

      <div className="w-full bg-slate-200 h-2 rounded-full mb-8 overflow-hidden">
        <div
          className="bg-emerald-500 h-full rounded-full transition-all duration-300"
          style={{ width: `${(currentIndex / words.length) * 100}%` }}
        ></div>
      </div>

      <div className="bg-white rounded-3xl p-8 sm:p-12 border-2 border-slate-100 shadow-xl flex-1 flex flex-col relative overflow-hidden">
        <div className="text-center mb-8">
          <p className="text-slate-500 uppercase tracking-widest font-bold text-sm mb-4">
            Nghĩa tiếng Việt
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-800 break-words leading-tight">
            {currentWord.vietnamese}
          </h2>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md mx-auto">
          <div className="relative w-full">
            {isHoldingHint && (
              <div className="absolute -top-12 left-0 right-0 text-center text-xl tracking-[0.2em] font-mono text-emerald-600 font-bold bg-emerald-50 py-2 rounded-lg">
                {renderHint()}
              </div>
            )}

            <input
              type="text"
              value={inputValue}
              onChange={(e) => {
                if (!isCorrect) setInputValue(e.target.value);
              }}
              className={`w-full text-center text-3xl sm:text-4xl font-bold p-6 border-b-4 bg-slate-50 rounded-xl outline-none transition-all ${isCorrect ? "text-emerald-500 border-emerald-500" : "text-slate-800 border-slate-300 focus:border-slate-500"}`}
              placeholder="Nhập từ..."
              disabled={isCorrect}
              autoFocus
              spellCheck="false"
              autoComplete="off"
            />
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between pt-8">
          <button
            onMouseDown={() => setIsHoldingHint(true)}
            onMouseUp={() => setIsHoldingHint(false)}
            onMouseLeave={() => setIsHoldingHint(false)}
            onTouchStart={() => setIsHoldingHint(true)}
            onTouchEnd={() => setIsHoldingHint(false)}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold flex-1 max-w-[200px] justify-center transition-colors ${isHoldingHint ? "bg-amber-100 text-amber-600" : "bg-slate-100 text-slate-500 hover:bg-slate-200"}`}
            disabled={isCorrect}
          >
            <Lightbulb size={20} />{" "}
            <span className="hidden sm:inline">Gợi ý (Giữ)</span>
          </button>

          <button
            onClick={handleNext}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors"
          >
            Bỏ qua <FastForward size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
