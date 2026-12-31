// Chặn mở khóa học riêng tư bằng link trực tiếp (khóa, bài học, flashcard, chính tả).
import { ReactNode, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Loader2, Lock } from "lucide-react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { Course, UserProfile } from "../types";
import { canOpenCourse } from "../utils/courses";

export default function CourseGate({
  user,
  authReady,
  children,
}: {
  user: UserProfile | null;
  authReady: boolean;
  children: ReactNode;
}) {
  const { courseId } = useParams<{ courseId: string }>();
  const [result, setResult] = useState<{ courseId?: string; course: Course | null; denied: boolean } | null>(null);

  useEffect(() => {
    if (!courseId) return;
    let cancelled = false;
    getDoc(doc(db, "courses", courseId))
      .then((d) => ({ course: d.exists() ? ({ id: d.id, ...d.data() } as Course) : null, denied: false }))
      .catch((e) => ({ course: null, denied: e?.code === "permission-denied" }))
      .then((r) => !cancelled && setResult({ courseId, ...r }));
    return () => {
      cancelled = true;
    };
  }, [courseId, user?.email]);

  const blocked = !!result && (result.denied || (!!result.course && !canOpenCourse(result.course, user)));

  if (!result || result.courseId !== courseId || (blocked && !authReady))
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="animate-spin text-emerald-600" size={32} />
      </div>
    );

  if (blocked)
    return (
      <div className="max-w-md mx-auto text-center py-16 px-4 space-y-3">
        <Lock className="mx-auto text-amber-400" size={36} />
        <h1 className="text-xl font-bold text-slate-100">Bạn chưa xem được khoá học này</h1>
        <p className="text-sm text-slate-400">
          {user
            ? `Tài khoản ${user.email} chưa được cấp quyền xem hoặc đã hết hạn.`
            : "Nếu bạn đã được cấp quyền, hãy đăng nhập bằng đúng email đó."}
        </p>
        <Link to="/courses" className="inline-block text-emerald-400 hover:underline text-sm font-medium">
          Về danh sách khoá học
        </Link>
      </div>
    );

  return <>{children}</>;
}
