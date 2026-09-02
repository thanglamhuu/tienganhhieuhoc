import React, { useState, useEffect, useMemo } from "react";
import {
  X,
  Settings,
  Eye,
  EyeOff,
  Unlock,
  Lock,
  Plus,
  Trash2,
  Search,
  Check,
  AlertCircle,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import { doc, updateDoc, collection, getDocs, writeBatch } from "firebase/firestore";
import { db } from "../firebase";
import { Course, InboxMember } from "../types";

interface CourseConfigModalProps {
  course: Course;
  isOpen: boolean;
  onClose: () => void;
  onUpdated: () => void;
}

export default function CourseConfigModal({
  course,
  isOpen,
  onClose,
  onUpdated,
}: CourseConfigModalProps) {
  const [isHidden, setIsHidden] = useState<boolean>(course.isHidden ?? false);
  const [accessMode, setAccessMode] = useState<"free" | "inbox">(course.accessMode ?? "free");
  const [applyToAllLessons, setApplyToAllLessons] = useState<boolean>(true);
  const [inboxMembers, setInboxMembers] = useState<InboxMember[]>(course.inboxMembers ?? []);

  // New member form states
  const [newEmail, setNewEmail] = useState("");
  const [newDuration, setNewDuration] = useState<"1_year" | "5_years" | "lifetime">("1_year");

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "expired">("all");

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    setIsHidden(course.isHidden ?? false);
    setAccessMode(course.accessMode ?? "free");
    setInboxMembers(course.inboxMembers ?? []);
    setMessage(null);
  }, [course]);

  if (!isOpen) return null;

  const calculateExpiresAt = (duration: "1_year" | "5_years" | "lifetime"): string | null => {
    if (duration === "lifetime") return null;
    const now = new Date();
    if (duration === "1_year") {
      now.setFullYear(now.getFullYear() + 1);
    } else if (duration === "5_years") {
      now.setFullYear(now.getFullYear() + 5);
    }
    return now.toISOString();
  };

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = newEmail.trim().toLowerCase();
    if (!cleanEmail) return;

    // Email regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setMessage({ type: "error", text: "Địa chỉ email không đúng định dạng." });
      return;
    }

    // Check duplicate
    if (inboxMembers.some((m) => m.email.toLowerCase() === cleanEmail)) {
      setMessage({ type: "error", text: `Email ${cleanEmail} đã tồn tại trong danh sách.` });
      return;
    }

    const newMember: InboxMember = {
      email: cleanEmail,
      addedAt: new Date().toISOString(),
      duration: newDuration,
      expiresAt: calculateExpiresAt(newDuration),
    };

    setInboxMembers((prev) => [newMember, ...prev]);
    setNewEmail("");
    setMessage({ type: "success", text: `Đã thêm email ${cleanEmail} vào danh sách.` });
  };

  const handleRemoveMember = (emailToRemove: string) => {
    setInboxMembers((prev) => prev.filter((m) => m.email !== emailToRemove));
  };

  const isMemberExpired = (member: InboxMember) => {
    if (!member.expiresAt) return false;
    return new Date(member.expiresAt).getTime() < Date.now();
  };

  const filteredMembers = useMemo(() => {
    return inboxMembers.filter((m) => {
      const matchSearch = m.email.toLowerCase().includes(searchTerm.trim().toLowerCase());
      if (!matchSearch) return false;

      const expired = isMemberExpired(m);
      if (filterStatus === "active") return !expired;
      if (filterStatus === "expired") return expired;
      return true;
    });
  }, [inboxMembers, searchTerm, filterStatus]);

  const handleSaveConfig = async () => {
    setSaving(true);
    setMessage(null);
    try {
      // 1. Update course doc
      await updateDoc(doc(db, "courses", course.id), {
        isHidden,
        accessMode,
        inboxMembers,
      });

      // 2. If applyToAllLessons is checked, update all lessons in this course
      if (applyToAllLessons) {
        const lessonsSnap = await getDocs(collection(db, `courses/${course.id}/lessons`));
        const batch = writeBatch(db);
        lessonsSnap.docs.forEach((lDoc) => {
          batch.update(lDoc.ref, { accessType: accessMode });
        });
        await batch.commit();
      }

      setMessage({ type: "success", text: "Cập nhật cấu hình khoá học thành công!" });
      setTimeout(() => {
        onUpdated();
        onClose();
      }, 700);
    } catch (err: any) {
      console.error("Lỗi khi lưu cấu hình khoá học:", err);
      setMessage({ type: "error", text: "Lỗi khi lưu: " + (err.message || err) });
    } finally {
      setSaving(false);
    }
  };

  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return "Vĩnh viễn";
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("vi-VN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
    } catch {
      return dateStr;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
              <Settings size={20} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <span>Cấu hình khoá học</span>
              </h2>
              <p className="text-xs text-slate-400 truncate max-w-md">
                {course.title} <span className="font-mono text-slate-500">({course.id})</span>
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1 scrollbar-thin">
          {message && (
            <div
              className={`p-3.5 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2.5 ${
                message.type === "success"
                  ? "bg-emerald-950/60 border border-emerald-800 text-emerald-300"
                  : "bg-red-950/60 border border-red-800 text-red-300"
              }`}
            >
              {message.type === "success" ? <Check size={18} /> : <AlertCircle size={18} />}
              <span>{message.text}</span>
            </div>
          )}

          {/* 1. Trạng thái Ẩn / Hiện */}
          <div className="bg-slate-950/50 border border-slate-800/80 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  {isHidden ? <EyeOff size={16} className="text-amber-400" /> : <Eye size={16} className="text-emerald-400" />}
                  <span>Chế độ hiển thị khoá học</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {isHidden
                    ? "Đang ẨN: Chỉ Admin và Giáo viên mới thấy khoá học này trên danh sách."
                    : "Đang HIỆN: Tất cả học viên đều nhìn thấy khoá học này."}
                </p>
              </div>

              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsHidden(false)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    !isHidden
                      ? "bg-emerald-600 text-white shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Eye size={14} />
                  <span>Hiện</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsHidden(true)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    isHidden
                      ? "bg-amber-600 text-white shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <EyeOff size={14} />
                  <span>Ẩn</span>
                </button>
              </div>
            </div>
          </div>

          {/* 2. Chế độ truy cập Khóa học (Free vs Inbox) */}
          <div className="bg-slate-950/50 border border-slate-800/80 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  {accessMode === "inbox" ? (
                    <Lock size={16} className="text-amber-400" />
                  ) : (
                    <Unlock size={16} className="text-emerald-400" />
                  )}
                  <span>Chế độ khoá học: {accessMode === "inbox" ? "INBOX (Có phí / Giới hạn)" : "FREE (Miễn phí)"}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Chọn chế độ để áp dụng đồng loạt cho toàn bộ các bài học trong khoá học này.
                </p>
              </div>

              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 shrink-0 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setAccessMode("free")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    accessMode === "free"
                      ? "bg-emerald-600 text-white shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Unlock size={14} />
                  <span>Free</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAccessMode("inbox")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
                    accessMode === "inbox"
                      ? "bg-amber-600 text-white shadow"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Lock size={14} />
                  <span>Inbox</span>
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2.5 text-xs text-slate-300 cursor-pointer select-none bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
              <input
                type="checkbox"
                checked={applyToAllLessons}
                onChange={(e) => setApplyToAllLessons(e.target.checked)}
                className="rounded border-slate-700 text-emerald-600 focus:ring-emerald-500 bg-slate-950 w-4 h-4 cursor-pointer"
              />
              <span>
                Đồng bộ cập nhật tất cả bài học trong khoá thành chế độ{" "}
                <strong className={accessMode === "inbox" ? "text-amber-400" : "text-emerald-400"}>
                  {accessMode.toUpperCase()}
                </strong>{" "}
                khi lưu.
              </span>
            </label>
          </div>

          {/* 3. Danh sách email được xem các bài ở chế độ Inbox */}
          <div className="bg-slate-950/50 border border-slate-800/80 rounded-2xl p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShieldCheck size={16} className="text-blue-400" />
                  <span>Danh sách email được xem bài Inbox ({inboxMembers.length})</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Các email trong danh sách này sẽ mở khoá được các bài học ở chế độ Inbox khi còn hạn.
                </p>
              </div>
            </div>

            {/* Form Thêm Email */}
            <form onSubmit={handleAddMember} className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 space-y-3">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Thêm email học viên
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Nhập email học viên (vd: hocvien@gmail.com)..."
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />

                <select
                  value={newDuration}
                  onChange={(e) => setNewDuration(e.target.value as any)}
                  className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
                >
                  <option value="1_year">Thời hạn 1 năm</option>
                  <option value="5_years">Thời hạn 5 năm</option>
                  <option value="lifetime">Vĩnh viễn (Không giới hạn)</option>
                </select>

                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-sm font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Plus size={16} />
                  <span>Thêm</span>
                </button>
              </div>
            </form>

            {/* Filter & Search */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <div className="relative flex-1">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                <input
                  type="text"
                  placeholder="Tìm kiếm email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-slate-600"
                />
              </div>

              <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 shrink-0 text-xs">
                <button
                  type="button"
                  onClick={() => setFilterStatus("all")}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    filterStatus === "all" ? "bg-slate-800 text-white font-bold" : "text-slate-400"
                  }`}
                >
                  Tất cả ({inboxMembers.length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterStatus("active")}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    filterStatus === "active" ? "bg-emerald-950 text-emerald-300 font-bold" : "text-slate-400"
                  }`}
                >
                  Còn hạn ({inboxMembers.filter((m) => !isMemberExpired(m)).length})
                </button>
                <button
                  type="button"
                  onClick={() => setFilterStatus("expired")}
                  className={`px-2.5 py-1 rounded-lg transition cursor-pointer ${
                    filterStatus === "expired" ? "bg-red-950 text-red-300 font-bold" : "text-slate-400"
                  }`}
                >
                  Hết hạn ({inboxMembers.filter((m) => isMemberExpired(m)).length})
                </button>
              </div>
            </div>

            {/* Members Table / List */}
            <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/60 max-h-60 overflow-y-auto scrollbar-thin">
              {filteredMembers.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500">
                  {searchTerm ? "Không tìm thấy email phù hợp" : "Chưa có email nào trong danh sách"}
                </div>
              ) : (
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800 uppercase font-mono text-[10px]">
                    <tr>
                      <th className="py-2 px-3 font-semibold">Email</th>
                      <th className="py-2 px-3 font-semibold">Gói</th>
                      <th className="py-2 px-3 font-semibold">Hạn dùng</th>
                      <th className="py-2 px-3 font-semibold">Trạng thái</th>
                      <th className="py-2 px-3 font-semibold text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredMembers.map((member) => {
                      const expired = isMemberExpired(member);
                      const durationLabel =
                        member.duration === "lifetime"
                          ? "Vĩnh viễn"
                          : member.duration === "5_years"
                          ? "5 năm"
                          : "1 năm";

                      return (
                        <tr key={member.email} className="hover:bg-slate-800/40 transition">
                          <td className="py-2 px-3 font-medium text-slate-200">
                            {member.email}
                          </td>
                          <td className="py-2 px-3 text-slate-400">
                            {durationLabel}
                          </td>
                          <td className="py-2 px-3 font-mono text-slate-400 text-[11px]">
                            {formatDate(member.expiresAt)}
                          </td>
                          <td className="py-2 px-3">
                            {expired ? (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-950 text-red-400 border border-red-800">
                                Quá hạn
                              </span>
                            ) : (
                              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                                Còn hạn
                              </span>
                            )}
                          </td>
                          <td className="py-2 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => handleRemoveMember(member.email)}
                              className="p-1 text-slate-500 hover:text-red-400 hover:bg-red-950/40 rounded-lg transition cursor-pointer"
                              title="Xoá email"
                            >
                              <Trash2 size={14} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/90 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            className="px-4 py-2 text-sm text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition cursor-pointer"
          >
            Đóng
          </button>
          <button
            type="button"
            onClick={handleSaveConfig}
            disabled={saving}
            className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold shadow-lg shadow-emerald-600/20 transition flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {saving ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Đang lưu...</span>
              </>
            ) : (
              <>
                <Check size={16} />
                <span>Lưu cấu hình</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
