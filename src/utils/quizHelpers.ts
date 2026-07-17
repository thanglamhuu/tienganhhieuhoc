/**
 * Extracts accepted answers from a question object using several potential property names
 */
export const getQuestionAnswers = (q: any): string[] => {
  if (!q) return [];
  
  const keys = [
    "acceptedAnswers",
    "accepted_answers",
    "correctAnswers",
    "correct_answers",
    "answers",
    "correctAnswer",
    "correct_answer",
    "answer",
    "acceptedAnswer",
    "accepted_answer"
  ];
  
  // 1. Try to find the first key that contains a non-empty array or non-empty string
  for (const key of keys) {
    const val = q[key];
    if (Array.isArray(val) && val.length > 0) {
      return val.map((a: any) => String(a).trim());
    }
    if (typeof val === "string" && val.trim() !== "") {
      return [val.trim()];
    }
    if (typeof val === "number" || typeof val === "boolean") {
      return [String(val)];
    }
  }
  
  // 2. Fallback to the first existing key even if empty
  for (const key of keys) {
    const val = q[key];
    if (val !== undefined && val !== null) {
      if (Array.isArray(val)) {
        return val.map((a: any) => String(a).trim());
      }
      if (typeof val === "string") {
        return [val.trim()];
      }
    }
  }
  
  return [];
};

/**
 * Compares a user's typed answer with the list of accepted answers for English fill-in/rewrite exercises.
 * - Trims leading/trailing whitespace
 * - Converts to lowercase
 * - Collapses multiple spaces into a single space
 * - Ignores trailing punctuation like period (.), question mark (?), exclamation mark (!)
 */
export const isCorrectAnswer = (userAnswer: string, acceptedAnswers?: string[] | any): boolean => {
  let list: string[] = [];
  if (Array.isArray(acceptedAnswers)) {
    list = acceptedAnswers;
  } else if (typeof acceptedAnswers === "object" && acceptedAnswers !== null) {
    list = getQuestionAnswers(acceptedAnswers);
  } else if (typeof acceptedAnswers === "string") {
    list = [acceptedAnswers];
  }
  
  if (list.length === 0) return false;

  const clean = (text: string) => {
    return text
      .trim()
      .toLowerCase()
      .replace(/[.?!\s]+$/, "") // remove trailing punctuation and spacing
      .replace(/\s+/g, " ");     // collapse multiple spaces
  };

  const cleanedUser = clean(userAnswer);

  return list.some((ans) => {
    if (typeof ans !== "string") return false;
    return clean(ans) === cleanedUser;
  });
};
