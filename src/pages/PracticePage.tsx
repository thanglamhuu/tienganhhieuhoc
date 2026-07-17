import { useNavigate } from 'react-router-dom';
import { Target, Brain, ArrowRight, Flame, Pin } from 'lucide-react';
import { UserProfile } from '../types';

export default function PracticePage({ user, onRequireAuth }: { user?: UserProfile | null; onRequireAuth?: () => void }) {
  const navigate = useNavigate();
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex items-center justify-between">
         <div>
           <h1 className="text-3xl font-bold tracking-tight text-slate-800 mb-2 flex items-center gap-2">
             <Target className="text-emerald-600" />
             Luyện tập
           </h1>
           <p className="text-slate-600">Ôn tập và kiểm tra trí nhớ của bạn qua các bài Test AI thông minh.</p>
         </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div 
          onClick={() => {
            if (!user) {
              onRequireAuth?.();
            } else {
              navigate("/practice/quiz");
            }
          }}
          className="bg-white rounded-2xl p-8 border border-emerald-100 shadow-sm hover:shadow-md hover:border-emerald-300 transition group flex flex-col items-start gap-4 relative overflow-hidden cursor-pointer"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -translate-y-16 translate-x-16 group-hover:bg-emerald-100 transition-colors"></div>
          
          <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-2 z-10">
             <Brain size={32} />
          </div>
          
          <div className="z-10">
            <h2 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-emerald-700 transition">Trắc nghiệm nhanh</h2>
            <p className="text-slate-600 mb-6 line-clamp-2">Hệ thống chọn ngẫu nhiên từ vựng bạn đang học (SRS) để kiểm tra.</p>
            
            <div className="flex items-center gap-2 text-emerald-600 font-bold bg-emerald-50 px-4 py-2 rounded-xl w-max mt-auto">
              Bắt đầu <ArrowRight size={18} />
            </div>
          </div>
        </div>
        
        <div 
          onClick={() => {
            if (!user) {
              onRequireAuth?.();
            } else {
              navigate("/practice/pinned");
            }
          }}
          className="bg-white rounded-2xl p-8 border border-amber-100 shadow-sm hover:shadow-md hover:border-amber-300 transition group flex flex-col items-start gap-4 relative overflow-hidden cursor-pointer"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-50 rounded-full -translate-y-16 translate-x-16 group-hover:bg-amber-100 transition-colors"></div>
          
          <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-2 z-10">
             <Pin size={32} />
          </div>
          
          <div className="z-10 flex flex-col h-full">
            <h2 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-amber-700 transition">Từ vựng đã ghim</h2>
            <p className="text-slate-600 mb-6 line-clamp-2">Ôn tập các từ vựng bạn đã lưu trữ (pin) trong quá trình học.</p>
            
            <div className="flex items-center gap-2 text-amber-600 font-bold bg-amber-50 px-4 py-2 rounded-xl w-max mt-auto">
              Khám phá <ArrowRight size={18} />
            </div>
          </div>
        </div>

        {/* Coming soon feature */}
        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 flex flex-col items-start gap-4 relative overflow-hidden opacity-75">
          <div className="w-16 h-16 bg-slate-200 text-slate-400 rounded-2xl flex items-center justify-center mb-2 z-10">
             <Flame size={32} />
          </div>
          
          <div className="z-10 flex flex-col h-full">
            <h2 className="text-xl font-bold text-slate-500 mb-2 flex items-center gap-2">
              Luyện nghe <span className="text-[10px] font-bold bg-slate-200 text-slate-500 px-2 py-0.5 rounded-full uppercase tracking-widest shrink-0">Sắp có</span>
            </h2>
            <p className="text-slate-500 mb-6 line-clamp-2">Từ vựng sẽ được phát âm và bạn cần viết lại chính xác.</p>
            
            <div className="flex items-center gap-2 text-slate-400 font-bold bg-slate-200 px-4 py-2 rounded-xl w-max cursor-not-allowed mt-auto">
              Khoá <ArrowRight size={18} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
