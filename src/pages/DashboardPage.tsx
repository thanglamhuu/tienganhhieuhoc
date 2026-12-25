import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import {
  Flame,
  History,
  PenTool,
  CheckCircle,
  LayoutGrid,
  Sparkles,
  TrendingUp,
  Brain,
} from "lucide-react";
import { collection, getDocs, query, orderBy, doc, getDoc } from "firebase/firestore";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { db } from "../firebase";
import { UserProfile } from "../types";
import NhatKyHocTap from "../components/NhatKyHocTap";
import MucTieuCaNhanCard from "../components/MucTieuCaNhanCard";
import { isTeacherRole } from "../utils/roles";

const parseLog = (log: any) => {
  const desc = log.description || "";
  const parts = desc.split(" - ");

  let courseName = "";
  let lessonName = "";
  let title = "";
  let result = "";

  if (parts[0]) {
    if (parts[0].startsWith("Khóa học ")) {
      courseName = parts[0].substring(9).trim();
    } else {
      courseName = parts[0].trim();
    }
  }

  if (parts.length === 4) {
    lessonName = parts[1]?.trim() || "";
    title = parts[2]?.trim() || "";
    result = parts[3]?.trim() || "";
  } else if (parts.length === 3) {
    if (desc.startsWith("Khóa học ")) {
      title = parts[1]?.trim() || "";
      result = parts[2]?.trim() || "";
    } else if (parts[0] === "Ôn tập") {
      courseName = "";
      title = parts[1]?.trim() || "";
      result = parts[2]?.trim() || "";
    } else {
      lessonName = parts[1]?.trim() || "";
      title = parts[2]?.trim() || "";
    }
  } else {
    title = desc;
  }

  // Universal first character of each word abbreviation
  const courseAbbr = courseName
    ? courseName
        .split(/\s+/)
        .map((w: string) => w.trim().charAt(0))
        .filter(Boolean)
        .join("")
        .toUpperCase()
    : "";

  return {
    id: log.id,
    type: log.type || "quiz",
    courseId: log.courseId || null,
    lessonId: log.lessonId || null,
    courseName,
    courseAbbr: courseAbbr.length > 5 ? courseAbbr.slice(0, 5) : courseAbbr,
    lessonName,
    title,
    result,
    createdAt: log.createdAt,
  };
};

