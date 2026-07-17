/**
 * Google Analytics Event Tracking Helpers
 */

export const trackEvent = (eventName: string, params?: Record<string, any>) => {
  try {
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", eventName, params);
    } else {
      console.log(`[GA Mock Event] ${eventName}:`, params);
    }
  } catch (error) {
    console.error("Error sending analytics event:", error);
  }
};

/**
 * Track account creation (sign_up)
 */
export const trackSignUp = (method: "email" | "google") => {
  trackEvent("sign_up", { method });
};

/**
 * Track user login
 */
export const trackLogin = (method: "email" | "google") => {
  trackEvent("login", { method });
};

/**
 * Track opening a lesson in a course
 */
export const trackOpenLesson = (
  courseId: string,
  lessonId: string,
  lessonTitle: string,
) => {
  trackEvent("view_item", {
    item_category: "lesson",
    item_id: lessonId,
    item_name: lessonTitle,
    course_id: courseId,
  });
};

/**
 * Track completion of a multiple-choice quiz
 */
export const trackCompleteQuiz = (
  score: number,
  total: number,
  quizType: "practice" | "lesson",
) => {
  trackEvent("complete_quiz", {
    score,
    total,
    quiz_type: quizType,
  });
};

/**
 * Track completion of a spelling test
 */
export const trackCompleteSpelling = (
  score: number,
  total: number,
  mode: string,
) => {
  trackEvent("complete_spelling", {
    score,
    total,
    spelling_mode: mode,
  });
};

/**
 * Track Firestore operation errors
 */
export const trackFirestoreError = (
  operation: string,
  errorMessage: string,
  additionalParams?: Record<string, any>,
) => {
  trackEvent("firestore_error", {
    operation,
    error_message: errorMessage,
    ...additionalParams,
  });
};
