import { useState, useEffect } from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronUp,
  Edit2,
  ImageIcon,
  Play,
  Video,
  Check,
  X,
} from "lucide-react";
import { updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { Lesson, UserProfile } from "../types";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { isTeacherRole } from "../utils/roles";

interface ReadingSectionProps {
  user: UserProfile | null;
  courseId: string;
  lessonId: string;
  lesson: Lesson;
  isCollapsed: boolean;
  onToggle: () => void;
  onRefresh: () => void;
}

export default function ReadingSection({
  user,
  courseId,
  lessonId,
  lesson,
  isCollapsed,
  onToggle,
  onRefresh,
}: ReadingSectionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [readingContent, setReadingContent] = useState("");
  const [readingVideo, setReadingVideo] = useState("");
  const [readingAudio, setReadingAudio] = useState("");
  const [readingImage, setReadingImage] = useState("");

  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState("");

  useEffect(() => {
    setReadingContent(lesson.readingContent || "");
    setReadingVideo(lesson.readingVideoUrl || "");
    setReadingAudio(lesson.readingAudioUrl || "");
    setReadingImage(lesson.readingImageUrl || "");
    setTempTitle(lesson.readingTitle || "Reading / Bài đọc");
  }, [lesson]);

  const handleSaveReading = async () => {
    if (!courseId || !lessonId || !isTeacherRole(user?.role)) return;
    try {
      await updateDoc(doc(db, `courses/${courseId}/lessons`, lessonId), {
        readingContent,
        readingVideoUrl: readingVideo,
        readingAudioUrl: readingAudio,
        readingImageUrl: readingImage,
      });
      setIsEditing(false);
      onRefresh();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi lưu đoạn văn");
    }
  };

  const handleSaveTitle = async () => {
    if (!tempTitle.trim() || !isTeacherRole(user?.role) || !courseId || !lessonId) return;
    try {
      await updateDoc(doc(db, `courses/${courseId}/lessons`, lessonId), {
        readingTitle: tempTitle.trim(),
      });
      setIsEditingTitle(false);
      onRefresh();
    } catch (e) {
      console.error(e);
      alert("Lỗi khi lưu tiêu đề bài đọc");
    }
  };

  const hasReadingContent = !!(
    lesson.readingContent?.trim() ||
    lesson.readingVideoUrl?.trim() ||
    lesson.readingAudioUrl?.trim() ||
    lesson.readingImageUrl?.trim()
  );

  if (!isTeacherRole(user?.role) && !hasReadingContent) {
    return null;
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-8">
      <div
        className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between cursor-pointer"
        onClick={onToggle}
      >
        <div className="flex items-center gap-2">
          <BookOpen className="tahhXanh" size={24} />
          {isEditingTitle && isTeacherRole(user?.role) ? (
            <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
              <input
                type="text"
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSaveTitle();
                  if (e.key === "Escape") setIsEditingTitle(false);
                }}
                className="px-2 py-1 text-sm border-2 border-blue-500 rounded-lg focus:outline-none font-bold text-slate-800 bg-white"
                autoFocus
              />
              <button
                onClick={handleSaveTitle}
                className="p-1 text-emerald-600 hover:bg-emerald-50 rounded transition cursor-pointer"
              >
                <Check size={16} />
              </button>
              <button
                onClick={() => {
                  setTempTitle(lesson.readingTitle || "Reading / Bài đọc");
                  setIsEditingTitle(false);
                }}
                className="p-1 text-red-500 hover:bg-red-50 rounded transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 group">
              <h2 className="text-xl font-bold text-slate-800">
                {lesson.readingTitle || "Reading / Bài đọc"}
              </h2>
              {isTeacherRole(user?.role) && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setTempTitle(lesson.readingTitle || "Reading / Bài đọc");
                    setIsEditingTitle(true);
                  }}
                  className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded opacity-0 group-hover:opacity-100 transition cursor-pointer"
                  title="Sửa tiêu đề"
                >
                  <Edit2 size={14} />
                </button>
              )}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3">
          {isTeacherRole(user?.role) && !isEditing && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEditing(true);
                if (isCollapsed) onToggle();
              }}
              className="flex items-center gap-1 bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg hover:bg-amber-200 transition text-sm font-medium"
            >
              <Edit2 size={16} /> Chỉnh sửa
            </button>
          )}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-amber-700 transition">
            <span>{isCollapsed ? "Hiện nội dung" : "Thu gọn"}</span>
            {isCollapsed ? (
              <ChevronDown size={18} className="text-amber-600" strokeWidth={3} />
            ) : (
              <ChevronUp size={18} className="text-amber-600" strokeWidth={3} />
            )}
          </div>
        </div>
      </div>

      {!isCollapsed && (
        <div className="p-6">
          {isEditing && isTeacherRole(user?.role) ? (
            <div className="space-y-4 bg-slate-50 p-6 rounded-xl border border-slate-200 relative">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">
                  Nội dung bài đọc (Hỗ trợ Markdown)
                </label>
                <textarea
                  value={readingContent}
                  onChange={(e) => setReadingContent(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-3 border border-slate-300 rounded-xl focus:ring-blue-500 focus:border-blue-500 font-sans"
                  placeholder="Nhập nội dung bài đọc..."
                />
                <div className="text-xs text-slate-500 mt-2 space-y-1 bg-slate-100/80 p-3 rounded-lg border border-slate-200">
                  <p className="font-semibold text-slate-700">Cú pháp Hỗ trợ Markdown:</p>
                  <ul className="list-disc list-inside space-y-0.5 text-slate-600">
                    <li>Định dạng chữ: <code># Tiêu đề</code>, <code>**Chữ đậm**</code>, <code>*Chữ nghiêng*</code>, <code>- Danh sách</code></li>
                    <li>Tạo bảng dữ liệu (Table): <code>| Tiêu đề 1 | Tiêu đề 2 |</code> phân cách bằng dấu <code>|</code> và hàng gạch <code>|---|---|</code></li>
                    <li>Chèn hình ảnh: <code>![Tên ảnh](URL_ảnh)</code></li>
                    <li>Liên kết / Audio / YouTube: <code>[Tiêu đề](URL_liên_kết)</code> hoặc dán trực tiếp liên kết.</li>
                  </ul>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="flex items-center gap-1 block text-sm font-medium text-slate-700 mb-1">
                    <Video size={14} /> Video URL (YouTube/MP4)
                  </label>
                  <input
                    type="text"
                    value={readingVideo}
                    onChange={(e) => setReadingVideo(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1 block text-sm font-medium text-slate-700 mb-1">
                    <Play size={14} /> Audio URL
                  </label>
                  <input
                    type="text"
                    value={readingAudio}
                    onChange={(e) => setReadingAudio(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="https://..."
                  />
                </div>
                <div>
                  <label className="flex items-center gap-1 block text-sm font-medium text-slate-700 mb-1">
                    <ImageIcon size={14} /> Image URL
                  </label>
                  <input
                    type="text"
                    value={readingImage}
                    onChange={(e) => setReadingImage(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg"
                    placeholder="https://..."
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Huỷ
                </button>
                <button
                  onClick={handleSaveReading}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold"
                >
                  Lưu thay đổi
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {readingImage && (
                <img
                  src={readingImage}
                  alt="Reading"
                  className="w-full h-auto rounded-xl shadow-md"
                  referrerPolicy="no-referrer"
                />
              )}

              {lesson.readingContent && (
                <div className="prose prose-slate max-w-none text-slate-800 leading-relaxed markdown-body overflow-x-auto">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    rehypePlugins={[rehypeRaw]}
                    components={{
                      table: ({ children }) => (
                        <div className="overflow-x-auto my-4 rounded-xl border border-slate-700/80 shadow-md">
                          <table className="w-full text-left border-collapse text-sm min-w-full">
                            {children}
                          </table>
                        </div>
                      ),
                      thead: ({ children }) => (
                        <thead className="bg-slate-800/90 text-amber-400 font-bold border-b border-slate-700">
                          {children}
                        </thead>
                      ),
                      tbody: ({ children }) => (
                        <tbody className="divide-y divide-slate-700/60 bg-slate-900/40 text-slate-200">
                          {children}
                        </tbody>
                      ),
                      tr: ({ children }) => (
                        <tr className="hover:bg-slate-800/60 transition-colors">
                          {children}
                        </tr>
                      ),
                      th: ({ children }) => (
                        <th className="px-4 py-3 font-bold border-r last:border-r-0 border-slate-700/80 text-amber-400 align-top">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="px-4 py-2.5 border-r last:border-r-0 border-slate-700/80 text-slate-200 align-top">
                          {children}
                        </td>
                      ),
                      p: ({ children }) => (
                        <p className="mb-3 last:mb-0 leading-relaxed text-slate-200">
                          {children}
                        </p>
                      ),
                      h1: ({ children }) => (
                        <h1 className="text-2xl font-bold text-slate-100 my-4 border-b border-slate-700 pb-2">
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className="text-xl font-bold text-slate-100 my-3">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-lg font-bold text-slate-200 my-2">
                          {children}
                        </h3>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-blue-500 pl-4 py-2 my-3 bg-blue-950/40 text-slate-300 italic rounded-r-lg">
                          {children}
                        </blockquote>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc list-inside space-y-1 my-2 pl-2 text-slate-200">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal list-inside space-y-1 my-2 pl-2 text-slate-200">
                          {children}
                        </ol>
                      ),
                      a: ({ href, children }) => (
                        <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
                          {children}
                        </a>
                      ),
                    }}
                  >
                    {lesson.readingContent}
                  </ReactMarkdown>
                </div>
              )}

              {readingVideo && (
                <div className="aspect-video w-full rounded-xl overflow-hidden shadow-lg border border-slate-200 mt-6">
                  <iframe
                    className="w-full h-full"
                    src={
                      readingVideo.includes("youtube.com")
                        ? readingVideo.replace("watch?v=", "embed/")
                        : readingVideo
                    }
                    title="Lesson Video"
                    allowFullScreen
                  />
                </div>
              )}
              {readingAudio && (
                <div className="flex flex-col items-center justify-center p-6 bg-blue-50 rounded-xl border border-blue-100 w-full mt-6">
                  <Play className="text-blue-600 mb-2" size={32} />
                  <p className="text-sm font-bold text-blue-800 mb-4">
                    Bài nghe âm thanh
                  </p>
                  <audio controls className="w-full">
                    <source src={readingAudio} type="audio/mpeg" />
                    Trình duyệt không hỗ trợ audio.
                  </audio>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
