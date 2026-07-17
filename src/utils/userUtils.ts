import {
  doc,
  getDoc,
  updateDoc,
  increment,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile } from "../types";
import { trackFirestoreError } from "./analytics";

export const recordActivityLog = async (
  userId: string,
  type: "spelling" | "quiz" | "scrambled",
  details: {
    courseId?: string;
    lessonId?: string;
    score: number;
    total: number;
  },
) => {
  if (!userId) return;
  try {
    let courseName = "";
    let lessonName = "";

    if (details.courseId) {
      const courseSnap = await getDoc(doc(db, "courses", details.courseId));
      if (courseSnap.exists()) {
        courseName = courseSnap.data().title || "";
      }
    }

    if (details.courseId && details.lessonId) {
      const lessonSnap = await getDoc(
        doc(db, `courses/${details.courseId}/lessons`, details.lessonId),
      );
      if (lessonSnap.exists()) {
        lessonName = lessonSnap.data().title || "";
      }
    }

    const title =
      type === "spelling"
        ? "Test chính tả"
        : type === "scrambled"
          ? "Sắp xếp lại câu"
          : "Test trắc nghiệm";

    // Format: "Khóa học - tên bài học - Test chính tả/ test trắc nghiệm - số câu đúng/ tổng số câu"
    // Though it doesn't have to be exactly that string, it's better to save structured data, but we can save exactly that string.

    let description = "";
    if (courseName && lessonName) {
      description = `Khóa học ${courseName} - ${lessonName} - ${title} - ${details.score}/${details.total}`;
    } else if (courseName) {
      description = `Khóa học ${courseName} - ${title} - ${details.score}/${details.total}`;
    } else {
      description = `Ôn tập - ${title} - ${details.score}/${details.total}`;
    }

    await addDoc(collection(db, `users/${userId}/activityLogs`), {
      type,
      courseId: details.courseId || null,
      lessonId: details.lessonId || null,
      score: details.score,
      total: details.total,
      description,
      createdAt: serverTimestamp(),
    });
  } catch (e: any) {
    console.error("Lỗi ghi nhận lịch sử học: ", e);
    const errMsg = e instanceof Error ? e.message : String(e);
    trackFirestoreError("recordActivityLog", errMsg, {
      userId,
      type,
      ...details,
    });
  }
};

export const updateUserActivityAndScore = async (
  userId: string,
  scoreToAdd: number,
  questionsSolvedToAdd = 0,
) => {
  if (!userId) return;
  const userRef = doc(db, "users", userId);

  try {
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) return;

    const userData = userSnap.data() as UserProfile;

    // Date string in YYYY-MM-DD
    const todayTime = new Date();
    // Use local time for timezone-friendly day mapping
    const today = `${todayTime.getFullYear()}-${String(todayTime.getMonth() + 1).padStart(2, "0")}-${String(todayTime.getDate()).padStart(2, "0")}`;

    let currentStreak = userData.streak || 0;
    const lastActivityDate = (userData as any).lastActivityDate;

    let updates: any = {};

    if (lastActivityDate !== today) {
      if (!lastActivityDate) {
        currentStreak = 1;
      } else {
        const lastDate = new Date(lastActivityDate);
        const currentDate = new Date(today);
        const diffTime = currentDate.getTime() - lastDate.getTime();
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
          currentStreak += 1;
        } else if (diffDays > 1) {
          currentStreak = 1; // broken streak
        }
      }
      updates.streak = currentStreak;
      updates.lastActivityDate = today;
    }

    if (scoreToAdd > 0) {
      updates.score = increment(scoreToAdd);
    }

    if (questionsSolvedToAdd > 0) {
      updates.questionsSolved = increment(questionsSolvedToAdd);
    }

    if (Object.keys(updates).length > 0) {
      await updateDoc(userRef, updates);
    }
  } catch (e: any) {
    console.error("Lỗi cập nhật activity/score:", e);
    const errMsg = e instanceof Error ? e.message : String(e);
    trackFirestoreError("updateUserActivityAndScore", errMsg, {
      userId,
      scoreToAdd,
      questionsSolvedToAdd,
    });
  }
};
