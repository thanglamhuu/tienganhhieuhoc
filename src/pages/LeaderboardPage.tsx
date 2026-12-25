import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  collection,
  query,
  orderBy,
  limit,
  getDocs,
  doc,
  setDoc,
  getDoc,
} from "firebase/firestore";
import { db } from "../firebase";
import { motion } from "motion/react";
import {
  Trophy,
  Medal,
  Award,
  Search,
  Sparkles,
  ArrowUp,
  Flame,
  Clock,
  UserCheck,
  LayoutGrid,
} from "lucide-react";
import { isTeacherRole } from "../utils/roles";

interface LeaderboardUser {
  uid: string;
  displayName: string;
  photoURL: string | null;
  score: number;
  lastActiveAt?: string;
}

export default function LeaderboardPage({ user, onRequireAuth }: { user: any; onRequireAuth?: () => void }) {
  const [rankings, setRankings] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isSyncing, setIsSyncing] = useState(false);
  const [sortByActivity, setSortByActivity] = useState(false);

  const formatLastActive = (dateStr?: string) => {
    if (!dateStr) return "Chưa có hoạt động";
    try {
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return "Chưa có hoạt động";
      const now = new Date();
      const diffMs = now.getTime() - d.getTime();
      if (diffMs < 0) {
        return d.toLocaleString("vi-VN", {
          hour: "2-digit",
          minute: "2-digit",
          day: "2-digit",
          month: "2-digit",
          year: "numeric",
        });
      }

      const diffMins = Math.floor(diffMs / (1000 * 60));
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

      if (diffMins < 1) return "Vừa xong";
      if (diffMins < 60) return `${diffMins} phút trước`;
      if (diffHours < 24) return `${diffHours} giờ trước`;
      if (diffDays < 7) return `${diffDays} ngày trước`;

      return d.toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  // Sync the current user to the leaderboard if not already present or needs update
  const syncCurrentUser = async () => {
    if (!user?.uid) return;
    try {
      setIsSyncing(true);
      const userRef = doc(db, "users", user.uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const userData = userSnap.data();
        const score = userData.score || 0;

        const leaderboardRef = doc(db, "leaderboard", user.uid);
        await setDoc(
          leaderboardRef,
          {
            uid: user.uid,
            displayName: userData.displayName || "Học viên ẩn danh",
            photoURL: userData.photoURL || null,
            score: score,
            lastActiveAt: new Date().toISOString(),
          },
          { merge: true },
        );
      }
    } catch (err) {
      console.error("Lỗi khi đồng bộ tài khoản lên bảng xếp hạng:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  const fetchRankings = async () => {
    if (!user) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const leaderboardCol = collection(db, "leaderboard");
      const q = query(leaderboardCol, orderBy("score", "desc"), limit(100));
      const querySnapshot = await getDocs(q);

      const items: LeaderboardUser[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        items.push({
          uid: doc.id,
          displayName: data.displayName || "Học viên ẩn danh",
          photoURL: data.photoURL || null,
          score: Number(data.score || 0),
          lastActiveAt: data.lastActiveAt,
        });
      });

      // If leaderboard is empty or the user is not inside, trigger the sync and re-fetch once
      const isUserInList = items.some((item) => item.uid === user?.uid);
      if (user?.uid && (!isUserInList || items.length === 0)) {
        await syncCurrentUser();
        // re-fetch
        const secondSnapshot = await getDocs(q);
        const refetchedItems: LeaderboardUser[] = [];
        secondSnapshot.forEach((doc) => {
          const data = doc.data();
          refetchedItems.push({
            uid: doc.id,
            displayName: data.displayName || "Học viên ẩn danh",
            photoURL: data.photoURL || null,
            score: Number(data.score || 0),
            lastActiveAt: data.lastActiveAt,
          });
        });
        setRankings(refetchedItems);
      } else {
        setRankings(items);
      }
    } catch (err) {
      console.error("Lỗi tải bảng vinh danh:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRankings();
  }, [user?.uid]);

  const filteredRankings = rankings.filter((player) =>
    player.displayName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const sortedRankings = [...filteredRankings].sort((a, b) => {
    if (sortByActivity) {
      const timeA = a.lastActiveAt ? new Date(a.lastActiveAt).getTime() : 0;
      const timeB = b.lastActiveAt ? new Date(b.lastActiveAt).getTime() : 0;
      if (timeB !== timeA) {
        return timeB - timeA;
      }
    }
    return b.score - a.score;
  });

  // Split into Top 3 and Others
  const top3 = sortedRankings.slice(0, 3);
  const others = sortedRankings.slice(3);

  // Sort order of podium display: [2nd, 1st, 3rd]
  const podiumOrder = [];
  if (top3[1]) podiumOrder.push({ ...top3[1], originalRank: 2 });
  if (top3[0]) podiumOrder.push({ ...top3[0], originalRank: 1 });
  if (top3[2]) podiumOrder.push({ ...top3[2], originalRank: 3 });

  const getRankBadgeAndColors = (rank: number) => {
    switch (rank) {
      case 1:
        return {
          icon: <Trophy className="w-8 h-8 text-amber-400 fill-amber-400/20 filter drop-shadow-[0_0_10px_rgba(245,158,11,0.5)]" />,
          podiumBg:
            "bg-slate-950/60 backdrop-blur-xl border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.1)]",
          ringColor: "border-amber-400",
          glowColor: "shadow-amber-500/20",
          textColor: "text-amber-400",
        };
      case 2:
        return {
          icon: <Medal className="w-7 h-7 text-[#00D2FF] fill-[#00D2FF]/10 filter drop-shadow-[0_0_8px_rgba(0,210,255,0.4)]" />,
          podiumBg:
            "bg-slate-950/60 backdrop-blur-xl border-[#00D2FF]/35 shadow-[0_0_15px_rgba(0,210,255,0.08)]",
          ringColor: "border-[#00D2FF]",
          glowColor: "shadow-cyan-500/20",
          textColor: "text-slate-200",
        };
      case 3:
        return {
          icon: <Award className="w-7 h-7 text-[#6C5CE7] fill-[#6C5CE7]/10 filter drop-shadow-[0_0_8px_rgba(108,92,231,0.4)]" />,
          podiumBg:
            "bg-slate-950/60 backdrop-blur-xl border-[#6C5CE7]/35 shadow-[0_0_15px_rgba(108,92,231,0.08)]",
          ringColor: "border-[#6C5CE7]",
          glowColor: "shadow-indigo-500/20",
          textColor: "text-slate-300",
        };
      default:
        return {
          icon: null,
          podiumBg: "bg-slate-900/60 border-slate-800",
          ringColor: "border-slate-800",
          glowColor: "shadow-none",
          textColor: "text-slate-400",
        };
    }
  };

  return (
    <div className="bg-[#080B11] text-slate-100 min-h-screen rounded-[2.5rem] p-5 sm:p-8 relative overflow-hidden border border-slate-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] select-none font-sans max-w-4xl mx-auto w-full">
      {/* Ambient background glows and tech grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />
      <div className="absolute top-[-10%] left-[-5%] w-[380px] h-[380px] bg-[#6C5CE7]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[450px] h-[450px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 space-y-8">
        {/* Decorative intro section */}
        <div className="text-center pb-6 border-b border-slate-800/60">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-[#6C5CE7]/15 to-[#00D2FF]/15 border border-[#6C5CE7]/30 rounded-full text-[10px] font-bold text-[#00D2FF] uppercase tracking-widest animate-pulse mb-3"
          >
            <Sparkles className="w-3 h-3 text-[#00D2FF]" /> BẢNG XẾP HẠNG HỌC VIÊN CO-ACTIVE
          </motion.div>

          <h1 className="text-3xl sm:text-4xl font-black bg-gradient-to-br from-white via-slate-200 to-[#00D2FF] bg-clip-text text-transparent tracking-tight mb-2">
            Bảng Vinh Danh
          </h1>
          <p className="text-slate-400 max-w-md mx-auto text-xs sm:text-sm leading-relaxed">
            Tôn vinh những đấu sĩ bền bỉ vượt qua giới hạn bản thân, tích cực huấn luyện trí tuệ và bứt phá chỉ số điểm số mỗi ngày!
          </p>
        </div>

        {/* Control bar */}
        <div className="flex flex-col sm:flex-row gap-3 justify-between items-stretch sm:items-center bg-slate-950/40 backdrop-blur-xl p-4 rounded-2xl border border-slate-800/80 hover:border-[#6C5CE7]/30 transition duration-300">
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-72">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-4 w-4 text-slate-500" />
              </span>
              <input
                type="text"
                className="w-full pl-9 pr-4 py-2 border border-slate-800 rounded-xl text-xs bg-slate-900/60 text-white placeholder-slate-500 focus:outline-none focus:border-[#00D2FF] focus:bg-slate-900 transition-all shadow-inner"
                placeholder="Tìm kiếm họ tên học viên..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {isTeacherRole(user?.role) && (
              <button
                onClick={() => setSortByActivity((prev) => !prev)}
                className={`w-full sm:w-auto px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all border cursor-pointer shrink-0 ${
                  sortByActivity
                    ? "bg-gradient-to-r from-[#6C5CE7] to-[#00D2FF] text-slate-950 font-bold border-[#00D2FF] shadow-[0_0_15px_rgba(0,210,255,0.3)]"
                    : "bg-slate-900/80 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white hover:border-slate-700"
                }`}
                title="Sắp xếp danh sách theo Hoạt động gần nhất"
              >
                <Clock className={`w-3.5 h-3.5 ${sortByActivity ? "text-slate-950" : "text-[#00D2FF]"}`} />
                <span>Sắp xếp theo Hoạt động</span>
                {sortByActivity && (
                  <span className="text-[10px] bg-slate-950/20 text-slate-950 px-1.5 py-0.5 rounded-md font-extrabold uppercase">
                    Mới nhất
                  </span>
                )}
              </button>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 text-xs text-slate-400 font-mono pt-1 sm:pt-0">
            <Clock className="w-4 h-4 text-[#00D2FF]" />
            <span>Tự cập nhật realtime</span>
            {isSyncing && (
              <span className="inline-block animate-spin rounded-full h-3 w-3 border-t-2 border-[#00D2FF] border-solid ml-2" />
            )}
          </div>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="animate-spin rounded-full h-10 w-10 border-t-4 border-[#00D2FF] border-solid mb-4" />
            <p className="text-slate-400 text-sm">
              Đang tải bảng danh sách học viên...
            </p>
          </div>
        ) : !user ? (
          <div className="bg-slate-950/40 backdrop-blur-xl rounded-[2rem] border border-slate-800/80 p-8 sm:p-12 text-center shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden max-w-lg mx-auto">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#6C5CE7]/10 rounded-full blur-[60px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#00D2FF]/5 rounded-full blur-[60px] pointer-events-none" />
            
            <div className="w-16 h-16 bg-gradient-to-br from-[#6C5CE7] to-[#00D2FF] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-[0_0_25px_rgba(108,92,231,0.3)]">
              <Trophy size={32} className="text-slate-950 animate-bounce" />
            </div>
            
            <h2 className="text-xl sm:text-2xl font-black text-slate-100 mb-3 tracking-tight leading-tight">
              Khu Vực "VIP" Của Các Chiến Thần! 👑
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mb-6 leading-relaxed">
              Ối xời! Bảng vàng vinh danh của các "cao thủ võ lâm" xịn xò thế này mà cậu định lướt qua xem chùa sao? 😉 Đăng nhập ngay để ghi danh bảng vàng và so tài sòng phẳng nào!
            </p>
            
            <div className="bg-slate-900/40 border border-slate-800/60 rounded-xl p-4 mb-6 text-left space-y-3">
              <div className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-mono text-xs mt-0.5">✔</span>
                <p className="text-slate-300 text-xs">
                  <strong className="text-[#00D2FF]">Ghi danh bảng vàng:</strong> Nhận ngay hào quang lấp lánh để 500 anh em học viên cùng trầm trồ chiêm ngưỡng.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="text-emerald-400 font-mono text-xs mt-0.5">✔</span>
                <p className="text-slate-300 text-xs">
                  <strong className="text-[#00D2FF]">Cạnh tranh sòng phẳng:</strong> Xem ai mới thực sự là "ông hoàng từ vựng", "chúa tể ngữ pháp" tại hệ thống!
                </p>
              </div>
            </div>
            
            <button
              onClick={onRequireAuth}
              className="w-full py-3 px-6 bg-gradient-to-r from-[#6C5CE7] to-[#00D2FF] text-slate-950 font-black rounded-xl uppercase tracking-wider text-xs shadow-[0_0_20px_rgba(0,210,255,0.3)] hover:brightness-110 active:scale-95 transition-all"
            >
              Đăng nhập ngay để học miễn phí 🚀
            </button>
          </div>
        ) : filteredRankings.length === 0 ? (
          <div className="bg-slate-950/40 backdrop-blur-xl rounded-[2rem] border border-slate-800/80 p-12 text-center shadow-sm">
            <Trophy className="w-16 h-16 text-slate-700 mx-auto mb-4 filter drop-shadow-[0_0_10px_rgba(108,92,231,0.1)]" />
            <h2 className="text-xl font-bold text-slate-200 mb-1">
              Không tìm thấy dữ liệu phù hợp
            </h2>
            <p className="text-slate-400 text-sm max-w-sm mx-auto">
              Chưa có học viên nào đạt điểm hoặc từ khóa tìm kiếm của bạn không khớp.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Top 3 Podium Displays (only if search term or sortByActivity doesn't override layout) */}
            {podiumOrder.length > 0 && !searchTerm && !sortByActivity && (
              <div className="grid grid-cols-3 gap-3 md:gap-6 items-end pt-10 pb-6">
                {podiumOrder.map((player) => {
                  const style = getRankBadgeAndColors(player.originalRank);
                  const isCurrentUser = player.uid === user?.uid;

                  return (
                    <motion.div
                      key={player.uid}
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{
                        duration: 0.6,
                        type: "spring",
                        stiffness: 100,
                        delay:
                          player.originalRank === 1
                            ? 0
                            : player.originalRank === 2
                              ? 0.2
                              : 0.4,
                      }}
                      className={`flex flex-col items-center rounded-2xl border shadow-sm ${style.podiumBg} ${
                        player.originalRank === 1 ? "pb-8 pt-10" : "py-6"
                      } relative ${
                        isCurrentUser
                          ? "ring-2 ring-[#00D2FF]/75 shadow-[0_0_20px_rgba(0,210,255,0.15)]"
                          : "hover:border-slate-700 transition duration-300"
                      }`}
                    >
                      {/* Badge badge overlay */}
                      <div className="absolute -top-6 flex items-center justify-center">
                        <div className="bg-slate-900 border border-slate-800 rounded-full p-2.5 shadow-lg">
                          {style.icon}
                        </div>
                      </div>

                      {/* Avatar structure */}
                      <div className="relative group mb-3">
                        {isCurrentUser && (
                          <div className="absolute -top-1 -right-1 bg-[#00D2FF] text-slate-950 p-0.5 rounded-full z-15 shadow-md">
                            <UserCheck className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        )}

                        {player.photoURL ? (
                          <img
                            src={player.photoURL}
                            alt={player.displayName}
                            referrerPolicy="no-referrer"
                            className={`rounded-full object-cover border-2 bg-slate-900 ${style.ringColor} ${
                              player.originalRank === 1
                                ? "w-18 h-18 sm:w-22 sm:h-22"
                                : "w-14 h-14 sm:w-16 sm:h-16"
                            }`}
                          />
                        ) : (
                          <div
                            className={`rounded-full flex items-center justify-center font-bold text-white bg-gradient-to-br from-[#6C5CE7] to-[#00D2FF] border-2 ${
                              style.ringColor
                            } ${
                              player.originalRank === 1
                                ? "w-18 h-18 sm:w-22 sm:h-22 text-2xl sm:text-3xl"
                                : "w-14 h-14 sm:w-16 sm:h-16 text-xl sm:text-2xl"
                            }`}
                          >
                            {player.displayName.charAt(0).toUpperCase()}
                          </div>
                        )}

                        {/* Rank tag */}
                        <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-black text-slate-100 bg-slate-900 border border-slate-800 shadow-md">
                          #{player.originalRank}
                        </span>
                      </div>

                      {/* Profile metrics */}
                      <div className="text-center px-2 w-full mt-2">
                        <h3
                          className={`font-semibold text-sm sm:text-base truncate block max-w-full ${style.textColor}`}
                        >
                          {player.displayName}
                        </h3>
                        {isCurrentUser && (
                          <span className="text-[10px] font-black uppercase text-[#00D2FF] bg-[#00D2FF]/10 border border-[#00D2FF]/20 px-2 py-0.5 rounded-full mt-1 inline-block">
                            Tôi
                          </span>
                        )}

                        {/* Score metric */}
                        <div className="flex items-center justify-center gap-1 mt-2.5 bg-slate-900/60 border border-slate-800/60 px-2.5 py-1 rounded-xl w-fit mx-auto shadow-sm">
                          <Flame className="w-4 h-4 text-orange-500 fill-orange-500/20" />
                          <span className="font-mono font-black text-slate-150 text-sm sm:text-base">
                            {player.score.toLocaleString()}
                          </span>
                          <span className="text-[9px] text-slate-500 font-extrabold uppercase ml-0.5">
                            XP
                          </span>
                        </div>

                        {isTeacherRole(user?.role) && !isCurrentUser && (
                          <div className="mt-3">
                            <Link
                              to={`/dashboard/${player.uid}`}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg text-xs font-semibold transition border border-slate-700 hover:border-slate-600"
                            >
                              <LayoutGrid className="w-3.5 h-3.5" /> Dashboard
                            </Link>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}

            {/* Table List Layout for the rest */}
            <div className="bg-slate-950/40 backdrop-blur-xl rounded-[2rem] border border-slate-800/80 overflow-hidden shadow-xl">
              <div className="px-6 py-4 bg-slate-950/60 border-b border-slate-800/60 flex justify-between items-center">
                <span className="font-black text-xs uppercase tracking-wider text-slate-400">
                  {sortByActivity ? "Xếp theo Hoạt động gần nhất" : "Lộ trình thăng tiến"}
                </span>
                <span className="font-black text-xs uppercase tracking-wider text-slate-400">
                  Tổng tích luỹ
                </span>
              </div>

              <div className="divide-y divide-slate-850">
                {(searchTerm || sortByActivity ? sortedRankings : others).map((player, idx) => {
                  const rankIndex = searchTerm || sortByActivity ? idx + 1 : idx + 4;
                  const isCurrentUser = player.uid === user?.uid;

                  return (
                    <motion.div
                      initial={{ x: -25, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{
                        duration: 0.3,
                        delay: Math.min(idx * 0.04, 0.4),
                      }}
                      key={player.uid}
                      className={`px-4 sm:px-6 py-4 flex items-center justify-between border-b border-slate-800/40 hover:bg-slate-900/40 transition duration-150 ${
                        isCurrentUser
                          ? "bg-[#00D2FF]/5 border-y border-[#00D2FF]/15"
                          : ""
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0 pr-4">
                        {/* Rank Index element */}
                        <div className="text-center w-8 shrink-0 flex items-center justify-center">
                          {rankIndex <= 3 ? (
                            <span
                              className={`rounded-lg w-6 h-6 flex items-center justify-center text-xs font-black text-white ${
                                rankIndex === 1
                                  ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.4)]"
                                  : rankIndex === 2
                                    ? "bg-[#00D2FF] text-slate-950 shadow-[0_0_8px_rgba(0,210,255,0.4)]"
                                    : "bg-[#6C5CE7] shadow-[0_0_8px_rgba(108,92,231,0.4)]"
                              }`}
                            >
                              {rankIndex}
                            </span>
                          ) : (
                            <span className="text-slate-500 font-mono font-black text-sm">
                              {rankIndex}
                            </span>
                          )}
                        </div>

                        {/* Avatar element */}
                        {player.photoURL ? (
                          <img
                            src={player.photoURL}
                            alt={player.displayName}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 rounded-xl object-cover shrink-0 border border-slate-800 bg-slate-900"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6C5CE7] to-[#00D2FF] text-white flex items-center justify-center font-black text-sm shrink-0 border border-slate-800">
                            {player.displayName.charAt(0).toUpperCase()}
                          </div>
                        )}

                        {/* Info details */}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <p
                              className={`text-sm font-semibold truncate ${
                                isCurrentUser
                                  ? "text-[#00D2FF]"
                                  : "text-slate-200"
                              }`}
                            >
                              {player.displayName}
                            </p>
                            {isCurrentUser && (
                              <span className="px-1.5 py-0.5 bg-[#00D2FF]/10 text-[#00D2FF] border border-[#00D2FF]/20 font-black rounded text-[9px] uppercase tracking-wider shrink-0">
                                Tôi
                              </span>
                            )}
                            {rankIndex <= 10 && (
                              <span className="hidden sm:inline-block px-1.5 py-0.5 bg-[#6C5CE7]/15 text-[#a29bfe] border border-[#6C5CE7]/20 text-[9px] font-black rounded uppercase">
                                TOP 10
                              </span>
                            )}
                          </div>
                          {player.lastActiveAt ? (
                            <p
                              className="text-slate-400 text-[10px] flex items-center gap-1 mt-1 font-mono"
                              title={new Date(player.lastActiveAt).toLocaleString("vi-VN")}
                            >
                              <Clock className="w-3 h-3 text-[#00D2FF]" /> Hoạt động:{" "}
                              <span className="text-slate-300 font-medium">
                                {formatLastActive(player.lastActiveAt)}
                              </span>
                            </p>
                          ) : (
                            <p className="text-slate-500 text-[10px] flex items-center gap-1 mt-1 font-mono">
                              <Clock className="w-3 h-3 text-slate-600" /> Chưa có hoạt động
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Score detail & Actions */}
                      <div className="flex items-center gap-3 shrink-0">
                        {isTeacherRole(user?.role) && !isCurrentUser && (
                          <Link
                            to={`/dashboard/${player.uid}`}
                            className="hidden sm:flex items-center justify-center p-2 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition border border-slate-700/50 hover:border-slate-600 tooltip-trigger relative group"
                          >
                            <LayoutGrid className="w-4 h-4" />
                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-800 text-xs text-white rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap pointer-events-none">
                              Xem Dashboard
                            </div>
                          </Link>
                        )}
                        <div className="flex items-center gap-1.5 bg-slate-900/60 border border-slate-800/60 px-3 py-1.5 rounded-xl">
                          <Flame className="w-4 h-4 text-orange-500 fill-orange-500/10 shrink-0" />
                          <span className="font-mono font-black text-slate-200 text-sm sm:text-base">
                            {player.score.toLocaleString()}
                          </span>
                          <span className="text-[10px] text-slate-500 font-bold uppercase">
                            XP
                          </span>
                        </div>
                        {rankIndex === 1 && (
                          <ArrowUp className="w-4 h-4 text-[#00D2FF] hidden sm:block animate-bounce" />
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

