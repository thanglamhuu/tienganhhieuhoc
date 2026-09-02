import { Lock, ArrowLeft, Sparkles, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { HOTLINE_NUMBER, ZALO_HOTLINE_URL } from "../utils/settings";

interface InboxPlzProps {
  courseTitle?: string;
  lessonTitle?: string;
  courseId?: string;
  userEmail?: string;
}

export default function InboxPlz({
  courseTitle,
  lessonTitle,
  courseId,
  userEmail,
}: InboxPlzProps) {
  const navigate = useNavigate();

  return (
    <div className="max-w-2xl mx-auto py-10 px-4 sm:px-6">
      {courseId && (
        <button
          onClick={() => navigate(`/courses/${courseId}`)}
          className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-200 transition text-sm mb-6 group cursor-pointer"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Quay lại danh sách bài học</span>
        </button>
      )}

      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-sm relative overflow-hidden text-center">
        {/* Decorative background glow */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Lock / VIP Icon Badge */}
        <div className="relative mx-auto w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-tr from-amber-500/20 via-amber-500/10 to-transparent border border-amber-500/30 flex items-center justify-center text-amber-400 shadow-inner mb-5">
          <Lock className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400" />
          <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center text-[10px] font-black uppercase tracking-wider shadow">
            VIP
          </div>
        </div>

        {/* Badges */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold uppercase tracking-wider mb-3">
          <Sparkles size={13} />
          <span>Chế độ Inbox / Giới hạn quyền truy cập</span>
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight mb-2">
          {lessonTitle || "Bài học yêu cầu quyền truy cập"}
        </h2>
        {courseTitle && (
          <p className="text-xs sm:text-sm text-slate-400 font-medium mb-4">
            Thuộc khoá học: <span className="text-slate-300 font-semibold">{courseTitle}</span>
          </p>
        )}

        <p className="text-sm text-slate-300 leading-relaxed max-w-lg mx-auto mb-6">
          Bài học này đang ở chế độ <strong className="text-amber-300 font-semibold">Inbox</strong>. 
          {userEmail ? (
            <> Tài khoản của bạn (<span className="text-slate-100 font-mono text-xs">{userEmail}</span>) chưa được cấp quyền xem nội dung bài học này.</>
          ) : (
            <> Vui lòng đăng nhập hoặc liên hệ để được cấp quyền mở khoá toàn bộ bài học.</>
          )}
        </p>

        {/* Contact info card */}
        <div className="bg-slate-950/60 border border-slate-800/80 rounded-2xl p-4 sm:p-5 max-w-md mx-auto mb-6 text-left space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shrink-0">
              <img src="/izalo.svg" alt="Zalo" className="w-6 h-6 object-contain" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-slate-400 font-medium">Hotline & Zalo hỗ trợ kích hoạt:</p>
              <a
                href={ZALO_HOTLINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-base sm:text-lg font-bold text-blue-400 hover:text-blue-300 transition inline-flex items-center gap-2"
              >
                <span>{HOTLINE_NUMBER}</span>
                <span className="text-xs font-normal text-slate-400">(Nhấn để nhắn Zalo)</span>
              </a>
            </div>
          </div>

          <div className="pt-2.5 border-t border-slate-800/80 flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck size={14} className="text-emerald-400 shrink-0" />
            <span>Kích hoạt quyền xem nhanh chóng qua Zalo / Hotline.</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
          <a
            href={ZALO_HOTLINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white font-bold px-6 py-3 rounded-xl shadow-lg shadow-blue-500/20 transition active:scale-98 text-sm cursor-pointer"
          >
            <img src="/izalo.svg" alt="Zalo" className="w-5 h-5 object-contain" />
            <span>Liên hệ qua Zalo</span>
          </a>

          {courseId && (
            <Link
              to={`/courses/${courseId}`}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-5 py-3 rounded-xl transition text-sm cursor-pointer"
            >
              <span>Xem bài học khác</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
