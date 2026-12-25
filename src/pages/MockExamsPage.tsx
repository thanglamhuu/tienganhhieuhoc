import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, query, orderBy, getDocs, addDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { UserProfile, MockExam } from '../types';
import { FileText, Plus, Search, Loader2 } from 'lucide-react';
import { isTeacherRole } from "../utils/roles";

export default function MockExamsPage({ user }: { user: UserProfile | null }) {
  const [exams, setExams] = useState<MockExam[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [filterYear, setFilterYear] = useState('');
  const [filterType, setFilterType] = useState('');
  const [filterOfficial, setFilterOfficial] = useState('');

  // Add state
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newYear, setNewYear] = useState(new Date().getFullYear());
  const [newType, setNewType] = useState('Vào 10');
  const [newIsOfficial, setNewIsOfficial] = useState('Chính thức');

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      setLoading(true);
      const q = query(collection(db, 'mockExams'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MockExam));
      setExams(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAddExam = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !isTeacherRole(user?.role) || !user?.uid) return;
    try {
      await addDoc(collection(db, 'mockExams'), {
        title: newTitle.trim(),
        year: Number(newYear),
        type: newType,
        isOfficial: newIsOfficial === 'Chính thức',
        createdBy: user.uid,
        createdAt: new Date().toISOString()
      });
      setIsAdding(false);
      setNewTitle('');
      fetchExams();
    } catch (e) {
      console.error(e);
    }
  };

  const filteredExams = exams.filter(exam => {
    const matchName = exam.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchYear = filterYear ? exam.year.toString() === filterYear : true;
    const matchType = filterType ? exam.type === filterType : true;
    const matchOfficial = filterOfficial ? (filterOfficial === 'Chính thức' ? exam.isOfficial : !exam.isOfficial) : true;
    return matchName && matchYear && matchType && matchOfficial;
  });

  if (loading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin text-emerald-600" size={32} /></div>;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className={`text-3xl font-bold tracking-tight ${!user ? 'text-slate-100' : 'text-slate-800'}`}>Luyện đề</h1>
          <p className={!user ? 'text-slate-400' : 'text-slate-500'}>Danh sách các đề thi để luyện tập</p>
        </div>
        {isTeacherRole(user?.role) && (
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition"
          >
            <Plus size={20} /> Thêm đề thi
          </button>
        )}
      </div>

      {isAdding && (
        <form onSubmit={handleAddExam} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <h2 className="font-bold text-slate-800">Thêm đề thi mới</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Tên đề thi</label>
              <input type="text" value={newTitle} onChange={e => setNewTitle(e.target.value)} required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Năm thi</label>
              <input type="number" min={2018} max={new Date().getFullYear() + 1} value={newYear} onChange={e => setNewYear(Number(e.target.value))} required className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Loại đề</label>
              <select value={newType} onChange={e => setNewType(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500">
                <option value="Vào 10">Vào 10</option>
                <option value="Cấp 3 Chuyên Anh">Cấp 3 Chuyên Anh</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Tính chất</label>
              <select value={newIsOfficial} onChange={e => setNewIsOfficial(e.target.value)} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500">
                <option value="Chính thức">Chính thức</option>
                <option value="Thi thử">Thi thử</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg">Huỷ</button>
            <button type="submit" className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Lưu</button>
          </div>
        </form>
      )}

      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap gap-4">
        <div className="flex-1 min-w-[200px] relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Tìm theo tên đề thi..." 
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-emerald-500 focus:border-emerald-500"
          />
        </div>
        <select value={filterYear} onChange={e => setFilterYear(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-lg">
          <option value="">Tất cả năm</option>
          {Array.from({ length: new Date().getFullYear() - 2017 }, (_, i) => new Date().getFullYear() - i).map(year => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
        <select value={filterType} onChange={e => setFilterType(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-lg">
          <option value="">Tất cả loại đề</option>
          <option value="Vào 10">Vào 10</option>
          <option value="Cấp 3 Chuyên Anh">Cấp 3 Chuyên Anh</option>
        </select>
        <select value={filterOfficial} onChange={e => setFilterOfficial(e.target.value)} className="px-3 py-2 border border-slate-300 rounded-lg">
          <option value="">Tất cả tính chất</option>
          <option value="Chính thức">Chính thức</option>
          <option value="Thi thử">Thi thử</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredExams.map(exam => (
          <Link key={exam.id} to={`/mock-exams/${exam.id}`} className="block group">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition h-full flex flex-col relative overflow-hidden">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-600 group-hover:text-white transition">
                <FileText size={24} />
              </div>
              <h3 className="font-bold text-lg text-slate-800 mb-2 group-hover:text-blue-600 transition">{exam.title}</h3>
              <div className="flex flex-wrap gap-2 mt-auto">
                <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">{exam.year}</span>
                <span className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-md font-medium">{exam.type}</span>
                <span className={`px-2 py-1 text-xs rounded-md font-medium ${exam.isOfficial ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}`}>
                  {exam.isOfficial ? 'Chính thức' : 'Thi thử'}
                </span>
              </div>
            </div>
          </Link>
        ))}
        {filteredExams.length === 0 && (
          <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-dashed border-slate-300">
            <FileText className="mx-auto h-12 w-12 text-slate-300 mb-3" />
            <p className="text-slate-500">Không tìm thấy đề thi nào</p>
          </div>
        )}
      </div>
    </div>
  );
}
