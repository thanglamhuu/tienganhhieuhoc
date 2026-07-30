import { useState } from "react";
import { MessageSquarePlus, X, Send, Phone, CheckCircle } from "lucide-react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

interface FeedbackWidgetProps {
  user?: any;
}

export default function FeedbackWidget({ user }: FeedbackWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      setError("Vui lòng nhập nội dung góp ý.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await addDoc(collection(db, "feedbacks"), {
        phone: phone.trim() || user?.phone || "Chưa cung cấp",
        content: content.trim(),
        createdAt: new Date().toISOString(),
        status: "pending", // "pending" | "processed"
        userId: user?.uid || null,
        userName: user?.displayName || user?.email || "Khách hàng",
        userEmail: user?.email || "",
      });

      setSubmitted(true);
      setContent("");
      setPhone("");
      setTimeout(() => {
        setSubmitted(false);
        setIsOpen(false);
      }, 2500);
    } catch (err) {
      console.error("Error sending feedback:", err);
      setError("Đã xảy ra lỗi khi gửi góp ý. Vui lòng thử lại sau.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating Anchor Button */}
      <div className="fixed bottom-6 left-6 z-50 group print:hidden">
        <button
          onClick={() => {
            setIsOpen(true);
            setSubmitted(false);
            setError("");
          }}
          className="flex items-center gap-2.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-4 py-3 rounded-full shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer"
          title="Góp ý"
        >
          <MessageSquarePlus className="w-5 h-5 shrink-0 animate-bounce" />
          <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out font-semibold text-sm">
            Góp ý
          </span>
        </button>
      </div>

      {/* Modal / Popup */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn print:hidden">
          <div className="bg-[#0D1117] border border-slate-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative text-slate-100 animate-scaleUp">
            {/* Header */}
            <div className="bg-slate-900/80 px-6 py-4 border-b border-slate-800/80 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
                  <MessageSquarePlus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Góp ý & Phản hồi</h3>
                  <p className="text-xs text-slate-400">Đóng góp ý kiến để hoàn thiện ứng dụng</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white p-1.5 rounded-xl hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 space-y-4">
              {/* Zalo Contact Info Box */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-3.5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shrink-0">
                  <img src="/izalo.svg" alt="Zalo" className="w-5 h-5 object-contain" />
                </div>
                <div className="text-xs">
                  <p className="text-slate-400 font-medium">Chat trực tiếp qua Zalo:</p>
                  <a
                    href="http://zalo.me/0941863493"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 font-bold text-sm underline flex items-center gap-1.5 mt-0.5"
                  >
                    <img src="/izalo.svg" alt="Zalo" className="w-3.5 h-3.5 object-contain" />
                    <span>0941863493</span>
                  </a>
                </div>
              </div>

              {submitted ? (
                <div className="py-8 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto animate-bounce">
                    <CheckCircle className="w-7 h-7" />
                  </div>
                  <h4 className="font-bold text-base text-emerald-400">Gửi góp ý thành công!</h4>
                  <p className="text-xs text-slate-300 max-w-xs mx-auto">
                    Cảm ơn bạn đã đóng góp ý kiến. Ban quản trị sẽ tiếp nhận và xử lý trong thời gian sớm nhất.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 bg-red-950/50 border border-red-800/80 rounded-xl text-red-300 text-xs">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Số điện thoại <span className="text-slate-500 font-normal">(Không bắt buộc)</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Nhập số điện thoại để chúng tôi liên hệ lại..."
                        className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1.5">
                      Nội dung góp ý <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      rows={4}
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="Nhập ý kiến đóng góp, báo lỗi hoặc thắc mắc của bạn..."
                      className="w-full bg-slate-900 border border-slate-800 focus:border-emerald-500 rounded-xl p-3 text-xs text-slate-100 placeholder-slate-500 outline-none transition resize-none"
                    />
                  </div>

                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-2.5 rounded-xl border border-slate-800 text-xs font-semibold text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-lg shadow-emerald-500/20 active:scale-95"
                    >
                      {loading ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Đang gửi...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Gửi góp ý</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
