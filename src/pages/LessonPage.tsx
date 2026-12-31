import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Papa from "papaparse";
import {
  Loader2,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Trash2,
  RefreshCw,
  Edit3,
  Check,
  X,
  Plus,
  ArrowUp,
  ArrowDown,
  ChevronsUp,
} from "lucide-react";

import {
  collection,
  query,
  orderBy,
  getDocs,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  deleteDoc,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile, Course, Lesson, Word, QuizSection, QuizQuestion, VocabSection } from "../types";
import InboxPlz from "../components/InboxPlz";
import SectionMauCau from "../components/SectionMauCau";
import ScrambledSentencesList from "../components/exercises/ScrambledSentencesList";
import InlineChoiceExercise from "../components/exercises/InlineChoiceExercise";
import ReadingSection from "../components/ReadingSection";
import TuVungSection from "../components/TuVungSection";
import WordInfoModal from "../components/WordInfoModal";
import QuizCSVImport from "../components/exercises/QuizCSVImport";
import QuizInlineChoiceImport from "../components/exercises/QuizInlineChoiceImport";
import QuizRewriteImport from "../components/exercises/QuizRewriteImport";
import QuizVerbFormImport from "../components/exercises/QuizVerbFormImport";
import QuizWordBankImport from "../components/exercises/QuizWordBankImport";
import QuizWordBankParagraphImport from "../components/exercises/QuizWordBankParagraphImport";
import QuizImportSentenceMatchExercise from "../components/exercises/QuizImportSentenceMatchExercise";
import RewriteCorrectionExercise from "../components/exercises/RewriteCorrectionExercise";
import VerbFormGapFillExercise from "../components/exercises/VerbFormGapFillExercise";
import WordBankGapFillExercise from "../components/exercises/WordBankGapFillExercise";
import SentenceMatchExercise from "../components/exercises/SentenceMatchExercise";
import ExtraWordFindExercise from "../components/exercises/ExtraWordFindExercise";
import QuizImportExtraWordFindImporter from "../components/exercises/QuizImportExtraWordFindImporter";
import MultipleChoiceExercise from "../components/exercises/MultipleChoiceExercise";
import OneWordGapFill from "../components/exercises/OneWordGapFill";
import QuizImportOneWordGapFill from "../components/exercises/QuizImportOneWordGapFill";
import KeyWordTransformation from "../components/exercises/KeyWordTransformation";
import QuizImportKeyWordTransformation from "../components/exercises/QuizImportKeyWordTransformation";
import WordFormationCapitalsExercise from "../components/exercises/WordFormationCapitalsExercise";
import WordFormationImporter from "../components/exercises/WordFormationImporter";
import GrammarTenseChoiceExercise from "../components/exercises/GrammarTenseChoiceExercise";
import QuizImportGrammarTenseChoiceExercise from "../components/exercises/QuizImportGrammarTenseChoiceExercise";
import PhrasalVerbTransformationExercise from "../components/exercises/PhrasalVerbTransformationExercise";
import QuizImportPhrasalVerbTransformation from "../components/exercises/QuizImportPhrasalVerbTransformation";
import PictureExercise, { SectionMedia, isPictureType, pictureStats } from "../components/exercises/picture";
import { isCorrectAnswer } from "../utils/quizHelpers";
import { trackOpenLesson } from "../utils/analytics";
import { isTeacherRole, isAdminEmail } from "../utils/roles";
import ExamSubmitBar, { ExamSectionResult, examQuestionLabel } from "../components/exercises/ExamSubmitBar";

const getRandom3Char = () => {
  const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < 3; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const generateQuestionId = (lId: string) => {
  return `${lId || "BH"}c${getRandom3Char()}`;
};

const calculateProgressSummary = (
  qAns: Record<string, Record<number, number>>,
  sAns: Record<string, Record<string, boolean>>,
  iAns: Record<string, Record<string, string>>,
  fAns: Record<string, Record<string, string>>,
  sections: QuizSection[],
) => {
  let correctCount = 0;
  let totalQuestions = 0;

  sections.forEach((quiz) => {
    if (quiz.type === "scrambled_sentences") {
      const answers = sAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        totalQuestions++;
        if (answers[q.id] === true) {
          correctCount++;
        }
      });
    } else if (quiz.type === "inline_choice") {
      const answers = iAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        q.segments?.forEach((seg) => {
          if (seg.type === "choice" && seg.choiceGroupId && seg.options) {
            totalQuestions++;
            const correctOptIds = seg.options.filter((o) => o.isCorrect).map((o) => o.id);
            const userRaw = answers[seg.choiceGroupId];
            let userOptIds: string[] = [];
            if (Array.isArray(userRaw)) {
              userOptIds = userRaw.map((s) => String(s).trim()).filter(Boolean);
            } else if (typeof userRaw === "string") {
              userOptIds = userRaw.split(",").map((s) => s.trim()).filter(Boolean);
            }
            if (
              correctOptIds.length > 0 &&
              userOptIds.length === correctOptIds.length &&
              correctOptIds.every((id) => userOptIds.includes(id))
            ) {
              correctCount++;
            }
          }
        });
      });
    } else if (quiz.type === "rewrite_correction" || quiz.type === "verb_form_gap_fill" || quiz.type === "phrasal_verb_transformation") {
      const answers = fAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        totalQuestions++;
        const userAnswer = answers[q.id] || "";
        if (isCorrectAnswer(userAnswer, q)) {
          correctCount++;
        }
      });
    } else if (quiz.type === "word_bank_gap_fill") {
      const answers = fAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        const gaps = q.gaps !== undefined ? q.gaps : [{ id: "gap_main", acceptedAnswers: q.acceptedAnswers || [] }];
        gaps.forEach((gap: any, gapIdx: number) => {
          totalQuestions++;
          const gapKey = `${q.id}_${gap.id || gapIdx}`;
          const userAns = (answers[gapKey] || "").trim().toLowerCase();
          const isCorrect = (gap.acceptedAnswers || []).some(
            (ans: string) => ans.trim().toLowerCase() === userAns
          );
          if (isCorrect) {
            correctCount++;
          }
        });
      });
    } else if (quiz.type === "sentence_matching") {
      const answers = fAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        totalQuestions++;
        if (answers[q.id] === q.id) {
          correctCount++;
        }
      });
    } else if (quiz.type === "extra_word_find") {
      const answers = fAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        totalQuestions++;
        const correctToken = q.tokens?.find((t) => t.isExtra);
        const cleanAnswer = (q.answer || "").trim();
        const isMarkedOk =
          cleanAnswer === "✓" ||
          cleanAnswer === "✔" ||
          cleanAnswer.toLowerCase() === "correct" ||
          cleanAnswer.toLowerCase() === "ok" ||
          cleanAnswer.toLowerCase() === "right";
        const hasExtra = !!correctToken || (cleanAnswer.length > 0 && !isMarkedOk);

        if (hasExtra) {
          const expectedTokenId =
            correctToken?.id ||
            q.tokens?.find(
              (t) => t.text.replace(/[,.?!]/g, "").trim().toLowerCase() === cleanAnswer.toLowerCase()
            )?.id;
          if (expectedTokenId && answers[q.id] === expectedTokenId) {
            correctCount++;
          }
        } else {
          if (!answers[q.id]) {
            correctCount++;
          }
        }
      });
    } else if (quiz.type === "one_word_gap_fill") {
      const answers = fAns[quiz.id] || {};
      const gaps = quiz.paragraphSegments?.filter((seg) => seg.type === "gap") || [];
      gaps.forEach((gap) => {
        if (!gap.id) return;
        totalQuestions++;
        const userVal = (answers[gap.id] || "").trim().toLowerCase();
        const possibleAnswers: string[] = [];
        if (gap.answer) possibleAnswers.push(gap.answer.trim().toLowerCase());
        if (gap.acceptedAnswers) {
          gap.acceptedAnswers.forEach((ans) => {
            if (ans) possibleAnswers.push(ans.trim().toLowerCase());
          });
        }
        if (userVal && possibleAnswers.includes(userVal)) {
          correctCount++;
        }
      });
    } else if (quiz.type === "key_word_transformation") {
      const answers = fAns[quiz.id] || {};
      const cleanStr = (s: string) =>
        s.toLowerCase()
         .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
         .replace(/\s+/g, " ")
         .trim();

      (quiz.questions || []).forEach((q) => {
        totalQuestions++;
        const userVal = answers[q.id] || "";
        if (!userVal) return;

        const normalizedUser = cleanStr(userVal);
        const normalizedAnswer = cleanStr(q.answer || "");

        // Direct match
        if (normalizedUser === normalizedAnswer) {
          correctCount++;
          return;
        }

        // Reconstructed match
        const template = q.secondSentenceTemplate || "";
        const matches = [...template.matchAll(/_+[\s_]*_+/g)];
        if (matches.length > 0) {
          const match = matches[0];
          const before = template.substring(0, match.index!);
          const after = template.substring(match.index! + match[0].length);

          const reconstructedUser = cleanStr(`${before}${userVal}${after}`);
          if (reconstructedUser === normalizedAnswer) {
            correctCount++;
            return;
          }

          const reconstructedCorrect = cleanStr(`${before}${q.answer || ""}${after}`);
          if (cleanStr(`${before}${userVal}${after}`) === reconstructedCorrect) {
            correctCount++;
            return;
          }
        }

        // Support acceptedAnswers list
        if (q.acceptedAnswers && q.acceptedAnswers.length > 0) {
          for (const ans of q.acceptedAnswers) {
            const normalizedAns = cleanStr(ans);
            if (normalizedUser === normalizedAns) {
              correctCount++;
              return;
            }
            if (matches.length > 0) {
              const match = matches[0];
              const before = template.substring(0, match.index!);
              const after = template.substring(match.index! + match[0].length);
              if (cleanStr(`${before}${userVal}${after}`) === normalizedAns) {
                correctCount++;
                return;
              }
              if (cleanStr(`${before}${userVal}${after}`) === cleanStr(`${before}${ans}${after}`)) {
                correctCount++;
                return;
              }
            }
          }
        }
      });
    } else if (quiz.type === "word_formation_capitals") {
      const answers = fAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        q.gaps?.forEach((gap: any) => {
          totalQuestions++;
          const userVal = (answers[gap.gapId] || "").trim().toLowerCase();
          const correctVal = (gap.answer || "").trim().toLowerCase();
          if (userVal === correctVal && correctVal !== "") {
            correctCount++;
          }
        });
      });
    } else if (quiz.type === "grammar_tense_choice") {
      const answers = iAns[quiz.id] || {};
      (quiz.paragraphSegments || []).forEach((seg) => {
        if (seg.type === "choice" && seg.choiceGroupId && seg.options) {
          totalQuestions++;
          const correctOpt = seg.options.find((o) => o.isCorrect);
          if (correctOpt && answers[seg.choiceGroupId] === correctOpt.id) {
            correctCount++;
          }
        }
      });
    } else if (isPictureType(quiz.type)) {
      const stats = pictureStats(quiz, fAns[quiz.id]);
      totalQuestions += stats.total;
      correctCount += stats.correct;
    } else {
      const answers = qAns[quiz.id] || {};
      (quiz.questions || []).forEach((q, idx) => {
        totalQuestions++;
        if (answers[idx] === q.correctAnswerIndex) {
          correctCount++;
        }
      });
    }
  });

  return { correctCount, totalQuestions };
};

