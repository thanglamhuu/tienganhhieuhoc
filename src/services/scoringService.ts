import { doc, getDoc, setDoc, updateDoc, increment } from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile } from "../types";
import { recordActivityLog } from "../utils/userUtils";

/**
 * Centrally updates user stats (streak, score, questions solved) and
 * pushes/syncs the updated total score with the optimized 'leaderboard' collection.
 */
export const updateScoreAndLeaderboard = async (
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

    // Date string in YYYY-MM-DD local format
    const todayTime = new Date();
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
          currentStreak = 1; // reset streak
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

    // Sync optimized and public leaderboard document
    const currentScore = userData.score || 0;
    const finalScore = currentScore + scoreToAdd;

    const leaderboardRef = doc(db, "leaderboard", userId);
    await setDoc(
      leaderboardRef,
      {
        uid: userId,
        displayName: userData.displayName || "Học viên ẩn danh",
        photoURL: userData.photoURL || "",
        score: finalScore,
        lastActiveAt: new Date().toISOString(),
      },
      { merge: true },
    );
  } catch (e) {
    console.error("Lỗi cập nhật điểm và bảng vinh danh:", e);
  }
};

/**
 * Records learning details in log and awards correct scores to the user profile
 * and optimized leaderboard collection at the same time.
 */
export const recordActivityAndAwardScore = async (
  userId: string,
  type: "spelling" | "quiz" | "scrambled",
  scoreVal: number,
  totalQty: number,
  options: {
    courseId?: string;
    lessonId?: string;
  } = {},
  awardScore = true,
) => {
  if (!userId) return;

  try {
    // 1. Record activity log using existing utility
    await recordActivityLog(userId, type, {
      courseId: options.courseId,
      lessonId: options.lessonId,
      score: scoreVal,
      total: totalQty,
    });

    if (awardScore) {
      // 2. Award scores using common leaderboard logic
      // Spelling is worth 2 points per correct answer, others are 1 point per correct answer.
      const multiplier = type === "spelling" ? 2 : 1;
      const scoreToAdd = scoreVal * multiplier;

      await updateScoreAndLeaderboard(userId, scoreToAdd, totalQty);
    }
  } catch (err) {
    console.error("Lỗi ghi nhận lịch sử và cộng điểm:", err);
  }
};
