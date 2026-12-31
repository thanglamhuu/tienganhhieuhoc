/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  Navigate,
  useLocation,
} from "react-router-dom";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import {
  LogOut,
  Menu,
  X,
  LayoutDashboard,
  Brain,
  Book,
  Download,
  Upload,
  Trophy,
  ShieldAlert,
  User,
  MessageSquare,
  Settings,
} from "lucide-react";
import AuthModal from "./components/AuthModal";
import { downloadBackup, restoreFirestore } from "./utils/backupRestore";
import { ZALO_GROUP_URL } from "./utils/settings";

import DashboardPage from "./pages/DashboardPage";
import CoursesPage from "./pages/CoursesPage";
import CourseSettingsPage from "./pages/CourseSettingsPage";
import CourseGate from "./components/CourseGate";
import CourseDetailsPage from "./pages/CourseDetailsPage";
import LessonPage from "./pages/LessonPage";
import TagPracticePage from "./pages/TagPracticePage";
import FlashcardPage from "./pages/FlashcardPage";
import PracticePage from "./pages/PracticePage";
import QuizPracticePage from "./pages/QuizPracticePage";
import PinnedWordsPage from "./pages/PinnedWordsPage";
import SpellingTestPage from "./pages/SpellingTestPage";
import ImportWordsPage from "./pages/ImportWordsPage";
import MockExamsPage from "./pages/MockExamsPage";
import MockExamDetailsPage from "./pages/MockExamDetailsPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import SessionTrackingPage from "./pages/SessionTrackingPage";
import SessionTracker from "./components/SessionTracker";
import ProfilePage from "./pages/ProfilePage";
import MotivationalQuote from "./components/MotivationalQuote";
import LandingPage from "./components/LandingPage";
import FeedbackWidget from "./components/FeedbackWidget";
import FeedbacksPage from "./pages/FeedbacksPage";
import { ThemeProvider } from "./components/ThemeToggle";
import { isTeacherRole, isTAdminRole, isAdminEmail } from "./utils/roles";

