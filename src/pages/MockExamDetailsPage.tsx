import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc, collection, query, orderBy, getDocs, updateDoc, writeBatch, limit, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { UserProfile, MockExam, MockExamSection } from '../types';
import { Loader2, ArrowLeft, Plus, X, Edit2, Check, BookOpen } from 'lucide-react';
import MultipleChoiceSection from '../components/mockExams/MultipleChoiceSection';
import ErrorCorrectionSection from '../components/mockExams/ErrorCorrectionSection';
import SectionWordsModal from '../components/mockExams/SectionWordsModal';
import { isTeacherRole } from "../utils/roles";

function renderFormattedText(text: string) {
  if (!text) return null;
  // Simple regex-based formatter: **bold**, *italic*, __underline__
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>')
    .replace(/\*(.*?)\*/g, '<i>$1</i>')
    .replace(/__(.*?)__/g, '<u>$1</u>')
    .replace(/\n/g, '<br />');
  
  return <div dangerouslySetInnerHTML={{ __html: formatted }} />;
}

export default function MockExamDetailsPage({ user, onRequireAuth }: { user: UserProfile | null; onRequireAuth?: () => void }) {
  const { examId } = useParams<{ examId: string }>();
  const [exam, setExam] = useState<MockExam | null>(null);
  const [sections, setSections] = useState<MockExamSection[]>([]);
  const [loading, setLoading] = useState(true);

  const [isAddingSection, setIsAddingSection] = useState(false);
  const [insertPosition, setInsertPosition] = useState<number | null>(null);
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [newSectionType, setNewSectionType] = useState<'multiple_choice' | 'error_correction' | 'text' | 'video' | 'link'>('multiple_choice');
  const [newSectionPoints, setNewSectionPoints] = useState(1);
  const [newSectionContent, setNewSectionContent] = useState('');
  const [newSectionUrl, setNewSectionUrl] = useState('');
  const [newSectionShowTitle, setNewSectionShowTitle] = useState(true);

  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [editSectionTitle, setEditSectionTitle] = useState('');
  const [editSectionPoints, setEditSectionPoints] = useState(1);
  const [editSectionContent, setEditSectionContent] = useState('');
  const [editSectionUrl, setEditSectionUrl] = useState('');
  const [editSectionShowTitle, setEditSectionShowTitle] = useState(true);

  const [viewingWordsSection, setViewingWordsSection] = useState<MockExamSection | null>(null);
  const [sectionsWithWords, setSectionsWithWords] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchData();
  }, [examId]);

  const fetchData = async () => {
    if (!examId) return;
    try {
      const examDoc = await getDoc(doc(db, 'mockExams', examId));
      if (examDoc.exists()) setExam({ id: examDoc.id, ...examDoc.data() } as MockExam);

      const q = query(collection(db, `mockExams/${examId}/sections`), orderBy('order', 'asc'));
      const snapshot = await getDocs(q);
      const fetchedSections = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MockExamSection));
      setSections(fetchedSections);

      // Check which sections have words
      const withWords = new Set<string>();
      await Promise.all(fetchedSections.map(async (sec) => {
        const wordsQ = query(collection(db, `mockExams/${examId}/sections/${sec.id}/words`), limit(1));
        const wordsSnap = await getDocs(wordsQ);
        if (!wordsSnap.empty) {
          withWords.add(sec.id);
        }
      }));
      setSectionsWithWords(withWords);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!examId || !isTeacherRole(user?.role) || insertPosition === null) return;
    try {
      const batch = writeBatch(db);
      
      // Shift orders of existing sections if inserting in between
      if (insertPosition < sections.length) {
        sections.forEach(sec => {
          if (sec.order >= insertPosition) {
            batch.update(doc(db, `mockExams/${examId}/sections`, sec.id), {
              order: sec.order + 1
            });
          }
        });
      }

      const newSectionRef = doc(collection(db, `mockExams/${examId}/sections`));
      batch.set(newSectionRef, {
        examId,
        title: newSectionTitle.trim(),
        type: newSectionType,
        pointsPerQuestion: (newSectionType === 'multiple_choice' || newSectionType === 'error_correction') ? Number(newSectionPoints) : 0,
        content: newSectionContent.trim(),
        url: newSectionUrl.trim(),
        showTitle: newSectionShowTitle,
        order: insertPosition,
        createdAt: new Date().toISOString()
      });

      await batch.commit();

      setIsAddingSection(false);
      setInsertPosition(null);
      setNewSectionTitle('');
      setNewSectionContent('');
      setNewSectionUrl('');
      setNewSectionShowTitle(true);
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleSaveEditSection = async (sectionId: string) => {
    if (!examId || !isTeacherRole(user?.role)) return;
    const sectionToUpdate = sections.find(s => s.id === sectionId);
    if (!sectionToUpdate) return;

    try {
      await updateDoc(doc(db, `mockExams/${examId}/sections`, sectionId), {
        title: editSectionTitle.trim(),
        pointsPerQuestion: (sectionToUpdate.type === 'multiple_choice' || sectionToUpdate.type === 'error_correction') ? Number(editSectionPoints) : 0,
        content: editSectionContent.trim(),
        url: editSectionUrl.trim(),
        showTitle: editSectionShowTitle
      });
      setEditingSectionId(null);
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteSection = async (sectionId: string, currentOrder: number) => {
    if (!examId || !isTeacherRole(user?.role)) return;
    if (!confirm('Xóa phần thi này?')) return;

    try {
      const batch = writeBatch(db);
      batch.delete(doc(db, `mockExams/${examId}/sections`, sectionId));
      
      // Shift subsequent sections down
      sections.forEach(sec => {
        if (sec.order > currentOrder) {
          batch.update(doc(db, `mockExams/${examId}/sections`, sec.id), {
            order: sec.order - 1
          });
        }
      });

      await batch.commit();
      fetchData();
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div className="flex justify-center p-12"><Loader2 className="animate-spin text-emerald-600" size={32} /></div>;
  if (!exam) return <div className="text-center p-12">Không tìm thấy đề thi</div>;

  const renderAddSectionForm = () => (
    <div className="bg-white rounded-2xl p-6 border-2 border-emerald-500 shadow-lg my-4 animate-in fade-in slide-in-from-top-4 duration-300">
      <form onSubmit={handleAddSection} className="space-y-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-emerald-600">Thêm Phần Thi Mới</h3>
          <button type="button" onClick={() => { setIsAddingSection(false); setInsertPosition(null); }}><X size={20} className="text-slate-400" /></button>
        </div>
        <div>
          <label className="block text-sm mb-1 font-medium">Tiêu đề</label>
          <input type="text" value={newSectionTitle} onChange={e=>setNewSectionTitle(e.target.value)} required className="w-full border rounded p-2 focus:ring-2 focus:ring-emerald-500 outline-none" placeholder="VD: Part 1 - Reading Comprehension" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1 font-medium">Loại phần thi</label>
            <select value={newSectionType} onChange={e=>setNewSectionType(e.target.value as any)} className="w-full border rounded p-2 focus:ring-2 focus:ring-emerald-500 outline-none">
              <option value="multiple_choice">I. Trắc nghiệm</option>
              <option value="error_correction">II. Tìm lỗi sai</option>
              <option value="text">III. Văn bản / Bài đọc</option>
              <option value="video">IV. Video bài giảng</option>
              <option value="link">V. Tài liệu đính kèm</option>
            </select>
          </div>
          {(newSectionType === 'multiple_choice' || newSectionType === 'error_correction') && (
            <div>
              <label className="block text-sm mb-1 font-medium">Điểm mỗi câu</label>
              <input type="number" step="0.1" value={newSectionPoints} onChange={e=>setNewSectionPoints(Number(e.target.value))} required className="w-full border rounded p-2 focus:ring-2 focus:ring-emerald-500 outline-none" />
            </div>
          )}
        </div>

        {newSectionType === 'text' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                id="newShowTitle" 
                checked={newSectionShowTitle} 
                onChange={e => setNewSectionShowTitle(e.target.checked)} 
                className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
              />
              <label htmlFor="newShowTitle" className="text-sm font-medium text-slate-700">Hiển thị tiêu đề</label>
            </div>
            <div>
              <label className="block text-sm mb-1 text-slate-600 font-medium">Nội dung văn bản</label>
              <textarea 
                value={newSectionContent} 
                onChange={e => setNewSectionContent(e.target.value)} 
                rows={5} 
                className="w-full border rounded p-2 text-sm border-slate-300 focus:ring-2 focus:ring-emerald-500 transition outline-none"
                placeholder="Nhập nội dung văn bản... Hỗ trợ: **đậm**, *nghiêng*, __gạch chân__"
              />
            </div>
          </div>
        )}

        {(newSectionType === 'video' || newSectionType === 'link') && (
          <div>
            <label className="block text-sm mb-1 font-medium">URL {newSectionType === 'video' ? '(YouTube)' : '(Liên kết)'}</label>
            <input 
              type="url" 
              value={newSectionUrl} 
              onChange={e => setNewSectionUrl(e.target.value)} 
              required 
              className="w-full border rounded p-2 focus:ring-2 focus:ring-emerald-500 outline-none"
              placeholder="https://..."
            />
          </div>
        )}
        <div className="flex gap-2 pt-2">
          <button type="submit" className="bg-emerald-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-emerald-700 transition shadow-md">Lưu Phần Thi</button>
          <button type="button" onClick={() => { setIsAddingSection(false); setInsertPosition(null); }} className="px-6 py-2 text-slate-500 font-medium hover:bg-slate-100 rounded-lg transition">Hủy</button>
        </div>
      </form>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <div className="flex items-center gap-4 mb-8">
        <Link to="/mock-exams" className="p-2 text-slate-400 hover:text-slate-600 transition bg-white rounded-full shadow-sm hover:shadow">
          <ArrowLeft size={20} />
        </Link>
        <div className="flex-1">
          <h1 className={`text-2xl font-bold ${!user ? 'text-slate-100' : 'text-slate-800'}`}>{exam.title}</h1>
          <p className={`${!user ? 'text-slate-400' : 'text-slate-500'} text-sm`}>{exam.year} • {exam.type} • {exam.isOfficial ? 'Chính thức' : 'Thi thử'}</p>
        </div>
        {isTeacherRole(user?.role) && (
           <button 
             onClick={async () => {
               if (confirm('Xóa đề thi này?')) {

                 await deleteDoc(doc(db, 'mockExams', examId!));
                 window.location.href = '/mock-exams';
               }
             }}
             className="p-2 text-slate-400 hover:text-red-500 bg-white rounded-full shadow-sm"
           >
             <X size={20} />
           </button>
        )}
      </div>

      <div className="space-y-4">
        {isTeacherRole(user?.role) && !isAddingSection && (
          <div className="flex justify-center -mb-2">
            <button 
              onClick={() => { setInsertPosition(0); setIsAddingSection(true); }}
              className="group flex items-center gap-2 px-4 py-1.5 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-all text-sm font-bold shadow-sm"
            >
              <Plus size={16} className="group-hover:rotate-90 transition-transform" /> Thêm vào đầu trang
            </button>
          </div>
        )}

        {isAddingSection && insertPosition === 0 && renderAddSectionForm()}

        {sections.map((section, idx) => (
          <React.Fragment key={section.id}>
            <div className={`${(section.type === 'text' && !section.content && editingSectionId !== section.id) ? 'py-2 px-1' : 'bg-white rounded-2xl p-6 border border-slate-200 shadow-sm'} relative group`}>
              {isTeacherRole(user?.role) && (
                <div className="absolute top-4 right-4 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition">
                  <button 
                    onClick={() => {
                      setEditingSectionId(section.id);
                      setEditSectionTitle(section.title);
                      setEditSectionPoints(section.pointsPerQuestion);
                      setEditSectionContent(section.content || '');
                      setEditSectionUrl(section.url || '');
                      setEditSectionShowTitle(section.showTitle !== false);
                    }}
                    className="text-slate-400 hover:text-blue-600 p-1.5 hover:bg-blue-50 rounded"
                  >
                    <Edit2 size={18} />
                  </button>
                  <button 
                    onClick={() => handleDeleteSection(section.id, section.order)}
                    className="text-slate-400 hover:text-red-600 p-1.5 hover:bg-red-50 rounded"
                  >
                    <X size={20} />
                  </button>
                </div>
              )}

              <div className={`mb-4 ${section.type === 'text' && !section.content ? '' : 'pb-4 border-b border-slate-100'} flex gap-4 pr-16 items-start`}>
                 <div className="flex-1">
                    {editingSectionId === section.id ? (
                      <div className="space-y-3 w-full min-w-[300px]">
                        <div>
                          <label className="text-xs text-slate-500 font-bold uppercase mb-1 block">Tiêu đề phần thi</label>
                          <input type="text" value={editSectionTitle} onChange={e => setEditSectionTitle(e.target.value)} className="font-bold text-xl px-2 py-1 border rounded w-full border-slate-300" />
                        </div>
                        {section.type === 'text' && (
                          <div className="space-y-3">
                            <div className="flex items-center gap-2 py-1">
                              <input 
                                type="checkbox" 
                                id={`editShowTitle-${section.id}`} 
                                checked={editSectionShowTitle} 
                                onChange={e => setEditSectionShowTitle(e.target.checked)} 
                                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
                              />
                              <label htmlFor={`editShowTitle-${section.id}`} className="text-sm font-medium text-slate-700">Hiển thị tiêu đề</label>
                            </div>
                            <div>
                              <label className="text-xs text-slate-500 font-bold uppercase mb-1 block">Nội dung văn bản</label>
                              <textarea value={editSectionContent} onChange={e => setEditSectionContent(e.target.value)} rows={4} className="text-sm px-2 py-1 border rounded w-full border-slate-300 focus:ring-2 focus:ring-blue-500 transition" placeholder="Hỗ trợ: **đậm**, *nghiêng*, __gạch chân__" />
                            </div>
                          </div>
                        )}
                        {(section.type === 'video' || section.type === 'link') && (
                          <div>
                            <label className="text-xs text-slate-500 font-bold uppercase mb-1 block">URL</label>
                            <input type="text" value={editSectionUrl} onChange={e => setEditSectionUrl(e.target.value)} className="text-sm px-2 py-1 border rounded w-full border-slate-300" />
                          </div>
                        )}
                        <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-xl">
                          {(section.type === 'multiple_choice' || section.type === 'error_correction') && (
                            <div className="flex items-center gap-2">
                              <label className="text-sm font-medium">Điểm mỗi câu:</label>
                              <input type="number" step="0.1" value={editSectionPoints} onChange={e => setEditSectionPoints(Number(e.target.value))} className="w-20 px-2 py-1 border rounded border-slate-300 text-sm" />
                            </div>
                          )}
                          <div className="flex items-center gap-2">
                            <button onClick={() => handleSaveEditSection(section.id)} className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm">
                              <Check size={16} /> Lưu thay đổi
                            </button>
                            <button onClick={() => setEditingSectionId(null)} className="text-slate-500 font-medium hover:bg-slate-100 px-4 py-2 rounded-lg text-sm transition">Huỷ</button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        {((section.type !== 'text') || (section.type === 'text' && section.showTitle !== false)) && (
                          <h2 className={section.type === 'text' && !section.content ? 'text-2xl font-bold text-slate-800' : 'text-xl font-bold text-slate-800'}>
                             {section.title}
                          </h2>
                        )}
                        <div className="flex items-center gap-2 mt-1">
                          {(section.type === 'multiple_choice' || section.type === 'error_correction') && (
                            <p className="text-slate-500 text-sm font-medium">{section.pointsPerQuestion} điểm / câu</p>
                          )}
                          {(isTeacherRole(user?.role) || sectionsWithWords.has(section.id)) && (
                            <button 
                              onClick={() => setViewingWordsSection(section)}
                              className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-bold text-sm bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 transition shadow-sm ml-auto"
                            >
                              <BookOpen size={14} /> Học từ mới
                            </button>
                          )}
                        </div>
                      </>
                    )}
                 </div>
              </div>
              
              <div className={editingSectionId === section.id ? 'opacity-20 pointer-events-none' : ''}>
                {section.type === 'multiple_choice' ? (
                   <MultipleChoiceSection section={section} user={user} examId={examId!} onRequireAuth={onRequireAuth} />
                ) : section.type === 'error_correction' ? (
                   <ErrorCorrectionSection section={section} user={user} examId={examId!} onRequireAuth={onRequireAuth} />
                ) : section.type === 'text' ? (
                   section.content ? (
                     <div className="prose prose-slate max-w-none text-slate-700 bg-slate-50 p-5 rounded-2xl border border-slate-100 shadow-inner">
                       {renderFormattedText(section.content)}
                     </div>
                   ) : null
                ) : section.type === 'video' ? (
                   <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200">
                     <iframe 
                       className="w-full h-full"
                       src={(() => {
                         let url = section.url || '';
                         if (url.includes('youtube.com/watch?v=')) return url.replace('watch?v=', 'embed/');
                         if (url.includes('youtu.be/')) return url.replace('youtu.be/', 'youtube.com/embed/');
                         if (url.includes('youtube.com/shorts/')) return url.replace('shorts/', 'embed/');
                         return url;
                       })()}
                       title={section.title}
                       allowFullScreen
                     />
                   </div>
                ) : section.type === 'link' ? (
                   <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-center justify-between shadow-sm">
                     <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                         <Plus size={20} />
                       </div>
                       <span className="text-blue-900 font-bold">Tài liệu tham khảo: {section.title}</span>
                     </div>
                     <a 
                       href={section.url} 
                       target="_blank" 
                       rel="noopener noreferrer"
                       className="bg-blue-600 text-white px-6 py-2.5 rounded-xl text-sm font-bold hover:bg-blue-700 transition shadow-md hover:shadow-lg"
                     >
                       Mở Liên Kết Đính Kèm
                     </a>
                   </div>
                ) : null}
              </div>
            </div>

            {isTeacherRole(user?.role) && !isAddingSection && (
              <div className="flex justify-center py-2 h-4 group/insert">
                <button 
                  onClick={() => { setInsertPosition(idx + 1); setIsAddingSection(true); }}
                  className="opacity-0 group-hover/insert:opacity-100 flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-200 hover:bg-emerald-600 hover:text-white transition-all text-xs font-bold shadow-sm z-10"
                >
                  <Plus size={14} /> Chèn Section vào đây
                </button>
              </div>
            )}
            
            {isAddingSection && insertPosition === (idx + 1) && renderAddSectionForm()}
          </React.Fragment>
        ))}

        {sections.length === 0 && !isAddingSection && (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <p className="text-slate-500 mb-4">Chưa có phần thi nào.</p>
            {isTeacherRole(user?.role) && (
              <button 
                onClick={() => { setInsertPosition(0); setIsAddingSection(true); }}
                className="bg-emerald-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-emerald-700 transition shadow-lg"
              >
                Bắt đầu thiết kế đề thi
              </button>
            )}
          </div>
        )}
      </div>

      {viewingWordsSection && (
        <SectionWordsModal 
          examId={examId!}
          sectionId={viewingWordsSection.id}
          sectionTitle={viewingWordsSection.title}
          user={user}
          onClose={() => setViewingWordsSection(null)}
        />
      )}
    </div>
  );
}

