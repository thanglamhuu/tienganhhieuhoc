import React, { useState } from "react";
import { auth, db } from "../firebase";
import {
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { X } from "lucide-react";
import {
  handleFirestoreError,
  OperationType,
} from "../utils/firestoreErrorHandler";
import { trackSignUp, trackLogin } from "../utils/analytics";
import { isAdminEmail } from "../utils/roles";

type AuthMode = "login" | "signup" | "forgot_password";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  const saveUserToFirestoreAndLocal = async (
    user: any,
    phoneNumber?: string,
  ) => {
    const userPath = `users/${user.uid}`;
    try {
      const userRef = doc(db, "users", user.uid);
      let userSnap;
      try {
        userSnap = await getDoc(userRef);
      } catch (e) {
        handleFirestoreError(e, OperationType.GET, userPath);
        return;
      }

      const now = new Date().toISOString();
      const isDefaultAdmin = isAdminEmail(user.email);
      const userData: any = {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || name || "User",
        photoURL: user.photoURL || "",
        lastLoginDate: now,
      };

      if (phoneNumber) {
        userData.phoneNumber = phoneNumber;
      }

      try {
        if (!userSnap.exists()) {
          userData.firstLoginDate = now;
          // Role tadmin của email quản trị chỉ gán lúc tạo mới; nâng cấp tài khoản cũ do App.tsx xử lý.
          await setDoc(userRef, {
            ...userData,
            ...(isDefaultAdmin ? { role: "tadmin" } : {}),
            createdAt: now,
          });
        } else {
          const existingData = userSnap.data();
          if (!existingData.firstLoginDate) {
            userData.firstLoginDate = now;
          }
          await setDoc(userRef, userData, { merge: true });
        }
      } catch (e) {
        handleFirestoreError(e, OperationType.WRITE, userPath);
      }

      localStorage.setItem("user", JSON.stringify(userData));
    } catch (err) {
      console.error("Error saving user data:", err);
      throw err;
    }
  };

  const handleGoogleLogin = async () => {
    try {
      setLoading(true);
      setError("");
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      await saveUserToFirestoreAndLocal(result.user);
      trackLogin("google");
      onClose();
    } catch (err: any) {
      let displayError = err.message || "Có lỗi xảy ra";
      try {
        const parsed = JSON.parse(displayError);
        if (parsed.error) displayError = parsed.error;
      } catch (e) {}
      setError(displayError);
    } finally {
      setLoading(false);
    }
  };

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (mode === "login") {
        const result = await signInWithEmailAndPassword(auth, email, password);
        await saveUserToFirestoreAndLocal(result.user);
        trackLogin("email");
        onClose();
      } else if (mode === "signup") {
        if (password !== confirmPassword) {
          setError("Mật khẩu xác nhận không khớp");
          setLoading(false);
          return;
        }
        const result = await createUserWithEmailAndPassword(
          auth,
          email,
          password,
        );
        await updateProfile(result.user, { displayName: name });
        await saveUserToFirestoreAndLocal(
          { ...result.user, displayName: name },
          phone,
        );
        trackSignUp("email");
        onClose();
      } else if (mode === "forgot_password") {
        await sendPasswordResetEmail(auth, email);
        setMessage(
          "Email khôi phục mật khẩu đã được gửi. Vui lòng kiểm tra hộp thư của bạn.",
        );
      }
    } catch (err: any) {
      let displayError = err.message || "Có lỗi xảy ra";
      try {
        const parsed = JSON.parse(displayError);
        if (parsed.error) displayError = parsed.error;
      } catch (e) {}
      setError(displayError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 backdrop-blur-sm">
      <div className="bg-[#080B11] border border-slate-800/80 rounded-2xl shadow-2xl w-full max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-200"
        >
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold text-center mb-6 text-slate-100">
          {mode === "login"
            ? "Đăng nhập"
            : mode === "signup"
              ? "Đăng ký"
              : "Quên mật khẩu"}
        </h2>

        {error && (
          <div className="bg-red-950/40 border border-red-800/60 text-red-300 p-3 rounded mb-4 text-sm flex items-center gap-2">
            <span>{error}</span>
          </div>
        )}
        {message && (
          <div className="bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 p-3 rounded mb-4 text-sm flex items-center gap-2">
            <span>{message}</span>
          </div>
        )}

        <form onSubmit={handleEmailAuth} className="space-y-4">
          {mode === "signup" && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Họ tên
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00D2FF]"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Số điện thoại
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00D2FF]"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00D2FF]"
              required
            />
          </div>

          {mode !== "forgot_password" && (
            <>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">
                  Mật khẩu
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00D2FF]"
                  required
                />
              </div>
              {mode === "signup" && (
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1">
                    Xác nhận mật khẩu
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 text-slate-100 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#00D2FF]"
                    required
                  />
                </div>
              )}
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00D2FF] text-[#080B11] py-2 rounded-md hover:bg-[#00b8e6] transition font-bold disabled:opacity-50"
          >
            {loading
              ? "Đang xử lý..."
              : mode === "login"
                ? "Đăng nhập"
                : mode === "signup"
                  ? "Đăng ký"
                  : "Gửi email khôi phục"}
          </button>
        </form>

        {mode === "login" && (
          <div className="mt-4">
            <div className="relative flex items-center justify-center my-4">
              <div className="border-t border-slate-700 w-full"></div>
              <span className="bg-[#080B11] px-3 text-sm text-slate-400 absolute">
                hoặc
              </span>
            </div>

            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 border border-slate-700 text-slate-200 py-2 rounded-md hover:bg-slate-800 transition font-medium"
            >
              <img
                src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                alt="Google"
                className="w-5 h-5"
              />
              Đăng nhập với Google
            </button>
          </div>
        )}

        <div className="mt-6 text-center text-sm text-slate-400">
          {mode === "login" ? (
            <>
              <button
                onClick={() => setMode("forgot_password")}
                className="text-[#00D2FF] hover:underline mb-2 block w-full"
              >
                Quên mật khẩu?
              </button>
              <span>Chưa có tài khoản? </span>
              <button
                onClick={() => setMode("signup")}
                className="text-[#00D2FF] hover:underline font-medium"
              >
                Đăng ký ngay
              </button>
            </>
          ) : mode === "signup" ? (
            <>
              <span>Đã có tài khoản? </span>
              <button
                onClick={() => setMode("login")}
                className="text-[#00D2FF] hover:underline font-medium"
              >
                Đăng nhập
              </button>
            </>
          ) : (
            <button
              onClick={() => setMode("login")}
              className="text-[#00D2FF] hover:underline font-medium"
            >
              Quay lại đăng nhập
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
