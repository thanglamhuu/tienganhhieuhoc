import React, { useState, useEffect, useRef } from 'react';
import { collection, query, orderBy, getDocs, addDoc, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../../firebase';
import { UserProfile, MockExamSection, MultipleChoiceQuestion } from '../../types';
import * as XLSX from 'xlsx';
import { isTeacherRole } from "../../utils/roles";

export default function MultipleChoiceSection({ 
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
  const [questions, setQuestions] = useState<MultipleChoiceQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<Record<string, string>>({}); // questionId -> selectedOption
  const [showResults, setShowResults] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetchQuestions();
  }, [section.id]);

  const fetchQuestions = async () => {
    try {
      const q = query(collection(db, `mockExams/${examId}/sections/${section.id}/questions`), orderBy('order', 'asc'));
      const snapshot = await getDocs(q);
      setQuestions(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MultipleChoiceQuestion)));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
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
          if (row.Answer || row['option A'] || row['Option A']) {
            await addDoc(collection(db, `mockExams/${examId}/sections/${section.id}/questions`), {
              question: row.Question?.toString() || '',
              optionA: row['option A']?.toString() || row['Option A']?.toString() || '',
              optionB: row['option B']?.toString() || row['Option B']?.toString() || '',
              optionC: row['option C']?.toString() || row['Option C']?.toString() || '',
              optionD: row['option D']?.toString() || row['Option D']?.toString() || '',
              correctAnswer: row.Answer.toString().toUpperCase(),
              explanation: row.Explain?.toString() || row.Explanation?.toString() || '',
              order: row.STT ? Number(row.STT) : questions.length + added
            });
            added++;
          }
        }
        alert(`Đã import thành công ${added} câu hỏi`);
        fetchQuestions();
      } catch (err) {
        console.error(err);
        alert('Lỗi khi đọc file. File cần có các cột: STT, Question, option A, option B, option C, option D, Answer (A/B/C/D), Explain');
      }
    };
    reader.readAsBinaryString(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSelectAnswer = (questionId: string, option: string) => {
    if (!user) {
      onRequireAuth?.();
      return;
    }
    if (showResults) return; // Cannot change after submitting
    setAnswers(prev => ({ ...prev, [questionId]: option }));
  };

  const [editQuestionId, setEditQuestionId] = useState<string | null>(null);
  const [editQuestionData, setEditQuestionData] = useState<MultipleChoiceQuestion | null>(null);

  const handleEditClick = (q: MultipleChoiceQuestion) => {
    setEditQuestionId(q.id);
    setEditQuestionData({ ...q });
  };

  const handleSaveEdit = async () => {
    if (!editQuestionId || !editQuestionData) return;
    try {
      await updateDoc(doc(db, `mockExams/${examId}/sections/${section.id}/questions`, editQuestionId), {
        ...editQuestionData
      });
      setEditQuestionId(null);
      setEditQuestionData(null);
      fetchQuestions();
    } catch (e) {
      console.error(e);
      alert('Lỗi lưu câu hỏi');
    }
  };

  if (loading) return <div>Đang tải...</div>;

  return (
    <div className="space-y-6">
      {/* EDIT MODAL */}
      {editQuestionId && editQuestionData && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl p-6 shadow-2xl mx-auto flex flex-col max-h-[90vh]">
            <h2 className="text-xl font-bold mb-4">Sửa câu hỏi</h2>
            <div className="overflow-y-auto space-y-4">
              <input
                className="w-full border rounded p-2"
                placeholder="Câu hỏi"
                value={editQuestionData.question}
                onChange={e => setEditQuestionData({...editQuestionData, question: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-2">
                <input className="border rounded p-2" placeholder="Option A" value={editQuestionData.optionA} onChange={e => setEditQuestionData({...editQuestionData, optionA: e.target.value})} />
                <input className="border rounded p-2" placeholder="Option B" value={editQuestionData.optionB} onChange={e => setEditQuestionData({...editQuestionData, optionB: e.target.value})} />
                <input className="border rounded p-2" placeholder="Option C" value={editQuestionData.optionC || ''} onChange={e => setEditQuestionData({...editQuestionData, optionC: e.target.value})} />
                <input className="border rounded p-2" placeholder="Option D" value={editQuestionData.optionD || ''} onChange={e => setEditQuestionData({...editQuestionData, optionD: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm mb-1">Đáp án đúng (A/B/C/D)</label>
                <input className="border rounded p-2 w-full" value={editQuestionData.correctAnswer} onChange={e => setEditQuestionData({...editQuestionData, correctAnswer: e.target.value.toUpperCase() as "A" | "B" | "C" | "D"})} />
              </div>
              <div>
                <label className="block text-sm mb-1">Giải thích</label>
                <textarea className="border rounded p-2 w-full" value={editQuestionData.explanation || ''} onChange={e => setEditQuestionData({...editQuestionData, explanation: e.target.value})} />
              </div>
            </div>
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setEditQuestionId(null)} className="px-4 py-2 bg-slate-100 rounded">Hủy</button>
              <button onClick={handleSaveEdit} className="px-4 py-2 bg-blue-600 text-white rounded">Lưu</button>
            </div>
          </div>
        </div>
      )}

      {isTeacherRole(user?.role) && (
        <div className="flex gap-2">
           <input type="file" accept=".xlsx, .xls, .csv" className="hidden" ref={fileInputRef} onChange={handleImportExcel} />
           <button onClick={() => fileInputRef.current?.click()} className="bg-blue-100 text-blue-700 px-4 py-2 rounded text-sm hover:bg-blue-200 cursor-pointer">
             Import Excel/CSV
           </button>
        </div>
      )}

      {questions.map((q, idx) => (
        <div key={q.id} className="p-4 border rounded-xl space-y-3 relative group">
          {isTeacherRole(user?.role) && (
            <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition">
              <button 
                onClick={() => handleEditClick(q)}
                className="text-slate-400 hover:text-blue-500"
                title="Sửa câu hỏi"
              >
                ✏️
              </button>
              <button 
                onClick={async () => {
                  if(confirm('Xoá câu hỏi này?')){
                   await deleteDoc(doc(db, `mockExams/${examId}/sections/${section.id}/questions`, q.id));
                   fetchQuestions();
                  }
                }}
                className="text-slate-400 hover:text-red-500"
                title="Xoá câu hỏi"
              >
                ✕
              </button>
            </div>
          )}
          <p className="font-semibold text-slate-800 pr-16 whitespace-pre-line">{idx + 1}. {q.question}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {['A', 'B', 'C', 'D'].map(opt => {
              const optVal = q[`option${opt}` as keyof MultipleChoiceQuestion] as string;
              if (!optVal) return null;
              
              const isSelected = answers[q.id] === opt;
              const isCorrect = showResults && q.correctAnswer === opt;
              const isWrong = showResults && isSelected && !isCorrect;

              let btnClass = "text-left px-4 py-2 rounded-lg border transition ";
              if (showResults) {
                if (isCorrect) btnClass += "bg-green-100 border-green-500 text-green-800";
                else if (isWrong) btnClass += "bg-red-100 border-red-500 text-red-800";
                else btnClass += "bg-slate-50 border-slate-200 text-slate-500 opacity-50";
              } else {
                if (isSelected) btnClass += "bg-emerald-100 border-emerald-500 text-emerald-800";
                else btnClass += "bg-white border-slate-200 hover:bg-slate-50 text-slate-700";
              }

              return (
                <button 
                  key={opt}
                  onClick={() => handleSelectAnswer(q.id, opt)}
                  className={btnClass}
                  disabled={showResults}
                >
                  <span className="font-bold mr-2">{opt}.</span> {optVal}
                </button>
              );
            })}
          </div>
          {showResults && (
            <div className="mt-3 p-3 bg-blue-50 text-blue-800 rounded-lg text-sm">
              <p className="font-bold mb-1">Giải thích:</p>
              <p>{q.explanation || 'Không có giải thích'}</p>
            </div>
          )}
        </div>
      ))}
      
      {questions.length > 0 && !showResults && (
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
