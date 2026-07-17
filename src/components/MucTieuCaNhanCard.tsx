import { useState, useEffect } from "react";
import {
  Target,
  BookOpen,
  Award,
  Flame,
  Clock,
  Compass,
  Star,
  GraduationCap,
  Plus,
  Trash2,
  Pencil,
  PlusCircle,
  Sparkles
} from "lucide-react";
import { collection, getDocs, doc, setDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile, UserGoal } from "../types";
import { motion, AnimatePresence } from "motion/react";

// Register icons available for selection
export const GOAL_ICONS = {
  Target,
  BookOpen,
  Award,
  Flame,
  Clock,
  Compass,
  Star,
  GraduationCap,
} as const;

type IconKey = keyof typeof GOAL_ICONS;

interface MucTieuCaNhanCardProps {
  user: UserProfile;
  isReadOnly?: boolean;
}

export default function MucTieuCaNhanCard({ user, isReadOnly = false }: MucTieuCaNhanCardProps) {
  const [goals, setGoals] = useState<UserGoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  // Form states
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [selectedIcon, setSelectedIcon] = useState<IconKey>("Target");

  // Fetch user goals on load and user change
  useEffect(() => {
    const fetchGoals = async () => {
      if (!user?.uid) return;
      try {
        const snap = await getDocs(collection(db, `users/${user.uid}/goals`));
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }) as UserGoal);
        setGoals(list);
      } catch (err) {
        console.error("Lỗi khi tải mục tiêu:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGoals();
  }, [user]);

  // Helper remaining days calculator
  const getRemainingDays = (dueDateStr: string) => {
    // Treat target day as local date time boundary
    const parts = dueDateStr.split("-");
    if (parts.length !== 3) return 0;
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);

    const targetDate = new Date(year, month, day);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const diffTime = targetDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // Helper to format remaining days
  const formatRemainingDays = (days: number) => {
    if (days > 0) return `Còn ${days} ngày`;
    if (days === 0) return `Hôm nay`;
    return `Quá hạn ${Math.abs(days)} ngày`;
  };

  // Sort goals by remaining days ascending (fewest days left first)
  const sortedGoals = [...goals].sort((a, b) => {
    const daysA = getRemainingDays(a.dueDate);
    const daysB = getRemainingDays(b.dueDate);
    return daysA - daysB;
  });

  const handleOpenAdd = () => {
    if (goals.length >= 5) return;
    setEditId(null);
    setTitle("");
    // Default deadline: 7 days from now
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 7);
    const yyyy = futureDate.getFullYear();
    const mm = String(futureDate.getMonth() + 1).padStart(2, "0");
    const dd = String(futureDate.getDate()).padStart(2, "0");
    setDueDate(`${yyyy}-${mm}-${dd}`);
    setSelectedIcon("Target");
    setIsEditing(true);
  };

  const handleOpenEdit = (goal: UserGoal) => {
    setEditId(goal.id);
    setTitle(goal.title);
    setDueDate(goal.dueDate);
    setSelectedIcon((goal.iconName as IconKey) in GOAL_ICONS ? (goal.iconName as IconKey) : "Target");
    setIsEditing(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid || !title.trim() || !dueDate) return;

    const id = editId || `goal_${Date.now()}`;
    const newGoal: UserGoal = {
      id,
      title: title.trim(),
      iconName: selectedIcon,
      dueDate,
      createdAt: editId ? (goals.find(g => g.id === editId)?.createdAt || new Date().toISOString()) : new Date().toISOString(),
    };

    try {
      await setDoc(doc(db, `users/${user.uid}/goals`, id), newGoal);
      
      // Update local state
      if (editId) {
        setGoals(goals.map((g) => (g.id === editId ? newGoal : g)));
      } else {
        setGoals([...goals, newGoal]);
      }
      setIsEditing(false);
      setEditId(null);
    } catch (err) {
      console.error("Lỗi khi lưu mục tiêu:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!user?.uid) return;
    try {
      await deleteDoc(doc(db, `users/${user.uid}/goals`, id));
      setGoals(goals.filter((g) => g.id !== id));
    } catch (err) {
      console.error("Lỗi khi xóa mục tiêu:", err);
    }
  };

  if (loading) {
    return (
      <div className="bg-[#080B11]/50 backdrop-blur-xl rounded-3xl p-5 border border-slate-800 flex flex-col justify-center items-center h-full lg:aspect-square w-full min-h-0 min-h-[300px]">
        <Clock className="w-8 h-8 text-[#00D2FF] animate-spin mb-2" />
        <p className="text-xs text-slate-500 font-medium font-mono">Đang nạp mục tiêu...</p>
      </div>
    );
  }

  return (
    <div className="rounded-3xl p-6 bg-slate-950/40 backdrop-blur-xl border border-slate-800/80 hover:border-[#6C5CE7]/40 shadow-lg flex flex-col justify-between lg:aspect-square w-full min-h-0 relative select-none overflow-hidden group/goal transition duration-300">
      
      {/* Decorative cybernetic cyan purple line */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#00D2FF] via-[#6C5CE7] to-[#00D2FF]" />

      {/* Header View */}
      <div className="flex items-center justify-between gap-1.5 shrink-0 pb-3 border-b border-slate-800/60 z-10 relative">
        <div className="flex items-center gap-2 text-slate-400 font-bold text-xs sm:text-sm">
          <Target size={18} className="text-[#00D2FF] filter drop-shadow-[0_0_6px_rgba(0,210,255,0.3)]" />
          <span>Mục tiêu tuần</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[10px] bg-[#6C5CE7]/15 text-[#a29bfe] px-2.5 py-0.5 rounded-full font-bold border border-[#6C5CE7]/20">
            {goals.length}/5
          </span>
        </div>
      </div>

      {/* Dynamic Content Core */}
      <div className="flex-1 flex flex-col justify-center my-3 min-h-0 z-10 relative">
        <AnimatePresence mode="wait">
          {isEditing ? (
            // FORM EDIT/ADD STATE WITH DARK NEON THEMING
            <motion.form
              key="form"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onSubmit={handleSave}
              className="flex flex-col justify-between h-full w-full gap-2 text-left"
            >
              {/* Goal Title Input */}
              <div>
                <label className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1">
                  Mục tiêu cần bứt phá
                </label>
                <input
                  type="text"
                  maxLength={36}
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ví dụ: Học 20 từ vựng mỗi ngày..."
                  className="w-full text-xs bg-slate-900/60 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-[#00D2FF] focus:bg-slate-900 transition-all font-medium placeholder-slate-500 shadow-inner"
                />
              </div>

              {/* Goal Due Date */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1">
                    Hạn hoàn thành
                  </label>
                  <input
                    type="date"
                    required
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full text-[11px] bg-slate-900/60 border border-slate-800 rounded-xl px-2 py-2 text-white focus:outline-none focus:border-[#00D2FF] focus:bg-slate-900 transition-all font-medium"
                  />
                </div>

                {/* Selected Icon Display & Instructions */}
                <div>
                  <label className="block text-[9px] uppercase tracking-wider font-extrabold text-slate-400 mb-1">
                    Biểu tượng
                  </label>
                  <div className="flex items-center gap-1.5 bg-slate-900/40 border border-slate-800 rounded-xl px-2.5 py-2">
                    {(() => {
                      const Icon = GOAL_ICONS[selectedIcon];
                      return <Icon size={13} className="text-[#00D2FF]" />;
                    })()}
                    <span className="text-[10px] font-bold text-slate-300 truncate capitalize">
                      {selectedIcon}
                    </span>
                  </div>
                </div>
              </div>

              {/* Icon grid picker */}
              <div className="bg-slate-900/40 border border-slate-800/80 rounded-xl p-1.5">
                <div className="grid grid-cols-8 gap-1">
                  {(Object.keys(GOAL_ICONS) as IconKey[]).map((iconKey) => {
                    const Icon = GOAL_ICONS[iconKey];
                    const isSelected = selectedIcon === iconKey;
                    return (
                      <button
                        key={iconKey}
                        type="button"
                        onClick={() => setSelectedIcon(iconKey)}
                        className={`p-1.5 rounded-lg flex items-center justify-center transition-all ${
                          isSelected
                            ? "bg-gradient-to-br from-[#00D2FF] to-[#6C5CE7] text-white shadow-[0_0_10px_rgba(0,210,255,0.4)] scale-110"
                            : "text-slate-500 hover:bg-slate-800 hover:text-slate-300"
                        }`}
                        title={iconKey}
                      >
                        <Icon size={11} />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 text-[11px] font-bold text-slate-400 bg-slate-900 hover:bg-slate-850 py-2 rounded-xl border border-slate-800 transition duration-150 active:scale-95 text-center"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 text-[11px] font-bold text-white bg-gradient-to-r from-[#6C5CE7] to-[#00D2FF] hover:opacity-95 py-2 rounded-xl transition duration-150 active:scale-95 text-center shadow-[0_0_12px_rgba(108,92,231,0.25)]"
                >
                  Lưu
                </button>
              </div>
            </motion.form>
          ) : sortedGoals.length === 0 ? (
            // EMPTY GOALS DISPLAY WITH SENSATIONAL GEN Z REFINEMENT
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-center py-4 flex flex-col items-center justify-center h-full min-h-0"
            >
              <div className="w-12 h-12 bg-[#6C5CE7]/10 border border-[#6C5CE7]/30 text-[#00D2FF] rounded-2xl flex items-center justify-center mb-3 animate-bounce">
                <Sparkles size={24} className="filter drop-shadow-[0_0_5px_rgba(0,210,255,0.5)]" />
              </div>
              <p className="text-xs text-slate-200 font-extrabold px-3 leading-relaxed mb-1">
                Không Mục Tiêu Bản Thân?
              </p>
              <p className="text-[10px] text-slate-400 px-5 leading-snug mb-3.5">
                Thiết lập ngay tối đa 5 đích đến để Coach AI tối ưu hoá giáo điểm của riêng cậu!
              </p>
              {!isReadOnly && (
                <button
                  onClick={handleOpenAdd}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-950 bg-gradient-to-r from-[#00D2FF] to-[#6C5CE7] hover:opacity-95 px-4 py-2 rounded-xl active:scale-95 transition-all shadow-[0_5px_15px_-3px_rgba(108,92,231,0.4)]"
                >
                  <Plus size={12} /> Hack mục tiêu ngay
                </button>
              )}
            </motion.div>
          ) : (
            // LIST GOALS STATE - VISUAL PROGRESS RINGS (COUNTDOWN METERS SURROUNDING GOAL ICONS SPECIFICALLY)
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col justify-start h-full gap-2.5 py-1 w-full min-h-0 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-800"
            >
              {sortedGoals.map((goal) => {
                const Icon = GOAL_ICONS[goal.iconName as IconKey] || Target;
                const rDays = getRemainingDays(goal.dueDate);
                const isOverdue = rDays < 0;
                
                // Maximum standard sprint cycle to complete a goal
                const maxSprintDays = 14;
                const ratio = isOverdue 
                  ? 100 
                  : Math.max(0, Math.min(100, Math.round(((maxSprintDays - Math.max(0, rDays)) / maxSprintDays) * 100)));

                // Circle geometric math calculations for stroke-dasharray & offset
                const ringRadius = 14;
                const ringStrokeWidth = 2.5;
                const ringNormalizedRadius = ringRadius - ringStrokeWidth;
                const ringCircumference = ringNormalizedRadius * 2 * Math.PI;
                const strokeDashoffset = isOverdue ? 0 : ringCircumference - (ratio / 100) * ringCircumference;

                // Cyber color palettes depending on the urgent status of deadlines
                let textClass = "text-[#00D2FF]";
                let strokeColor = "stroke-[#00D2FF]";
                let badgeStyle = "bg-[#00D2FF]/10 text-[#00D2FF] border-[#00D2FF]/20";
                
                if (rDays === 0) {
                  textClass = "text-amber-400";
                  strokeColor = "stroke-amber-400";
                  badgeStyle = "bg-amber-400/10 text-amber-400 border-amber-400/20 animate-pulse";
                } else if (isOverdue) {
                  textClass = "text-rose-500 animate-pulse";
                  strokeColor = "stroke-rose-500";
                  badgeStyle = "bg-rose-500/10 text-rose-400 border-rose-500/20";
                } else if (rDays > 0 && rDays <= 3) {
                  textClass = "text-[#6C5CE7]";
                  strokeColor = "stroke-[#6C5CE7]";
                  badgeStyle = "bg-[#6C5CE7]/10 text-[#a29bfe] border-[#6C5CE7]/20";
                }

                return (
                  <div
                    key={goal.id}
                    className="flex items-center justify-between gap-2 p-2 bg-slate-900/40 border border-slate-800/60 rounded-2xl hover:border-slate-700/60 transition-all duration-200 group"
                  >
                    {/* Goal Info visual grid */}
                    <div className="flex items-center gap-2.5 min-w-0 flex-1">
                      
                      {/* GORGEOUS CYBERNETIC PROGRESS RING WRAPPING THE ICON */}
                      <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                        <svg className="absolute w-full h-full -rotate-90 transform" viewBox="0 0 28 28">
                          {/* Inner background track */}
                          <circle
                            cx="14"
                            cy="14"
                            r={ringNormalizedRadius}
                            className="stroke-slate-800"
                            strokeWidth={ringStrokeWidth}
                            fill="transparent"
                          />
                          {/* Colorful glowing progress ring track */}
                          <circle
                            cx="14"
                            cy="14"
                            r={ringNormalizedRadius}
                            className={`transition-all duration-1000 ${strokeColor}`}
                            strokeWidth={ringStrokeWidth}
                            strokeDasharray={`${ringCircumference} ${ringCircumference}`}
                            style={{ strokeDashoffset }}
                            strokeLinecap="round"
                            fill="transparent"
                          />
                        </svg>
                        <div className={`relative z-10 ${textClass}`}>
                          <Icon size={12} />
                        </div>
                      </div>

                      <div className="min-w-0 pr-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[11px] font-bold text-slate-200 truncate max-w-[105px] sm:max-w-[130px]" title={goal.title}>
                            {goal.title}
                          </span>
                          <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded-md border shrink-0 ${badgeStyle}`}>
                            {formatRemainingDays(rDays)}
                          </span>
                        </div>
                        <p className="text-[8px] text-slate-500 font-mono flex items-center gap-0.5 mt-0.5">
                          <Clock size={8} /> Hạn: {goal.dueDate}
                        </p>
                      </div>
                    </div>

                    {/* Goal control actions (appears on row hover) */}
                    {!isReadOnly && (
                      <div className="flex items-center gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleOpenEdit(goal)}
                          className="p-1 text-slate-500 hover:text-[#00D2FF] hover:bg-slate-800 rounded-lg active:scale-95 transition-all"
                          title="Sửa mục tiêu"
                        >
                          <Pencil size={11} />
                        </button>
                        <button
                          onClick={() => handleDelete(goal.id)}
                          className="p-1 text-slate-500 hover:text-rose-400 hover:bg-rose-950/20 rounded-lg active:scale-95 transition-all"
                          title="Xóa mục tiêu"
                        >
                          <Trash2 size={11} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Add goal when slots are available */}
              {!isReadOnly && goals.length < 5 && (
                <button
                  type="button"
                  onClick={handleOpenAdd}
                  className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 hover:text-[#00D2FF] bg-slate-900/20 border border-dashed border-slate-800 hover:border-[#00D2FF]/40 py-2 rounded-xl mt-1 hover:bg-[#00D2FF]/5 active:scale-98 transition duration-150"
                >
                  <PlusCircle size={12} className="text-slate-500 group-hover/goal:text-[#00D2FF]" /> Thêm mục tiêu ({5 - goals.length} chỗ trống)
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Persistent motivational footer phrase */}
      {!isEditing && goals.length > 0 && (
        <div className="pt-2.5 border-t border-slate-800/60 shrink-0 z-10 relative">
          <p className="text-[10px] text-slate-450 italic text-center font-medium">
            💎 Sẵn sàng vượt qua giới hạn của bản thân cậu ngày hôm nay!
          </p>
        </div>
      )}

    </div>
  );
}
