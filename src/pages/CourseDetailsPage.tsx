import React, { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  BookOpen,
  Plus,
  Loader2,
  ArrowLeft,
  Edit2,
  Edit3,
  Save,
  X,
  Lock,
  Unlock,
  Search,
  Trash2,
} from "lucide-react";
import {
  collection,
  query,
  orderBy,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  setDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile, Course, Lesson } from "../types";
import { isTeacherRole, isAdminEmail } from "../utils/roles";
import { courseTagStats } from "./TagPracticePage";

export default function CourseDetailsPage({ user }: { user: UserProfile | null }) {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [lessonQuery, setLessonQuery] = useState("");
  const [yearFilter, setYearFilter] = useState("");
  const [courseProgress, setCourseProgress] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newThumb, setNewThumb] = useState("");
  const [newAccessType, setNewAccessType] = useState<"free" | "inbox">("free");

  // Edit Course State
  const [isEditingCourse, setIsEditingCourse] = useState(false);
  const [editCourseTitle, setEditCourseTitle] = useState("");
  const [editCourseDesc, setEditCourseDesc] = useState("");
  const [editCourseThumb, setEditCourseThumb] = useState("");
  const [editCourseId, setEditCourseId] = useState("");

  // Edit Lesson State
  const [editingLessonId, setEditingLessonId] = useState<string | null>(null);
  const [editLessonTitle, setEditLessonTitle] = useState("");
  const [editLessonDesc, setEditLessonDesc] = useState("");
  const [editLessonThumb, setEditLessonThumb] = useState("");
  const [editLessonId, setEditLessonId] = useState("");
  const [editLessonAccessType, setEditLessonAccessType] = useState<"free" | "inbox">("free");

  const isTeacher = isTeacherRole(user?.role) || isAdminEmail(user?.email);

  const fetchCourseAndLessons = async () => {
    if (!courseId) return;
    try {
      const courseDoc = await getDoc(doc(db, "courses", courseId));
      if (courseDoc.exists()) {
        setCourse({ id: courseDoc.id, ...courseDoc.data() } as Course);
      }

      const q = query(
        collection(db, `courses/${courseId}/lessons`),
        orderBy("order", "asc"),
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() }) as Lesson,
      );
      setLessons(data);

      if (user?.uid) {
        const progressDoc = await getDoc(
          doc(db, `users/${user.uid}/courseProgress/${courseId}`),
        );
        if (progressDoc.exists()) {
          setCourseProgress(progressDoc.data());
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourseAndLessons();
  }, [courseId, user?.uid]);

  useEffect(() => {
    if (course?.title) {
      document.title = course.title;
    }
    return () => {
      document.title = "Tiếng Anh Hiếu Học";
    };
  }, [course]);

  const generateAutoId = (prefix: "KH" | "BH") => {
    const now = new Date();
    const yy = String(now.getFullYear()).slice(-2);
    const MM = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const HH = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const ss = String(now.getSeconds()).padStart(2, "0");
    return `${prefix}${yy}${MM}${dd}${HH}${mm}${ss}`;
  };

  const handleAddLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !isTeacher || !courseId) return;
    try {
      const generatedLessonId = generateAutoId("BH");
      await setDoc(doc(db, `courses/${courseId}/lessons`, generatedLessonId), {
        courseId,
        title: newTitle.trim(),
        description: newDesc.trim(),
        thumbnail: formatThumbnailUrl(newThumb.trim()),
        accessType: newAccessType,
        order: lessons.length,
        createdAt: new Date().toISOString(),
      });
      setNewTitle("");
      setNewDesc("");
      setNewThumb("");
      setNewAccessType("free");
      setIsAdding(false);
      fetchCourseAndLessons();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi thêm bài học");
    }
  };

  const formatThumbnailUrl = (url: string) => {
    if (!url) return "";
    try {
      const parsedUrl = new URL(url);
      if (
        parsedUrl.hostname === "i.ytimg.com" &&
        parsedUrl.pathname.startsWith("/vi/")
      ) {
        const parts = parsedUrl.pathname.split("/");
        parts[parts.length - 1] = "mqdefault.jpg";
        return `https://${parsedUrl.hostname}${parts.join("/")}`;
      }
    } catch (e) {
      // Ignored
    }
    return url;
  };

  const handleEditCourseSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseId || !isTeacherRole(user?.role) || !course) return;
    try {
      setLoading(true);
      const trimmedNewCourseId = editCourseId.trim();
      if (trimmedNewCourseId !== courseId) {
        // 1. Write course details to new Course ID
        // Giữ nguyên thứ tự, chế độ riêng tư và danh sách email của khóa cũ.
        const { id: _oldId, ...courseData } = course;
        await setDoc(doc(db, "courses", trimmedNewCourseId), {
          ...courseData,
          title: editCourseTitle.trim(),
          description: editCourseDesc.trim(),
          thumbnail: formatThumbnailUrl(editCourseThumb.trim()),
          createdAt: course.createdAt || new Date().toISOString(),
          createdBy: course.createdBy || user.uid,
        });

        // 2. Loop over each lesson and migrate
        for (const lesson of lessons) {
          const oldLessonRef = doc(
            db,
            `courses/${courseId}/lessons`,
            lesson.id,
          );
          const newLessonRef = doc(
            db,
            `courses/${trimmedNewCourseId}/lessons`,
            lesson.id,
          );

          // Copy lesson doc
          await setDoc(newLessonRef, {
            ...lesson,
            courseId: trimmedNewCourseId,
          });

          // Fetch and copy words for this lesson
          const wordsSnap = await getDocs(
            collection(db, `courses/${courseId}/lessons/${lesson.id}/words`),
          );
          for (const wDoc of wordsSnap.docs) {
            await setDoc(
              doc(
                db,
                `courses/${trimmedNewCourseId}/lessons/${lesson.id}/words`,
                wDoc.id,
              ),
              wDoc.data(),
            );
            await deleteDoc(
              doc(
                db,
                `courses/${courseId}/lessons/${lesson.id}/words`,
                wDoc.id,
              ),
            );
          }

          // Fetch and copy quizSections for this lesson
          const quizzesSnap = await getDocs(
            collection(
              db,
              `courses/${courseId}/lessons/${lesson.id}/quizSections`,
            ),
          );
          for (const qDoc of quizzesSnap.docs) {
            await setDoc(
              doc(
                db,
                `courses/${trimmedNewCourseId}/lessons/${lesson.id}/quizSections`,
                qDoc.id,
              ),
              qDoc.data(),
            );
            await deleteDoc(
              doc(
                db,
                `courses/${courseId}/lessons/${lesson.id}/quizSections`,
                qDoc.id,
              ),
            );
          }

          // Delete old lesson doc
          await deleteDoc(oldLessonRef);
        }

        // 3. Delete old course doc
        await deleteDoc(doc(db, "courses", courseId));

        setIsEditingCourse(false);
        setLoading(false);
        navigate(`/courses/${trimmedNewCourseId}`, { replace: true });
      } else {
        await updateDoc(doc(db, "courses", courseId), {
          title: editCourseTitle.trim(),
          description: editCourseDesc.trim(),
          thumbnail: formatThumbnailUrl(editCourseThumb.trim()),
        });
        setIsEditingCourse(false);
        fetchCourseAndLessons();
      }
    } catch (e) {
      console.error(e);
      alert("Lỗi khi cập nhật khoá học");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteLesson = async (lesson: Lesson) => {
    if (!courseId) return;
    if (!window.confirm(`Xóa hẳn bài "${lesson.title}" cùng toàn bộ từ vựng và bài tập của bài? Không khôi phục được.`)) return;
    try {
      const base = `courses/${courseId}/lessons/${lesson.id}`;
      for (const sub of ["words", "vocabSections", "quizSections"]) {
        const snap = await getDocs(collection(db, base, sub));
        for (const d of snap.docs) await deleteDoc(d.ref);
      }
      await deleteDoc(doc(db, base));
      setLessons((prev) => prev.filter((l) => l.id !== lesson.id));
      setEditingLessonId(null);
    } catch (err) {
      console.error(err);
      alert("Không xóa được bài học. Vui lòng thử lại.");
    }
  };

  const handleEditLessonSubmit = async (
    e: React.FormEvent,
    oldLessonId: string,
  ) => {
    e.preventDefault();
    if (!courseId || !isTeacher) return;
    try {
      setLoading(true);
      const trimmedNewLessonId = editLessonId.trim();
      if (trimmedNewLessonId !== oldLessonId) {
        // Destination reference
        const newLessonRef = doc(
          db,
          `courses/${courseId}/lessons`,
          trimmedNewLessonId,
        );
        const targetLesson = lessons.find((l) => l.id === oldLessonId);

        // Copy old lesson's data with new values
        await setDoc(newLessonRef, {
          ...(targetLesson || {}),
          courseId,
          title: editLessonTitle.trim(),
          description: editLessonDesc.trim(),
          thumbnail: formatThumbnailUrl(editLessonThumb.trim()),
          accessType: editLessonAccessType,
          order: targetLesson?.order ?? 0,
          createdAt: targetLesson?.createdAt || new Date().toISOString(),
        });

        // Fetch and copy words for this lesson
        const wordsSnap = await getDocs(
          collection(db, `courses/${courseId}/lessons/${oldLessonId}/words`),
        );
        for (const wDoc of wordsSnap.docs) {
          await setDoc(
            doc(
              db,
              `courses/${courseId}/lessons/${trimmedNewLessonId}/words`,
              wDoc.id,
            ),
            wDoc.data(),
          );
          await deleteDoc(
            doc(
              db,
              `courses/${courseId}/lessons/${oldLessonId}/words`,
              wDoc.id,
            ),
          );
        }

        // Fetch and copy vocabSections for this lesson
        const vocabSnap = await getDocs(
          collection(
            db,
            `courses/${courseId}/lessons/${oldLessonId}/vocabSections`,
          ),
        );
        for (const vDoc of vocabSnap.docs) {
          await setDoc(
            doc(
              db,
              `courses/${courseId}/lessons/${trimmedNewLessonId}/vocabSections`,
              vDoc.id,
            ),
            vDoc.data(),
          );
          await deleteDoc(
            doc(
              db,
              `courses/${courseId}/lessons/${oldLessonId}/vocabSections`,
              vDoc.id,
            ),
          );
        }

        // Fetch and copy quizSections for this lesson
        const quizzesSnap = await getDocs(
          collection(
            db,
            `courses/${courseId}/lessons/${oldLessonId}/quizSections`,
          ),
        );
        for (const qDoc of quizzesSnap.docs) {
          await setDoc(
            doc(
              db,
              `courses/${courseId}/lessons/${trimmedNewLessonId}/quizSections`,
              qDoc.id,
            ),
            qDoc.data(),
          );
          await deleteDoc(
            doc(
              db,
              `courses/${courseId}/lessons/${oldLessonId}/quizSections`,
              qDoc.id,
            ),
          );
        }

        // Delete the old lesson document
        await deleteDoc(doc(db, `courses/${courseId}/lessons`, oldLessonId));

        setEditingLessonId(null);
        fetchCourseAndLessons();
      } else {
        await updateDoc(doc(db, `courses/${courseId}/lessons`, oldLessonId), {
          title: editLessonTitle.trim(),
          description: editLessonDesc.trim(),
          thumbnail: formatThumbnailUrl(editLessonThumb.trim()),
          accessType: editLessonAccessType,
        });
        setEditingLessonId(null);
        fetchCourseAndLessons();
      }
    } catch (e) {
      console.error(e);
      alert("Lỗi khi cập nhật bài học");
    } finally {
      setLoading(false);
    }
  };

  const startEditCourse = () => {
    if (!course) return;
    setEditCourseTitle(course.title);
    setEditCourseDesc(course.description || "");
    setEditCourseThumb(course.thumbnail || "");
    setEditCourseId(course.id);
    setIsEditingCourse(true);
  };

  const startEditLesson = (lesson: Lesson, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setEditLessonTitle(lesson.title);
    setEditLessonDesc(lesson.description || "");
    setEditLessonThumb(lesson.thumbnail || "");
    setEditLessonAccessType(lesson.accessType || "free");
    setEditLessonId(lesson.id);
    setEditingLessonId(lesson.id);
  };

  if (loading)
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="animate-spin text-emerald-600" size={32} />
      </div>
    );
  if (!course)
    return <div className="text-center p-12">Không tìm thấy khoá học</div>;

  const normVi = (t: string) =>
    (t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
  const queryWords = normVi(lessonQuery).split(/[\s\[\]()–\-,.]+/).filter(Boolean);
  // Năm thi lấy từ tiêu đề: "[2026–2027]" → 2026 (năm diễn ra kỳ thi), không có thì lấy năm 20xx đầu tiên trong tiêu đề
  const lessonYear = (title: string) => {
    const m = (title || "").match(/\[\s*(20\d\d)\s*[–\-\/]\s*20\d\d\s*\]/) || (title || "").match(/\b(20\d\d)\b/);
    return m ? m[1] : "";
  };
  const yearCounts: Record<string, number> = {};
  lessons.forEach((l) => {
    const y = lessonYear(l.title);
    if (y) yearCounts[y] = (yearCounts[y] || 0) + 1;
  });
  const hasYears = Object.keys(yearCounts).length > 0;
  // Bài không ghi năm trong tiêu đề (đề luyện, đề mock, sách…) gom vào thẻ "Đề luyện"
  const NO_YEAR = "none";
  const noYearCount = lessons.filter((l) => !lessonYear(l.title)).length;
  if (hasYears && noYearCount) yearCounts[NO_YEAR] = noYearCount;
  const yearChips = hasYears
    ? [
        ...Array.from(new Set(["2021", "2022", "2023", "2024", "2025", "2026", ...Object.keys(yearCounts).filter((y) => y !== NO_YEAR)])).sort((a, b) => b.localeCompare(a)),
        ...(noYearCount ? [NO_YEAR] : []),
      ]
    : [];
  const yearLabel = (y: string) => (y === NO_YEAR ? "Đề luyện" : y);
  const shownLessons = lessons
    .map((lesson, idx) => ({ lesson, idx }))
    .filter(({ lesson }) => {
      if (yearFilter && lessonYear(lesson.title) !== (yearFilter === NO_YEAR ? "" : yearFilter)) return false;
      if (!queryWords.length) return true;
      const t = normVi(`${lesson.title} ${lesson.description || ""}`);
      return queryWords.every((w) => t.includes(w));
    });
  const filtering = !!lessonQuery.trim() || !!yearFilter;
  const tagStats = courseTagStats(lessons);

  return (
    <div className="space-y-6">
      <button
        onClick={() => navigate("/courses")}
        className={`flex items-center gap-2 ${!user ? 'text-slate-400 hover:text-slate-200' : 'text-slate-500 hover:text-slate-800'} transition`}
      >
        <ArrowLeft size={20} /> Quay lại
      </button>

      {isEditingCourse ? (
        <form
          onSubmit={handleEditCourseSubmit}
          className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm space-y-4"
        >
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold tracking-tight text-slate-800">
              Chỉnh sửa khoá học
            </h2>
            <button
              type="button"
              onClick={() => setIsEditingCourse(false)}
              className="text-slate-400 hover:text-slate-600 transition"
            >
              <X size={20} />
            </button>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Tiêu đề khoá học
            </label>
            <input
              type="text"
              value={editCourseTitle}
              onChange={(e) => setEditCourseTitle(e.target.value)}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              ID Khoá học
            </label>
            <input
              type="text"
              value={editCourseId}
              onChange={(e) => setEditCourseId(e.target.value.trim())}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 font-mono text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Mô tả
            </label>
            <textarea
              value={editCourseDesc}
              onChange={(e) => setEditCourseDesc(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
              rows={3}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Ảnh bìa (URL)
            </label>
            <input
              type="text"
              value={editCourseThumb}
              onChange={(e) => setEditCourseThumb(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsEditingCourse(false)}
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Huỷ
            </button>
            <button
              type="submit"
              className="px-4 py-2 flex items-center gap-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
            >
              <Save size={18} /> Lưu thay đổi
            </button>
          </div>
        </form>
      ) : (
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative group">
          {isTeacherRole(user?.role) && (
            <button
              onClick={startEditCourse}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:bg-slate-100 hover:text-blue-600 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
              title="Chỉnh sửa khoá học"
            >
              <Edit2 size={20} />
            </button>
          )}
          {course.thumbnail && (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full h-48 object-cover rounded-xl mb-6 shadow-sm border border-slate-100"
            />
          )}
          <h1 className="text-3xl font-bold tracking-tight text-slate-800 mb-2">
            {course.title}
          </h1>
          <p className="text-slate-600">{course.description}</p>
        </div>
      )}

      <div className="flex items-center justify-between mt-8 mb-4">
        <h2 className={`text-xl font-bold tracking-tight ${!user ? 'text-slate-100' : 'text-slate-800'} flex items-center gap-2`}>
          Danh sách bài học ({lessons.length})
        </h2>
        <div className="flex items-center gap-3">
          <Link
            to={`/courses/${courseId}/spelling`}
            className="flex items-center gap-1 bg-blue-100 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-200 transition font-medium"
          >
            <Edit2 size={18} /> Test Chính Tả Toàn Khoá
          </Link>
          {isTeacherRole(user?.role) && (
            <button
              onClick={() => setIsAdding(!isAdding)}
              className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg hover:bg-emerald-200 transition font-medium"
            >
              <Plus size={18} /> Thêm bài học
            </button>
          )}
        </div>
      </div>

      {isAdding && (
        <form
          onSubmit={handleAddLesson}
          className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 mb-6 relative"
        >
          <h3 className="font-bold text-slate-800">Thêm bài học mới</h3>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Tiêu đề bài học
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Mô tả ngắn
            </label>
            <textarea
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
              rows={2}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Ảnh bìa (URL)
            </label>
            <input
              type="text"
              value={newThumb}
              onChange={(e) => setNewThumb(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Quyền truy cập bài học
            </label>
            <div className="flex items-center gap-3">
              <label className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition ${
                newAccessType === "free"
                  ? "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-xs"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}>
                <input
                  type="radio"
                  name="newAccessType"
                  value="free"
                  checked={newAccessType === "free"}
                  onChange={() => setNewAccessType("free")}
                  className="sr-only"
                />
                <Unlock size={15} className={newAccessType === "free" ? "text-emerald-600" : "text-slate-400"} />
                <span>Free (Miễn phí - Mặc định)</span>
              </label>

              <label className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition ${
                newAccessType === "inbox"
                  ? "bg-amber-50 border-amber-500 text-amber-800 shadow-xs"
                  : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
              }`}>
                <input
                  type="radio"
                  name="newAccessType"
                  value="inbox"
                  checked={newAccessType === "inbox"}
                  onChange={() => setNewAccessType("inbox")}
                  className="sr-only"
                />
                <Lock size={15} className={newAccessType === "inbox" ? "text-amber-600" : "text-slate-400"} />
                <span>Inbox (Cần cấp quyền)</span>
              </label>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              Huỷ
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
            >
              Lưu
            </button>
          </div>
        </form>
      )}

      {tagStats.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-3" aria-label="Luyện theo dạng bài">
          <Link
            to={`/courses/${courseId}/dang-bai`}
            className="text-xs font-semibold text-emerald-700 hover:underline mr-1"
          >
            Luyện theo dạng bài:
          </Link>
          {tagStats.map(([t, st]) => (
            <Link
              key={t}
              to={`/courses/${courseId}/dang-bai/${encodeURIComponent(t)}`}
              className="px-3 py-1 rounded-full text-sm font-semibold border bg-white border-slate-300 text-slate-700 hover:border-emerald-500 hover:text-emerald-700 transition-colors"
              title={`${st.sections} bài tập · ${st.questions} câu`}
            >
              {t}
              <span className="ml-1 text-xs text-slate-400">{st.questions}</span>
            </Link>
          ))}
        </div>
      )}

      {yearChips.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-3" role="group" aria-label="Lọc theo năm thi">
          <span className="text-xs font-semibold text-slate-500 mr-1">Năm thi:</span>
          {["", ...yearChips].map((y) => {
            const n = y ? yearCounts[y] || 0 : lessons.length;
            const active = yearFilter === y;
            return (
              <button
                key={y || "all"}
                type="button"
                disabled={!n}
                aria-pressed={active}
                onClick={() => setYearFilter(active && y ? "" : y)}
                className={`px-3 py-1 rounded-full text-sm font-semibold border transition-colors ${
                  active
                    ? "bg-emerald-600 border-emerald-600 text-white"
                    : n
                      ? "bg-white border-slate-300 text-slate-700 hover:border-emerald-500"
                      : "bg-white border-slate-200 text-slate-300 cursor-not-allowed"
                }`}
              >
                {y ? yearLabel(y) : "Tất cả"}
                <span className={`ml-1 text-xs ${active ? "text-emerald-100" : "text-slate-400"}`}>{n}</span>
              </button>
            );
          })}
        </div>
      )}

      {lessons.length > 6 && (
        <div className="relative mb-3">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={lessonQuery}
            onChange={(e) => setLessonQuery(e.target.value)}
            placeholder="Tìm theo tỉnh, năm hoặc tên đề (ví dụ: Nghệ An, Hà Nội 2026, khảo sát…)"
            className="w-full pl-10 pr-24 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 focus:outline-none focus:border-emerald-500"
          />
          {filtering && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-500">
              {shownLessons.length}/{lessons.length} bài
            </span>
          )}
        </div>
      )}

      {lessons.length > 0 && shownLessons.length === 0 ? (
        <div className="text-center py-8 text-sm text-slate-500">
          Không có bài nào khớp{lessonQuery.trim() ? ` "${lessonQuery}"` : ""}{yearFilter ? (yearFilter === NO_YEAR ? " trong nhóm đề luyện" : ` trong năm ${yearFilter}`) : ""}.
        </div>
      ) : lessons.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-slate-300">
          <BookOpen className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="mt-2 text-sm font-medium text-slate-900">
            Chưa có bài học nào
          </h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
          {shownLessons.map(({ lesson, idx }) => (
            <div key={lesson.id} className="relative group h-full">
              {editingLessonId === lesson.id ? (
                <form
                  onSubmit={(e) => handleEditLessonSubmit(e, lesson.id)}
                  className="bg-white rounded-xl p-5 border border-blue-200 shadow-sm space-y-4 h-full"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-slate-800">
                      Chỉnh sửa bài học
                    </h3>
                    <button
                      type="button"
                      onClick={() => setEditingLessonId(null)}
                      className="text-slate-400 hover:text-slate-600 transition"
                    >
                      <X size={18} />
                    </button>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Tiêu đề bài học
                    </label>
                    <input
                      type="text"
                      value={editLessonTitle}
                      onChange={(e) => setEditLessonTitle(e.target.value)}
                      required
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      ID Bài học
                    </label>
                    <input
                      type="text"
                      value={editLessonId}
                      onChange={(e) => setEditLessonId(e.target.value.trim())}
                      required
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 font-mono text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Mô tả ngắn
                    </label>
                    <textarea
                      value={editLessonDesc}
                      onChange={(e) => setEditLessonDesc(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                      rows={2}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Ảnh bìa (URL)
                    </label>
                    <input
                      type="text"
                      value={editLessonThumb}
                      onChange={(e) => setEditLessonThumb(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Quyền truy cập bài học
                    </label>
                    <div className="flex items-center gap-3">
                      <label className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition ${
                        editLessonAccessType === "free"
                          ? "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-xs"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}>
                        <input
                          type="radio"
                          name={`editLessonAccessType_${lesson.id}`}
                          value="free"
                          checked={editLessonAccessType === "free"}
                          onChange={() => setEditLessonAccessType("free")}
                          className="sr-only"
                        />
                        <Unlock size={14} className={editLessonAccessType === "free" ? "text-emerald-600" : "text-slate-400"} />
                        <span>Free (Miễn phí)</span>
                      </label>

                      <label className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition ${
                        editLessonAccessType === "inbox"
                          ? "bg-amber-50 border-amber-500 text-amber-800 shadow-xs"
                          : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                      }`}>
                        <input
                          type="radio"
                          name={`editLessonAccessType_${lesson.id}`}
                          value="inbox"
                          checked={editLessonAccessType === "inbox"}
                          onChange={() => setEditLessonAccessType("inbox")}
                          className="sr-only"
                        />
                        <Lock size={14} className={editLessonAccessType === "inbox" ? "text-amber-600" : "text-slate-400"} />
                        <span>Inbox (Cần cấp quyền)</span>
                      </label>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => handleDeleteLesson(lesson)}
                      className="mr-auto px-3 py-1.5 flex items-center gap-1 text-red-600 hover:bg-red-50 rounded-lg text-sm"
                      title="Xóa hẳn bài học này"
                    >
                      <Trash2 size={16} /> Xóa bài
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingLessonId(null)}
                      className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-sm"
                    >
                      Huỷ
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1.5 flex items-center gap-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                    >
                      <Save size={16} /> Lưu
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <Link
                    to={`/courses/${courseId}/lessons/${lesson.id}`}
                    className="block h-full"
                  >
                    <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-200 transition flex flex-col justify-between relative h-full group">
                      <div className="flex items-start gap-2.5">
                        {lesson.thumbnail ? (
                          <div className="w-14 h-10 bg-slate-100 rounded-lg shrink-0 overflow-hidden shadow-sm border border-slate-100 relative">
                            <img
                              src={lesson.thumbnail}
                              alt={lesson.title}
                              className="w-full h-full object-cover"
                            />
                            {lesson.accessType === "inbox" && (
                              <span className="absolute bottom-0 inset-x-0 bg-amber-600/90 text-white text-[9px] font-black text-center uppercase tracking-wider py-0.2">
                                Inbox
                              </span>
                            )}
                          </div>
                        ) : (
                          <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600 font-bold text-base shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition relative">
                            <span>{idx + 1}</span>
                            {lesson.accessType === "inbox" && (
                              <span className="text-[8px] bg-amber-500 text-slate-950 font-black px-1 rounded absolute -top-1.5 -right-1.5 shadow">
                                VIP
                              </span>
                            )}
                          </div>
                        )}
                        <div className="flex-1 min-w-0 pr-6">
                          <div className="flex items-center gap-1.5 truncate">
                            <h3 className="font-bold text-sm text-slate-700 group-hover:text-emerald-600 transition truncate leading-snug">
                              {lesson.title}
                            </h3>
                            {lesson.accessType === "inbox" && (
                              <span className="inline-flex items-center gap-0.5 bg-amber-100 text-amber-800 border border-amber-300 text-[10px] font-bold px-1.5 py-0.2 rounded shrink-0">
                                <Lock size={9} /> Inbox
                              </span>
                            )}
                          </div>
                          {lesson.description && (
                            <p className="text-slate-500 text-[11px] line-clamp-1 mt-0.5">
                              {lesson.description}
                            </p>
                          )}
                        </div>
                      </div>

                      {(() => {
                        const progress = courseProgress?.lessons?.[lesson.id];
                        const total = progress?.totalQuestions ?? 0;
                        const correct = progress?.correctCount ?? 0;
                        const percent =
                          total > 0 ? Math.round((correct / total) * 100) : 0;
                        const isCompleted = (progress?.isCompleted ?? false) || percent >= 90;

                        if (total > 0) {
                          const label = isCompleted ? "Hoàn thành" : "Đang luyện tập";
                          const colorClass = isCompleted ? "text-emerald-600" : "text-amber-600";
                          const bgClass = isCompleted ? "bg-emerald-500" : "bg-amber-500";
                          
                          return (
                            <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center gap-2.5 relative group/progress">
                              <div className="flex-1 bg-slate-100 rounded-full h-1.5 overflow-hidden shrink-0">
                                <div
                                  className={`h-full rounded-full transition-all duration-500 ${bgClass}`}
                                  style={{ width: `${percent}%` }}
                                />
                              </div>
                              <span className={`text-[10px] font-medium shrink-0 ${colorClass}`}>
                                {label} {correct}/{total} ({percent}%)
                              </span>

                              {/* Hover details tooltip */}
                              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover/progress:block bg-slate-900 border border-slate-850 text-white rounded-xl p-3 text-[11px] leading-relaxed shadow-2xl z-55 min-w-[220px] pointer-events-none">
                                <div className="font-bold border-b border-slate-700 pb-1 mb-1.5 text-emerald-400 text-xs text-center">
                                  📊 Điểm số từng phần
                                </div>
                                {progress?.sectionBreakdown && progress.sectionBreakdown.length > 0 ? (
                                  <div className="space-y-1.5 max-h-[150px] overflow-y-auto scrollbar-thin">
                                    {progress.sectionBreakdown.map((sec: any, sIdx: number) => {
                                      const secPercent = sec.totalQuestions > 0 ? Math.round((sec.correctCount / sec.totalQuestions) * 100) : 0;
                                      return (
                                        <div key={sec.id || sIdx} className="flex justify-between items-center gap-2">
                                          <span className="font-semibold truncate max-w-[135px] text-slate-200">
                                            {sec.title || `Phần ${sIdx + 1}`}
                                          </span>
                                          <span className="font-mono text-emerald-305 font-bold shrink-0">
                                            {sec.correctCount}/{sec.totalQuestions} ({secPercent}%)
                                          </span>
                                        </div>
                                      );
                                    })}
                                  </div>
                                ) : (
                                  <div className="text-slate-300 italic text-center text-[10px] py-1">
                                    Đúng {correct}/{total} câu.
                                    <br />
                                    (Vào bài học để cập nhật thêm chi tiết)
                                  </div>
                                )}
                                <div className="absolute top-full left-1/2 -translate-x-1/2 border-x-4 border-x-transparent border-t-4 border-t-slate-900" />
                              </div>
                            </div>
                          );
                        }

                        return (
                          <div className="mt-2.5 pt-2.5 border-t border-slate-50 flex justify-between items-center text-[10px] text-slate-400">
                            <span className="font-medium text-slate-400">
                              Chưa bắt đầu học
                            </span>
                            <span className="font-mono">--</span>
                          </div>
                        );
                      })()}
                    </div>
                  </Link>
                  <div className="absolute top-2 right-2 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all z-10">
                    <Link
                      to={`/courses/${courseId}/lessons/${lesson.id}/spelling`}
                      className="p-1.5 text-slate-500 hover:bg-blue-50 hover:text-blue-600 rounded-lg bg-white shadow-sm border border-slate-200 transition"
                      title="Test Chính tả"
                    >
                      <Edit3 size={14} />
                    </Link>
                    {isTeacherRole(user?.role) && (
                      <button
                        onClick={(e) => startEditLesson(lesson, e)}
                        className="p-1.5 text-slate-500 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg bg-white shadow-sm border border-slate-200 transition"
                        title="Chỉnh sửa bài học"
                      >
                        <Edit2 size={14} />
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
