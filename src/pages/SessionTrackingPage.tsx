import { useState, useEffect } from "react";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { handleFirestoreError, OperationType } from "../utils/firestoreErrorHandler";
import {
  Calendar,
  ShieldAlert,
  Smartphone,
  Laptop,
  Tablet,
  MapPin,
  Clock,
  User,
  Search,
  AlertTriangle,
  ChevronRight,
  RefreshCw,
  Globe
} from "lucide-react";

interface SessionLog {
  id: string;
  uid: string;
  email: string;
  displayName: string;
  month: string;
  date: string;
  createdAt: any;
  ip: string;
  os: string;
  browser: string;
  deviceType: string;
  city: string;
  country: string;
}

interface UserSummary {
  uid: string;
  email: string;
  displayName: string;
  sessions: SessionLog[];
  uniqueDevicesCount: number;
  uniqueDevicesList: string[];
}

interface SessionTrackingPageProps {
  user: any;
}

export default function SessionTrackingPage({ user: _user }: SessionTrackingPageProps) {
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [monthsList, setMonthsList] = useState<string[]>([]);
  const [userSummaries, setUserSummaries] = useState<UserSummary[]>([]);
  const [selectedUid, setSelectedUid] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Initialize the 12 most recent months
  useEffect(() => {
    const list: string[] = [];
    const today = new Date();
    for (let i = 0; i < 12; i++) {
      const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
      const mStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      list.push(mStr);
    }
    setMonthsList(list);
    setSelectedMonth(list[0]); // Default to the current month
  }, []);

  // Fetch session data for the selected month
  const fetchSessions = async () => {
    if (!selectedMonth) return;
    setLoading(true);
    setError(null);
    try {
      const sessionsRef = collection(db, "login_sessions");
      const q = query(
        sessionsRef,
        where("month", "==", selectedMonth)
      );
      
      const querySnapshot = await getDocs(q);
      const list: SessionLog[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        list.push({
          id: doc.id,
          ...data,
        } as SessionLog);
      });

      // Sort sessions locally by createdAt descending
      list.sort((a, b) => {
        const timeA = a.createdAt?.seconds || 0;
        const timeB = b.createdAt?.seconds || 0;
        return timeB - timeA;
      });

      processSummaries(list);
    } catch (err) {
      console.error("Failed to fetch sessions:", err);
      setError("Không thể tải dữ liệu thống kê truy cập. Vui lòng thử lại.");
      try {
        handleFirestoreError(err, OperationType.LIST, "login_sessions");
      } catch (firestoreErr) {
        // Ignore thrown error in component render
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, [selectedMonth]);

  // Group and process users from sessions
  const processSummaries = (rawSessions: SessionLog[]) => {
    const groups: { [uid: string]: SessionLog[] } = {};
    rawSessions.forEach((s) => {
      if (!groups[s.uid]) {
        groups[s.uid] = [];
      }
      groups[s.uid].push(s);
    });

    const summaries: UserSummary[] = Object.keys(groups).map((uid) => {
      const userSessions = groups[uid];
      const firstSession = userSessions[0];
      
      // Calculate unique devices: Combination of OS + Browser + DeviceType
      const deviceSet = new Set<string>();
      userSessions.forEach((s) => {
        deviceSet.add(`${s.os} - ${s.browser} (${s.deviceType})`);
      });

      return {
        uid,
        email: firstSession.email || "Unknown email",
        displayName: firstSession.displayName || "Học viên",
        sessions: userSessions,
        uniqueDevicesCount: deviceSet.size,
        uniqueDevicesList: Array.from(deviceSet),
      };
    });

    // Sort by uniqueDevicesCount descending
    summaries.sort((a, b) => b.uniqueDevicesCount - a.uniqueDevicesCount);

    setUserSummaries(summaries);

    // Keep current selected user if they are still in this month's data, else select the first user
    if (summaries.length > 0) {
      const exists = summaries.find((s) => s.uid === selectedUid);
      if (!exists) {
        setSelectedUid(summaries[0].uid);
      }
    } else {
      setSelectedUid(null);
    }
  };

  const selectedUserSummary = userSummaries.find((s) => s.uid === selectedUid);

  const getDeviceIcon = (deviceType: string) => {
    switch (deviceType?.toLowerCase()) {
      case "mobile":
        return <Smartphone className="w-4 h-4 text-emerald-400" />;
      case "tablet":
        return <Tablet className="w-4 h-4 text-blue-400" />;
      default:
        return <Laptop className="w-4 h-4 text-[#00D2FF]" />;
    }
  };

  const formatTimestamp = (ts: any) => {
    if (!ts) return "Đang xử lý...";
    if (typeof ts.toDate === "function") {
      return ts.toDate().toLocaleString("vi-VN", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      });
    }
    return new Date(ts).toLocaleString("vi-VN");
  };

  // Filtered summaries by search
  const filteredSummaries = userSummaries.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      s.displayName.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q) ||
      s.uid.toLowerCase().includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header and Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-100 flex items-center gap-3">
            <ShieldAlert className="w-8 h-8 text-red-500 animate-pulse" />
            Thống kê Truy cập & Thiết bị
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Theo dõi, quản lý, và phát hiện các tài khoản được chia sẻ dùng chung hoặc có truy cập bất thường.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Month selector */}
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-300 w-full sm:w-auto">
            <Calendar className="w-4 h-4 text-[#00D2FF]" />
            <span className="font-medium mr-1">Tháng:</span>
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="bg-transparent text-slate-100 font-bold focus:outline-none border-none cursor-pointer"
            >
              {monthsList.map((m) => {
                const [year, month] = m.split("-");
                return (
                  <option key={m} value={m} className="bg-slate-950 text-slate-200">
                    Tháng {month}/{year}
                  </option>
                );
              })}
            </select>
          </div>

          <button
            onClick={fetchSessions}
            className="flex items-center justify-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-[#00D2FF] rounded-xl transition text-sm font-medium w-full sm:w-auto"
            title="Tải lại dữ liệu"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            <span>Tải lại</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-950/40 border border-red-800/60 rounded-2xl p-4 text-red-300 mb-8 flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Alerts and Users List */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-[#080B11] border border-slate-800/80 rounded-2xl p-6 flex flex-col gap-4 shadow-xl">
            <div className="flex justify-between items-center border-b border-slate-800/80 pb-3">
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-400" />
                Danh sách Tài khoản ({filteredSummaries.length})
              </h2>
              {userSummaries.length > 0 && (
                <span className="text-xs bg-red-950/60 text-red-400 border border-red-900/50 px-2 py-0.5 rounded-full font-bold">
                  {userSummaries.filter(u => u.uniqueDevicesCount >= 3).length} cảnh báo
                </span>
              )}
            </div>

            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm tên, email hoặc UID..."
                className="w-full pl-10 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-sm text-slate-100 placeholder-slate-600 focus:ring-1 focus:ring-[#00D2FF] focus:border-[#00D2FF] transition"
              />
            </div>

            {/* List Body */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <RefreshCw className="w-8 h-8 text-[#00D2FF] animate-spin" />
                <span className="text-sm text-slate-400">Đang phân tích thiết bị...</span>
              </div>
            ) : filteredSummaries.length === 0 ? (
              <div className="text-center py-16 text-slate-500 border border-dashed border-slate-800 rounded-xl bg-slate-950/20">
                <Globe className="w-10 h-10 mx-auto text-slate-600 mb-2" />
                <p className="text-sm">Không tìm thấy tài khoản truy cập nào.</p>
              </div>
            ) : (
              <div className="max-h-[60vh] overflow-y-auto space-y-2.5 pr-1">
                {filteredSummaries.map((s) => {
                  const isWarning = s.uniqueDevicesCount >= 3;
                  const isSelected = selectedUid === s.uid;
                  
                  return (
                    <button
                      key={s.uid}
                      onClick={() => setSelectedUid(s.uid)}
                      className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group ${
                        isSelected
                          ? "bg-slate-800/60 border-[#00D2FF] shadow-md shadow-[#00D2FF]/5"
                          : isWarning
                          ? "bg-red-950/10 border-red-900/40 hover:bg-red-950/20 hover:border-red-900/60"
                          : "bg-slate-950/40 border-slate-800/80 hover:bg-slate-900/60 hover:border-slate-800"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-100 truncate text-sm">
                            {s.displayName}
                          </span>
                          {isWarning && (
                            <span className="bg-red-500 text-white text-[10px] font-black px-1.5 py-0.5 rounded uppercase tracking-wider flex items-center gap-0.5 shadow-sm">
                              <AlertTriangle className="w-3 h-3" /> Cảnh báo
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {s.email}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate font-mono mt-1">
                          UID: {s.uid}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5 pl-3">
                        <div className="text-right">
                          <span
                            className={`text-xs font-black px-2.5 py-1 rounded-full ${
                              isWarning
                                ? "bg-red-950 text-red-400 border border-red-900/60"
                                : "bg-emerald-950 text-emerald-400 border border-emerald-900/50"
                            }`}
                          >
                            {s.uniqueDevicesCount} Thiết bị
                          </span>
                          <p className="text-[10px] text-slate-500 mt-1">
                            {s.sessions.length} lần đăng nhập
                          </p>
                        </div>
                        <ChevronRight className={`w-4 h-4 transition duration-200 ${
                          isSelected ? "text-[#00D2FF] translate-x-1" : "text-slate-600 group-hover:text-slate-400"
                        }`} />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Detailed Session History */}
        <div className="lg:col-span-7">
          <div className="bg-[#080B11] border border-slate-800/80 rounded-2xl p-6 shadow-xl h-full flex flex-col min-h-[500px]">
            <div className="border-b border-slate-800/80 pb-3 mb-5">
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#00D2FF]" />
                Lịch sử Chi tiết Phiên Đăng nhập
              </h2>
            </div>

            {!selectedUserSummary ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 border border-dashed border-slate-800 rounded-xl bg-slate-950/20">
                <Globe className="w-12 h-12 text-slate-700 mb-3" />
                <p className="text-slate-400 font-medium">Chưa có tài khoản nào được chọn</p>
                <p className="text-xs text-slate-500 mt-1 max-w-sm">
                  Hãy nhấp chọn một tài khoản ở danh sách bên trái để kiểm tra chi tiết các thiết bị, địa chỉ IP và lịch sử đăng nhập.
                </p>
              </div>
            ) : (
              <div className="flex-1 flex flex-col gap-6">
                
                {/* Selected User Overview Card */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                  <h3 className="text-base font-bold text-slate-100">
                    {selectedUserSummary.displayName}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Email: {selectedUserSummary.email}
                  </p>
                  
                  {/* List of unique devices used */}
                  <div className="mt-4 pt-3 border-t border-slate-800/60">
                    <h4 className="text-xs font-bold text-[#00D2FF] mb-2 uppercase tracking-wider">
                      Danh sách thiết bị độc nhất ({selectedUserSummary.uniqueDevicesCount})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedUserSummary.uniqueDevicesList.map((device, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-1.5 px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs text-slate-300"
                        >
                          {getDeviceIcon(device.includes("Mobile") ? "mobile" : device.includes("Tablet") ? "tablet" : "desktop")}
                          <span>{device}</span>
                        </div>
                      ))}
                    </div>

                    {selectedUserSummary.uniqueDevicesCount >= 3 && (
                      <div className="mt-3 flex items-center gap-2 bg-red-950/30 border border-red-900/40 p-3 rounded-lg text-red-300 text-xs">
                        <AlertTriangle className="w-4 h-4 flex-shrink-0 text-red-400" />
                        <span>
                          <strong>Dấu hiệu chia sẻ tài khoản:</strong> Học viên này đã đăng nhập trên <strong>{selectedUserSummary.uniqueDevicesCount} thiết bị khác nhau</strong> trong tháng này. Vui lòng xác minh để tránh lạm dụng dịch vụ.
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Timeline list of sessions */}
                <div className="flex-1 flex flex-col">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                    Lịch sử đăng nhập ({selectedUserSummary.sessions.length} lần)
                  </h3>

                  <div className="flex-1 overflow-y-auto space-y-4 max-h-[40vh] pr-1">
                    {selectedUserSummary.sessions.map((session) => (
                      <div
                        key={session.id}
                        className="p-4 rounded-xl bg-slate-950/40 border border-slate-800/80 hover:bg-slate-900/30 transition duration-150 flex flex-col md:flex-row justify-between gap-4"
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 text-slate-200">
                            {getDeviceIcon(session.deviceType)}
                            <span className="text-xs font-semibold">
                              {session.os} &bull; {session.browser}
                            </span>
                          </div>
                          
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Clock className="w-3.5 h-3.5 text-slate-500" />
                            <span>{formatTimestamp(session.createdAt)}</span>
                          </div>
                        </div>

                        <div className="space-y-1.5 md:text-right flex-shrink-0">
                          <div className="text-xs font-mono font-bold text-[#00D2FF]">
                            IP: {session.ip}
                          </div>
                          <div className="flex items-center md:justify-end gap-1 text-xs text-slate-400">
                            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                            <span>
                              {session.city && session.city !== "Unknown City" ? session.city : ""}, {session.country}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
