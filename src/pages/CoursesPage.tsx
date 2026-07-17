import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Book, Plus, Loader2 } from 'lucide-react';
import { collection, query, orderBy, getDocs, doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { UserProfile, Course } from '../types';

export default function CoursesPage({ user }: { user: UserProfile | null }) {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');

  const fetchCourses = async () => {
    try {
      const q = query(collection(db, 'courses'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Course));
      setCourses(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleAddCourse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || user?.role !== 'teacher') return;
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
        createdAt: new Date().toISOString(),
        createdBy: user.uid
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
        {user?.role === 'teacher' && (
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-1 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
          >
            <Plus size={18} /> Thêm khoá học
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleAddCourse} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="font-bold text-slate-800">Thêm khoá học mới</h2>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Tiêu đề</label>
            <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Mô tả</label>
            <textarea value={newDesc} onChange={e => setNewDesc(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" rows={3} />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Huỷ</button>
            <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Lưu</button>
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
            <Link key={course.id} to={`/courses/${course.id}`} className="block group">
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition h-full flex flex-col">
                <div className="w-full h-40 bg-emerald-50 rounded-xl mb-4 flex items-center justify-center text-emerald-200 group-hover:bg-emerald-100 transition">
                  {course.thumbnail ? (
                    <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <Book size={48} />
                  )}
                </div>
                <h3 className="font-bold text-lg text-slate-800 mb-2 group-hover:text-emerald-600 transition">{course.title}</h3>
                <p className="text-slate-500 text-sm line-clamp-2 mt-auto">{course.description || 'Chưa có mô tả'}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