const calculateDetailedSectionBreakdown = (
  qAns: Record<string, Record<number, number>>,
  sAns: Record<string, Record<string, boolean>>,
  iAns: Record<string, Record<string, string>>,
  fAns: Record<string, Record<string, string>>,
  sections: QuizSection[],
) => {
  return sections.map((quiz) => {
    let sectionCorrect = 0;
    let sectionTotal = quiz.questions?.length || 0;

    if (quiz.type === "scrambled_sentences") {
      const answers = sAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        if (answers[q.id] === true) {
          sectionCorrect++;
        }
      });
    } else if (quiz.type === "inline_choice") {
      const answers = iAns[quiz.id] || {};
      let totalChoiceGroups = 0;
      (quiz.questions || []).forEach((q) => {
        q.segments?.forEach((seg) => {
          if (seg.type === "choice" && seg.choiceGroupId && seg.options) {
            totalChoiceGroups++;
            const correctOptIds = seg.options.filter((o) => o.isCorrect).map((o) => o.id);
            const userRaw = answers[seg.choiceGroupId];
            let userOptIds: string[] = [];
            if (Array.isArray(userRaw)) {
              userOptIds = userRaw.map((s) => String(s).trim()).filter(Boolean);
            } else if (typeof userRaw === "string") {
              userOptIds = userRaw.split(",").map((s) => s.trim()).filter(Boolean);
            }
            if (
              correctOptIds.length > 0 &&
              userOptIds.length === correctOptIds.length &&
              correctOptIds.every((id) => userOptIds.includes(id))
            ) {
              sectionCorrect++;
            }
          }
        });
      });
      sectionTotal = totalChoiceGroups;
    } else if (quiz.type === "rewrite_correction" || quiz.type === "verb_form_gap_fill" || quiz.type === "phrasal_verb_transformation") {
      const answers = fAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        const userAnswer = answers[q.id] || "";
        if (isCorrectAnswer(userAnswer, q)) {
          sectionCorrect++;
        }
      });
    } else if (quiz.type === "word_bank_gap_fill") {
      const answers = fAns[quiz.id] || {};
      let totalGaps = 0;
      (quiz.questions || []).forEach((q) => {
        const gaps = q.gaps !== undefined ? q.gaps : [{ id: "gap_main", acceptedAnswers: q.acceptedAnswers || [] }];
        gaps.forEach((gap: any, gapIdx: number) => {
          totalGaps++;
          const gapKey = `${q.id}_${gap.id || gapIdx}`;
          const userAns = (answers[gapKey] || "").trim().toLowerCase();
          const isCorrect = (gap.acceptedAnswers || []).some(
            (ans: string) => ans.trim().toLowerCase() === userAns
          );
          if (isCorrect) {
            sectionCorrect++;
          }
        });
      });
      sectionTotal = totalGaps;
    } else if (quiz.type === "sentence_matching") {
      const answers = fAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        if (answers[q.id] === q.id) {
          sectionCorrect++;
        }
      });
      sectionTotal = quiz.questions?.length || 0;
    } else if (quiz.type === "extra_word_find") {
      const answers = fAns[quiz.id] || {};
      (quiz.questions || []).forEach((q) => {
        const correctToken = q.tokens?.find((t) => t.isExtra);
        const cleanAnswer = (q.answer || "").trim();
        const isMarkedOk =
          cleanAnswer === "✓" ||
          cleanAnswer === "✔" ||
          cleanAnswer.toLowerCase() === "correct" ||
          cleanAnswer.toLowerCase() === "ok" ||
          cleanAnswer.toLowerCase() === "right";
        const hasExtra = !!correctToken || (cleanAnswer.length > 0 && !isMarkedOk);

        if (hasExtra) {
          const expectedTokenId =
            correctToken?.id ||
            q.tokens?.find(
              (t) => t.text.replace(/[,.?!]/g, "").trim().toLowerCase() === cleanAnswer.toLowerCase()
            )?.id;
          if (expectedTokenId && answers[q.id] === expectedTokenId) {
            sectionCorrect++;
          }
        } else {
          if (!answers[q.id]) {
            sectionCorrect++;
          }
        }
      });
      sectionTotal = quiz.questions?.length || 0;
    } else if (quiz.type === "one_word_gap_fill") {
      const answers = fAns[quiz.id] || {};
      const gaps = quiz.paragraphSegments?.filter((seg) => seg.type === "gap") || [];
      gaps.forEach((gap) => {
        if (!gap.id) return;
        const userVal = (answers[gap.id] || "").trim().toLowerCase();
        const possibleAnswers: string[] = [];
        if (gap.answer) possibleAnswers.push(gap.answer.trim().toLowerCase());
        if (gap.acceptedAnswers) {
          gap.acceptedAnswers.forEach((ans) => {
            if (ans) possibleAnswers.push(ans.trim().toLowerCase());
          });
        }
        if (userVal && possibleAnswers.includes(userVal)) {
          sectionCorrect++;
        }
      });
      sectionTotal = gaps.length;
    } else if (quiz.type === "key_word_transformation") {
      const answers = fAns[quiz.id] || {};
      const cleanStr = (s: string) =>
        s.toLowerCase()
         .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "")
         .replace(/\s+/g, " ")
         .trim();

      (quiz.questions || []).forEach((q) => {
        const userVal = answers[q.id] || "";
        if (!userVal) return;

        const normalizedUser = cleanStr(userVal);
        const normalizedAnswer = cleanStr(q.answer || "");

        // Direct match
        if (normalizedUser === normalizedAnswer) {
          sectionCorrect++;
          return;
        }

        // Reconstructed match
        const template = q.secondSentenceTemplate || "";
        const matches = [...template.matchAll(/_+[\s_]*_+/g)];
        if (matches.length > 0) {
          const match = matches[0];
          const before = template.substring(0, match.index!);
          const after = template.substring(match.index! + match[0].length);

          const reconstructedUser = cleanStr(`${before}${userVal}${after}`);
          if (reconstructedUser === normalizedAnswer) {
            sectionCorrect++;
            return;
          }

          const reconstructedCorrect = cleanStr(`${before}${q.answer || ""}${after}`);
          if (cleanStr(`${before}${userVal}${after}`) === reconstructedCorrect) {
            sectionCorrect++;
            return;
          }
        }

        // Support acceptedAnswers list
        if (q.acceptedAnswers && q.acceptedAnswers.length > 0) {
          for (const ans of q.acceptedAnswers) {
            const normalizedAns = cleanStr(ans);
            if (normalizedUser === normalizedAns) {
              sectionCorrect++;
              return;
            }
            if (matches.length > 0) {
              const match = matches[0];
              const before = template.substring(0, match.index!);
              const after = template.substring(match.index! + match[0].length);
              if (cleanStr(`${before}${userVal}${after}`) === normalizedAns) {
                sectionCorrect++;
                return;
              }
              if (cleanStr(`${before}${userVal}${after}`) === cleanStr(`${before}${ans}${after}`)) {
                sectionCorrect++;
                return;
              }
            }
          }
        }
      });
      sectionTotal = quiz.questions?.length || 0;
    } else if (quiz.type === "word_formation_capitals") {
      const answers = fAns[quiz.id] || {};
      let totalGaps = 0;
      (quiz.questions || []).forEach((q) => {
        q.gaps?.forEach((gap: any) => {
          totalGaps++;
          const userVal = (answers[gap.gapId] || "").trim().toLowerCase();
          const correctVal = (gap.answer || "").trim().toLowerCase();
          if (userVal === correctVal && correctVal !== "") {
            sectionCorrect++;
          }
        });
      });
      sectionTotal = totalGaps;
    } else if (quiz.type === "grammar_tense_choice") {
      const answers = iAns[quiz.id] || {};
      let totalChoiceGroups = 0;
      (quiz.paragraphSegments || []).forEach((seg) => {
        if (seg.type === "choice" && seg.choiceGroupId && seg.options) {
          totalChoiceGroups++;
          const correctOpt = seg.options.find((o) => o.isCorrect);
          if (correctOpt && answers[seg.choiceGroupId] === correctOpt.id) {
            sectionCorrect++;
          }
        }
      });
      sectionTotal = totalChoiceGroups;
    } else if (isPictureType(quiz.type)) {
      const stats = pictureStats(quiz, fAns[quiz.id]);
      sectionTotal = stats.total;
      sectionCorrect = stats.correct;
    } else {
      const answers = qAns[quiz.id] || {};
      (quiz.questions || []).forEach((q, idx) => {
        if (answers[idx] === q.correctAnswerIndex) {
          sectionCorrect++;
        }
      });
    }

    return {
      id: quiz.id,
      title: quiz.title,
      correctCount: sectionCorrect,
      totalQuestions: sectionTotal,
    };
  });
};

