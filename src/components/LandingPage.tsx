import { motion } from "motion/react";
import {
  Sparkles,
  Trophy,
  Brain,
  LayoutDashboard,
  Flame,
  BookOpen,
  FileText,
  LogIn,
  ArrowRight,
  Upload,
  BookMarked,
  CheckCircle2,
  Lock,
} from "lucide-react";

interface LandingPageProps {
  onLoginPress: () => void;
}

export default function LandingPage({ onLoginPress }: LandingPageProps) {
  const systemFeatures = [
    {
      icon: <LayoutDashboard className="w-5 h-5 text-[#00D2FF]" />,
      title: "Hệ thống Chỉ số Dashboard",
      description: "Quản lý toàn diện quá trình học qua biểu đồ vòng quay chu kỳ học tập, thống kê thời gian học, và biểu đồ điểm thu hoạch thời gian thực.",
    },
    {
      icon: <Brain className="w-5 h-5 text-[#6C5CE7]" />,
      title: "Ghi nhớ Lặp lại Ngắt quãng",
      description: "Ghi nhớ từ vựng hiệu quả gấp 5 lần thông qua hệ thống Flashcard áp dụng thuật toán lặp lại ngắt quãng (Spaced Repetition) tiên tiến.",
    },
    {
      icon: <BookOpen className="w-5 h-5 text-emerald-400" />,
      title: "Khoá học & Từ vựng Bài bản",
      description: "Thư viện các khoá học đa dạng, chia nhỏ thành từng bài học kết hợp âm thanh chuẩn, nghĩa tiếng Việt, và ví dụ sinh động dễ hiểu.",
    },
    {
      icon: <CheckCircle2 className="w-5 h-5 text-amber-400" />,
      title: "Luyện Viết Chuyên Sâu",
      description: "Bài kiểm tra viết (Spelling Test) kiểm tra từng kí tự giúp rèn luyện khả năng phản xạ nghe viết và sửa lỗi chính tả triệt để.",
    },
    {
      icon: <FileText className="w-5 h-5 text-pink-400" />,
      title: "Kho Đề Thi Thử Tương Tác",
      description: "Luyện tập trực diện các đề thi thử trắc nghiệm tiếng Anh với bộ máy đếm ngược thời gian áp lực thực tế và kết quả chấm điểm tức thì.",
    },
    {
      icon: <BookMarked className="w-5 h-5 text-sky-400" />,
      title: "Sổ Tay Từ Vựng Ghim",
      description: "Dễ dàng lưu trữ, quản lý các thuật ngữ khó, từ vựng hay quên vào danh sách riêng để cá nhân hóa ôn luyện bất cứ lúc nào.",
    },
    {
      icon: <Upload className="w-5 h-5 text-indigo-400" />,
      title: "Nhập Từ Vựng File Excel",
      description: "Tăng tốc kiến tạo bài học bằng cách nhập hàng loạt từ vựng trực tiếp từ file Excel/CSV do chính bạn biên soạn cực kỳ tiện lợi.",
    },
    {
      icon: <Trophy className="w-5 h-5 text-amber-500" />,
      title: "Bảng Vinh Danh Học Viên",
      description: "Cạnh tranh lành mạnh trên bảng xếp hạng cập nhật thời gian thực, thúc đẩy động lực thi đua cùng hàng ngàn học viên tích cực.",
    },
  ];

  const benefits = [
    {
      title: "Đồng bộ Tiến trình Học tập",
      desc: "Lưu trữ toàn bộ lịch sử luyện tập, điểm kinh nghiệm (XP) thu hoạch bền vững lên đám mây Firestore, không bao giờ lo mất dữ liệu.",
    },
    {
      title: "Kích hoạt Chuỗi Ngày Học (Streak)",
      desc: "Xây dựng thói quen kiên trì hàng ngày với bộ đếm Streak, tự động xếp hạng danh hiệu chiến binh của bạn dựa trên mức độ kỷ luật.",
    },
    {
      title: "Thiết lập Mục tiêu Tuần",
      desc: "Xác lập chỉ tiêu học tập riêng, theo dõi tiến độ hoàn thành các bài học và nhận vinh danh xứng đáng khi vượt mốc.",
    },
    {
      title: "Đón nhận Lời khuyên Mentor",
      desc: "Mở khoá hệ thống Mentor phân tích tiến trình học và đưa ra các lời khuyên động lực và gợi ý hữu ích mỗi ngày dành riêng cho bạn.",
    },
  ];

  return (
    <div id="landing-page-container" className="bg-[#080B11] text-slate-100 min-h-[85vh] rounded-[2.5rem] p-6 sm:p-10 md:p-14 relative overflow-hidden border border-slate-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] select-none font-sans">
      {/* Ambient backgrounds and grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#6C5CE7]/8 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto space-y-16">
        
        {/* HERO SECTION */}
        <div className="text-center space-y-6 max-w-3xl mx-auto pt-4">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-gradient-to-r from-[#6C5CE7]/15 to-[#00D2FF]/15 border border-[#6C5CE7]/30 rounded-full text-xs font-bold text-[#00D2FF] uppercase tracking-widest animate-pulse"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#00D2FF]" />
            ỨNG DỤNG HỌC TIẾNG ANH CO-ACTIVE CAO CẤP
          </motion.div>

          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black bg-gradient-to-br from-white via-slate-100 to-[#00D2FF] bg-clip-text text-transparent tracking-tight leading-[1.1]"
          >
            Tiếng Anh Hiếu Học
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-slate-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Hệ quả ghi nhớ vượt trội kết hợp giữa sức mạnh công nghệ <span className="text-[#00D2FF] font-bold">Lặp lại ngắt quãng</span>, 
            phương thức rèn luyện đa chiều, cùng hệ thống thúc đẩy dopamine để bạn chinh phục Anh ngữ hoàn hảo mỗi ngày.
          </motion.p>

          <motion.div
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              id="landing-cta-btn"
              onClick={onLoginPress}
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#6C5CE7] to-[#00D2FF] text-slate-950 font-black text-sm uppercase tracking-wider rounded-2xl hover:brightness-110 active:scale-98 transition duration-300 shadow-[0_4px_25px_rgba(0,210,255,0.3)] flex items-center justify-center gap-2"
            >
              <LogIn className="w-4 h-4 text-slate-950 stroke-[3]" />
              Bắt đầu Hành trình Ngay
              <ArrowRight className="w-4 h-4 text-slate-950 stroke-[3]" />
            </button>
            <button
              onClick={() => {
                const featuresEl = document.getElementById("features-section");
                if (featuresEl) {
                  featuresEl.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="w-full sm:w-auto px-8 py-4 bg-slate-950/60 border border-slate-800 text-slate-300 font-semibold text-sm rounded-2xl hover:bg-slate-900/60 transition duration-300"
            >
              Khám phá các tính năng
            </button>
          </motion.div>
        </div>

        {/* PERSUASION / EXPLANATION SECTION */}
        <div className="bg-slate-950/40 border border-slate-800/80 rounded-[2rem] p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold rounded-lg uppercase tracking-wider">
                <Lock className="w-3 h-3" /> Yêu Cầu Đăng Nhập
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight leading-snug">
                Tại sao bạn nên <span className="text-amber-400 bg-amber-400/5 px-2 py-0.5 rounded-lg border border-amber-400/20">Đăng Nhập</span> ngay?
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Để mang lại hiệu quả học tập cá nhân hoá tuyệt đối, phần lớn các cấu trúc cốt lõi của website được xây dựng nhằm bảo vệ và ghi nhận từng chút phát triển của riêng bạn. Việc đăng nhập giúp kích hoạt các quyền năng độc quyền:
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {benefits.map((b, index) => (
                <div 
                  key={index} 
                  className="p-4 bg-slate-900/40 border border-slate-800/50 rounded-xl hover:border-slate-700/60 transition duration-200"
                >
                  <div className="flex items-start gap-2.5">
                    <div className="mt-1 flex-shrink-0 w-4 h-4 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-200">{b.title}</h4>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FEATURES SHOWCASE SECTION */}
        <div id="features-section" className="space-y-8 scroll-mt-10">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black bg-gradient-to-br from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
              Chuỗi Công Cụ Bứt Phá Giới Hạn Tiếng Anh
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-lg mx-auto">
              Tích hợp đa tính năng cao tốc giúp tăng vượt bậc cả 4 kỹ năng ngôn ngữ một cách hệ thống.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {systemFeatures.map((f, index) => (
              <div
                key={index}
                className="p-5 bg-slate-950/30 border border-slate-800/60 rounded-2xl flex flex-col justify-between hover:border-[#6C5CE7]/30 hover:bg-slate-950/60 transition duration-300 group"
              >
                <div className="space-y-4">
                  <div className="p-3 bg-slate-900/60 border border-slate-800/80 rounded-xl w-fit group-hover:scale-110 transition duration-300">
                    {f.icon}
                  </div>
                  <h3 className="font-bold text-sm sm:text-base text-slate-100 group-hover:text-[#00D2FF] transition duration-200">
                    {f.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* MOTIVATIONAL BOX */}
        <div className="text-center py-6 border-t border-slate-800/60 max-w-xl mx-auto space-y-4">
          <div className="inline-flex justify-center flex-row gap-1">
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500/20" />
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500/20" />
            <Flame className="w-5 h-5 text-orange-500 fill-orange-500/20" />
          </div>
          <p className="text-slate-300 font-medium italic text-xs leading-relaxed px-4">
            "Không quan trọng bạn tiến chậm thế nào, miễn là bạn không dừng lại. Hãy đăng ký tài khoản miễn phí ngay và cùng hàng trăm đấu sĩ khác chinh phục giấc mơ làm chủ ngôn ngữ!"
          </p>
          <div className="text-[#00D2FF] text-[10px] uppercase font-bold tracking-widest">
            — Mentor Tiếng Anh Của Bạn
          </div>
        </div>

      </div>
    </div>
  );
}
