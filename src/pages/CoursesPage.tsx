import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Book, Plus, Loader2, MoreVertical, EyeOff, Lock, KeyRound, Settings } from 'lucide-react';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { UserProfile, Course } from '../types';
import CoursePackageImport from '../components/CoursePackageImport';
import CourseConfigModal from '../components/CourseConfigModal';
import { isTeacherRole, isAdminEmail } from "../utils/roles";
import { fetchVisibleCourses } from "../utils/courses";

export default function CoursesPage({ user }: { user: UserProfile | null }) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [selectedCourseForConfig, setSelectedCourseForConfig] = useState<Course | null>(null);

  const isTeacher = isTeacherRole(user?.role) || isAdminEmail(user?.email);

  const fetchCourses = async () => {
    try {
      setCourses(await fetchVisibleCourses(user));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [user?.email, user?.role]);

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !isTeacher) return;
    try {
      const now = new Date();
      const yy = String(now.getFullYear()).slice(-2);
      const MM = String(now.getMonth() + 1).padStart(2, '0');
      const dd = String(now.getDate()).padStart(2, '0');
      const HH = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      const generatedCourseId = `KH${yy}${MM}${dd}${HH}${mm}${ss}`;

      await setDoc(doc(db, 'courses', generatedCourseId), {
        title: newTitle.trim(),
        description: newDesc.trim(),
        isHidden: false,
        isPrivate: false,
        viewerEmails: [],
        accessMode: 'free',
        inboxMembers: [],
        createdAt: new Date().toISOString(),
        createdBy: user?.uid || 'teacher'
      });
      setNewTitle('');
      setNewDesc('');
      setIsAdding(false);
      fetchCourses();
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin text-emerald-600" size={32} /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className={`text-2xl font-bold tracking-tight ${!user ? 'text-slate-100' : 'text-slate-800'} flex items-center gap-2`}>
          <Book className="text-emerald-600" /> Khoá học
        </h1>
        {isTeacher && (
          <div className="flex flex-wrap items-center justify-end gap-2">
          <Link
            to="/admin/courses"
            className="flex items-center gap-1 border border-slate-600 text-slate-300 px-4 py-2 rounded-lg hover:bg-slate-800 transition font-medium text-sm"
          >
            <Settings size={18} /> Cài đặt khoá học
          </Link>
          <CoursePackageImport user={user} onDone={fetchCourses} />
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition cursor-pointer font-medium text-sm"
          >
            <Plus size={18} /> Thêm khoá học
          </button>
          </div>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleAddCourse} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="font-bold text-slate-800">Thêm khoá học mới</h2>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tiêu đề</label>
            <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-slate-800" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mô tả</label>
            <textarea value={newDesc} onChange={e => setNewDesc(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500 text-slate-800" rows={3} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer">Huỷ</button>
            <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 cursor-pointer font-medium">Lưu</button>
          </div>
        </form>
      )}

      {courses.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200">
          <Book className="mx-auto h-12 w-12 text-slate-300" />
          <h3 className="mt-2 text-sm font-medium text-slate-900">Chưa có khoá học nào</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map(course => (
            <div key={course.id} className="relative group/card h-full">
              <Link to={`/courses/${course.id}`} className="block h-full">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition h-full flex flex-col relative overflow-hidden">
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
                    {course.isHidden && (
                      <span className="inline-flex items-center gap-1 bg-amber-500/90 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm backdrop-blur-xs">
                        <EyeOff size={11} /> Ẩn
                      </span>
                    )}
                    {!course.isHidden && course.isPrivate && (
                      <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                        <KeyRound size={11} /> Riêng tư
                      </span>
                    )}
                    {course.accessMode === 'inbox' && (
                      <span className="inline-flex items-center gap-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                        <Lock size={11} /> Inbox
                      </span>
                    )}
                  </div>

                  <div className="w-full h-40 bg-emerald-50 rounded-xl mb-4 flex items-center justify-center text-emerald-200 group-hover/card:bg-emerald-100 transition relative overflow-hidden">
                    {course.thumbnail ? (
                      <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <Book size={48} />
                    )}
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 mb-2 group-hover/card:text-emerald-600 transition">{course.title}</h3>
                  <p className="text-slate-500 text-sm line-clamp-2 mt-auto">{course.description || 'Chưa có mô tả'}</p>
                </div>
              </Link>

              {/* Teacher Config Button (...) */}
              {isTeacher && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setSelectedCourseForConfig(course);
                  }}
                  className="absolute top-3 right-3 p-2 bg-slate-900/70 hover:bg-slate-900 text-white rounded-xl shadow-md backdrop-blur-xs opacity-80 hover:opacity-100 group-hover/card:opacity-100 transition-all z-20 cursor-pointer"
                  title="Cấu hình khoá học"
                >
                  <MoreVertical size={18} />
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Course Config Modal */}
      {selectedCourseForConfig && (
        <CourseConfigModal
          course={selectedCourseForConfig}
          isOpen={Boolean(selectedCourseForConfig)}
          onClose={() => setSelectedCourseForConfig(null)}
          onUpdated={fetchCourses}
        />
      )}
    </div>
  );
}

