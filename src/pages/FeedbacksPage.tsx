import { useState, useEffect } from "react";
import { collection, onSnapshot, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";
import { MessageSquare, Phone, Clock, CheckCircle, AlertCircle, Trash2, Check, RefreshCw, ExternalLink, Filter } from "lucide-react";
import { isTeacherRole } from "../utils/roles";

interface FeedbackItem {
  id: string;
  phone: string;
  content: string;
  createdAt: string;
  status: "pending" | "processed";
  userId?: string;
  userName?: string;
  userEmail?: string;
}

export default function FeedbacksPage({ user }: { user: any }) {
  const [feedbacks, setFeedbacks] = useState<FeedbackItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "processed">("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!isTeacherRole(user?.role)) return;

    const unsubscribe = onSnapshot(
      collection(db, "feedbacks"),
      (snapshot) => {
        const list: FeedbackItem[] = [];
        snapshot.forEach((d) => {
          list.push({ id: d.id, ...d.data() } as FeedbackItem);
        });

        // Sort by newest first
        list.sort((a, b) => {
          const timeA = new Date(a.createdAt || 0).getTime();
          const timeB = new Date(b.createdAt || 0).getTime();
          return timeB - timeA;
        });

        setFeedbacks(list);
        setLoading(false);
      },
      (err) => {
        console.error("Error loading feedbacks:", err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const handleToggleStatus = async (item: FeedbackItem) => {
    try {
      const newStatus = item.status === "processed" ? "pending" : "processed";
      await updateDoc(doc(db, "feedbacks", item.id), {
        status: newStatus,
      });
    } catch (err) {
      console.error("Error updating status:", err);
      alert("Không thể cập nhật trạng thái!");
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa góp ý này không?")) return;
    try {
      await deleteDoc(doc(db, "feedbacks", id));
    } catch (err) {
      console.error("Error deleting feedback:", err);
      alert("Không thể xóa góp ý!");
    }
  };

  const formatTime = (isoString: string) => {
    if (!isoString) return "Không rõ thời gian";
    try {
      const date = new Date(isoString);
      return date.toLocaleString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });
    } catch {
      return isoString;
    }
  };

  const filteredFeedbacks = feedbacks.filter((item) => {
    if (filter === "pending" && item.status === "processed") return false;
    if (filter === "processed" && item.status !== "processed") return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      const matchPhone = item.phone?.toLowerCase().includes(q);
      const matchContent = item.content?.toLowerCase().includes(q);
      const matchName = item.userName?.toLowerCase().includes(q);
      return matchPhone || matchContent || matchName;
    }
    return true;
  });

  const pendingCount = feedbacks.filter((f) => f.status !== "processed").length;
  const processedCount = feedbacks.filter((f) => f.status === "processed").length;

  if (!isTeacherRole(user?.role)) {
    return (
      <div className="p-8 text-center text-slate-400">
        Bạn không có quyền truy cập trang này.
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-slate-950/40 backdrop-blur-xl p-6 rounded-3xl border border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
              Quản lý Góp ý & Phản hồi
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Danh sách ý kiến đóng góp, báo lỗi từ học viên
            </p>
          </div>
        </div>

        {/* Stats summary */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="flex-1 md:flex-none bg-slate-900/80 border border-slate-800 rounded-2xl px-4 py-2 text-center">
            <span className="text-[10px] text-slate-500 font-bold uppercase block">Tổng số</span>
            <span className="text-base font-black text-white">{feedbacks.length}</span>
          </div>
          <div className="flex-1 md:flex-none bg-amber-950/30 border border-amber-800/40 rounded-2xl px-4 py-2 text-center">
            <span className="text-[10px] text-amber-400 font-bold uppercase block">Chưa xử lý</span>
            <span className="text-base font-black text-amber-400">{pendingCount}</span>
          </div>
          <div className="flex-1 md:flex-none bg-emerald-950/30 border border-emerald-800/40 rounded-2xl px-4 py-2 text-center">
            <span className="text-[10px] text-emerald-400 font-bold uppercase block">Đã xử lý</span>
            <span className="text-base font-black text-emerald-400">{processedCount}</span>
          </div>
        </div>
      </div>

      {/* Control bar */}
      <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 bg-slate-950/40 backdrop-blur-xl p-4 rounded-2xl border border-slate-800/80">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <button
            onClick={() => setFilter("all")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              filter === "all"
                ? "bg-slate-800 text-white border border-slate-700 shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            <span>Tất cả ({feedbacks.length})</span>
          </button>
          <button
            onClick={() => setFilter("pending")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              filter === "pending"
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>Chưa xử lý ({pendingCount})</span>
          </button>
          <button
            onClick={() => setFilter("processed")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
              filter === "processed"
                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900"
            }`}
          >
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>Đã xử lý ({processedCount})</span>
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm theo SDT, nội dung, tên..."
            className="w-full bg-slate-900/80 border border-slate-800 focus:border-emerald-500 rounded-xl px-3.5 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none transition"
          />
        </div>
      </div>

      {/* Feedbacks List */}
      {loading ? (
        <div className="py-12 text-center text-slate-500 flex items-center justify-center gap-2">
          <RefreshCw className="w-5 h-5 animate-spin text-emerald-400" />
          <span>Đang tải danh sách góp ý...</span>
        </div>
      ) : filteredFeedbacks.length === 0 ? (
        <div className="bg-slate-950/40 border border-slate-800/80 rounded-3xl p-12 text-center text-slate-400 space-y-2">
          <MessageSquare className="w-10 h-10 mx-auto text-slate-600 mb-2" />
          <p className="font-semibold text-slate-300">Không tìm thấy góp ý nào</p>
          <p className="text-xs text-slate-500">Chưa có thông tin góp ý phù hợp với bộ lọc hiện tại.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredFeedbacks.map((item) => {
            const isProcessed = item.status === "processed";
            const cleanPhone = item.phone?.replace(/[^0-9]/g, "") || "";
            const zaloUrl = cleanPhone ? `http://zalo.me/${cleanPhone}` : "";

            return (
              <div
                key={item.id}
                className={`bg-slate-950/40 backdrop-blur-xl border rounded-3xl p-5 md:p-6 transition duration-200 ${
                  isProcessed
                    ? "border-slate-800/60 opacity-80 hover:opacity-100"
                    : "border-amber-500/30 hover:border-amber-500/60 bg-gradient-to-r from-amber-950/10 to-transparent shadow-lg shadow-amber-950/10"
                }`}
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 pb-3 border-b border-slate-800/60">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${
                        isProcessed
                          ? "bg-emerald-950/40 text-emerald-300 border-emerald-800/50"
                          : "bg-amber-950/40 text-amber-300 border-amber-800/50 animate-pulse"
                      }`}
                    >
                      {isProcessed ? (
                        <>
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Đã xử lý</span>
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
                          <span>Chưa xử lý</span>
                        </>
                      )}
                    </span>

                    <div className="flex items-center gap-1.5 text-slate-400 text-xs font-mono">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      <span>{formatTime(item.createdAt)}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-auto">
                    <button
                      onClick={() => handleToggleStatus(item)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer border ${
                        isProcessed
                          ? "bg-slate-900 hover:bg-slate-800 text-slate-300 border-slate-700"
                          : "bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border-emerald-500/40 shadow-sm"
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isProcessed ? "Đánh dấu chưa xử lý" : "Đánh dấu đã xử lý"}</span>
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-950/30 border border-transparent hover:border-red-900/40 transition cursor-pointer"
                      title="Xóa góp ý"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Body Content */}
                <div className="mt-4 space-y-3">
                  <p className="text-slate-100 text-sm leading-relaxed font-normal whitespace-pre-wrap bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
                    {item.content}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-1">
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="font-semibold text-slate-300">SĐT:</span>
                      {zaloUrl ? (
                        <a
                          href={zaloUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 font-bold underline flex items-center gap-1.5"
                        >
                          <img src="/izalo.svg" alt="Zalo" className="w-3.5 h-3.5 object-contain" />
                          <span>{item.phone}</span>
                          <ExternalLink className="w-3 h-3 text-slate-500" />
                        </a>
                      ) : (
                        <span className="text-slate-300">{item.phone || "Không có"}</span>
                      )}
                    </div>

                    {item.userName && (
                      <div className="flex items-center gap-1.5">
                        <span className="text-slate-500">•</span>
                        <span className="font-semibold text-slate-300">Người gửi:</span>
                        <span className="text-slate-200">{item.userName}</span>
                        {item.userEmail && <span className="text-slate-500">({item.userEmail})</span>}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
