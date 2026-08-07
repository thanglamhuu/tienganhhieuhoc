import { motion } from "motion/react";
import { Sparkles, Trophy, Award } from "lucide-react";
import confetti from "canvas-confetti";

interface CongratulationBannerProps {
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  message?: string;
}

export function triggerHighResultConfetti(scorePercent: number) {
  if (scorePercent >= 80) {
    confetti({
      particleCount: scorePercent >= 100 ? 120 : 80,
      spread: scorePercent >= 100 ? 90 : 70,
      origin: { y: 0.6 },
    });
  }
}

export function CongratulationBanner({
  scorePercent,
  correctCount,
  totalCount,
  message,
}: CongratulationBannerProps) {
  if (scorePercent < 80) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 350, damping: 22 }}
      className="my-3 p-3.5 md:p-4 rounded-xl bg-gradient-to-r from-emerald-900/90 via-teal-900/80 to-emerald-950/90 border border-emerald-400/50 shadow-xl shadow-emerald-900/20 text-emerald-100 flex items-center justify-between gap-3 overflow-hidden relative"
    >
      {/* Background ambient radial glow */}
      <div className="absolute -right-8 -bottom-8 w-28 h-28 bg-emerald-400/20 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-center gap-3.5 z-10">
        <motion.div
          animate={{ rotate: [0, -12, 12, -12, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 2.5 }}
          className="p-2.5 rounded-xl bg-emerald-500/20 border border-emerald-400/40 text-amber-300 flex-shrink-0 shadow-sm"
        >
          {scorePercent >= 100 ? (
            <Trophy className="w-6 h-6 text-amber-300 drop-shadow" />
          ) : (
            <Award className="w-6 h-6 text-emerald-300 drop-shadow" />
          )}
        </motion.div>

        <div>
          <div className="flex items-center gap-1.5 font-bold text-emerald-300 text-sm md:text-base">
            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
            {scorePercent >= 100 ? "Xuất Sắc! Điểm Tuyệt Đối!" : "Chúc Mừng! Hoàn Thành Xuất Sắc!"}
          </div>
          <p className="text-xs md:text-sm text-emerald-100/90 font-medium mt-0.5">
            {message || `Bạn đã đạt ${scorePercent}% (${correctCount}/${totalCount} câu chính xác)!`}
          </p>
        </div>
      </div>

      <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/30 border border-emerald-400/50 text-amber-300 text-xs md:text-sm font-extrabold flex-shrink-0 shadow-inner z-10">
        {scorePercent}%
      </div>
    </motion.div>
  );
}
