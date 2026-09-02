import { collection, getDocs, doc, setDoc, getDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';

export async function backupFirestore() {
  const data: Record<string, any> = {};

  // Users (Safely backup users if permitted)
  data.users = {};
  try {
    const usersSnap = await getDocs(collection(db, 'users'));
    for (const userDoc of usersSnap.docs) {
      data.users[userDoc.id] = { ...userDoc.data(), __collections: {} };
    }
  } catch (err) {
    console.warn("Could not list all users, attempting single user backup:", err);
    if (auth.currentUser) {
      try {
        const myDoc = await getDoc(doc(db, 'users', auth.currentUser.uid));
        if (myDoc.exists()) {
          data.users[auth.currentUser.uid] = { ...myDoc.data(), __collections: {} };
        }
      } catch (e) {
        console.warn("Could not backup current user:", e);
      }
    }
  }

  // Courses
  try {
    const coursesSnap = await getDocs(collection(db, 'courses'));
    data.courses = {};
    for (const courseDoc of coursesSnap.docs) {
      const courseData = courseDoc.data();
      courseData.__collections = {};
      
      const lessonsSnap = await getDocs(collection(db, `courses/${courseDoc.id}/lessons`));
      courseData.__collections.lessons = {};
      for (const lessonDoc of lessonsSnap.docs) {
        const lessonData = lessonDoc.data();
        lessonData.__collections = {};
        
        // Words
        const wordsSnap = await getDocs(collection(db, `courses/${courseDoc.id}/lessons/${lessonDoc.id}/words`));
        lessonData.__collections.words = {};
        wordsSnap.forEach(w => lessonData.__collections.words[w.id] = w.data());

        // Vocab Sections
        const vocabSnap = await getDocs(collection(db, `courses/${courseDoc.id}/lessons/${lessonDoc.id}/vocabSections`));
        lessonData.__collections.vocabSections = {};
        vocabSnap.forEach(v => lessonData.__collections.vocabSections[v.id] = v.data());

        // Quizzes
        const quizzesSnap = await getDocs(collection(db, `courses/${courseDoc.id}/lessons/${lessonDoc.id}/quizSections`));
        lessonData.__collections.quizSections = {};
        quizzesSnap.forEach(q => lessonData.__collections.quizSections[q.id] = q.data());

        courseData.__collections.lessons[lessonDoc.id] = lessonData;
      }
      data.courses[courseDoc.id] = courseData;
    }
  } catch (err) {
    console.error("Error backing up courses:", err);
    throw err;
  }

  // Mock Exams
  try {
    const mockExamsSnap = await getDocs(collection(db, 'mockExams'));
    data.mockExams = {};
    for (const examDoc of mockExamsSnap.docs) {
      const examData = examDoc.data();
      examData.__collections = {};

      const sectionsSnap = await getDocs(collection(db, `mockExams/${examDoc.id}/sections`));
      examData.__collections.sections = {};
      for (const sectionDoc of sectionsSnap.docs) {
        const sectionData = sectionDoc.data();
        sectionData.__collections = {};

        const wordsSnap = await getDocs(collection(db, `mockExams/${examDoc.id}/sections/${sectionDoc.id}/words`));
        sectionData.__collections.words = {};
        wordsSnap.forEach(w => sectionData.__collections.words[w.id] = w.data());

        const qsSnap = await getDocs(collection(db, `mockExams/${examDoc.id}/sections/${sectionDoc.id}/questions`));
        sectionData.__collections.questions = {};
        qsSnap.forEach(q => sectionData.__collections.questions[q.id] = q.data());

        const errsSnap = await getDocs(collection(db, `mockExams/${examDoc.id}/sections/${sectionDoc.id}/errors`));
        sectionData.__collections.errors = {};
        errsSnap.forEach(e => sectionData.__collections.errors[e.id] = e.data());

        examData.__collections.sections[sectionDoc.id] = sectionData;
      }
      data.mockExams[examDoc.id] = examData;
    }
  } catch (err) {
    console.error("Error backing up mock exams:", err);
    throw err;
  }

  return data;
}

export async function restoreFirestore(data: any) {
  // Courses
  if (data.courses) {
    for (const [courseId, courseData] of Object.entries(data.courses) as any) {
      const { __collections: cColls, ...cData } = courseData;
      await setDoc(doc(db, 'courses', courseId), cData);

      if (cColls?.lessons) {
        for (const [lessonId, lessonData] of Object.entries(cColls.lessons) as any) {
          const { __collections: lColls, ...lData } = lessonData;
          await setDoc(doc(db, `courses/${courseId}/lessons`, lessonId), lData);

          if (lColls?.words) {
            for (const [wordId, wData] of Object.entries(lColls.words) as any) {
              await setDoc(doc(db, `courses/${courseId}/lessons/${lessonId}/words`, wordId), wData);
            }
          }

          if (lColls?.vocabSections) {
            for (const [vocabId, vData] of Object.entries(lColls.vocabSections) as any) {
              await setDoc(doc(db, `courses/${courseId}/lessons/${lessonId}/vocabSections`, vocabId), vData);
            }
          }

          if (lColls?.quizSections) {
            for (const [quizId, qData] of Object.entries(lColls.quizSections) as any) {
              await setDoc(doc(db, `courses/${courseId}/lessons/${lessonId}/quizSections`, quizId), qData);
            }
          }
        }
      }
    }
  }

  // Mock Exams
  if (data.mockExams) {
    for (const [examId, examData] of Object.entries(data.mockExams) as any) {
      const { __collections: eColls, ...eData } = examData;
      await setDoc(doc(db, 'mockExams', examId), eData);

      if (eColls?.sections) {
        for (const [sectionId, sectionData] of Object.entries(eColls.sections) as any) {
          const { __collections: sColls, ...sData } = sectionData;
          await setDoc(doc(db, `mockExams/${examId}/sections`, sectionId), sData);

          if (sColls?.words) {
            for (const [wordId, wData] of Object.entries(sColls.words) as any) {
              await setDoc(doc(db, `mockExams/${examId}/sections/${sectionId}/words`, wordId), wData);
            }
          }

          if (sColls?.questions) {
            for (const [qId, qData] of Object.entries(sColls.questions) as any) {
              await setDoc(doc(db, `mockExams/${examId}/sections/${sectionId}/questions`, qId), qData);
            }
          }

          if (sColls?.errors) {
            for (const [errId, errData] of Object.entries(sColls.errors) as any) {
              await setDoc(doc(db, `mockExams/${examId}/sections/${sectionId}/errors`, errId), errData);
            }
          }
        }
      }
    }
  }

  // Users (optional, usually just merge)
  if (data.users) {
    for (const [userId, userData] of Object.entries(data.users) as any) {
      const { __collections, ...uData } = userData;
      await setDoc(doc(db, 'users', userId), uData, { merge: true });
    }
  }
}
