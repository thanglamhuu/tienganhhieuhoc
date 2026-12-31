// Nhập cả khóa học từ một file JSON (khóa, bài học, từ vựng, bài tập).
// ID nằm sẵn trong file nên nhập lại sẽ cập nhật đúng chỗ cũ, không tạo bản trùng.
import { ChangeEvent, useRef, useState } from "react";
import { Loader2, PackagePlus } from "lucide-react";
import { collection, doc, getDoc, getDocs, setDoc, writeBatch } from "firebase/firestore";
import { db } from "../firebase";
import { UserProfile } from "../types";

const CHILDREN = ["words", "vocabSections", "quizSections"] as const;

export async function importCoursePackage(pkg: any, uid: string, onProgress: (msg: string) => void) {
  const courseId = pkg?.course?.id;
  if (!courseId || !pkg.course.title || !Array.isArray(pkg.lessons)) {
    throw new Error("File cần có course.id, course.title và danh sách lessons.");
  }
  if (pkg.lessons.some((l: any) => !l.id || !l.title)) throw new Error("Có bài học thiếu id hoặc title.");
  const now = new Date().toISOString();

  const { id: _courseId, ...course } = pkg.course;
  const courseRef = doc(db, "courses", courseId);
  const exists = (await getDoc(courseRef)).exists();
  // Khóa đã có thì giữ người tạo, danh sách thành viên và chế độ hiển thị, thứ tự hiện tại.
  if (exists) for (const k of ["isHidden", "isPrivate", "inboxMembers", "viewerEmails", "order"]) delete course[k];
  await setDoc(courseRef, exists ? course : { inboxMembers: [], viewerEmails: [], isPrivate: false, ...course, createdAt: now, createdBy: uid }, { merge: true });

  for (let i = 0; i < pkg.lessons.length; i++) {
    const { words, vocabSections, quizSections, ...lesson } = pkg.lessons[i];
    const children: Record<string, any[]> = { words, vocabSections, quizSections };
    onProgress(`Đang nhập ${i + 1}/${pkg.lessons.length}: ${lesson.title}`);
    const lessonPath = `courses/${courseId}/lessons/${lesson.id}`;
    await setDoc(doc(db, lessonPath), { createdAt: now, ...lesson, courseId }, { merge: true });

    for (const name of CHILDREN) {
      const items = children[name] || [];
      const keep = new Set(items.map((x) => x.id));
      const old = await getDocs(collection(db, lessonPath, name));
      const batch = writeBatch(db);
      // Chỉ xóa mục do chính gói này tạo trước đây; mục giáo viên tự thêm được giữ lại.
      old.docs.forEach((d) => d.data().packageId === courseId && !keep.has(d.id) && batch.delete(d.ref));
      items.forEach(({ id, ...data }, k) =>
        batch.set(doc(db, lessonPath, name, id), {
          // createdAt tăng dần để giữ đúng thứ tự trong file.
          createdAt: new Date(Date.parse(lesson.createdAt || now) + k * 1000).toISOString(),
          ...data,
          lessonId: lesson.id,
          packageId: courseId,
        }),
      );
      await batch.commit();
    }
  }
  return pkg.lessons.length as number;
}

export default function CoursePackageImport({ user, onDone }: { user: UserProfile | null; onDone: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      const pkg = JSON.parse(await file.text());
      const count = await importCoursePackage(pkg, user?.uid || "teacher", setStatus);
      setStatus(`Đã nhập ${count} bài học.`);
      onDone();
    } catch (err: any) {
      console.error(err);
      setStatus("Lỗi khi nhập khóa học: " + (err?.message || err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {status && <span className="text-sm text-slate-500" role="status">{status}</span>}
      <button
        type="button"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
        title="Nhập cả khóa học từ file JSON"
        className="flex items-center gap-1 border border-emerald-600 text-emerald-600 px-4 py-2 rounded-lg hover:bg-emerald-600 hover:text-white transition cursor-pointer font-medium text-sm disabled:opacity-60"
      >
        {busy ? <Loader2 size={18} className="animate-spin" /> : <PackagePlus size={18} />} Nhập gói khoá học
      </button>
      <input ref={inputRef} id="course-package-input" type="file" accept=".json" onChange={handleFile} className="hidden" />
    </div>
  );
}