export default function DashboardPage({ user, onRequireAuth }: { user: UserProfile | null; onRequireAuth?: () => void }) {
  const { targetUid } = useParams<{ targetUid?: string }>();
  const displayUid = (isTeacherRole(user?.role) && targetUid) ? targetUid : user?.uid;

  const [localUser, setLocalUser] = useState<UserProfile | null>(null);
  const [completedLessonsCount, setCompletedLessonsCount] = useState(0);
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [quote, setQuote] = useState<string>("");

  const fetchProgress = async () => {
    if (!displayUid) {
      setLoading(false);
      return;
    }
    try {
      // Fetch updated user stats so points update instantly in real time
      try {
        const userSnap = await getDoc(doc(db, "users", displayUid));
        if (userSnap.exists()) {
          const userData = userSnap.data() as UserProfile;
          setLocalUser({ ...userData, uid: displayUid });
        }
      } catch (err) {
        console.warn("Lỗi đồng bộ thông tin tài khoản:", err);
      }

      // Fetch completed/started lessons count
      let lessonsCount = 0;
      try {
        const progressSnapshot = await getDocs(
          collection(db, `users/${displayUid}/lessonProgress`),
        );
        lessonsCount = progressSnapshot.size;
      } catch (err) {
        console.error("Lỗi khi tải tiến trình bài học:", err);
      }

      // Fetch activity logs
      let logsData: any[] = [];
      try {
        const logQ = query(
          collection(db, `users/${displayUid}/activityLogs`),
          orderBy("createdAt", "desc"),
        );
        const logSnapshot = await getDocs(logQ);
        logsData = logSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
      } catch (err) {
        console.warn("Lỗi khi tải lịch sử học tập có sắp xếp, chuyển sang chế độ fallback:", err);
        try {
          const rawQ = collection(db, `users/${displayUid}/activityLogs`);
          const logSnapshot = await getDocs(rawQ);
          logsData = logSnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          
          // Client-side sort by createdAt descending
          logsData.sort((a, b) => {
            const timeA = a.createdAt?.toDate 
              ? a.createdAt.toDate().getTime() 
              : a.createdAt?.seconds 
                ? a.createdAt.seconds * 1000 
                : 0;
            const timeB = b.createdAt?.toDate 
              ? b.createdAt.toDate().getTime() 
              : b.createdAt?.seconds 
                ? b.createdAt.seconds * 1000 
                : 0;
            return timeB - timeA;
          });
        } catch (fallbackErr) {
          console.error("Lỗi tải lịch sử học tập chế độ fallback:", fallbackErr);
        }
      }

      setCompletedLessonsCount(lessonsCount);
      setLogs(logsData);
    } catch (e) {
      console.error("Error fetching progress", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadQuote = async () => {
      try {
        const response = await fetch("/cauTruyenDongLuc.txt");
        if (response.ok) {
          const text = await response.text();
          const lines = text
            .split("\n")
            .map((line) => line.trim())
            .filter((line) => line.length > 0);
          if (lines.length > 0) {
            const randomIndex = Math.floor(Math.random() * lines.length);
            setQuote(lines[randomIndex]);
          }
        }
      } catch (error) {
        console.error("Lỗi khi tải câu truyền động lực:", error);
      }
    };

    fetchProgress();
    loadQuote();
  }, [displayUid]);

  const getDailyChartData = () => {
    const dailyPoints: Record<string, number> = {};
    const sortedLogs = [...logs].reverse();

    sortedLogs.forEach((log) => {
      const dateObj = log.createdAt?.toDate
        ? log.createdAt.toDate()
        : log.createdAt?.seconds
          ? new Date(log.createdAt.seconds * 1000)
          : new Date(log.createdAt || Date.now());

      const dateStr = dateObj.toLocaleDateString("vi-VN", {
        month: "numeric",
        day: "numeric",
      });

      const mult = log.type === "spelling" ? 2 : 1;
      const points = (log.score || 0) * mult;

      dailyPoints[dateStr] = (dailyPoints[dateStr] || 0) + points;
    });

    const days = Object.keys(dailyPoints);

    if (days.length === 0) {
      const mockDays = [];
      const today = new Date();
      for (let i = 21; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        mockDays.push({
          date: d.toLocaleDateString("vi-VN", { month: "numeric", day: "numeric" }),
          "Điểm nhận": 0,
          "Tổng tích luỹ": 0,
        });
      }
      return mockDays;
    }

    let cumulative = 0;
    const chartData = days.map((day) => {
      const dailyEarned = dailyPoints[day];
      cumulative += dailyEarned;
      return {
        date: day,
        "Điểm nhận": dailyEarned,
        "Tổng tích luỹ": cumulative,
      };
    });

    return chartData.slice(-22);
  };

  const streak = (localUser || user)?.streak || 0;

  const getStreakTitle = (s: number) => {
    if (s >= 365) return "🌍 Huyền Thoại 1 Năm";
    if (s >= 180) return "🥇 Nửa Năm Phi Thường";
    if (s >= 120) return "💎 Chiến Thần 120 Ngày";
    if (s >= 90) return "🔥 90 Ngày Bất Bại";
    if (s >= 60) return "🏆 60 Ngày Kiên Định";
    if (s >= 30) return "👑 30 Ngày Huyền Thoại";
    if (s >= 21) return "🧠 21 Ngày Tạo Thói Quen";
    if (s >= 14) return "🚀 Hai Tuần Bứt Phá";
    if (s >= 10) return "⚡ 10 Ngày Không Bỏ Cuộc";
    if (s >= 7) return "💪 Một Tuần Kỷ Luật";
    if (s >= 5) return "🔥 Chiến Binh 5 Ngày";
    if (s >= 3) return "🍀 Ba Ngày Bền Bỉ";
    if (s >= 2) return "🌿 Chớm Nở Kiên Trì";
    if (s >= 1) return "🌱 Mầm Non Chăm Học";
    return "🌱 Chưa Bắt Đầu";
  };

  if (loading) return null; // Can render proper loading state if needed.

  if (!user) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center py-20 px-4">
        <div className="max-w-md w-full bg-[#080B11]/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 text-center shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#6C5CE7]/10 rounded-full blur-[60px] pointer-events-none" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#00D2FF]/5 rounded-full blur-[60px] pointer-events-none" />
          
          <div className="w-16 h-16 bg-gradient-to-br from-[#6C5CE7] to-[#00D2FF] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_20px_rgba(108,92,231,0.4)]">
            <LayoutGrid size={32} />
          </div>
          
          <h2 className="text-2xl font-black text-slate-100 mb-3 tracking-tight">
            Dashboard Cá Nhân
          </h2>
          <p className="text-slate-400 text-sm mb-8 leading-relaxed">
            Vui lòng đăng nhập để theo dõi tiến trình học tập, thống kê điểm số XP, chuỗi ngày học tập (streak), và nhận gợi ý lộ trình thông minh từ AI Coach.
          </p>
          
          <button
            onClick={onRequireAuth}
            className="w-full py-3.5 bg-gradient-to-r from-[#6C5CE7] to-[#00D2FF] text-slate-950 font-black rounded-xl uppercase tracking-wider text-xs shadow-[0_0_20px_rgba(0,210,255,0.3)] hover:brightness-110 active:scale-95 transition-all"
          >
            Đăng nhập ngay
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#080B11] text-slate-100 min-h-screen rounded-[2.5rem] p-5 sm:p-8 relative overflow-hidden border border-slate-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] space-y-8 select-none font-sans">
      {/* Ambient background glows and tech grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-5%] w-[380px] h-[380px] bg-[#6C5CE7]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] bg-[#00D2FF]/800 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Futuristic Hero Section */}
      <div className="relative z-10 space-y-3 border-b border-slate-800/60 pb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-[#6C5CE7]/15 to-[#00D2FF]/15 border border-[#6C5CE7]/30 rounded-full text-[10px] font-bold text-[#00D2FF] uppercase tracking-widest animate-pulse">
          <Sparkles size={11} className="text-[#00D2FF]" />
          AI Tutor Active • Coach Online
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-white via-slate-200 to-[#00D2FF] bg-clip-text text-transparent tracking-tight">
              Chào {(localUser || user)?.displayName || "cậu học viên"}! Phá đảo Tiếng Anh chứ? 🚀
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1 max-w-2xl leading-relaxed">
              Từng bước học ngắn, kiên trì bền bỉ sẽ xây dựng nền móng vĩ đại. Coach AI đã chuẩn bị sẵn giáo trình tối ưu cho ngày hôm nay!
            </p>
          </div>
        </div>

        {/* AI Mentor Coach speech bubble (emotional guidance) */}
        {quote && (
          <div className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-slate-950/85 to-[#0B0F19]/80 border border-[#6C5CE7]/20 backdrop-blur-xl relative overflow-hidden flex items-start gap-3 shadow-[0_10px_25px_-5px_rgba(108,92,231,0.05)] group hover:border-[#6C5CE7]/40 transition duration-300">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6C5CE7]/5 rounded-full blur-2xl pointer-events-none" />
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C5CE7] to-[#00D2FF] flex items-center justify-center shrink-0 shadow-[0_0_12px_rgba(108,92,231,0.5)]">
              <Brain size={16} className="text-white animate-pulse" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-black tracking-wider text-[#00D2FF]">Lời khuyên từ Mentor</span>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D2FF] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00D2FF]"></span>
                </span>
              </div>
              <p className="text-slate-350 text-[12px] sm:text-[13px] font-medium leading-relaxed italic mt-0.5 pr-2">
                "{quote}"
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Main Grid View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full relative z-10">
        
        {/* Card 1: Dopamine Streak & Achievements */}
        <div className="rounded-3xl p-6 bg-slate-950/40 backdrop-blur-xl border border-slate-800/80 hover:border-[#6C5CE7]/40 shadow-lg flex flex-col justify-between lg:aspect-square w-full min-h-0 relative overflow-hidden group transition duration-300">
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#6C5CE7]/10 rounded-full blur-2xl pointer-events-none group-hover:bg-[#6C5CE7]/15 transition duration-300" />
          
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2 text-slate-400 font-bold text-xs sm:text-sm">
                <Flame size={18} className="text-[#00D2FF] filter drop-shadow-[0_0_8px_rgba(0,210,255,0.4)]" /> 
                <span>Chuỗi liên tiếp</span>
              </div>
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#6C5CE7] bg-[#6C5CE7]/10 px-2.5 py-1 rounded-lg border border-[#6C5CE7]/20">
                ACTIVE
              </span>
            </div>

            <div className="flex items-baseline gap-1 mr-auto mt-2">
              <span className="text-5xl sm:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#00D2FF] to-[#6C5CE7] tracking-tight filter drop-shadow-[0_2px_10px_rgba(108,92,231,0.2)]">
                {streak}
              </span>
              <span className="text-lg font-black text-slate-400">ngày</span>
            </div>

            {/* Streak progress track with cyber design */}
            <div className="mt-4">
              <div className="w-full bg-slate-900 border border-slate-800 h-2.5 rounded-full overflow-hidden p-[2px]">
                <div
                  className="bg-gradient-to-r from-[#00D2FF] to-[#6C5CE7] h-full rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(0,210,255,0.5)]"
                  style={{ width: `${Math.max(5, Math.min(((streak % 7 || 7) / 7) * 100, 100))}%` }}
                />
              </div>
              <div className="flex justify-between items-center text-[10px] text-slate-400 mt-1.5 font-mono">
                <span>Tuần hiện tại</span>
                <span className="text-[#00D2FF] font-bold">
                  {7 - (streak % 7 || 7)} ngày nữa để lên mốc mới
                </span>
              </div>
            </div>
          </div>

          {/* Core Gamified Stats */}
          <div className="flex flex-col gap-2 border-t border-slate-800/80 pt-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Đã học xong:</span>
              <span className="font-extrabold text-[#00D2FF] font-mono">
                {completedLessonsCount} bài học
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Câu hỏi hoàn thành:</span>
              <span className="font-extrabold text-indigo-400 font-mono">
                {(localUser || user)?.questionsSolved || 0} câu
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Tổng điểm tích luỹ:</span>
              <span className="font-extrabold text-[#00D2FF] font-mono flex items-center gap-1">
                ⚡ {(localUser || user)?.score || 0} XP
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Huy hiệu hiện tại:</span>
              <span className="font-extrabold text-violet-300 truncate max-w-[180px]" title={getStreakTitle(streak)}>
                {getStreakTitle(streak)}
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Glassmorphic Realtime History Logs */}
        <div className="rounded-3xl p-6 bg-slate-950/40 backdrop-blur-xl border border-slate-800/80 hover:border-[#00D2FF]/40 shadow-lg flex flex-col justify-between aspect-square w-full min-h-0 overflow-hidden relative group transition duration-300">
          <div className="absolute -top-12 -right-12 w-28 h-28 bg-[#00D2FF]/5 rounded-full blur-2xl pointer-events-none group-hover:bg-[#00D2FF]/10 transition duration-300" />
          
          <div className="flex items-center justify-between gap-2 shrink-0 pb-3 border-b border-slate-800/50">
            <div className="flex items-center gap-2 text-slate-400 font-bold text-xs sm:text-sm">
              <History size={18} className="text-[#6C5CE7] filter drop-shadow-[0_0_6px_rgba(108,92,231,0.3)]" />
              <span>Nâng trình hàng giờ</span>
            </div>
            <span className="text-[9px] bg-cyan-500/10 text-[#00D2FF] px-2.5 py-1 rounded-full border border-cyan-500/20 font-bold tracking-wider animate-pulse">
              REALTIME
            </span>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 my-3 space-y-2 scrollbar-thin scrollbar-thumb-slate-800">
            {logs.length === 0 ? (
              <div className="text-center py-16 text-slate-500 text-xs italic">
                Chưa có hoạt động học tập nào. Chinh phục bài học đầu tiên ngay thôi!
              </div>
            ) : (
              logs.map((rawLog) => {
                const log = parseLog(rawLog);
                const date = log.createdAt?.toDate
                  ? log.createdAt.toDate()
                  : log.createdAt?.seconds
                    ? new Date(log.createdAt.seconds * 1000)
                    : new Date(log.createdAt || Date.now());
                const isSpelling = log.type === "spelling";
                const isScrambled = log.type === "scrambled";

                return (
                  <div
                    key={log.id}
                    className="p-2.5 bg-slate-900/60 hover:bg-slate-900/90 border border-slate-800/60 rounded-2xl flex items-start gap-2.5 transition-all duration-200"
                  >
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 shadow-md ${
                        isSpelling
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : isScrambled
                            ? "bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/20"
                            : "bg-[#6C5CE7]/10 text-[#6C5CE7] border border-[#6C5CE7]/20"
                      }`}
                    >
                      {isSpelling ? (
                        <PenTool size={13} />
                      ) : isScrambled ? (
                        <LayoutGrid size={13} />
                      ) : (
                        <CheckCircle size={13} />
                      )}
                    </div>
                    <div className="min-w-0 flex-1 text-[11px]">
                      <div className="font-bold text-slate-200 leading-tight">
                        {log.courseId ? (
                          <Link
                            to={`/courses/${log.courseId}`}
                            title={`Khóa học: ${log.courseName}`}
                            className="text-[#00D2FF] hover:underline font-extrabold mr-1 bg-[#00D2FF]/10 px-1.5 py-0.5 rounded text-[9px]"
                          >
                            {log.courseAbbr || "KH"}
                          </Link>
                        ) : (
                          <span className="text-slate-500 font-extrabold mr-1 bg-slate-800 px-1.5 py-0.5 rounded text-[9px]">
                            ÔN
                          </span>
                        )}
                        {log.courseId && log.lessonId ? (
                          <Link
                            to={`/courses/${log.courseId}/lessons/${log.lessonId}`}
                            title={`Bài học: ${log.lessonName}`}
                            className="text-[#6C5CE7] hover:underline font-semibold break-all"
                          >
                            {log.lessonName}
                          </Link>
                        ) : log.courseId ? (
                          <Link
                            to={`/courses/${log.courseId}`}
                            title={`Khóa học: ${log.courseName}`}
                            className="text-slate-300 hover:text-[#00D2FF] hover:underline font-semibold break-all"
                          >
                            {log.title}
                          </Link>
                        ) : (
                          <span className="text-slate-300 font-semibold">
                            {log.title}
                          </span>
                        )}
                      </div>
                      <div className="text-[9px] text-slate-500 mt-1 flex items-center justify-between">
                        <span className="truncate max-w-[130px] sm:max-w-none text-slate-400">
                          {log.title} {log.result ? `(${log.result})` : ""}
                        </span>
                        <span className="shrink-0 text-slate-500 font-mono">
                          {date.toLocaleDateString("vi-VN", {
                            month: "numeric",
                            day: "numeric",
                          })}{" "}
                          {date.toLocaleTimeString("vi-VN", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Card 3: Visual Goals Card */}
        <MucTieuCaNhanCard user={(localUser || user)!} isReadOnly={!!targetUid} />
      </div>

      {/* Chart Panel: Learning Momentum Visualization with Custom Gradients */}
      <div className="relative z-10 bg-slate-950/40 backdrop-blur-xl rounded-[2rem] p-6 md:p-8 border border-slate-800/80 hover:border-[#6C5CE7]/30 transition duration-300 shadow-xl overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00D2FF]/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <TrendingUp size={18} className="text-[#00D2FF]" />
              <h3 className="text-lg font-black text-slate-100 uppercase tracking-tight">
                Vòng Quay Chu Kỳ Học Tập • Momentum 📈
              </h3>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Hệ thống AI ghi nhận tiến độ giải đề, spelling test và tích luỹ điểm số khoa học
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-wider font-extrabold">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#6C5CE7]/10 border border-[#6C5CE7]/20 text-[#a29bfe]">
              <span className="w-2 h-2 rounded bg-[#6C5CE7] inline-block"></span>
              <span>Điểm thu hoạch</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#00D2FF]/10 border border-[#00D2FF]/20 text-[#00D2FF]">
              <span className="w-2.5 h-0.5 bg-[#00D2FF] inline-block relative -top-0.5"></span>
              <span>Tổng tích luỹ</span>
            </div>
          </div>
        </div>

        <div className="h-[280px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={getDailyChartData()}
              margin={{ top: 15, right: -10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="neonCyanGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00D2FF" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#00D2FF" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="purpleBarGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#818cf8"/>
                  <stop offset="100%" stopColor="#6C5CE7" stopOpacity={0.4}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" strokeOpacity={0.4} />
              <XAxis 
                dataKey="date" 
                stroke="#64748b" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
              />
              <YAxis 
                yAxisId="left"
                orientation="left"
                stroke="#818cf8" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                allowDecimals={false}
              />
              <YAxis 
                yAxisId="right"
                orientation="right"
                stroke="#00D2FF" 
                fontSize={10} 
                tickLine={false} 
                axisLine={false}
                allowDecimals={false}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: "#0d131f",
                  borderRadius: "14px",
                  border: "1px solid #1e293b",
                  color: "#fff",
                  fontSize: "11px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
                }}
                itemStyle={{ color: "#00D2FF", fontWeight: "bold" }}
              />
              <Bar 
                yAxisId="left"
                dataKey="Điểm nhận" 
                barSize={24} 
                fill="url(#purpleBarGlow)" 
                radius={[5, 5, 0, 0]} 
              />
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="Tổng tích luỹ" 
                stroke="#00D2FF" 
                strokeWidth={3} 
                dot={{ r: 4, fill: "#00D2FF", stroke: "#00D2FF", strokeWidth: 0 }} 
                activeDot={{ r: 6, fill: "#ffffff", stroke: "#00D2FF", strokeWidth: 3 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {isHistoryOpen && (
        <NhatKyHocTap user={(localUser || user)!} onClose={() => setIsHistoryOpen(false)} />
      )}
    </div>
  );
}
