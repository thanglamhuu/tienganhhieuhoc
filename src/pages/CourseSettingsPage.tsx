import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AlertCircle, ArrowDown, ArrowUp, Book, GripVertical, Loader2, Lock, Settings, Users } from "lucide-react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { Course, UserProfile } from "../types";
import CourseConfigModal from "../components/CourseConfigModal";
import VisibilityPicker from "../components/VisibilityPicker";
import {
  CourseVisibility,
  fetchVisibleCourses,
  fillPrivacyFields,
  getVisibility,
  isMemberExpired,
  saveCourseOrder,
  toViewerEmails,
  visibilityFields,
} from "../utils/courses";

export default function CourseSettingsPage({ user }: { user: UserProfile | null }) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<{ error?: boolean; text: string } | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  const [configCourse, setConfigCourse] = useState<Course | null>(null);

  const load = async () => {
    try {
      const data = await fetchVisibleCourses(user);
      setCourses(data);
      await fillPrivacyFields(data);
    } catch (e: any) {
      console.error(e);
      setStatus({ error: true, text: "Lỗi khi tải khoá học: " + (e?.message || e) });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Hiện thay đổi ngay; nếu ghi lỗi thì tải lại đúng dữ liệu trên máy chủ.
  const save = async (next: Course[], write: () => Promise<void>, done: string) => {
    setCourses(next);
    setStatus({ text: "Đang lưu..." });
    try {
      await write();
      setStatus({ text: done });
    } catch (e: any) {
      console.error(e);
      await load();
      setStatus({ error: true, text: "Chưa lưu được: " + (e?.message || e) });
    }
  };

  const move = (from: number, to: number) => {
    if (from === to || from < 0 || to < 0 || to >= courses.length) return;
    const next = [...courses];
    next.splice(to, 0, ...next.splice(from, 1));
    save(next, () => saveCourseOrder(next), "Đã lưu thứ tự.");
  };

  const setVisibility = (course: Course, v: CourseVisibility) => {
    const fields = visibilityFields(v);
    save(
      courses.map((c) => (c.id === course.id ? { ...c, ...fields } : c)),
      () =>
        updateDoc(doc(db, "courses", course.id), {
          ...fields,
          viewerEmails: toViewerEmails(course.inboxMembers),
        }),
      `Đã lưu chế độ hiển thị của "${course.title}".`,
    );
  };

  if (loading)
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="animate-spin text-emerald-600" size={32} />
      </div>
    );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
          <Settings className="text-emerald-500" /> Cài đặt khoá học
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Kéo thả hoặc bấm mũi tên để đổi thứ tự. Thay đổi được lưu ngay.
        </p>
        <ul className="text-xs text-slate-400 mt-3 space-y-1">
          <li><strong className="text-emerald-400">Công khai:</strong> ai vào web cũng thấy.</li>
          <li><strong className="text-blue-400">Riêng tư:</strong> chỉ email được cấp và còn hạn mới thấy và mở được.</li>
          <li><strong className="text-amber-400">Ẩn:</strong> chỉ giáo viên thấy trong danh sách.</li>
        </ul>
      </div>

      <p role="status" className={`text-sm min-h-5 ${status?.error ? "text-red-400" : "text-emerald-400"}`}>
        {status?.text}
      </p>

      <ol className="space-y-2">
        {courses.map((course, i) => {
          const visibility = getVisibility(course);
          const active = (course.inboxMembers || []).filter((m) => !isMemberExpired(m)).length;
          return (
            <li
              key={course.id}
              draggable
              onDragStart={(e) => {
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", course.id);
                setDragId(course.id);
              }}
              onDragOver={(e) => {
                if (!dragId) return;
                e.preventDefault();
                setOverId(course.id);
              }}
              onDrop={(e) => {
                e.preventDefault();
                move(courses.findIndex((c) => c.id === dragId), i);
              }}
              onDragEnd={() => {
                setDragId(null);
                setOverId(null);
              }}
              className={`flex flex-col lg:flex-row lg:items-center gap-3 bg-slate-900/80 border rounded-2xl p-3 transition ${
                dragId && overId === course.id && dragId !== course.id ? "border-emerald-500" : "border-slate-800"
              } ${dragId === course.id ? "opacity-50" : ""}`}
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <GripVertical size={18} className="hidden sm:block text-slate-500 cursor-grab shrink-0" />
                <span className="w-6 text-center text-sm font-bold text-slate-400 shrink-0">{i + 1}</span>
                <div className="flex flex-col shrink-0">
                  <button
                    type="button"
                    disabled={i === 0}
                    onClick={() => move(i, i - 1)}
                    aria-label={`Đưa ${course.title} lên`}
                    className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-800 disabled:opacity-25 cursor-pointer disabled:cursor-default"
                  >
                    <ArrowUp size={16} />
                  </button>
                  <button
                    type="button"
                    disabled={i === courses.length - 1}
                    onClick={() => move(i, i + 1)}
                    aria-label={`Đưa ${course.title} xuống`}
                    className="p-1.5 rounded-lg text-slate-300 hover:bg-slate-800 disabled:opacity-25 cursor-pointer disabled:cursor-default"
                  >
                    <ArrowDown size={16} />
                  </button>
                </div>
                <div className="w-16 h-11 rounded-lg bg-slate-800 text-slate-500 flex items-center justify-center overflow-hidden shrink-0">
                  {course.thumbnail ? (
                    <img src={course.thumbnail} alt="" draggable={false} className="w-full h-full object-cover" />
                  ) : (
                    <Book size={18} />
                  )}
                </div>
                <div className="min-w-0">
                  <Link
                    to={`/courses/${course.id}`}
                    draggable={false}
                    className="font-semibold text-slate-100 hover:text-emerald-400 transition line-clamp-2"
                  >
                    {course.title}
                  </Link>
                  {course.accessMode === "inbox" && (
                    <span className="flex items-center gap-1 text-[11px] text-amber-400">
                      <Lock size={11} /> Inbox
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <VisibilityPicker value={visibility} onChange={(v) => setVisibility(course, v)} />
                <button
                  type="button"
                  onClick={() => setConfigCourse(course)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-700 text-xs font-semibold text-slate-200 hover:bg-slate-800 transition cursor-pointer"
                >
                  <Users size={14} /> Email được xem ({active})
                </button>
              </div>

              {visibility === "private" && active === 0 && (
                <p className="flex items-center gap-1.5 text-xs text-amber-400 lg:max-w-40">
                  <AlertCircle size={14} className="shrink-0" /> Chưa có email nào xem được.
                </p>
              )}
            </li>
          );
        })}
      </ol>
      {courses.length === 0 && <p className="text-center text-slate-400 py-12">Chưa có khoá học nào</p>}

      {configCourse && (
        <CourseConfigModal
          course={configCourse}
          isOpen
          onClose={() => setConfigCourse(null)}
          onUpdated={load}
        />
      )}
    </div>
  );
}
