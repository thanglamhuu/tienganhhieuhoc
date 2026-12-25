import { useState, useEffect } from "react";
import { auth, db } from "../firebase";
import { updateProfile, updatePassword } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { handleFirestoreError, OperationType } from "../utils/firestoreErrorHandler";
import { 
  User, 
  Lock, 
  Mail, 
  Shield, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  KeyRound,
  Award,
  Flame
} from "lucide-react";
import { isTeacherRole, roleLabel } from "../utils/roles";

interface ProfilePageProps {
  user: any;
  onUserUpdate: (updatedUser: any) => void;
}

export default function ProfilePage({ user, onUserUpdate }: ProfilePageProps) {
  const [displayName, setDisplayName] = useState(user?.displayName || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // Status states
  const [isUpdatingProfile, setIsUpdatingProfile] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
  const [profileSuccess, setProfileSuccess] = useState("");
  const [profileError, setProfileError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Keep displayName input in sync if user changes externally
  useEffect(() => {
    if (user?.displayName) {
      setDisplayName(user.displayName);
    }
  }, [user]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError("");
    setProfileSuccess("");

    if (!displayName.trim()) {
      setProfileError("Họ tên hiển thị không được để trống.");
      return;
    }

    if (!auth.currentUser) {
      setProfileError("Bạn chưa đăng nhập hoặc phiên làm việc đã hết hạn.");
      return;
    }

    setIsUpdatingProfile(true);
    try {
      // 1. Update Auth Profile
      await updateProfile(auth.currentUser, {
        displayName: displayName.trim()
      });

      // 2. Update Firestore Doc
      const userRef = doc(db, "users", auth.currentUser.uid);
      await updateDoc(userRef, {
        displayName: displayName.trim()
      });

      // 3. Update Parent App State
      onUserUpdate({
        ...user,
        displayName: displayName.trim()
      });

      setProfileSuccess("Cập nhật họ tên hiển thị thành công!");
      setTimeout(() => setProfileSuccess(""), 4000);
    } catch (err: any) {
      console.error("Error updating profile:", err);
      setProfileError("Không thể cập nhật họ tên. Vui lòng thử lại.");
      try {
        handleFirestoreError(err, OperationType.WRITE, `users/${auth.currentUser?.uid}`);
      } catch (e) {
        // Safe check
      }
    } finally {
      setIsUpdatingProfile(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSuccess("");

    if (!newPassword) {
      setPasswordError("Mật khẩu mới không được để trống.");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordError("Mật khẩu phải có độ dài từ 6 ký tự trở lên.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Mật khẩu xác nhận không khớp.");
      return;
    }

    if (!auth.currentUser) {
      setPasswordError("Bạn chưa đăng nhập hoặc phiên làm việc đã hết hạn.");
      return;
    }

    setIsUpdatingPassword(true);
    try {
      await updatePassword(auth.currentUser, newPassword);
      setPasswordSuccess("Đổi mật khẩu thành công!");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setPasswordSuccess(""), 4000);
    } catch (err: any) {
      console.error("Error updating password:", err);
      if (err.code === "auth/requires-recent-login") {
        setPasswordError("Để bảo mật, bạn cần đăng xuất và đăng nhập lại trước khi đổi mật khẩu mới.");
      } else {
        setPasswordError("Không thể đổi mật khẩu. Vui lòng thử lại.");
      }
    } finally {
      setIsUpdatingPassword(false);
    }
  };

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-bold text-slate-100">Vui lòng đăng nhập</h2>
        <p className="text-slate-400 mt-2">Bạn cần đăng nhập để xem thông tin cá nhân của mình.</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-in fade-in slide-in-from-top-4 duration-300">
      
      {/* Header section */}
      <div className="mb-8">
        <h1 className="text-3xl font-black text-slate-100 flex items-center gap-3">
          <User className="w-8 h-8 text-[#00D2FF]" />
          Thông tin người dùng
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Quản lý thông tin hồ sơ cá nhân và cài đặt bảo mật tài khoản của bạn.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Side: Summary Card */}
        <div className="md:col-span-4 space-y-6">
          <div className="bg-[#080B11] border border-slate-800/80 rounded-2xl p-6 shadow-xl flex flex-col items-center text-center">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName}
                className="w-24 h-24 rounded-full border-4 border-[#00D2FF]/20 object-cover"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-24 h-24 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-full flex items-center justify-center text-4xl font-black shadow-lg">
                {user.displayName?.charAt(0).toUpperCase() || "U"}
              </div>
            )}

            <h2 className="text-xl font-bold text-slate-100 mt-4 truncate max-w-full">
              {user.displayName || "Học viên"}
            </h2>
            <p className="text-sm text-slate-400 mt-1 truncate max-w-full">
              {user.email}
            </p>

            <div className="mt-4">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                isTeacherRole(user.role) 
                  ? "bg-purple-950/40 text-purple-300 border-purple-800/50" 
                  : "bg-emerald-950/40 text-emerald-300 border-emerald-900/50"
              }`}>
                <Shield className="w-3.5 h-3.5" />
                {roleLabel(user.role)}
              </span>
            </div>

            {/* Account statistics */}
            <div className="w-full grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-800/60 text-xs text-slate-400">
              <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-2.5 flex flex-col items-center justify-center">
                <Flame className="w-5 h-5 text-amber-500 mb-1" />
                <span className="font-bold text-slate-200">{user.streak || 0} ngày</span>
                <span>Chuỗi học</span>
              </div>

              <div className="bg-slate-950/40 border border-slate-900 rounded-xl p-2.5 flex flex-col items-center justify-center">
                <Award className="w-5 h-5 text-[#00D2FF] mb-1" />
                <span className="font-bold text-slate-200">{user.score || 0}</span>
                <span>Điểm tích lũy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Forms */}
        <div className="md:col-span-8 space-y-6">
          
          {/* Form 1: Display Name */}
          <div className="bg-[#080B11] border border-slate-800/80 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3 mb-5">
              <User className="w-5 h-5 text-[#00D2FF]" />
              Thay đổi họ tên hiển thị
            </h3>

            {profileSuccess && (
              <div className="mb-4 bg-emerald-950/40 border border-emerald-800/60 rounded-xl p-4 text-emerald-300 text-sm flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>{profileSuccess}</span>
              </div>
            )}

            {profileError && (
              <div className="mb-4 bg-red-950/40 border border-red-800/60 rounded-xl p-4 text-red-300 text-sm flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span>{profileError}</span>
              </div>
            )}

            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Email đăng nhập
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  <input
                    type="email"
                    value={user.email}
                    disabled
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950/40 border border-slate-900 rounded-xl text-sm text-slate-500 cursor-not-allowed"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Họ tên hiển thị mới
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#00D2FF]" />
                  <input
                    type="text"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    placeholder="Nhập họ tên mới..."
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-[#00D2FF] focus:border-[#00D2FF] transition"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition shadow-md disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  {isUpdatingProfile ? "Đang lưu..." : "Lưu thay đổi"}
                </button>
              </div>
            </form>
          </div>

          {/* Form 2: Change Password */}
          <div className="bg-[#080B11] border border-slate-800/80 rounded-2xl p-6 shadow-xl">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800 pb-3 mb-5">
              <KeyRound className="w-5 h-5 text-red-400" />
              Thay đổi mật khẩu tài khoản
            </h3>

            {passwordSuccess && (
              <div className="mb-4 bg-emerald-950/40 border border-emerald-800/60 rounded-xl p-4 text-emerald-300 text-sm flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                <span>{passwordSuccess}</span>
              </div>
            )}

            {passwordError && (
              <div className="mb-4 bg-red-950/40 border border-red-800/60 rounded-xl p-4 text-red-300 text-sm flex items-center gap-2.5">
                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
                <span>{passwordError}</span>
              </div>
            )}

            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Mật khẩu mới
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Nhập ít nhất 6 ký tự..."
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-[#00D2FF] focus:border-[#00D2FF] transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Xác nhận mật khẩu mới
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Xác nhận lại mật khẩu mới..."
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-850 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-[#00D2FF] focus:border-[#00D2FF] transition"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isUpdatingPassword}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white font-bold text-sm rounded-xl transition shadow-md disabled:opacity-50"
                >
                  <Lock className="w-4 h-4" />
                  {isUpdatingPassword ? "Đang đổi mật khẩu..." : "Thay đổi mật khẩu"}
                </button>
              </div>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
}
