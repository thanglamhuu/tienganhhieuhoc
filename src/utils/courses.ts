import { collection, getDocs, query, where, writeBatch, doc } from "firebase/firestore";
import { db } from "../firebase";
import { Course, InboxMember, UserProfile } from "../types";
import { isAdminEmail, isTeacherRole } from "./roles";

/** public: ai cũng thấy · private: chỉ email được cấp · hidden: chỉ giáo viên. */
export type CourseVisibility = "public" | "private" | "hidden";

export const getVisibility = (c: Course): CourseVisibility =>
  c.isHidden ? "hidden" : c.isPrivate ? "private" : "public";

export const visibilityFields = (v: CourseVisibility) => ({
  isHidden: v === "hidden",
  isPrivate: v === "private",
});

export const isMemberExpired = (m: InboxMember) =>
  !!m.expiresAt && new Date(m.expiresAt).getTime() < Date.now();

/** Danh sách email phẳng: firestore.rules và truy vấn array-contains cần dạng này. */
export const toViewerEmails = (members: InboxMember[] = []) => [
  ...new Set(members.map((m) => m.email.trim().toLowerCase())),
];

const isTeacherUser = (user: UserProfile | null) =>
  isTeacherRole(user?.role) || isAdminEmail(user?.email);

/** Được mở khóa học (kể cả bằng link trực tiếp). */
export const canOpenCourse = (c: Course, user: UserProfile | null) => {
  if (!c.isPrivate || isTeacherUser(user)) return true;
  const email = user?.email?.trim().toLowerCase();
  return !!email && !!c.inboxMembers?.some(
    (m) => m.email.trim().toLowerCase() === email && !isMemberExpired(m),
  );
};

/** Theo thứ tự đã xếp; khóa chưa xếp (mới tạo) đứng đầu, mới nhất trước. */
export const sortCourses = (courses: Course[]) =>
  [...courses].sort(
    (a, b) =>
      (a.order ?? -1) - (b.order ?? -1) ||
      (b.createdAt || "").localeCompare(a.createdAt || ""),
  );

/** Các khóa học mà người dùng được thấy trong danh sách, đã sắp xếp. */
export async function fetchVisibleCourses(user: UserProfile | null): Promise<Course[]> {
  const ref = collection(db, "courses");
  let docs;
  try {
    docs = (await getDocs(ref)).docs;
  } catch (e: any) {
    if (e?.code !== "permission-denied") throw e;
    // firestore.rules không cho học viên đọc cả bảng: chỉ hỏi khóa công khai và khóa được cấp.
    const email = user?.email?.trim().toLowerCase();
    const snaps = await Promise.all([
      getDocs(query(ref, where("isPrivate", "==", false))),
      ...(email ? [getDocs(query(ref, where("viewerEmails", "array-contains", email)))] : []),
    ]);
    docs = [...new Map(snaps.flatMap((s) => s.docs).map((d) => [d.id, d])).values()];
  }
  const courses = docs.map((d) => ({ id: d.id, ...d.data() }) as Course);
  return sortCourses(
    isTeacherUser(user) ? courses : courses.filter((c) => !c.isHidden && canOpenCourse(c, user)),
  );
}

/** Bổ sung isPrivate / viewerEmails cho khóa tạo trước khi có chế độ riêng tư. */
export async function fillPrivacyFields(courses: Course[]) {
  const missing = courses.filter((c) => c.isPrivate === undefined || !c.viewerEmails);
  if (!missing.length) return;
  const batch = writeBatch(db);
  missing.forEach((c) =>
    batch.update(doc(db, "courses", c.id), {
      isPrivate: c.isPrivate ?? false,
      viewerEmails: toViewerEmails(c.inboxMembers),
    }),
  );
  await batch.commit();
}

export async function saveCourseOrder(courses: Course[]) {
  const batch = writeBatch(db);
  courses.forEach((c, order) => batch.update(doc(db, "courses", c.id), { order }));
  await batch.commit();
}