function AppContent() {
  const [user, setUser] = useState<any>(null);
  // false cho tới khi Firebase báo xong đang đăng nhập hay không.
  const [authReady, setAuthReady] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", currentUser.uid));
          const isAdmin = isAdminEmail(currentUser.email);
          if (userDoc.exists()) {
            const userData = userDoc.data();
            if (isAdmin && !isTAdminRole(userData.role)) {
              userData.role = "tadmin";
              try {
                await setDoc(doc(db, "users", currentUser.uid), { role: "tadmin" }, { merge: true });
              } catch (err) {
                // Rules trên Firebase chưa cho email này tự đổi role.
                console.warn("Không ghi được role tadmin lên Firestore", err);
              }
            }
            setUser(userData);
          } else {
            // Basic fallback
            const newUser: any = {
              uid: currentUser.uid,
              email: currentUser.email,
              displayName: currentUser.displayName || "User",
              role: isAdmin ? "tadmin" : "student",
            };
            await setDoc(doc(db, "users", currentUser.uid), newUser, { merge: true });
            setUser(newUser);
          }
        } catch (e) {
          console.error("Error fetching user", e);
        }
      } else {
        setUser(null);
      }
      setAuthReady(true);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setIsUserMenuOpen(false);
    navigate("/");
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [backupStatus, setBackupStatus] = useState<string | null>(null);

  const handleBackup = async () => {
    if (backupStatus || !isTAdminRole(user?.role)) return;
    setIsUserMenuOpen(false);
    try {
      setBackupStatus("Đang sao lưu...");
      const meta = await downloadBackup(setBackupStatus);
      const counts = Object.entries(meta.counts)
        .map(([k, v]) => `${k}: ${v}`)
        .join("\n");
      const errors = meta.errors.length
        ? `\n\n${meta.errors.length} nhánh không đọc được (xem console).`
        : "";
      if (meta.errors.length) console.warn("Backup errors", meta.errors);
      alert(`Sao lưu thành công!\n\n${counts}${errors}`);
    } catch (e) {
      console.error("Backup failed", e);
      alert("Lỗi sao lưu dữ liệu!");
    } finally {
      setBackupStatus(null);
    }
  };

  const handleRestoreClick = () => {
    if (!isTAdminRole(user?.role)) return;
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string;
        const data = JSON.parse(text);
        if (
          window.confirm(
            "Bạn có chắc chắn muốn ghi đè dữ liệu hiện tại bằng dữ liệu từ file backup không?",
          )
        ) {
          setIsUserMenuOpen(false);
          setBackupStatus("Đang khôi phục...");
          const report = await restoreFirestore(data, {
            onProgress: setBackupStatus,
          });
          setBackupStatus(null);
          if (report.failed.length) {
            console.warn("Restore failed docs", report.failed);
            alert(
              `Đã khôi phục ${report.written} document.\n${report.failed.length} document bị từ chối (xem console).`,
            );
          } else {
            alert(`Phục hồi dữ liệu thành công! (${report.written} document)`);
          }
          window.location.reload();
        }
      } catch (err) {
        setBackupStatus(null);
        console.error("Khôi phục thất bại", err);
        alert("Lỗi khôi phục dữ liệu!");
      }
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    };
    reader.readAsText(file);
  };

  const isActive = (path: string) => {
    if (path === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const navItemClass = (path: string) => {
    const active = isActive(path);
    return `px-3 py-2 rounded-md font-medium flex items-center gap-2 transition ${
      active
        ? "bg-slate-800 text-[#00D2FF]"
        : "text-slate-300 hover:bg-slate-800/60 hover:text-slate-100"
    }`;
  };

  return (
    <div className="min-h-screen bg-[#030408] flex flex-col font-sans transition-colors duration-300">
      <SessionTracker user={user} />
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept=".json"
        onChange={handleFileChange}
      />
      {backupStatus && (
        <div className="fixed bottom-4 right-4 z-50 rounded-lg border border-slate-700 bg-slate-900/95 px-4 py-3 text-sm text-slate-100 shadow-lg">
          {backupStatus}
        </div>
      )}
      <header className="bg-[#080B11]/80 backdrop-blur-xl border-b border-slate-800/80 text-slate-100 sticky top-0 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <button
                className="md:hidden mr-2 p-2 rounded-md transition text-slate-300 hover:bg-slate-800"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <Link
                to="/"
                className="text-xl font-black flex items-center gap-2 tracking-tight text-[#00D2FF] bg-gradient-to-r from-[#00D2FF] to-emerald-400 bg-clip-text text-transparent"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <img src="/logo100.png" alt="Logo" className="w-6 h-6 object-contain" referrerPolicy="no-referrer" />
                Tiếng Anh Hiếu Học
              </Link>
              <nav className="ml-8 hidden md:flex space-x-2">
                <Link
                  to="/dashboard"
                  className={navItemClass("/dashboard")}
                >
                  <LayoutDashboard size={18} /> Dashboard
                </Link>
                <Link
                  to="/courses"
                  className={navItemClass("/courses")}
                >
                  <Book size={18} /> Khoá học
                </Link>
                <Link
                  to="/practice"
                  className={navItemClass("/practice")}
                >
                  <Brain size={18} /> Luyện tập
                </Link>
                <Link
                  to="/leaderboard"
                  className={navItemClass("/leaderboard")}
                >
                  <Trophy size={18} /> Vinh danh
                </Link>
              </nav>
            </div>

            <div className="flex items-center gap-2">
              {user ? (
                <div className="relative">
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 hover:bg-slate-800 p-2 rounded-md transition text-slate-100"
                  >
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt="Avatar"
                        className="w-8 h-8 rounded-full"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-8 h-8 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-full flex items-center justify-center font-bold">
                        {user.displayName?.charAt(0) || "U"}
                      </div>
                    )}
                    <span className="font-medium hidden sm:block">
                      {user.displayName}
                    </span>
                  </button>

                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-[#080B11] rounded-xl shadow-2xl py-2 border border-slate-800 text-slate-100 z-50">
                      <div className="px-4 py-2 mb-2 border-b border-slate-800">
                        <p className="text-sm text-slate-400 truncate">
                          {user.email}
                        </p>
                        {isTeacherRole(user.role) && (
                          <span className="inline-block mt-1 px-2 py-0.5 bg-purple-950/40 text-purple-300 border border-purple-800/50 text-xs rounded-full font-medium">
                            Giáo viên
                          </span>
                        )}
                      </div>

                      <Link
                        to="/profile"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="w-full text-left block px-4 py-2 text-sm text-slate-300 hover:bg-slate-800/60 flex items-center gap-2 transition"
                      >
                        <User size={16} className="text-[#00D2FF]" /> Thông tin cá nhân
                      </Link>

                      {isTeacherRole(user.role) && (
                        <>
                          <Link
                            to="/admin/courses"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="w-full text-left block px-4 py-2 text-sm text-blue-300 hover:bg-slate-800/60 flex items-center gap-2 transition"
                          >
                            <Settings size={16} className="text-blue-300" /> Cài đặt khoá học
                          </Link>

                          <Link
                            to="/admin/feedbacks"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="w-full text-left block px-4 py-2 text-sm text-emerald-400 hover:bg-slate-800/60 flex items-center gap-2 transition"
                          >
                            <MessageSquare size={16} className="text-emerald-400" /> Quản lý góp ý
                          </Link>

                          <Link
                            to="/admin/sessions"
                            onClick={() => setIsUserMenuOpen(false)}
                            className="w-full text-left block px-4 py-2 text-sm text-red-400 hover:bg-slate-800/60 flex items-center gap-2 transition"
                          >
                            <ShieldAlert size={16} className="text-red-400" /> Thống kê thiết bị
                          </Link>
                          
                          {isTAdminRole(user.role) && (
                          <>
                          <div className="border-t border-slate-800 my-1"></div>
                          
                          <button
                            onClick={() => {
                              setIsUserMenuOpen(false);
                              handleBackup();
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 flex items-center gap-2 transition"
                          >
                            <Download size={16} /> Backup dữ liệu
                          </button>
                          <button
                            onClick={() => {
                              setIsUserMenuOpen(false);
                              handleRestoreClick();
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 flex items-center gap-2 transition"
                          >
                            <Upload size={16} /> Restore dữ liệu
                          </button>
                          </>
                          )}
                        </>
                      )}

                      <div className="border-t border-slate-800 my-1"></div>

                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-950/30 flex items-center gap-2 transition"
                      >
                        <LogOut size={16} /> Đăng xuất
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="px-5 py-2 rounded-full transition font-black text-xs uppercase tracking-wider bg-gradient-to-r from-[#6C5CE7] to-[#00D2FF] text-slate-950 shadow-[0_2px_12px_rgba(0,210,255,0.25)] hover:brightness-110 active:scale-95"
                >
                  Đăng nhập
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-[#080B11] text-slate-100 p-3 space-y-2">
            <div className="space-y-1">
              <Link
                to="/dashboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-[#00D2FF] hover:bg-slate-800/50"
              >
                Dashboard
              </Link>
              <Link
                to="/courses"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-[#00D2FF] hover:bg-slate-800/50"
              >
                Khoá học
              </Link>
              <Link
                to="/practice"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-[#00D2FF] hover:bg-slate-800/50"
              >
                Luyện tập
              </Link>
              <Link
                to="/leaderboard"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-[#00D2FF] hover:bg-slate-800/50"
              >
                Bảng Vinh Danh
              </Link>
              {user && (
                <>
                  <div className="border-t border-slate-800 my-2"></div>
                  <Link
                    to="/profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-[#00D2FF] hover:text-[#00D2FF] hover:bg-slate-800/50 flex items-center gap-2"
                  >
                    <User size={18} /> Thông tin người dùng
                  </Link>
                  {isTeacherRole(user.role) && (
                    <>
                      <Link
                        to="/admin/courses"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-base font-medium text-blue-300 hover:text-blue-200 hover:bg-slate-800/50 flex items-center gap-2"
                      >
                        <Settings size={18} /> Cài đặt khoá học
                      </Link>
                      <Link
                        to="/admin/feedbacks"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-base font-medium text-emerald-400 hover:text-emerald-300 hover:bg-slate-800/50 flex items-center gap-2"
                      >
                        <MessageSquare size={18} /> Quản lý góp ý
                      </Link>
                      <Link
                        to="/admin/sessions"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-md text-base font-medium text-red-400 hover:text-red-300 hover:bg-slate-800/50 flex items-center gap-2"
                      >
                        <ShieldAlert size={18} /> Thống kê thiết bị
                      </Link>
                    </>
                  )}
                  {isTAdminRole(user.role) && (
                    <>
                      <button
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          handleBackup();
                        }}
                        className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 flex items-center gap-2"
                      >
                        <Download size={18} /> Backup dữ liệu
                      </button>
                      <button
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          handleRestoreClick();
                        }}
                        className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 flex items-center gap-2"
                      >
                        <Upload size={18} /> Restore dữ liệu
                      </button>
                    </>
                  )}
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-400 hover:text-red-300 hover:bg-red-950/50 flex items-center gap-2"
                  >
                    <LogOut size={18} /> Đăng xuất
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col">
        {user && <MotivationalQuote />}
        <Routes>
          <Route
            path="/"
            element={
              user ? (
                <Navigate to="/dashboard" replace />
              ) : (
                <LandingPage onLoginPress={() => setIsAuthModalOpen(true)} />
              )
            }
          />
          <Route path="/dashboard" element={<DashboardPage user={user} onRequireAuth={() => setIsAuthModalOpen(true)} />} />
          <Route path="/dashboard/:targetUid" element={<DashboardPage user={user} onRequireAuth={() => setIsAuthModalOpen(true)} />} />
          <Route path="/courses" element={<CoursesPage user={user} />} />
          <Route
            path="/courses/:courseId"
            element={<CourseGate user={user} authReady={authReady}><CourseDetailsPage user={user} /></CourseGate>}
          />
          <Route
            path="/courses/:courseId/dang-bai"
            element={<CourseGate user={user} authReady={authReady}><TagPracticePage user={user} onRequireAuth={() => setIsAuthModalOpen(true)} /></CourseGate>}
          />
          <Route
            path="/courses/:courseId/dang-bai/:tag"
            element={<CourseGate user={user} authReady={authReady}><TagPracticePage user={user} onRequireAuth={() => setIsAuthModalOpen(true)} /></CourseGate>}
          />
          <Route
            path="/courses/:courseId/spelling"
            element={<CourseGate user={user} authReady={authReady}><SpellingTestPage user={user} mode="course" /></CourseGate>}
          />
          <Route
            path="/courses/:courseId/lessons/:lessonId"
            element={<CourseGate user={user} authReady={authReady}><LessonPage user={user} onRequireAuth={() => setIsAuthModalOpen(true)} /></CourseGate>}
          />
          <Route
            path="/courses/:courseId/lessons/:lessonId/import"
            element={<CourseGate user={user} authReady={authReady}><ImportWordsPage user={user} /></CourseGate>}
          />
          <Route
            path="/courses/:courseId/lessons/:lessonId/flashcards"
            element={<CourseGate user={user} authReady={authReady}><FlashcardPage user={user} /></CourseGate>}
          />
          <Route
            path="/courses/:courseId/lessons/:lessonId/spelling"
            element={<CourseGate user={user} authReady={authReady}><SpellingTestPage user={user} /></CourseGate>}
          />
          <Route path="/practice" element={<PracticePage user={user} onRequireAuth={() => setIsAuthModalOpen(true)} />} />
          <Route
            path="/practice/quiz"
            element={<QuizPracticePage user={user} />}
          />
          <Route
            path="/practice/pinned"
            element={<PinnedWordsPage user={user} />}
          />
          <Route
            path="/practice/pinned/flashcards"
            element={<FlashcardPage user={user} mode="pinned" />}
          />
          <Route
            path="/practice/pinned/spelling"
            element={<SpellingTestPage user={user} mode="pinned" />}
          />
          <Route path="/mock-exams" element={<MockExamsPage user={user} />} />
          <Route
            path="/mock-exams/:examId"
            element={<MockExamDetailsPage user={user} onRequireAuth={() => setIsAuthModalOpen(true)} />}
          />
          <Route
            path="/leaderboard"
            element={<LeaderboardPage user={user} onRequireAuth={() => setIsAuthModalOpen(true)} />}
          />
          <Route
            path="/admin/courses"
            element={!authReady ? null : isTeacherRole(user?.role) ? <CourseSettingsPage user={user} /> : <Navigate to="/" />}
          />
          <Route
            path="/admin/feedbacks"
            element={!authReady ? null : isTeacherRole(user?.role) ? <FeedbacksPage user={user} /> : <Navigate to="/" />}
          />
          <Route
            path="/admin/sessions"
            element={!authReady ? null : isTeacherRole(user?.role) ? <SessionTrackingPage user={user} /> : <Navigate to="/" />}
          />
          <Route
            path="/profile"
            element={<ProfilePage user={user} onUserUpdate={(updated) => setUser(updated)} />}
          />
          <Route
            path="/user-info"
            element={<ProfilePage user={user} onUserUpdate={(updated) => setUser(updated)} />}
          />
        </Routes>
      </main>

      <FeedbackWidget user={user} />

      <footer className="bg-[#030408] border-t border-slate-800/60 text-slate-500 mt-auto print:hidden transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <div>
            &copy; {new Date().getFullYear()} Tiếng Anh Hiếu Học.
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={ZALO_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition duration-200 text-slate-400 hover:text-[#00D2FF]"
            >
              <img src="/izalo.svg" alt="Zalo" className="w-4 h-4 object-contain" />
              <span>Group Cộng Đồng Zalo</span>
            </a>
            <a
              href="https://facebook.com/tienganhhieuhoc"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition duration-200 text-slate-400 hover:text-[#00D2FF]"
            >
              <i className="fa-brands fa-facebook-f w-4 text-center"></i>
              <span>Facebook Fanpage</span>
            </a>
            <a
              href="https://www.youtube.com/@tienganhhieuhoc"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition duration-200 text-slate-400 hover:text-[#00D2FF]"
            >
              <i className="fa-brands fa-youtube w-4 text-center"></i>
              <span>Kênh YouTube</span>
            </a>
          </div>
        </div>
      </footer>

      {isAuthModalOpen && (
        <AuthModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}
