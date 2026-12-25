import React, { useState, useRef } from "react";
import { useParams, useNavigate, Link, useSearchParams } from "react-router-dom";
import Papa from "papaparse";
import { Loader2, ArrowLeft, Upload, X } from "lucide-react";
import {
  collection,
  addDoc,
  getDocs,
  query,
  updateDoc,
  doc,
} from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile } from "../types";
import { isTeacherRole } from "../utils/roles";

export default function ImportWordsPage({ user }: { user: UserProfile }) {
  const { courseId, lessonId } = useParams<{
    courseId: string;
    lessonId: string;
  }>();
  const [searchParams] = useSearchParams();
  const targetSectionId = searchParams.get("sectionId") || "default";
  const navigate = useNavigate();
  const [importData, setImportData] = useState<any[]>([]);
  const [showImportModal, setShowImportModal] = useState(false);
  const [importing, setImporting] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isTeacherRole(user?.role)) {
    return (
      <div className="p-12 text-center text-slate-500">
        Bạn không có quyền truy cập trang này.
      </div>
    );
  }

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => {
        const cleaned = header.toLowerCase().replace(/[\s_-]/g, "");
        const headerMapping: Record<string, string> = {
          english: "english",
          vietnamese: "vietnamese",
          ipa: "ipa",
          difficulty: "difficulty",
          partsofspeech: "partsOfSpeech",
          partofspeech: "partsOfSpeech",
          example: "example",
          viexample: "viexample",
          exampleipa: "exampleIpa",
          explanation: "explanation",
          thumbnail: "thumbnail",
        };
        return headerMapping[cleaned] || cleaned;
      },
      complete: async (results) => {
        if (results.errors.length > 0) {
          alert("Lỗi đọc file CSV. Vui lòng kiểm tra lại định dạng.");
          console.error(results.errors);
          return;
        }

        const validWords = results.data.filter(
          (row: any) => row.english && row.vietnamese,
        );
        if (validWords.length === 0) {
          alert(
            "Không tìm thấy từ vựng hợp lệ. Các cột yêu cầu: english, vietnamese.",
          );
          return;
        }

        setImportData(validWords);
        setShowImportModal(true);
      },
    });

    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const fetchIpa = async (word: string, retryCount = 0): Promise<string> => {
    try {
      const wordToFetch = word.trim().split(" ")[0];
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(wordToFetch)}`,
      );

      if (res.status === 429 && retryCount < 3) {
        console.warn("Rate limited, backing off...");
        await new Promise((resolve) =>
          setTimeout(resolve, 2000 * (retryCount + 1)),
        );
        return fetchIpa(word, retryCount + 1);
      }

      // Giảm tải cho API bằng cách delay một khoảng gian ngắn giữa các request
      await new Promise((resolve) => setTimeout(resolve, 600));

      if (res.ok) {
        const data = await res.json();
        const phonetics = data[0]?.phonetics || [];
        const textPhonetic = phonetics.find((p: any) => p.text)?.text;
        return textPhonetic || data[0]?.phonetic || "";
      }
    } catch (error) {
      console.error("Error fetching IPA:", error);
    }
    return "";
  };

  const confirmImport = async () => {
    if (!courseId || !lessonId || !isTeacherRole(user.role) || !importData.length)
      return;

    try {
      setImporting(true);

      // Fetch existing words to check for duplicates
      const wordsQuery = query(
        collection(db, `courses/${courseId}/lessons/${lessonId}/words`),
      );
      const existingSnapshot = await getDocs(wordsQuery);
      const existingWordsMap = new Map<string, string>(); // lowercase english -> document ID
      existingSnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.english) {
          existingWordsMap.set(data.english.trim().toLowerCase(), doc.id);
        }
      });

      let count = 0;
      let newCount = 0;
      let updateCount = 0;
      for (const word of importData) {
        const englishObj = word.english.trim();
        const wordKey = englishObj.toLowerCase();

        let ipa = word.ipa?.trim();
        if (!ipa) {
          ipa = await fetchIpa(englishObj);
        }

        let exampleIpa = word.exampleIpa?.trim();
        if (!exampleIpa && word.example) {
          exampleIpa = await fetchIpa(word.example);
        }

        const wordData = {
          english: englishObj,
          vietnamese: word.vietnamese.trim(),
          ipa: ipa || "",
          difficulty: word.difficulty?.trim() || "A1",
          partsOfSpeech: word.partsOfSpeech?.trim() || word.partOfSpeech?.trim() || "",
          example: word.example?.trim() || "",
          viexample: word.viexample?.trim() || "",
          exampleIpa: exampleIpa || "",
          explanation: word.explanation?.trim() || "",
          thumbnail: word.thumbnail?.trim() || "",
          lessonId,
          sectionId: targetSectionId,
        };

        const existingDocId = existingWordsMap.get(wordKey);

        if (existingDocId) {
          await updateDoc(
            doc(
              db,
              `courses/${courseId}/lessons/${lessonId}/words`,
              existingDocId,
            ),
            {
              ...wordData,
              updatedAt: new Date().toISOString(),
            },
          );
          updateCount++;
        } else {
          const newDoc = await addDoc(
            collection(db, `courses/${courseId}/lessons/${lessonId}/words`),
            {
              ...wordData,
              createdAt: new Date().toISOString(),
            },
          );
          existingWordsMap.set(wordKey, newDoc.id); // Add it to map just in case there are duplicates in the CSV itself
          newCount++;
        }

        count++;
        setProgress(Math.round((count / importData.length) * 100));
      }
      alert(
        `Đã import xong ${importData.length} từ!\nThêm mới: ${newCount} từ.\nCập nhật: ${updateCount} từ.`,
      );
      navigate(`/courses/${courseId}/lessons/${lessonId}`);
    } catch (err) {
      console.error(err);
      alert("Đã xảy ra lỗi trong quá trình import.");
    } finally {
      setImporting(false);
      setShowImportModal(false);
      setImportData([]);
      setProgress(0);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-8">
      <Link
        to={`/courses/${courseId}/lessons/${lessonId}`}
        className="inline-flex items-center gap-2 text-slate-500 hover:text-emerald-600 font-medium mb-6 transition"
      >
        <ArrowLeft size={20} /> Quay lại bài học
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          Import từ vựng (CSV)
        </h1>

        <div className="space-y-6">
          <div className="bg-emerald-50 rounded-xl p-6 border border-emerald-100">
            <h2 className="font-bold text-emerald-800 mb-2">
              Hướng dẫn format file CSV
            </h2>
            <p className="text-emerald-700 text-sm mb-4">
              File CSV của bạn cần có dòng đầu tiên là tiêu đề cột. Các cột bắt
              buộc: <strong>english</strong>, <strong>vietnamese</strong>. Các
              cột tùy chọn:{" "}
              <strong>
                ipa, difficulty, partsOfSpeech, example, viexample, exampleIpa, explanation,
                thumbnail
              </strong>
              .
            </p>
            <div className="bg-white/60 p-4 rounded-lg font-mono text-xs overflow-x-auto border border-emerald-200/50">
              <span className="text-slate-500">
                english,vietnamese,ipa,difficulty,partsOfSpeech,example,viexample,exampleIpa,explanation,thumbnail
              </span>
              <br />
              <span className="text-slate-700">
                hello,xin chào,/həˈloʊ/,A1,noun,hello world,chào thế giới,/həˈloʊ
                wɜrld/,dùng để chào hỏi,https://example.com/hello.jpg
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 text-white px-8 py-3 rounded-xl hover:bg-emerald-700 transition font-bold shadow-sm"
            >
              <Upload size={20} /> Chọn file CSV
            </button>
            <input
              type="file"
              accept=".csv"
              ref={fileInputRef}
              onChange={handleImportCSV}
              className="hidden"
            />
          </div>
        </div>
      </div>

      {showImportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50 rounded-t-2xl">
              <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                Xác nhận Import
                <span className="px-2.5 py-0.5 bg-emerald-100 text-emerald-700 text-sm rounded-full">
                  {importData.length} từ
                </span>
              </h2>
              <button
                onClick={() => !importing && setShowImportModal(false)}
                className={`text-slate-400 hover:text-slate-600 transition p-2 rounded-full hover:bg-slate-200 ${importing ? "opacity-50 cursor-not-allowed" : ""}`}
                disabled={importing}
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto bg-slate-50 flex-1">
              <p className="mb-4 text-slate-600">
                Tìm thấy <strong>{importData.length}</strong> từ vựng hợp lệ.
                Vui lòng kiểm tra lại trước khi lưu vào hệ thống. Các từ hoặc ví
                dụ chưa có IPA sẽ được tự động tra cứu.
              </p>

              <div className="bg-white rounded-xl border border-slate-200 overflow-hidden text-sm shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-200">
                      <th className="p-3 font-semibold text-slate-700">
                        Tiếng Anh
                      </th>
                      <th className="p-3 font-semibold text-slate-700">
                        Tiếng Việt
                      </th>
                      <th className="p-3 font-semibold text-slate-700">
                        Từ loại
                      </th>
                      <th className="p-3 font-semibold text-slate-700">
                        Ví dụ
                      </th>
                      <th className="p-3 font-semibold text-slate-700">
                        Nghĩa ví dụ
                      </th>
                      <th className="p-3 font-semibold text-slate-700">
                        Giải thích
                      </th>
                      <th className="p-3 font-semibold text-slate-700">
                        Thumbnail
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {importData.slice(0, 100).map((word, idx) => (
                      <tr key={idx} className="hover:bg-slate-50 transition">
                        <td className="p-3 font-bold text-slate-800">
                          {word.english}
                        </td>
                        <td className="p-3 text-slate-600">
                          {word.vietnamese}
                        </td>
                        <td className="p-3 text-slate-600 italic">
                          {word.partsOfSpeech || word.partOfSpeech || ""}
                        </td>
                        <td className="p-3 text-slate-600 truncate max-w-xs">
                          {word.example}
                        </td>
                        <td className="p-3 text-slate-600 truncate max-w-xs">
                          {word.viexample}
                        </td>
                        <td className="p-3 text-slate-600 truncate max-w-xs">
                          {word.explanation}
                        </td>
                        <td className="p-3 text-slate-600 truncate max-w-xs">
                          {word.thumbnail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {importData.length > 100 && (
                  <div className="p-4 text-center text-slate-500 font-medium border-t border-slate-100 bg-slate-50">
                    Và {importData.length - 100} từ vựng khác được ẩn trong bản
                    xem trước...
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 flex items-center justify-between bg-white rounded-b-2xl">
              <div className="w-48">
                {importing && (
                  <div className="flex flex-col gap-1 w-full">
                    <div className="flex justify-between text-xs text-slate-500 font-medium tracking-wide w-full">
                      <span>Tiến trình</span>
                      <span>{progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden border border-slate-200">
                      <div
                        className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowImportModal(false)}
                  className="px-6 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition disabled:opacity-50"
                  disabled={importing}
                >
                  Hủy
                </button>
                <button
                  onClick={confirmImport}
                  disabled={importing}
                  className="px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition flex items-center gap-2 shadow-sm disabled:opacity-50"
                >
                  {importing ? (
                    <>
                      <Loader2 className="animate-spin" size={18} /> Đang xử
                      lý...
                    </>
                  ) : (
                    <>
                      <Upload size={18} /> Lưu {importData.length} từ
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
