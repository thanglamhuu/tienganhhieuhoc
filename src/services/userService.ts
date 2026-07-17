import { db } from '../firebase';
import { 
  collection, 
  doc, 
  setDoc, 
  deleteDoc, 
  getDocs, 
  query, 
  orderBy, 
  Timestamp,
  getDoc
} from 'firebase/firestore';

export interface PinnedWord {
  id: string;
  character: string;
  pinyin: string;
  sinoVietnamese: string;
  meaning: string;
  explanation?: string;
  thumbnail?: string;
  pinnedAt: Timestamp;
}

export interface WrongQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  image?: string;
  lessonId: string;
  lessonTitle: string;
  wrongAt: Timestamp;
}

export const pinWord = async (userId: string, word: any) => {
  const wordId = word.character; // Using character as ID for simplicity, or we could hash it
  const docRef = doc(db, 'users', userId, 'pinnedWords', wordId);
  await setDoc(docRef, {
    ...word,
    pinnedAt: Timestamp.now()
  });
};

export const unpinWord = async (userId: string, wordId: string) => {
  const docRef = doc(db, 'users', userId, 'pinnedWords', wordId);
  await deleteDoc(docRef);
};

export const isWordPinned = async (userId: string, wordId: string) => {
  const docRef = doc(db, 'users', userId, 'pinnedWords', wordId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists();
};

export const getPinnedWords = async (userId: string) => {
  const colRef = collection(db, 'users', userId, 'pinnedWords');
  const q = query(colRef, orderBy('pinnedAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PinnedWord));
};

export const saveWrongQuestion = async (userId: string, question: any, lessonId: string, lessonTitle: string) => {
  // Use a combination of lessonId and question text as ID to avoid duplicates if needed,
  // or just use auto-ID.
  const colRef = collection(db, 'users', userId, 'wrongQuestions');
  const docRef = doc(colRef);
  await setDoc(docRef, {
    ...question,
    lessonId,
    lessonTitle,
    wrongAt: Timestamp.now()
  });
};

export const getWrongQuestions = async (userId: string) => {
  const colRef = collection(db, 'users', userId, 'wrongQuestions');
  const q = query(colRef, orderBy('wrongAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as WrongQuestion));
};

export const deleteWrongQuestion = async (userId: string, questionId: string) => {
  const docRef = doc(db, 'users', userId, 'wrongQuestions', questionId);
  await deleteDoc(docRef);
};
