import React, { useState, useEffect, useRef } from 'react';
import { collection, query, orderBy, getDocs, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { UserProfile, MockExamSection, ErrorCorrectionItem } from '../../types';
import * as XLSX from 'xlsx';
import { isTeacherRole } from "../../utils/roles";

export default function ErrorCorrectionSection({ 
  section, 
  user,
  examId,
  onRequireAuth
}: { 
  section: MockExamSection, 
  user: UserProfile | null,
  examId: string,
  onRequireAuth?: () => void
}) {
  const [errors, setErrors] = useState<ErrorCorrectionItem[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isEditingContent, setIsEditingContent] = useState(false);
  const [editContent, setEditContent] = useState(section.content || '');

  // Student inputs
  const [userInputs, setUserInputs] = useState<Record<string, { mistake: string, correction: string }>>({});
  const [showResults, setShowResults] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchErrors();
    // Initialize student inputs
  }, [section.id]);

  const fetchErrors = async () => {
    try {
      const q = query(collection(db, `mockExams/${examId}/sections/${section.id}/errors`), orderBy('order', 'asc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ErrorCorrectionItem));
      setErrors(data);
      
      const initialInputs: Record<string, any> = {};
      data.forEach(err => {
        initialInputs[err.id] = { mistake: '', correction: '' };
      });
      setUserInputs(initialInputs);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveContent = async () => {
    try {
      await updateDoc(doc(db, `mockExams/${examId}/sections/${section.id}`), {
        content: editContent
      });
      setIsEditingContent(false);
    } catch (e) {
      console.error(e);
    }
  };

  const handleImportExcel = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);
        
        let added = 0;
        for (const row of data as any[]) {
          if (row.mistake && row.correction) {
            await addDoc(collection(db, `mockExams/${examId}/sections/${section.id}/errors`), {
              mistake: row.mistake.toString().trim(),
              correction: row.correction.toString().trim(),
              order: row.order ? Number(row.order) : errors.length + added
            });
            added++;
          }
        }
        alert(`Đã import thành công ${added} từ sai`);
        fetchErrors();
      } catch (err) {
        console.error(err);
        alert('Lỗi khi đọc file. File cần có các cột: mistake, correction');
      }
    };
    reader.readAsBinaryString(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleInputChange = (id: string, field: 'mistake' | 'correction', value: string) => {
    if (!user) {
      onRequireAuth?.();
      return;
    }
    if (showResults) return;
    setUserInputs(prev => ({
      ...prev,
      [id]: { ...prev[id], [field]: value }
    }));
  };

  if (loading) return <div>Đang tải...</div>;

  return (
    <div className="space-y-6">
      {isTeacherRole(user?.role) && (
        <div className="flex gap-2 mb-4">
          <button onClick={() => setIsEditingContent(!isEditingContent)} className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded text-sm hover:bg-emerald-200">
            {isEditingContent ? 'Huỷ sửa nội dung' : 'Sửa đoạn văn'}
          </button>
           <input type="file" accept=".xlsx, .xls, .csv" className="hidden" ref={fileInputRef} onChange={handleImportExcel} />
           <button onClick={() => fileInputRef.current?.click()} className="bg-blue-100 text-blue-700 px-4 py-2 rounded text-sm hover:bg-blue-200">
             Import Excel/CSV (mistake, correction)
           </button>
        </div>
      )}

      {isEditingContent && isTeacherRole(user?.role) ? (
        <div className="space-y-2 mb-6">
          <textarea 
            value={editContent} 
            onChange={e => setEditContent(e.target.value)} 
            rows={6}
            className="w-full border rounded-lg p-3"
            placeholder="Nhập đoạn văn của bài thi..."
          />
          <button onClick={handleSaveContent} className="bg-emerald-600 text-white px-4 py-2 rounded">Lưu đoạn văn</button>
        </div>
      ) : (
        <div className="bg-slate-50 p-6 rounded-xl text-slate-800 leading-relaxed whitespace-pre-wrap border border-slate-200 text-lg">
          {editContent || <span className="text-slate-400 italic">Chưa có nội dung đoạn văn</span>}
        </div>
      )}

      <div className="space-y-4">
        <h3 className="font-bold text-slate-800">Tìm và sửa lỗi</h3>
        {errors.map((err, idx) => {
          const userAns = userInputs[err.id] || { mistake: '', correction: '' };
          const isMistakeCorrect = userAns.mistake.toLowerCase().trim() === err.mistake.toLowerCase().trim();
          const isCorrectionCorrect = userAns.correction.toLowerCase().trim() === err.correction.toLowerCase().trim();
          const isFullCorrect = isMistakeCorrect && isCorrectionCorrect;

          return (
            <div key={err.id} className="flex flex-col sm:flex-row items-center gap-3 p-3 border rounded-lg relative group">
              {isTeacherRole(user?.role) && (
                <button 
                  onClick={async () => {
                    if (confirm('Xoá từ này?')) {
                      await deleteDoc(doc(db, `mockExams/${examId}/sections/${section.id}/errors`, err.id));
                      fetchErrors();
                    }
                  }}
                  className="absolute -top-2 -right-2 bg-white border rounded-full w-6 h-6 flex items-center justify-center text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100"
                >
                  ✕
                </button>
              )}
              <span className="font-bold text-slate-500 w-8">{idx + 1}.</span>
              <div className="flex-1 flex items-center gap-2 w-full">
                <input 
                  type="text" 
                  placeholder="Từ sai" 
                  value={userAns.mistake}
                  onChange={e => handleInputChange(err.id, 'mistake', e.target.value)}
                  disabled={showResults}
                  className={`w-full px-3 py-2 border rounded focus:outline-none ${showResults ? (isMistakeCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'focus:border-blue-500'}`}
                />
                <span className="text-slate-400">→</span>
                <input 
                  type="text" 
                  placeholder="Sửa lại đúng" 
                  value={userAns.correction}
                  onChange={e => handleInputChange(err.id, 'correction', e.target.value)}
                  disabled={showResults}
                  className={`w-full px-3 py-2 border rounded focus:outline-none ${showResults ? (isCorrectionCorrect ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50') : 'focus:border-blue-500'}`}
                />
              </div>
              {showResults && (
                <div className="w-full sm:w-1/3 mt-2 sm:mt-0 text-sm">
                  {isFullCorrect ? (
                     <span className="text-green-600 font-bold">Chính xác!</span>
                  ) : (
                     <div className="text-red-600">
                       <p>Sai, đáp án chuẩn:</p>
                       <span className="font-mono bg-red-50 px-1 rounded">{err.mistake}</span> → <span className="font-mono bg-green-50 px-1 rounded text-green-700">{err.correction}</span>
                     </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {errors.length > 0 && !showResults && (
        <div className="flex justify-center mt-6">
          <button 
            onClick={() => setShowResults(true)}
            className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold shadow hover:bg-emerald-700 transition"
          >
            Chấm điểm
          </button>
        </div>
      )}
    </div>
  );
}