export const getQuizCorrectCount = (
  quiz: QuizSection,
  qAns: Record<string, Record<number, number>>,
  sAns: Record<string, Record<string, boolean>>,
  iAns: Record<string, Record<string, string>>,
  fAns: Record<string, Record<string, string>>,
) => {
  const breakdown = calculateDetailedSectionBreakdown(qAns, sAns, iAns, fAns, [quiz]);
  if (breakdown && breakdown[0]) {
    return {
      correct: breakdown[0].correctCount,
      total: breakdown[0].totalQuestions,
    };
  }
  return { correct: 0, total: 0 };
};



export default function LessonPage({ user, onRequireAuth }: { user: UserProfile | null; onRequireAuth?: () => void }) {
  const { courseId, lessonId } = useParams<{
    courseId: string;
    lessonId: string;
  }>();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [words, setWords] = useState<Word[]>([]);
  const [loading, setLoading] = useState(true);

  // Section states
  const [vocabSections, setVocabSections] = useState<VocabSection[]>([]);
  const [quizSections, setQuizSections] = useState<QuizSection[]>([]);
  const [collapsedSections, setCollapsedSections] = useState<
    Record<string, boolean>
  >({});

  // Back to top visibility
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Pinned words state
  const [pinnedWordIds, setPinnedWordIds] = useState<Set<string>>(new Set());

  // Quiz Answers state
  const [quizAnswers, setQuizAnswers] = useState<
    Record<string, Record<number, number>>
  >({});

  // Scrambled Sentences Answers state
  const [scrambledAnswers, setScrambledAnswers] = useState<
    Record<string, Record<string, boolean>>
  >({});

  // Inline Choice Exercises state
  const [inlineChoiceAnswers, setInlineChoiceAnswers] = useState<
    Record<string, Record<string, string>>
  >({});

  // Fill in (Rewrite & Verb Form) Exercises state
  const [fillInAnswers, setFillInAnswers] = useState<
    Record<string, Record<string, string>>
  >({});

  // Bài học dạng đề thi: nộp bài mới chấm
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examRound, setExamRound] = useState(0);
  useEffect(() => {
    setExamSubmitted(!!lessonId && localStorage.getItem(`examSubmitted_${lessonId}`) === "1");
  }, [lessonId]);

  // Word Info Modal State
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);

  // Pronunciation on correct answer state for teachers
  const [pronounceQuestion, setPronounceQuestion] = useState<Record<string, boolean>>({});
  const [pronounceAnswer, setPronounceAnswer] = useState<Record<string, boolean>>({});

  // States for Editing Quiz Title
  const [editingQuizTitleId, setEditingQuizTitleId] = useState<string | null>(null);
  const [tempQuizTitle, setTempQuizTitle] = useState("");

  // Sentences Feature
  const [isSentencesConfigOpen, setIsSentencesConfigOpen] = useState(false);
  const [sentencesCsvUrl, setSentencesCsvUrl] = useState("");
  const [sentencesAudioFolder, setSentencesAudioFolder] = useState("");
  const [sentencesData, setSentencesData] = useState<
    { stt: string; en: string; vi: string; ipa: string }[]
  >([]);
  const [loadingSentences, setLoadingSentences] = useState(false);
  const [course, setCourse] = useState<Course | null>(null);
  const [courseTitle, setCourseTitle] = useState("");

  const fetchLessonAndWords = async () => {
    if (!courseId || !lessonId) return;
    try {
      if (courseId) {
        const courseDoc = await getDoc(doc(db, "courses", courseId));
        if (courseDoc.exists()) {
          const cData = { id: courseDoc.id, ...courseDoc.data() } as Course;
          setCourse(cData);
          setCourseTitle(cData.title || "");
        }
      }

      const lessonDoc = await getDoc(
        doc(db, `courses/${courseId}/lessons`, lessonId),
      );
      if (lessonDoc.exists()) {
        const data = { id: lessonDoc.id, ...lessonDoc.data() } as Lesson;
        setLesson(data);
        trackOpenLesson(courseId || "", lessonId || "", data.title);
        if (data.sentencesConfig) {
          setSentencesCsvUrl(data.sentencesConfig.urlCsv || "");
          setSentencesAudioFolder(data.sentencesConfig.urlFolderAudio || "");
          fetchSentencesCsv(data.sentencesConfig.urlCsv);
        }
      }

      // Fetch Words
      const q = query(
        collection(db, `courses/${courseId}/lessons/${lessonId}/words`),
        orderBy("createdAt", "asc"),
      );
      const snapshot = await getDocs(q);
      const wordsData = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() }) as Word,
      );
      setWords(wordsData);

      // Fetch Vocab Sections
      try {
        const vocabSubQ = query(
          collection(db, `courses/${courseId}/lessons/${lessonId}/vocabSections`),
          orderBy("sortOrder", "asc")
        );
        const vocabSnap = await getDocs(vocabSubQ);
        let sectionsData: VocabSection[] = vocabSnap.docs.map(
          (doc) => ({ id: doc.id, ...doc.data() }) as VocabSection
        );

        if (sectionsData.length === 0) {
          sectionsData = [
            {
              id: "default",
              title: (lessonDoc.exists() && lessonDoc.data().vocabularyTitle) || "Từ vựng",
              sortOrder: 0,
            },
          ];
        }
        setVocabSections(sectionsData);
      } catch (err) {
        console.error("Lỗi fetch vocabSections:", err);
        setVocabSections([
          {
            id: "default",
            title: (lessonDoc.exists() && lessonDoc.data().vocabularyTitle) || "Từ vựng",
            sortOrder: 0,
          },
        ]);
      }

      // Fetch Quizzes
      const quizQ = query(
        collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
        orderBy("createdAt", "asc"),
      );
      const quizSnapshot = await getDocs(quizQ);
      const quizzesData = quizSnapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() }) as QuizSection,
      );
      
      const sortedQuizzes = [...quizzesData].sort((a, b) => {
        const orderA = a.sortOrder !== undefined ? a.sortOrder : Number.MAX_SAFE_INTEGER;
        const orderB = b.sortOrder !== undefined ? b.sortOrder : Number.MAX_SAFE_INTEGER;
        return orderA - orderB;
      });
      setQuizSections(sortedQuizzes);

      const initPronounceQuestion: Record<string, boolean> = {};
      const initPronounceAnswer: Record<string, boolean> = {};
      sortedQuizzes.forEach((q) => {
        initPronounceQuestion[q.id] = !!q.pronounceQuestion;
        initPronounceAnswer[q.id] = !!q.pronounceAnswer;
      });
      setPronounceQuestion(initPronounceQuestion);
      setPronounceAnswer(initPronounceAnswer);

      // Fetch User Progress
      if (user?.uid) {
        let loadedQuizAnswers: Record<string, Record<number, number>> = {};
        let loadedScrambledAnswers: Record<
          string,
          Record<string, boolean>
        > = {};
        let loadedInlineChoiceAnswers: Record<
          string,
          Record<string, string>
        > = {};
        let loadedFillInAnswers: Record<
          string,
          Record<string, string>
        > = {};

        const progressDoc = await getDoc(
          doc(db, `users/${user.uid}/lessonProgress/${lessonId}`),
        );
        if (progressDoc.exists()) {
          const pData = progressDoc.data();
          if (pData.quizAnswers) {
            loadedQuizAnswers = pData.quizAnswers;
            setQuizAnswers(pData.quizAnswers);
          }
          if (pData.scrambledAnswers) {
            loadedScrambledAnswers = pData.scrambledAnswers;
            setScrambledAnswers(pData.scrambledAnswers);
          }
          if (pData.inlineChoiceAnswers) {
            loadedInlineChoiceAnswers = pData.inlineChoiceAnswers;
            setInlineChoiceAnswers(pData.inlineChoiceAnswers);
          }
          if (pData.fillInAnswers) {
            loadedFillInAnswers = pData.fillInAnswers;
            setFillInAnswers(pData.fillInAnswers);
          }
        }

        // Initialize / Sync progress summary for CourseDetailsPage
        if (courseId) {
          const { correctCount, totalQuestions } = calculateProgressSummary(
            loadedQuizAnswers,
            loadedScrambledAnswers,
            loadedInlineChoiceAnswers,
            loadedFillInAnswers,
            sortedQuizzes,
          );
          const sectionBreakdown = calculateDetailedSectionBreakdown(
            loadedQuizAnswers,
            loadedScrambledAnswers,
            loadedInlineChoiceAnswers,
            loadedFillInAnswers,
            sortedQuizzes,
          );
          const courseProgressRef = doc(
            db,
            `users/${user.uid}/courseProgress/${courseId}`,
          );
          await setDoc(
            courseProgressRef,
            {
              lessons: {
                [lessonId]: {
                  correctCount,
                  totalQuestions,
                  isCompleted:
                    totalQuestions > 0 && correctCount === totalQuestions,
                  sectionBreakdown,
                  updatedAt: new Date().toISOString(),
                },
              },
              updatedAt: new Date().toISOString(),
            },
            { merge: true },
          );
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleReorderQuizSection = async (quizId: string, direction: "up" | "down") => {
    const index = quizSections.findIndex((q) => q.id === quizId);
    if (index === -1) return;

    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= quizSections.length) return;

    // Swap items in our local copy
    const reordered = [...quizSections];
    const temp = reordered[index];
    reordered[index] = reordered[newIndex];
    reordered[newIndex] = temp;

    try {
      // Optimistically update local state
      setQuizSections(reordered);

      // Write updates to Firestore
      for (let i = 0; i < reordered.length; i++) {
        const section = reordered[i];
        const sectionRef = doc(
          db,
          `courses/${courseId}/lessons/${lessonId}/quizSections`,
          section.id
        );
        await updateDoc(sectionRef, { sortOrder: i });
        section.sortOrder = i;
      }
    } catch (error) {
      console.error("Lỗi khi thay đổi thứ tự session:", error);
      fetchLessonAndWords();
    }
  };

  useEffect(() => {
    fetchLessonAndWords();

    const fetchPinned = async () => {
      if (!user) return;
      try {
        const snap = await getDocs(
          collection(db, `users/${user.uid}/pinnedWords`),
        );
        setPinnedWordIds(new Set(snap.docs.map((d) => d.id)));
      } catch (e) {}
    };
    fetchPinned();

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [courseId, lessonId, user?.uid]);

  useEffect(() => {
    if (lesson?.title) {
      if (courseTitle) {
        const initials = courseTitle
          .split(/\s+/)
          .map((word) => word.charAt(0).toUpperCase())
          .join("");
        document.title = `${initials} - ${lesson.title}`;
      } else {
        document.title = lesson.title;
      }
    }
    return () => {
      document.title = "Tiếng Anh Hiếu Học";
    };
  }, [lesson, courseTitle]);

  // Function to save quizAnswers, scrambledAnswers, inlineChoiceAnswers and fillInAnswers
  const saveLessonProgress = async (
    qAns: Record<string, Record<number, number>>,
    sAns: Record<string, Record<string, boolean>>,
    iAns?: Record<string, Record<string, string>>,
    fAns?: Record<string, Record<string, string>>,
  ) => {
    if (!user?.uid || !courseId || !lessonId) return;
    const currentIAns = iAns !== undefined ? iAns : inlineChoiceAnswers;
    const currentFAns = fAns !== undefined ? fAns : fillInAnswers;
    try {
      const docRef = doc(db, `users/${user.uid}/lessonProgress/${lessonId}`);
      await setDoc(
        docRef,
        {
          quizAnswers: qAns,
          scrambledAnswers: sAns,
          inlineChoiceAnswers: currentIAns,
          fillInAnswers: currentFAns,
          updatedAt: new Date().toISOString(),
        }
      );

      // Also update aggregate course progress
      const { correctCount, totalQuestions } = calculateProgressSummary(
        qAns,
        sAns,
        currentIAns,
        currentFAns,
        quizSections,
      );
      const sectionBreakdown = calculateDetailedSectionBreakdown(
        qAns,
        sAns,
        currentIAns,
        currentFAns,
        quizSections,
      );
      const courseProgressRef = doc(
        db,
        `users/${user.uid}/courseProgress/${courseId}`,
      );
      await setDoc(
        courseProgressRef,
        {
          lessons: {
            [lessonId]: {
              correctCount,
              totalQuestions,
              isCompleted:
                totalQuestions > 0 && correctCount === totalQuestions,
              sectionBreakdown,
              updatedAt: new Date().toISOString(),
            },
          },
          updatedAt: new Date().toISOString(),
        },
        { merge: true },
      );
    } catch (err) {
      console.error("Error saving lesson progress:", err);
    }
  };

  const handleAddVocabSection = async () => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role)) return;
    try {
      const nextIndex = vocabSections.length + 1;
      const maxOrder = vocabSections.reduce(
        (max, s) => Math.max(max, s.sortOrder || 0),
        0
      );
      await addDoc(
        collection(db, `courses/${courseId}/lessons/${lessonId}/vocabSections`),
        {
          title: `Từ vựng ${nextIndex}`,
          sortOrder: maxOrder + 100,
          createdAt: new Date().toISOString(),
        }
      );
      if (vocabSections.length === 1 && vocabSections[0].id === "default") {
        await setDoc(
          doc(db, `courses/${courseId}/lessons/${lessonId}/vocabSections`, "default"),
          {
            title: vocabSections[0].title,
            sortOrder: 0,
            createdAt: new Date().toISOString(),
          }
        );
      }
      fetchLessonAndWords();
    } catch (e) {
      console.error("Lỗi khi thêm section từ vựng:", e);
      alert("Lỗi khi thêm section từ vựng mới");
    }
  };

  const handleUpdateVocabSectionTitle = async (secId: string, newTitle: string) => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role)) return;
    try {
      if (secId === "default") {
        await updateDoc(doc(db, `courses/${courseId}/lessons`, lessonId), {
          vocabularyTitle: newTitle,
        });
        await setDoc(
          doc(db, `courses/${courseId}/lessons/${lessonId}/vocabSections`, "default"),
          { title: newTitle, sortOrder: 0 },
          { merge: true }
        );
      } else {
        await updateDoc(
          doc(db, `courses/${courseId}/lessons/${lessonId}/vocabSections`, secId),
          { title: newTitle }
        );
      }
      fetchLessonAndWords();
    } catch (e) {
      console.error("Lỗi cập nhật tiêu đề section từ vựng:", e);
    }
  };

  const handleDeleteVocabSection = async (secId: string) => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role)) return;
    const sec = vocabSections.find((s) => s.id === secId);
    const secWords = words.filter((w) => (w.sectionId || "default") === secId);

    if (
      !confirm(
        `Bạn có chắc chắn muốn xóa section từ vựng "${sec?.title || secId}" không? (${secWords.length} từ vựng thuộc section này cũng sẽ bị xóa!)`
      )
    )
      return;

    try {
      setLoading(true);
      for (const w of secWords) {
        await deleteDoc(
          doc(db, `courses/${courseId}/lessons/${lessonId}/words`, w.id)
        );
      }
      if (secId !== "default") {
        await deleteDoc(
          doc(db, `courses/${courseId}/lessons/${lessonId}/vocabSections`, secId)
        );
      }
      fetchLessonAndWords();
    } catch (e) {
      console.error("Lỗi khi xóa section từ vựng:", e);
      alert("Không thể xóa section từ vựng này.");
    } finally {
      setLoading(false);
    }
  };

  const handleAddAutoQuizFromSection = async (
    type: "auto_en_vi" | "auto_vi_en",
    sectionId: string,
    sectionWords: Word[]
  ) => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role)) return;
    if (sectionWords.length < 4) {
      alert("Cần ít nhất 4 từ vựng trong section này để tạo bài trắc nghiệm tự động.");
      return;
    }

    try {
      setLoading(true);
      const secObj = vocabSections.find((s) => s.id === sectionId);
      const secTitle = secObj?.title || "Từ vựng";

      const shuffledWords = [...sectionWords].sort(() => Math.random() - 0.5);
      const questions: QuizQuestion[] = shuffledWords.map((word) => {
        const normalizedEng = word.english.toLowerCase().trim();
        const normalizedVi = word.vietnamese.toLowerCase().trim();
        const answerText = type === "auto_en_vi" ? word.vietnamese : word.english;

        const validDistractorPool = sectionWords.filter(
          (w) =>
            w.id !== word.id &&
            w.english.toLowerCase().trim() !== normalizedEng &&
            w.vietnamese.toLowerCase().trim() !== normalizedVi
        );

        const shuffledPool = [...validDistractorPool].sort(() => Math.random() - 0.5);
        const optionsSet = new Set<string>([answerText.toLowerCase().trim()]);
        const distractors: typeof sectionWords = [];

        for (const w of shuffledPool) {
          if (distractors.length >= 3) break;
          const optText = type === "auto_en_vi" ? w.vietnamese : w.english;
          const normalizedOptText = optText.toLowerCase().trim();
          if (!optionsSet.has(normalizedOptText)) {
            optionsSet.add(normalizedOptText);
            distractors.push(w);
          }
        }

        if (distractors.length < 3) {
          const globalPool = words.filter(
            (w) =>
              w.id !== word.id &&
              w.english.toLowerCase().trim() !== normalizedEng &&
              w.vietnamese.toLowerCase().trim() !== normalizedVi
          ).sort(() => Math.random() - 0.5);

          for (const w of globalPool) {
            if (distractors.length >= 3) break;
            const optText = type === "auto_en_vi" ? w.vietnamese : w.english;
            const normalizedOptText = optText.toLowerCase().trim();
            if (!optionsSet.has(normalizedOptText)) {
              optionsSet.add(normalizedOptText);
              distractors.push(w);
            }
          }
        }

        const options = [...distractors, word]
          .map((o) => (type === "auto_en_vi" ? o.vietnamese : o.english))
          .sort(() => Math.random() - 0.5);

        const correctAnswerIndex = options.indexOf(answerText);

        return {
          id: generateQuestionId(lessonId || "BH"),
          question: type === "auto_en_vi" ? word.english : word.vietnamese,
          options,
          correctAnswerIndex,
          explanation: "",
        };
      });

      const quizTitle =
        type === "auto_en_vi"
          ? `Trắc nghiệm Anh - Việt (${secTitle})`
          : `Trắc nghiệm Việt - Anh (${secTitle})`;

      const currentSectionOrder = secObj?.sortOrder ?? 0;
      const attachedQuizzes = quizSections.filter((q) => q.parentSectionId === sectionId);
      let maxAttachedOrder = currentSectionOrder;
      attachedQuizzes.forEach((q) => {
        if (q.sortOrder !== undefined && q.sortOrder > maxAttachedOrder) {
          maxAttachedOrder = q.sortOrder;
        }
      });

      const newSortOrder = maxAttachedOrder + 10;

      await addDoc(
        collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
        {
          title: quizTitle,
          type,
          questions,
          parentSectionId: sectionId,
          sortOrder: newSortOrder,
          createdAt: new Date().toISOString(),
        }
      );

      alert(`Đã tạo ${quizTitle} thành công!`);
      fetchLessonAndWords();
    } catch (e) {
      console.error("Lỗi khi tạo trắc nghiệm tự động:", e);
      alert("Lỗi khi tạo trắc nghiệm tự động");
    } finally {
      setLoading(false);
    }
  };

  const handleAddScrambledFromSection = async (
    sectionId: string,
    sectionWords: Word[]
  ) => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role)) return;

    const validWords = sectionWords.filter(
      (w) => w.example && w.example.trim() && w.viexample && w.viexample.trim()
    );

    if (validWords.length === 0) {
      alert(
        "Không có từ vựng nào trong section này có cả ví dụ (example) và dịch nghĩa ví dụ (viexample) để tạo bài tập Sắp xếp câu."
      );
      return;
    }

    try {
      setLoading(true);
      const secObj = vocabSections.find((s) => s.id === sectionId);
      const secTitle = secObj?.title || "Từ vựng";

      const questions: QuizQuestion[] = validWords.map((w) => ({
        id: generateQuestionId(lessonId || "BH"),
        question: w.viexample!.trim(),
        options: [w.example!.trim()],
        correctAnswerIndex: 0,
        explanation: "",
      }));

      const currentSectionOrder = secObj?.sortOrder ?? 0;
      const attachedQuizzes = quizSections.filter((q) => q.parentSectionId === sectionId);
      let maxAttachedOrder = currentSectionOrder;
      attachedQuizzes.forEach((q) => {
        if (q.sortOrder !== undefined && q.sortOrder > maxAttachedOrder) {
          maxAttachedOrder = q.sortOrder;
        }
      });

      const newSortOrder = maxAttachedOrder + 10;

      await addDoc(
        collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
        {
          title: `Bài tập Sắp xếp câu (${secTitle})`,
          type: "scrambled_sentences",
          questions,
          parentSectionId: sectionId,
          sortOrder: newSortOrder,
          createdAt: new Date().toISOString(),
        }
      );

      alert(`Đã tạo Bài tập Sắp xếp câu (${secTitle}) thành công!`);
      fetchLessonAndWords();
    } catch (e) {
      console.error("Lỗi khi tạo bài tập sắp xếp câu:", e);
      alert("Lỗi khi tạo bài tập Sắp xếp câu!");
    } finally {
      setLoading(false);
    }
  };

  const isSectionCollapsed = (id: string): boolean => {
    if (collapsedSections[id] !== undefined) {
      return collapsedSections[id];
    }
    if (lesson?.exam && quizSections.some((q) => q.id === id)) return false;
    return true;
  };

  const toggleSection = (id: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [id]: !isSectionCollapsed(id),
    }));
  };

  const collapseAllSections = () => {
    const nextCollapsed: Record<string, boolean> = {
      reading: true,
      vocabulary: true,
      sentences: true,
    };
    vocabSections.forEach((sec) => {
      nextCollapsed[`vocab_${sec.id}`] = true;
    });
    quizSections.forEach((quiz) => {
      nextCollapsed[quiz.id] = true;
    });
    setCollapsedSections(nextCollapsed);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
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
      console.error("Lỗi khi pin/unpin", e);
    }
  };

  const fetchSentencesCsv = async (url: string) => {
    if (!url) return;
    setLoadingSentences(true);
    try {
      Papa.parse(url, {
        download: true,
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          if (results.data && results.data.length > 0) {
            // map CSV columns to expected structure
            const parsed = results.data.map((row: any) => ({
              stt: row.stt || "",
              en: row.en || "",
              vi: row.vi || "",
              ipa: row.ipa || "",
            }));
            setSentencesData(parsed);
          }
          setLoadingSentences(false);
        },
        error: (err) => {
          console.error("Error parsing CSV:", err);
          setLoadingSentences(false);
        },
      });
    } catch (e) {
      console.error("Fetch Sentences Error:", e);
      setLoadingSentences(false);
    }
  };

  const handleSaveSentencesConfig = async () => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role)) return;
    try {
      await updateDoc(doc(db, `courses/${courseId}/lessons`, lessonId), {
        sentencesConfig: {
          urlCsv: sentencesCsvUrl.trim(),
          urlFolderAudio: sentencesAudioFolder.trim(),
        },
      });
      setIsSentencesConfigOpen(false);
      fetchSentencesCsv(sentencesCsvUrl.trim());
    } catch (e) {
      console.error("Lỗi lưu cấu hình mẫu câu", e);
    }
  };

  const generateAutoQuiz = async (type: "auto_en_vi" | "auto_vi_en") => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role) || words.length < 4) {
      alert("Cần ít nhất 4 từ vựng để tạo trắc nghiệm tự động");
      return;
    }

    try {
      setLoading(true);
      const shuffledWords = [...words].sort(() => Math.random() - 0.5);
      const questions: QuizQuestion[] = shuffledWords.map((word) => {
        const normalizedEng = word.english.toLowerCase().trim();
        const normalizedVi = word.vietnamese.toLowerCase().trim();
        const answerText =
          type === "auto_en_vi" ? word.vietnamese : word.english;

        const validDistractorPool = words.filter(
          (w) =>
            w.id !== word.id &&
            w.english.toLowerCase().trim() !== normalizedEng &&
            w.vietnamese.toLowerCase().trim() !== normalizedVi,
        );

        const shuffledPool = [...validDistractorPool].sort(
          () => Math.random() - 0.5,
        );
        const optionsSet = new Set<string>([answerText.toLowerCase().trim()]);
        const distractors: typeof words = [];

        for (const w of shuffledPool) {
          if (distractors.length >= 3) break;
          const optText = type === "auto_en_vi" ? w.vietnamese : w.english;
          const normalizedOptText = optText.toLowerCase().trim();
          if (!optionsSet.has(normalizedOptText)) {
            optionsSet.add(normalizedOptText);
            distractors.push(w);
          }
        }

        const options = [...distractors, word]
          .map((o) => (type === "auto_en_vi" ? o.vietnamese : o.english))
          .sort(() => Math.random() - 0.5);

        const correctAnswerIndex = options.indexOf(answerText);

        return {
          id: generateQuestionId(lessonId || "BH"),
          question: type === "auto_en_vi" ? word.english : word.vietnamese,
          options,
          correctAnswerIndex,
          explanation: "",
        };
      });

      const title =
        type === "auto_en_vi"
          ? "Trắc nghiệm Anh - Việt"
          : "Trắc nghiệm Việt - Anh";

      await addDoc(
        collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
        {
          title,
          type,
          questions,
          createdAt: new Date().toISOString(),
        },
      );

      fetchLessonAndWords();
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const generateSentencesEnglishVietnameseQuiz = async () => {
    if (
      !courseId ||
      !lessonId ||
      !isTeacherRole(user?.role) ||
      sentencesData.length < 4
    ) {
      alert("Cần ít nhất 4 câu mẫu để tạo trắc nghiệm tự động từ mẫu câu.");
      return;
    }

    try {
      setLoading(true);
      const questions: QuizQuestion[] = sentencesData.map((sentence) => {
        const normalizedEng = sentence.en.toLowerCase().trim();
        const normalizedVi = sentence.vi.toLowerCase().trim();

        const validDistractors = sentencesData.filter(
          (s) =>
            s.stt !== sentence.stt &&
            s.en.toLowerCase().trim() !== normalizedEng &&
            s.vi.toLowerCase().trim() !== normalizedVi,
        );

        const shuffledPool = [...validDistractors].sort(
          () => Math.random() - 0.5,
        );
        const optionsSet = new Set<string>([sentence.vi.toLowerCase().trim()]);
        const distractors: string[] = [];

        for (const s of shuffledPool) {
          if (distractors.length >= 3) break;
          const optText = s.vi;
          const normalizedOptText = optText.toLowerCase().trim();
          if (!optionsSet.has(normalizedOptText)) {
            optionsSet.add(normalizedOptText);
            distractors.push(optText);
          }
        }

        const options = [...distractors, sentence.vi].sort(
          () => Math.random() - 0.5,
        );
        const correctAnswerIndex = options.indexOf(sentence.vi);

        return {
          id: generateQuestionId(lessonId || "BH"),
          question: sentence.en,
          options,
          correctAnswerIndex,
          explanation: "",
        };
      });

      await addDoc(
        collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
        {
          title: "Trắc nghiệm Mẫu câu: Anh - Việt",
          type: "sentences_en_vi",
          questions,
          createdAt: new Date().toISOString(),
        },
      );

      alert("Đã tạo trắc nghiệm Mẫu câu (Anh - Việt) thành công!");
      fetchLessonAndWords();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi tạo trắc nghiệm từ Mẫu câu!");
    } finally {
      setLoading(false);
    }
  };

  const generateSentencesVietnameseEnglishQuiz = async () => {
    if (
      !courseId ||
      !lessonId ||
      !isTeacherRole(user?.role) ||
      sentencesData.length < 4
    ) {
      alert("Cần ít nhất 4 câu mẫu để tạo trắc nghiệm tự động từ mẫu câu.");
      return;
    }

    try {
      setLoading(true);
      const questions: QuizQuestion[] = sentencesData.map((sentence) => {
        const normalizedEng = sentence.en.toLowerCase().trim();
        const normalizedVi = sentence.vi.toLowerCase().trim();

        const validDistractors = sentencesData.filter(
          (s) =>
            s.stt !== sentence.stt &&
            s.en.toLowerCase().trim() !== normalizedEng &&
            s.vi.toLowerCase().trim() !== normalizedVi,
        );

        const shuffledPool = [...validDistractors].sort(
          () => Math.random() - 0.5,
        );
        const optionsSet = new Set<string>([sentence.en.toLowerCase().trim()]);
        const distractors: string[] = [];

        for (const s of shuffledPool) {
          if (distractors.length >= 3) break;
          const optText = s.en;
          const normalizedOptText = optText.toLowerCase().trim();
          if (!optionsSet.has(normalizedOptText)) {
            optionsSet.add(normalizedOptText);
            distractors.push(optText);
          }
        }

        const options = [...distractors, sentence.en].sort(
          () => Math.random() - 0.5,
        );
        const correctAnswerIndex = options.indexOf(sentence.en);

        return {
          id: generateQuestionId(lessonId || "BH"),
          question: sentence.vi,
          options,
          correctAnswerIndex,
          explanation: "",
        };
      });

      await addDoc(
        collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
        {
          title: "Trắc nghiệm Mẫu câu: Việt - Anh",
          type: "sentences_vi_en",
          questions,
          createdAt: new Date().toISOString(),
        },
      );

      alert("Đã tạo trắc nghiệm Mẫu câu (Việt - Anh) thành công!");
      fetchLessonAndWords();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi tạo trắc nghiệm từ Mẫu câu!");
    } finally {
      setLoading(false);
    }
  };

  const generateScrambledSentencesQuiz = async () => {
    if (
      !courseId ||
      !lessonId ||
      !isTeacherRole(user?.role) ||
      sentencesData.length === 0
    ) {
      alert("Cần ít nhất 1 câu mẫu để tạo bài tập sắp xếp câu.");
      return;
    }

    try {
      setLoading(true);
      // Create questions where options[0] is the correct sentence, and question is vietnamese significato
      const questions = sentencesData.map((s) => ({
        id: generateQuestionId(lessonId || "BH"),
        question: s.vi,
        options: [s.en],
        correctAnswerIndex: 0,
        explanation: "",
      }));

      await addDoc(
        collection(db, `courses/${courseId}/lessons/${lessonId}/quizSections`),
        {
          title: "Bài tập Sắp xếp câu",
          type: "scrambled_sentences",
          questions,
          createdAt: new Date().toISOString(),
        },
      );

      alert("Đã tạo bài tập Sắp xếp câu thành công!");
      fetchLessonAndWords();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi tạo bài tập Sắp xếp câu!");
    } finally {
      setLoading(false);
    }
  };



  const deleteQuizSection = async (id: string) => {
    if (!confirm("Xóa phần trắc nghiệm này?")) return;
    try {
      // Optimistically remove from state so UI updates instantly
      setQuizSections((prev) => prev.filter((q) => q.id !== id));

      await deleteDoc(
        doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections`, id),
      );

      // Clean up progress states for this deleted section
      const updatedQuizAnswers = { ...quizAnswers };
      delete updatedQuizAnswers[id];
      setQuizAnswers(updatedQuizAnswers);

      const updatedScrambled = { ...scrambledAnswers };
      delete updatedScrambled[id];
      setScrambledAnswers(updatedScrambled);

      const updatedInlineChoice = { ...inlineChoiceAnswers };
      delete updatedInlineChoice[id];
      setInlineChoiceAnswers(updatedInlineChoice);

      const updatedFillIn = { ...fillInAnswers };
      delete updatedFillIn[id];
      setFillInAnswers(updatedFillIn);

      // Save the cleaned progress to Firestore immediately
      try {
        await saveLessonProgress(updatedQuizAnswers, updatedScrambled, updatedInlineChoice, updatedFillIn);
      } catch (err) {
        console.warn("Lỗi khi cập nhật tiến độ học tập sau khi xóa section:", err);
      }

      alert("Đã xóa phần trắc nghiệm thành công!");
      fetchLessonAndWords();
    } catch (e: any) {
      console.error("Lỗi khi xóa phần trắc nghiệm:", e);
      alert("Lỗi khi xóa phần trắc nghiệm: " + (e.message || e));
      // Revert/fetch state to ensure consistency if Firestore delete failed
      fetchLessonAndWords();
    }
  };

  const handleUpdateQuizTitle = async (quizId: string) => {
    if (!tempQuizTitle.trim()) return;
    try {
      await updateDoc(
        doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections`, quizId),
        { title: tempQuizTitle.trim() },
      );
      setEditingQuizTitleId(null);
      fetchLessonAndWords();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi cập nhật tiêu đề trắc nghiệm");
    }
  };

  if (loading)
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="animate-spin text-emerald-600" size={32} />
      </div>
    );
  if (!lesson)
    return <div className="text-center p-12">Không tìm thấy bài học</div>;

  const isTeacher = isTeacherRole(user?.role) || isAdminEmail(user?.email);
  const isInboxLesson = lesson.accessType === "inbox";

  let hasAccess = true;
  if (isInboxLesson) {
    if (isTeacher) {
      hasAccess = true;
    } else if (user?.email) {
      const userEmailClean = user.email.trim().toLowerCase();
      const member = course?.inboxMembers?.find(
        (m) => m.email.trim().toLowerCase() === userEmailClean
      );
      if (member) {
        if (!member.expiresAt) {
          hasAccess = true; // lifetime
        } else {
          hasAccess = new Date(member.expiresAt).getTime() > Date.now();
        }
      } else {
        hasAccess = false;
      }
    } else {
      hasAccess = false;
    }
  }

  const examResults: ExamSectionResult[] = lesson?.exam
    ? quizSections.map((quiz) => {
        const st = getQuizCorrectCount(quiz, quizAnswers, scrambledAnswers, inlineChoiceAnswers, fillInAnswers);
        const isMcq = !quiz.type || quiz.type === "imported" || quiz.type === "manual";
        const qa = quizAnswers[quiz.id] || {};
        const L = "ABCDEFGH";
        const wrong = isMcq
          ? (quiz.questions || [])
              .map((q, i) => ({ q, i }))
              .filter(({ q, i }) => qa[i] !== q.correctAnswerIndex)
              .map(({ q, i }) => ({
                id: q.id,
                label: examQuestionLabel(q.question, i),
                yours: qa[i] !== undefined ? L[qa[i]] : undefined,
                right: L[q.correctAnswerIndex] || "",
              }))
          : [];
        const answered = isMcq
          ? Object.keys(qa).length
          : Object.values(fillInAnswers[quiz.id] || {}).filter((v) => String(v || "").trim()).length;
        return { quiz, correct: st.correct, total: st.total, answered, wrong };
      })
    : [];

  const submitExam = () => {
    setExamSubmitted(true);
    if (lessonId) localStorage.setItem(`examSubmitted_${lessonId}`, "1");
  };

  const retryExam = () => {
    const ids = new Set(quizSections.map((q) => q.id));
    const strip = <T,>(o: Record<string, T>) => Object.fromEntries(Object.entries(o).filter(([k]) => !ids.has(k)));
    const q2 = strip(quizAnswers), f2 = strip(fillInAnswers);
    setQuizAnswers(q2);
    setFillInAnswers(f2);
    saveLessonProgress(q2, scrambledAnswers, inlineChoiceAnswers, f2);
    setExamSubmitted(false);
    if (lessonId) {
      localStorage.removeItem(`examSubmitted_${lessonId}`);
      Object.keys(localStorage).filter((k) => k.startsWith(`examStart_${lessonId}_`)).forEach((k) => localStorage.removeItem(k));
    }
    setExamRound((r) => r + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!hasAccess) {
    return (
      <InboxPlz
        courseTitle={courseTitle || course?.title}
        lessonTitle={lesson.title}
        courseId={courseId}
        userEmail={user?.email}
      />
    );
  }

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate(`/courses/${courseId}`)}
        className={`flex items-center gap-2 ${!user ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-800'} transition`}
      >
        <ArrowLeft size={20} /> Quay lại danh sách bài học
      </button>

      <WordInfoModal
        word={selectedWord}
        onClose={() => setSelectedWord(null)}
      />

      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold tracking-tight tahhXanh mb-2">
            {lesson.title}
          </h1>
          <p className="text-slate-600">{lesson.description}</p>
        </div>
      </div>

      {/* READING SECTION */}
      {courseId && lessonId && lesson && (
        <ReadingSection
          user={user}
          courseId={courseId}
          lessonId={lessonId}
          lesson={lesson}
          isCollapsed={isSectionCollapsed("reading")}
          onToggle={() => toggleSection("reading")}
          onRefresh={fetchLessonAndWords}
        />
      )}

      {/* RENDER QUIZ CARD HELPER */}
      {(() => {
        const renderQuizCard = (quiz: QuizSection) => (
          <div
            key={quiz.id}
            id={`quiz-${quiz.id}`}
            className="bg-white rounded-xl border border-slate-800 shadow-sm overflow-hidden scroll-mt-20"
          >
            <div
              className="py-2 px-4 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-1 cursor-pointer"
              onClick={() => toggleSection(quiz.id)}
            >
              <div className="flex items-center gap-2">
                <RefreshCw className="tahhXanh" size={24} />
                {editingQuizTitleId === quiz.id && isTeacherRole(user?.role) ? (
                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="text"
                      value={tempQuizTitle}
                      onChange={(e) => setTempQuizTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleUpdateQuizTitle(quiz.id);
                        if (e.key === "Escape") setEditingQuizTitleId(null);
                      }}
                      className="w-200 px-2 py-1 text-sm border-2 border-purple-500 rounded-lg focus:outline-none font-bold text-slate-800 bg-white"
                      autoFocus
                    />
                    <button
                      onClick={() => handleUpdateQuizTitle(quiz.id)}
                      className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition cursor-pointer"
                    >
                      <Check size={16} />
                    </button>
                    <button
                      onClick={() => {
                        setEditingQuizTitleId(null);
                      }}
                      className="p-1 text-red-500 hover:bg-red-50 rounded transition cursor-pointer"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 group">
                    <h2 className="text-xl font-bold text-slate-800 -tracking-[.07em]">
                      {quiz.title}
                    </h2>
                    {isTeacherRole(user?.role) && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setTempQuizTitle(quiz.title);
                          setEditingQuizTitleId(quiz.id);
                        }}
                        className="p-1 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded opacity-0 group-hover:opacity-100 transition cursor-pointer"
                        title="Sửa tiêu đề"
                      >
                        <Edit3 size={14} />
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Right Side Actions & Controls */}
              <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                {/* Teacher Toggle Pronunciation checkboxes */}
                {isTeacherRole(user?.role) && ["manual", "auto_en_vi", "auto_vi_en", "imported", "sentences_en_vi", "sentences_vi_en"].includes(quiz.type) && (
                  <div
                    className="flex items-center gap-3.5 bg-purple-50 border border-purple-200 px-3 py-1.5 rounded-xl text-purple-800 text-xs font-semibold select-none"
                  > Phát âm 
                    <div className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        id={`header-pronounce-q-${quiz.id}`}
                        checked={!!pronounceQuestion[quiz.id]}
                        onChange={(e) => {
                          const val = e.target.checked;
                          setPronounceQuestion((prev) => ({
                            ...prev,
                            [quiz.id]: val,
                          }));
                          if (courseId && lessonId) {
                            const quizRef = doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections`, quiz.id);
                            updateDoc(quizRef, { pronounceQuestion: val }).catch((err) => {
                              console.error("Lỗi khi lưu tùy chọn phát âm câu hỏi:", err);
                            });
                          }
                        }}
                        className="w-4 h-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded cursor-pointer"
                      />
                      <label htmlFor={`header-pronounce-q-${quiz.id}`} className="cursor-pointer">
                        câu hỏi
                      </label>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <input
                        type="checkbox"
                        id={`header-pronounce-a-${quiz.id}`}
                        checked={!!pronounceAnswer[quiz.id]}
                        onChange={(e) => {
                          const val = e.target.checked;
                          setPronounceAnswer((prev) => ({
                            ...prev,
                            [quiz.id]: val,
                          }));
                          if (courseId && lessonId) {
                            const quizRef = doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections`, quiz.id);
                            updateDoc(quizRef, { pronounceAnswer: val }).catch((err) => {
                              console.error("Lỗi khi lưu tùy chọn phát âm đáp án:", err);
                            });
                          }
                        }}
                        className="w-4 h-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded cursor-pointer"
                      />
                      <label htmlFor={`header-pronounce-a-${quiz.id}`} className="cursor-pointer">
                        đáp án
                      </label>
                    </div>
                  </div>
                )}

                {/* Teacher Reordering buttons */}
                {isTeacherRole(user?.role) && (
                  <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 rounded-lg p-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleReorderQuizSection(quiz.id, "up");
                      }}
                      disabled={quizSections.indexOf(quiz) === 0}
                      className="p-1 text-slate-500 hover:text-purple-600 hover:bg-white rounded transition disabled:opacity-30 disabled:hover:text-slate-500 disabled:hover:bg-transparent"
                      title="Di chuyển lên"
                    >
                      <ArrowUp size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleReorderQuizSection(quiz.id, "down");
                      }}
                      disabled={quizSections.indexOf(quiz) === quizSections.length - 1}
                      className="p-1 text-slate-500 hover:text-purple-600 hover:bg-white rounded transition disabled:opacity-30 disabled:hover:text-slate-500 disabled:hover:bg-transparent"
                      title="Di chuyển xuống"
                    >
                      <ArrowDown size={16} />
                    </button>
                  </div>
                )}

                {isTeacherRole(user?.role) && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteQuizSection(quiz.id);
                    }}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-white rounded-lg transition"
                    title="Xóa session"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
                
                {(() => {
                  if (lesson?.exam && !examSubmitted) return null;
                  const stats = getQuizCorrectCount(quiz, quizAnswers, scrambledAnswers, inlineChoiceAnswers, fillInAnswers);
                  const isDone = stats.correct === stats.total && stats.total > 0;
                  return (
                    <div 
                      onClick={() => toggleSection(quiz.id)}
                      className={`text-xs font-bold px-2 py-0.5 rounded-lg border select-none cursor-pointer transition ${
                        isDone 
                          ? "text-emerald-600 bg-emerald-50 border-emerald-200 hover:bg-emerald-100" 
                          : "text-slate-500 bg-slate-100 border-slate-200 hover:bg-slate-200"
                      }`}
                      title={`${stats.correct}/${stats.total}`}
                    >
                      {stats.correct}/{stats.total}
                    </div>
                  );
                })()}
                
                <div 
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-700 transition"
                  onClick={() => toggleSection(quiz.id)}
                >
                  <span>{isSectionCollapsed(quiz.id) ? "Hiện nội dung" : "Thu gọn"}</span>
                  {isSectionCollapsed(quiz.id) ? (
                    <ChevronDown
                      size={18}
                      className="text-amber-600"
                      strokeWidth={3}
                    />
                  ) : (
                    <ChevronUp
                      size={18}
                      className="text-amber-600"
                      strokeWidth={3}
                    />
                  )}
                </div>
              </div>
            </div>

            {!isSectionCollapsed(quiz.id) && (
              <div className="p-2 sm:p-3">
                <SectionMedia quiz={quiz} />
                {isPictureType(quiz.type) ? (
                  <PictureExercise
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                  />
                ) : quiz.type === "scrambled_sentences" ? (
                  <ScrambledSentencesList
                    quizId={quiz.id}
                    questionList={quiz.questions.map((q) => ({
                      id: q.id,
                      correctSentence: q.options[0],
                      vietnameseMeaning: q.question,
                    }))}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={scrambledAnswers[quiz.id]}
                    onAnswersChange={(qId, sAns) => {
                      setScrambledAnswers((prev) => {
                        const updated = { ...prev, [qId]: sAns };
                        saveLessonProgress(quizAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                  />
                ) : quiz.type === "inline_choice" ? (
                  <InlineChoiceExercise
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={inlineChoiceAnswers[quiz.id]}
                    onAnswersChange={(qId, iAns) => {
                      setInlineChoiceAnswers((prev) => {
                        const updated = { ...prev, [qId]: iAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "rewrite_correction" ? (
                  <RewriteCorrectionExercise
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "verb_form_gap_fill" ? (
                  <VerbFormGapFillExercise
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "word_bank_gap_fill" ? (
                  <WordBankGapFillExercise
                    key={`${quiz.id}_${examRound}`}
                    examSubmitted={lesson?.exam ? examSubmitted : undefined}
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "sentence_matching" ? (
                  <SentenceMatchExercise
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "extra_word_find" ? (
                  <ExtraWordFindExercise
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "one_word_gap_fill" ? (
                  <OneWordGapFill
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "key_word_transformation" ? (
                  <KeyWordTransformation
                    key={`${quiz.id}_${examRound}`}
                    examSubmitted={lesson?.exam ? examSubmitted : undefined}
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "word_formation_capitals" ? (
                  <WordFormationCapitalsExercise
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "grammar_tense_choice" ? (
                  <GrammarTenseChoiceExercise
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={inlineChoiceAnswers[quiz.id]}
                    onAnswersChange={(qId, iAns) => {
                      setInlineChoiceAnswers((prev) => {
                        const updated = { ...prev, [qId]: iAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, updated, fillInAnswers);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : quiz.type === "phrasal_verb_transformation" ? (
                  <PhrasalVerbTransformationExercise
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={fillInAnswers[quiz.id]}
                    onAnswersChange={(qId, fAns) => {
                      setFillInAnswers((prev) => {
                        const updated = { ...prev, [qId]: fAns };
                        saveLessonProgress(quizAnswers, scrambledAnswers, inlineChoiceAnswers, updated);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    onRefresh={fetchLessonAndWords}
                  />
                ) : (
                  <MultipleChoiceExercise
                    key={`${quiz.id}_${examRound}`}
                    examSubmitted={lesson?.exam ? examSubmitted : undefined}
                    quiz={quiz}
                    user={user}
                    courseId={courseId}
                    lessonId={lessonId}
                    initialAnswers={quizAnswers[quiz.id]}
                    onAnswersChange={(qId, qAns) => {
                      setQuizAnswers((prev) => {
                        const updated = { ...prev, [qId]: qAns };
                        saveLessonProgress(updated, scrambledAnswers, inlineChoiceAnswers, fillInAnswers);
                        return updated;
                      });
                    }}
                    onRequireAuth={onRequireAuth}
                    pronounceQuestion={!!pronounceQuestion[quiz.id]}
                    pronounceAnswer={!!pronounceAnswer[quiz.id]}
                    onRefresh={fetchLessonAndWords}
                  />
                )}
              </div>
            )}
          </div>
        );

        return (
          <>
            {/* VOCABULARY SECTIONS & ATTACHED STANDALONE EXERCISES */}
            {courseId && lessonId && lesson && (
              <div className="space-y-4">
                {vocabSections.map((sec) => {
                  const sectionWords = words.filter(
                    (w) => (w.sectionId || "default") === sec.id
                  );
                  const attachedQuizzes = quizSections.filter(
                    (q) => q.parentSectionId === sec.id
                  );

                  return (
                    <React.Fragment key={sec.id}>
                      <TuVungSection
                        user={user}
                        courseId={courseId}
                        lessonId={lessonId}
                        section={sec}
                        words={sectionWords}
                        isCollapsed={isSectionCollapsed(`vocab_${sec.id}`)}
                        onToggle={() => toggleSection(`vocab_${sec.id}`)}
                        pinnedWordIds={pinnedWordIds}
                        onTogglePin={togglePin}
                        onViewDetail={(w) => setSelectedWord(w)}
                        onRefresh={fetchLessonAndWords}
                        onAddScrambled={handleAddScrambledFromSection}
                        onAddAutoQuiz={handleAddAutoQuizFromSection}
                        onDeleteSection={handleDeleteVocabSection}
                        onUpdateTitle={handleUpdateVocabSectionTitle}
                        canDeleteSection={vocabSections.length > 1}
                      />

                      {/* Standalone independent quiz sections generated from this vocab section */}
                      {attachedQuizzes.map((quiz) => renderQuizCard(quiz))}
                    </React.Fragment>
                  );
                })}

                {isTeacherRole(user?.role) && (
                  <div className="flex justify-center pt-2 pb-2">
                    <button
                      onClick={handleAddVocabSection}
                      className="flex items-center gap-2 bg-emerald-50 border-2 border-dashed border-emerald-300 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-400 px-6 py-3 rounded-2xl transition font-bold text-sm shadow-sm cursor-pointer"
                    >
                      <Plus size={20} /> Thêm Section Từ Vựng Mới
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* SENTENCES SECTION */}
            <SectionMauCau
              user={user}
              sentencesData={sentencesData}
              loadingSentences={loadingSentences}
              isCollapsed={isSectionCollapsed("sentences")}
              onToggle={() => toggleSection("sentences")}
              isConfigOpen={isSentencesConfigOpen}
              onToggleConfig={() =>
                setIsSentencesConfigOpen(!isSentencesConfigOpen)
              }
              csvUrl={sentencesCsvUrl}
              onCsvUrlChange={setSentencesCsvUrl}
              audioFolder={sentencesAudioFolder}
              onAudioFolderChange={setSentencesAudioFolder}
              onSaveConfig={handleSaveSentencesConfig}
              onCancelConfig={() => setIsSentencesConfigOpen(false)}
              onCreateEnglishVietnameseQuiz={generateSentencesEnglishVietnameseQuiz}
              onCreateVietnameseEnglishQuiz={generateSentencesVietnameseEnglishQuiz}
              onCreateScrambledSentences={generateScrambledSentencesQuiz}
              courseId={courseId}
              lessonId={lessonId}
              sentencesTitle={lesson.sentencesTitle}
              onRefresh={fetchLessonAndWords}
            />

            {/* OTHER QUIZ SECTIONS */}
            <div className="space-y-4">
              {quizSections
                .filter((quiz) => !quiz.parentSectionId || !vocabSections.some((s) => s.id === quiz.parentSectionId))
                .map((quiz) => renderQuizCard(quiz))}
            </div>
          </>
        );
      })()}

        {isTeacherRole(user?.role) && (
          <div className="p-10 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center gap-6 bg-slate-50/50">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Plus className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-1">
                Quản lý trắc nghiệm
              </h3>
              <p className="text-slate-500">
                Tạo đề trắc nghiệm tự động hoặc từ file mẫu dữ liệu
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => generateAutoQuiz("auto_en_vi")}
                className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition font-bold shadow-md active:scale-95 cursor-pointer"
              >
                <RefreshCw size={20} /> Tự động Anh - Việt
              </button>
              <button
                onClick={() => generateAutoQuiz("auto_vi_en")}
                className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-xl hover:bg-purple-700 transition font-bold shadow-md active:scale-95 cursor-pointer"
              >
                <RefreshCw size={20} /> Tự động Việt - Anh
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-5xl text-left mt-2">
              {courseId && lessonId && (
                <>
                  <QuizCSVImport
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizInlineChoiceImport
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizRewriteImport
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizVerbFormImport
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizWordBankImport
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizWordBankParagraphImport
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizImportSentenceMatchExercise
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizImportExtraWordFindImporter
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizImportOneWordGapFill
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizImportKeyWordTransformation
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <WordFormationImporter
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizImportGrammarTenseChoiceExercise
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                  <QuizImportPhrasalVerbTransformation
                    courseId={courseId}
                    lessonId={lessonId}
                    onRefresh={fetchLessonAndWords}
                  />
                </>
              )}
            </div>
          </div>
        )}

      {lesson?.exam && examResults.length > 0 && (
        <ExamSubmitBar
          results={examResults}
          scale={lesson.exam.scale || 10}
          submitted={examSubmitted}
          onSubmit={submitExam}
          onRetry={retryExam}
          minutes={lesson.exam.minutes}
          timerKey={lessonId ? `examStart_${lessonId}_${examRound}` : undefined}
        />
      )}

      {/* COLLAPSE ALL SECTIONS */}
      <button
        onClick={collapseAllSections}
        className={`fixed bottom-8 ${
          showBackToTop ? "right-24" : "right-8"
        } p-4 bg-amber-600 text-white rounded-full shadow-2xl hover:bg-amber-700 transition-all duration-300 z-[90] active:scale-90 flex items-center justify-center cursor-pointer`}
        title="Thu nhỏ tất cả các phần"
      >
        <ChevronsUp size={24} />
      </button>

      {/* BACK TO TOP */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-4 bg-emerald-600 text-white rounded-full shadow-2xl hover:bg-emerald-700 transition-all z-[90] active:scale-90 cursor-pointer"
          title="Về đầu trang"
        >
          <ArrowUp size={24} />
        </button>
      )}
    </div>
  );
}
