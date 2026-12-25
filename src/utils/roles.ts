// Vai trò người dùng.
//   student : học viên
//   teacher : giáo viên — soạn khoá học, đề thi, xem thống kê...
//   tadmin  : quản trị — mọi quyền của teacher + sao lưu / phục hồi Firestore
export type UserRole = "student" | "teacher" | "tadmin";

/** Email quản trị: tự động nhận role tadmin khi đăng nhập (phải khớp với firestore.rules). */
export const ADMIN_EMAILS = ["hocdichchuhan@gmail.com", "thanglhssi@gmail.com", "skcmapp@gmail.com"];

export const isAdminEmail = (email?: string | null) =>
  !!email && ADMIN_EMAILS.includes(email.toLowerCase());

/** Có quyền giáo viên (teacher hoặc tadmin). */
export const isTeacherRole = (role?: string | null) =>
  role === "teacher" || role === "tadmin";

/** Chỉ tadmin mới được sao lưu / phục hồi Firestore. */
export const isTAdminRole = (role?: string | null) => role === "tadmin";

export const roleLabel = (role?: string | null) =>
  role === "tadmin" ? "Quản trị" : role === "teacher" ? "Giáo viên" : "Học viên";
