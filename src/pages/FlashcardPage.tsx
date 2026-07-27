import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, ArrowLeft, Volume2, RotateCcw, ThumbsUp, Check, Pin, PinOff } from 'lucide-react';
import { collection, query, getDocs, setDoc, doc, getDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { UserProfile, Word, WordReview } from '../types';
import { useAutoIpa } from '../components/AutoIpa';

export default function FlashcardPage({ user, mode = 'lesson' }: { user: UserProfile, mode?: 'lesson' | 'pinned' }) {
  const { courseId, lessonId } = useParams<{ courseId: string, lessonId: string }>();
  const [searchParams] = useSearchParams();
  const sectionId = searchParams.get('sectionId');
  const navigate = useNavigate();
  
  const [words, setWords] = useState<Word[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [loading, setLoading] = useState(true);
  const [finished, setFinished] = useState(false);
  const [pinnedWordIds, setPinnedWordIds] = useState<Set<string>>(new Set());

  const currentWord = words[currentIndex] || null;
  const displayIpa = useAutoIpa(currentWord?.english || '', currentWord?.ipa);
  const displayExampleIpa = useAutoIpa(currentWord?.example || '', currentWord?.exampleIpa);

  useEffect(() => {
    const fetchWords = async () => {
      if (mode === 'lesson' && (!courseId || !lessonId)) return;
      try {
        let snapshot;
        if (mode === 'pinned') {
          snapshot = await getDocs(collection(db, `users/${user.uid}/pinnedWords`));
        } else {
          const q = query(collection(db, `courses/${courseId}/lessons/${lessonId}/words`));
          snapshot = await getDocs(q);
        }
        let data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Word));
        if (mode === 'lesson' && sectionId) {
          data = data.filter(w => (w.sectionId || 'default') === sectionId);
        }
        // Shuffle words
        setWords(data.sort(() => Math.random() - 0.5));

        if (user) {
          const snap = await getDocs(collection(db, `users/${user.uid}/pinnedWords`));
          setPinnedWordIds(new Set(snap.docs.map(d => d.id)));
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchWords();
  }, [courseId, lessonId, user, mode]);

  const togglePin = async (word: Word, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!user) return;
    const isPinned = pinnedWordIds.has(word.id);
    const pinRef = doc(db, `users/${user.uid}/pinnedWords`, word.id);
    try {
      if (isPinned) {
        await deleteDoc(pinRef);
        setPinnedWordIds(prev => {
          const next = new Set(prev);
          next.delete(word.id);
          return next;
        });
      } else {
        await setDoc(pinRef, {
          ...word,
          originalId: word.id,
          pinnedAt: new Date().toISOString()
        });
        setPinnedWordIds(prev => {
          const next = new Set(prev);
          next.add(word.id);
          return next;
        });
      }
    } catch (e) {
      console.error("Lỗi khi pin/unpin", e);
    }
  };

  const playAudio = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleNext = async (isEasy: boolean) => {
    if (!user || !user.uid || words.length === 0) return;
    
    const word = words[currentIndex];

    // SRS Logic mock update
    const reviewRef = doc(db, `users/${user.uid}/wordReviews`, word.id);
    const reviewDoc = await getDoc(reviewRef);
    
    let interval = 1;
    let step = 0;
    
    // Simplistic SRS
    if (reviewDoc.exists()) {
      const data = reviewDoc.data() as WordReview;
      step = data.step || 0;
      interval = data.interval || 1;
    }

    if (isEasy) {
      step += 1;
      interval = interval * 2 + 1; // 1, 3, 7
    } else {
      step = 0;
      interval = 1; // Reset
    }

    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + interval);

    await setDoc(reviewRef, {
      wordId: word.id,
      english: word.english,
      vietnamese: word.vietnamese,
      difficulty: word.difficulty || 'A1',
      nextReviewDate: nextDate.toISOString(),
      interval,
      step,
      status: step > 3 ? 'mastered' : 'learning',
      lastReviewedAt: new Date().toISOString()
    }, { merge: true });

    if (currentIndex < words.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    } else {
      setFinished(true);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin text-emerald-600" size={32} /></div>;
  
  if (finished || words.length === 0) return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <Check size={64} className="text-emerald-500 mb-6" />
      <h2 className="text-3xl font-bold text-slate-800 mb-4">{words.length === 0 ? 'Không có từ nào' : 'Tuyệt vời!'}</h2>
      <p className="text-slate-600 mb-8 max-w-md">
        {words.length === 0 ? 'Bạn chưa có từ vựng nào trong danh sách này.' : 'Bạn đã hoàn thành bộ flashcard này. Tiến độ đã được lưu lại để ôn tập ngắt quãng.'}
      </p>
      <button 
        onClick={() => mode === 'pinned' ? navigate('/practice/pinned') : navigate(`/courses/${courseId}/lessons/${lessonId}`)} 
        className="bg-emerald-600 text-white px-6 py-3 rounded-full hover:bg-emerald-700 transition font-bold shadow-sm"
      >
        Quay lại {mode === 'pinned' ? 'danh sách ghim' : 'bài học'}
      </button>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <button onClick={() => navigate(-1)} className={`flex items-center gap-2 ${!user ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-800'} transition mb-6`}>
        <ArrowLeft size={20} /> Quay lại
      </button>

      <div className={`mb-4 flex justify-between items-center text-sm font-medium ${!user ? 'text-slate-400' : 'text-slate-500'}`}>
        <span>Tiến độ: {currentIndex + 1} / {words.length}</span>
        <span>Từ còn lại: {words.length - currentIndex - 1}</span>
      </div>

      <div className="w-full bg-slate-200 h-2 rounded-full mb-8 overflow-hidden">
        <div className="bg-emerald-500 h-full rounded-full transition-all duration-300" style={{ width: `${((currentIndex + 1) / words.length) * 100}%` }}></div>
      </div>

      {/* Flashcard container (perspective) */}
      <div 
        className="relative w-full aspect-[3/4] sm:aspect-[4/3] md:aspect-[3/2] min-h-[400px] sm:min-h-[450px] cursor-pointer group perspective-1000 mb-8"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`w-full h-full relative preserve-3d transition-transform duration-500 ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-white rounded-3xl p-6 sm:p-10 border-2 border-slate-100 shadow-xl flex flex-col items-center text-center overflow-y-auto overflow-x-hidden">
             <button 
              onClick={(e) => togglePin(currentWord, e)}
              className={`absolute top-4 left-4 sm:top-6 sm:left-6 p-4 rounded-full transition z-10 ${pinnedWordIds.has(currentWord.id) ? 'bg-amber-100 text-amber-600 hover:bg-amber-200' : 'bg-slate-100 text-slate-400 hover:bg-slate-200 hover:text-slate-600'}`}
              title={pinnedWordIds.has(currentWord.id) ? "Bỏ ghim" : "Ghim từ"}
             >
               {pinnedWordIds.has(currentWord.id) ? <PinOff size={24} /> : <Pin size={24} />}
             </button>
             
             <div className="mt-16 mb-auto w-full flex flex-col items-center justify-center">
               <h2 className="text-3xl sm:text-5xl font-bold text-slate-800 mb-6 break-words w-full leading-tight">{currentWord.english}</h2>
               
               {displayIpa && (
                 <div className="flex items-center gap-2 justify-center mb-2 w-full flex-wrap">
                   <p className="text-xl sm:text-2xl text-slate-500 font-mono break-words max-w-full">{displayIpa.replace(/\//g, '')}</p>
                   <button 
                    onClick={(e) => { e.stopPropagation(); playAudio(currentWord.english); }} 
                    className="p-3 bg-emerald-50 text-emerald-600 rounded-full hover:bg-emerald-100 transition shadow-sm shrink-0"
                   >
                     <Volume2 size={24} />
                   </button>
                 </div>
               )}
               {!displayIpa && (
                 <button 
                  onClick={(e) => { e.stopPropagation(); playAudio(currentWord.english); }} 
                  className="mb-2 p-3 bg-emerald-50 text-emerald-600 rounded-full hover:bg-emerald-100 transition shadow-sm shrink-0"
                 >
                   <Volume2 size={24} />
                 </button>
               )}
             </div>
             
             <p className="text-sm font-bold text-slate-400 mt-6 uppercase tracking-widest text-emerald-500 shrink-0">Bấm để lật</p>
          </div>

          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-slate-800 rounded-3xl p-6 sm:p-10 border-2 border-slate-700 shadow-xl flex flex-col items-center text-center text-white overflow-y-auto overflow-x-hidden">
             {currentWord.thumbnail && (
               <img src={currentWord.thumbnail} alt={currentWord.english} className="w-36 h-27 object-cover rounded-xl mb-2 shadow-md shrink-0" />
             )}
             <div className="mt-auto mb-auto w-full flex flex-col items-center justify-center">
               <h2 className="text-3xl sm:text-5xl font-bold mb-6 break-words w-full leading-tight">{currentWord.vietnamese}</h2>
               {currentWord.example && (
                 <div className="w-full flex flex-col items-center mb-4 group/example relative">
                   <div className="flex items-start justify-center gap-2 w-full">
                     <p className="text-lg text-slate-300 italic break-words text-center">"{currentWord.example}"</p>
                     {currentWord.viexample && (
                       <div className="flex items-center gap-1 mt-1 shrink-0">
                         <button 
                           onClick={(e) => { e.stopPropagation(); playAudio(currentWord.example!); }} 
                           className="p-1.5 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 rounded-lg transition-colors"
                         >
                           <Volume2 size={18} />
                         </button>
                         {displayExampleIpa && (
                           <div className="relative flex items-center justify-center group/ipa">
                             <button 
                               onClick={e => e.stopPropagation()}
                               className="px-2 py-1 text-[10px] font-mono text-slate-300 bg-slate-700/50 rounded hover:bg-slate-700 transition"
                             >
                               IPA
                             </button>
                             <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-white text-slate-800 text-xs rounded opacity-0 group-hover/ipa:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-10 font-bold shadow-lg">
                               {displayExampleIpa}
                             </div>
                           </div>
                         )}
                       </div>
                     )}
                   </div>
                   {currentWord.viexample && (
                     <p className="text-sm text-slate-400 mt-1 break-words text-center">{currentWord.viexample}</p>
                   )}
                 </div>
               )}
               {currentWord.explanation && <p className="text-sm text-slate-400 whitespace-pre-wrap w-full break-words">{currentWord.explanation}</p>}
             </div>
          </div>

        </div>
      </div>

      {/* Controls */}
      <div className={`flex justify-center gap-4 transition-opacity duration-300 ${isFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <button 
          onClick={() => handleNext(false)}
          className="flex-1 max-w-[200px] flex items-center justify-center gap-2 bg-red-100 text-red-700 py-4 rounded-2xl font-bold hover:bg-red-200 transition"
        >
          <RotateCcw size={20} /> Khó / Ôn lại
        </button>
        <button 
          onClick={() => handleNext(true)}
          className="flex-1 max-w-[200px] flex items-center justify-center gap-2 bg-emerald-500 text-white py-4 rounded-2xl font-bold hover:bg-emerald-600 transition"
        >
          <ThumbsUp size={20} /> Nhớ / Dễ
        </button>
      </div>

    </div>
  );
}
