import { useState, useEffect } from "react";
import { collection, query, orderBy, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile } from "../types";
import { X, Calendar, PenTool, CheckCircle, LayoutGrid } from "lucide-react";

export default function NhatKyHocTap({
  user,
  onClose,
}: {
  user: UserProfile;
  onClose: () => void;
}) {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      if (!user.uid) return;
      try {
        const q = query(
          collection(db, `users/${user.uid}/activityLogs`),
          orderBy("createdAt", "desc"),
        );
        const snapshot = await getDocs(q);
        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setLogs(data);
      } catch (e) {
        console.error("Lỗi tải lịch sử học tập:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, [user]);

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[80vh]">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between sticky top-0 bg-white z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
              <Calendar size={20} />
            </div>
            <h2 className="text-xl font-bold text-slate-800">
              Lịch sử học tập
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-500 transition"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {loading ? (
            <div className="text-center py-12 text-slate-500">Đang tải...</div>
          ) : logs.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              Chưa có dữ liệu học tập.
            </div>
          ) : (
            <div className="space-y-4">
              {logs.map((log) => {
                const date = log.createdAt?.toDate
                  ? log.createdAt.toDate()
                  : new Date();
                const isSpelling = log.type === "spelling";
                const isScrambled = log.type === "scrambled";

                return (
                  <div
                    key={log.id}
                    className="p-4 rounded-xl border border-slate-100 bg-slate-50 flex items-start gap-4"
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                        isSpelling
                          ? "bg-emerald-100 text-emerald-600"
                          : isScrambled
                            ? "bg-amber-100 text-amber-600"
                            : "bg-purple-100 text-purple-600"
                      }`}
                    >
                      {isSpelling ? (
                        <PenTool size={20} />
                      ) : isScrambled ? (
                        <LayoutGrid size={20} />
                      ) : (
                        <CheckCircle size={20} />
                      )}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">
                        {log.description}
                      </p>
                      <p className="text-sm text-slate-500 mt-1">
                        {date.toLocaleString("vi-VN", {
                          dateStyle: "long",
                          timeStyle: "short",
                        })}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
