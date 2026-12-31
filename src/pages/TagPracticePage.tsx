// Luyện theo dạng bài: gom các bài tập (section) cùng một dạng (thẻ tags) từ mọi đề trong khóa thành một trang.
// Mỗi bài tập vẫn lưu đáp án vào tiến độ của chính đề chứa nó (users/{uid}/lessonProgress/{lessonId}),
// nên làm ở đây hay làm trong đề đều được tính chung, điểm x/y hiện ở cả hai nơi.
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { collection, doc, getDoc, getDocs, orderBy, query, setDoc } from "firebase/firestore";
import { ArrowLeft, ChevronDown, ChevronUp, Loader2, Tags } from "lucide-react";
import { db } from "../firebase";
import { Course, Lesson, QuizSection, UserProfile } from "../types";
import MultipleChoiceExercise from "../components/exercises/MultipleChoiceExercise";
import WordBankGapFillExercise from "../components/exercises/WordBankGapFillExercise";
import KeyWordTransformation from "../components/exercises/KeyWordTransformation";
import { SectionMedia } from "../components/exercises/picture";
import { getQuizCorrectCount } from "./LessonPage";
import YearFilterChips, { matchYear, yearFilterLabel } from "../components/YearFilterChips";

type Progress = {
  quizAnswers: Record<string, Record<number, number>>;
  scrambledAnswers: Record<string, Record<string, boolean>>;
  inlineChoiceAnswers: Record<string, Record<string, string>>;
  fillInAnswers: Record<string, Record<string, string>>;
};
type Entry = { lesson: Lesson; secId: string; title: string; n: number };

const PAGE = 20;

/** Bài tập lẫn nhiều dạng (ví dụ "Câu 1–14" có cả phát âm, ngữ pháp, giao tiếp): chỉ giữ các câu mang thẻ đang lọc.
 *  `orig[i]` = vị trí gốc của câu i trong section, để đáp án vẫn lưu đúng chỗ trong tiến độ của đề. */
function tagView(quiz: QuizSection, tag: string): { view: QuizSection; orig: number[] | null } {
  const qs: any[] = (quiz as any).questions || [];
  if (!qs.some((q) => Array.isArray(q.tags))) return { view: quiz, orig: null };
  const orig = qs.map((q, i) => ((q.tags || []).includes(tag) ? i : -1)).filter((i) => i >= 0);
  if (orig.length === qs.length || orig.length === 0) return { view: quiz, orig: null };
  return { view: { ...quiz, questions: orig.map((i) => qs[i]) } as QuizSection, orig };
}
const emptyProgress = (): Progress => ({ quizAnswers: {}, scrambledAnswers: {}, inlineChoiceAnswers: {}, fillInAnswers: {} });

/** Danh sách dạng bài của khóa: thẻ → số bài tập, số câu (đọc từ lesson.quizIndex) */
export function courseTagStats(lessons: Lesson[]) {
  const m: Record<string, { sections: number; questions: number }> = {};
  lessons.forEach((l) =>
    (l.quizIndex || []).forEach((s) =>
      (s.tags || []).forEach((t) => {
        m[t] = m[t] || { sections: 0, questions: 0 };
        m[t].sections += 1;
        m[t].questions += s.tc?.[t] ?? (s.n || 0);
      }),
    ),
  );
  return Object.entries(m).sort((a, b) => b[1].questions - a[1].questions);
}

export default function TagPracticePage({ user, onRequireAuth }: { user: UserProfile | null; onRequireAuth?: () => void }) {
  const { courseId, tag: tagParam } = useParams<{ courseId: string; tag?: string }>();
  const tag = tagParam ? decodeURIComponent(tagParam) : "";
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);
  const [shown, setShown] = useState(PAGE);
  const [sections, setSections] = useState<Record<string, QuizSection | null | false>>({});
  const [progress, setProgress] = useState<Record<string, Progress>>({});
  const [year, setYear] = useState("");
  // Bài tập mặc định thu gọn, giống section trong bài học; bấm tiêu đề để mở
  const [open, setOpen] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!courseId) return;
    (async () => {
      setLoading(true);
      try {
        const c = await getDoc(doc(db, "courses", courseId));
        if (c.exists()) setCourse({ id: c.id, ...c.data() } as Course);
        const snap = await getDocs(query(collection(db, `courses/${courseId}/lessons`), orderBy("order", "asc")));
        setLessons(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Lesson));
      } finally {
        setLoading(false);
      }
    })();
  }, [courseId]);

  useEffect(() => {
    setShown(PAGE);
    setYear("");
    setOpen({});
    window.scrollTo(0, 0);
  }, [tag]);
  useEffect(() => setShown(PAGE), [year]);

  const stats = useMemo(() => courseTagStats(lessons), [lessons]);
  const allEntries: Entry[] = useMemo(
    () =>
      tag
        ? lessons.flatMap((l) =>
            (l.quizIndex || [])
              .filter((s) => (s.tags || []).includes(tag))
              .map((s) => ({ lesson: l, secId: s.id, title: s.title, n: s.tc?.[tag] ?? (s.n || 0) })),
          )
        : [],
    [lessons, tag],
  );
  const entries = useMemo(() => allEntries.filter((e) => matchYear(e.lesson.title, year)), [allEntries, year]);
  const visible = entries.slice(0, shown);

  // Tải dần nội dung bài tập và tiến độ của đề chứa nó
  useEffect(() => {
    if (!courseId) return;
    visible.forEach(async (e) => {
      const key = `${e.lesson.id}/${e.secId}`;
      if (!(key in sections)) {
        setSections((p) => ({ ...p, [key]: p[key] ?? null }));
        const d = await getDoc(doc(db, `courses/${courseId}/lessons/${e.lesson.id}/quizSections/${e.secId}`));
        setSections((p) => ({ ...p, [key]: d.exists() ? ({ id: d.id, ...d.data() } as QuizSection) : false }));
      }
      if (user?.uid && !(e.lesson.id in progress)) {
        setProgress((p) => ({ ...p, [e.lesson.id]: p[e.lesson.id] || emptyProgress() }));
        const d = await getDoc(doc(db, `users/${user.uid}/lessonProgress/${e.lesson.id}`));
        if (d.exists()) {
          const x = d.data();
          setProgress((p) => ({
            ...p,
            [e.lesson.id]: {
              quizAnswers: x.quizAnswers || {},
              scrambledAnswers: x.scrambledAnswers || {},
              inlineChoiceAnswers: x.inlineChoiceAnswers || {},
              fillInAnswers: x.fillInAnswers || {},
            },
          }));
        }
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, tag, shown, year, entries.length, user?.uid]);

  const save = (
    lessonId: string,
    field: "quizAnswers" | "fillInAnswers",
    secId: string,
    ans: any,
    view?: { quiz: QuizSection; orig: number[] | null },
  ) => {
    setProgress((p) => {
      const cur = p[lessonId] || emptyProgress();
      let val = ans;
      if (view?.orig) {
        const old: Record<string, any> = { ...((cur[field] as any)[secId] || {}) };
        if (field === "quizAnswers") {
          // chỉ số câu trong bản lọc → chỉ số gốc
          view.orig.forEach((o) => delete old[o]);
          Object.entries(ans || {}).forEach(([k, v]) => (old[view.orig![Number(k)]] = v));
        } else {
          // đáp án điền từ theo id câu (hoặc id câu_ô trống): thay phần của các câu đang hiện, giữ phần còn lại
          const ids = ((view.quiz as any).questions || []).map((q: any) => String(q.id));
          Object.keys(old).forEach((k) => ids.some((id: string) => k === id || k.startsWith(id + "_")) && delete old[k]);
          Object.assign(old, ans || {});
        }
        val = old;
      }
      const next = { ...cur, [field]: { ...cur[field], [secId]: val } } as Progress;
      if (user?.uid) {
        setDoc(doc(db, `users/${user.uid}/lessonProgress/${lessonId}`), { ...next, updatedAt: new Date().toISOString() }).catch((e) =>
          console.error(e),
        );
      }
      return { ...p, [lessonId]: next };
    });
  };

  if (loading)
    return (
      <div className="flex justify-center p-12">
        <Loader2 className="animate-spin text-emerald-600" size={32} />
      </div>
    );

  const back = tag ? `/courses/${courseId}/dang-bai` : `/courses/${courseId}`;
  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-6">
      <Link to={back} className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-emerald-600 mb-3">
        <ArrowLeft size={16} /> {tag ? "Các dạng bài" : course?.title || "Khóa học"}
      </Link>

      {!tag ? (
        <>
          <h1 className="text-2xl font-bold text-slate-800 mb-1 flex items-center gap-2">
            <Tags className="text-emerald-600" /> Luyện theo dạng bài
          </h1>
          <p className="text-sm text-slate-500 mb-5">
            Chọn một dạng để làm liền các bài tập cùng dạng trích từ mọi đề trong khóa. Làm ở đây hay trong đề đều được tính chung.
          </p>
          {stats.length === 0 ? (
            <div className="text-slate-500 text-sm">Khóa này chưa có bài tập gắn dạng bài.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {stats.map(([t, s]) => (
                <Link
                  key={t}
                  to={`/courses/${courseId}/dang-bai/${encodeURIComponent(t)}`}
                  className="block bg-white border border-slate-200 rounded-xl p-4 hover:border-emerald-500 hover:shadow-sm transition"
                >
                  <div className="font-bold text-slate-800">{t}</div>
                  <div className="text-xs text-slate-500 mt-1">
                    {s.sections} bài tập · {s.questions} câu
                  </div>
                </Link>
              ))}
            </div>
          )}
        </>
      ) : (
        <>
          <h1 className="text-2xl font-bold text-slate-800 mb-1">{tag}</h1>
          <p className="text-sm text-slate-500 mb-4">
            {entries.length} bài tập · {entries.reduce((a, e) => a + e.n, 0)} câu, trích từ các đề trong khóa {course?.title || ""}.
            {!user && " Đăng nhập để lưu kết quả."}
          </p>
          <YearFilterChips titles={allEntries.map((e) => e.lesson.title)} value={year} onChange={setYear} />
          {visible.length > 0 && (
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => {
                  const allOpen = visible.every((e) => open[`${e.lesson.id}/${e.secId}`]);
                  setOpen((o) => {
                    const n = { ...o };
                    visible.forEach((e) => (n[`${e.lesson.id}/${e.secId}`] = !allOpen));
                    return n;
                  });
                }}
                className="text-xs font-semibold text-slate-500 hover:text-amber-700"
              >
                {visible.every((e) => open[`${e.lesson.id}/${e.secId}`]) ? "Thu gọn tất cả" : "Mở tất cả"}
              </button>
            </div>
          )}
          {entries.length === 0 && (
            <div className="text-slate-500 text-sm">Không có bài tập nào thuộc dạng này{yearFilterLabel(year)}.</div>
          )}
          <div className="space-y-4">
            {visible.map((e, i) => {
              const key = `${e.lesson.id}/${e.secId}`;
              const full = sections[key];
              const pr = progress[e.lesson.id] || emptyProgress();
              const tv = full ? tagView(full, tag) : null;
              const quiz = full ? tv!.view : full;
              // đáp án trắc nghiệm của bản lọc: lấy theo vị trí gốc
              const mcqAns: Record<number, number> | undefined =
                full && tv!.orig
                  ? Object.fromEntries(
                      tv!.orig
                        .map((o, i) => [i, pr.quizAnswers[full.id]?.[o]] as [number, number | undefined])
                        .filter(([, v]) => v !== undefined),
                    ) as Record<number, number>
                  : full
                    ? pr.quizAnswers[full.id]
                    : undefined;
              const st = quiz
                ? getQuizCorrectCount(quiz, { ...pr.quizAnswers, [quiz.id]: mcqAns || {} }, pr.scrambledAnswers, pr.inlineChoiceAnswers, pr.fillInAnswers)
                : null;
              const vw = quiz && tv ? { quiz, orig: tv.orig } : undefined;
              const isOpen = !!open[key];
              const toggle = () => setOpen((o) => ({ ...o, [key]: !o[key] }));
              return (
                <div key={key} id={`quiz-${e.secId}`} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                  <div
                    onClick={toggle}
                    className={`px-4 py-3 bg-amber-50 ${isOpen ? "border-b border-amber-100" : ""} flex items-start justify-between gap-3 cursor-pointer select-none hover:bg-amber-100/60 transition`}
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-slate-800">
                        {i + 1}. {e.title}
                      </div>
                      {tv?.orig && (
                        <div className="text-xs text-amber-700">
                          {tv.orig.length} câu dạng {tag} (bài gốc có {((full as any)?.questions || []).length} câu)
                        </div>
                      )}
                      <Link
                        to={`/courses/${courseId}/lessons/${e.lesson.id}#quiz-${e.secId}`}
                        onClick={(ev) => ev.stopPropagation()}
                        className="text-xs text-slate-500 hover:text-emerald-600"
                      >
                        Trích từ: {e.lesson.title}
                      </Link>
                    </div>
                    <div className="shrink-0 flex items-center gap-2">
                    {st && st.total > 0 && (
                      <div
                        className={`shrink-0 text-xs font-bold px-2 py-0.5 rounded-lg border ${
                          st.correct === st.total
                            ? "text-emerald-600 bg-emerald-50 border-emerald-200"
                            : "text-slate-500 bg-slate-100 border-slate-200"
                        }`}
                        title="Số câu đúng / tổng số câu"
                      >
                        {st.correct}/{st.total}
                      </div>
                    )}
                      <div className="flex items-center gap-1 text-xs font-semibold text-slate-500">
                        <span className="hidden sm:inline">{isOpen ? "Thu gọn" : "Hiện nội dung"}</span>
                        {isOpen ? (
                          <ChevronUp size={18} className="text-amber-600" strokeWidth={3} />
                        ) : (
                          <ChevronDown size={18} className="text-amber-600" strokeWidth={3} />
                        )}
                      </div>
                    </div>
                  </div>
                  {isOpen && (
                  <div className="p-2 sm:p-3">
                    {quiz === undefined || quiz === null ? (
                      <div className="flex justify-center p-6">
                        <Loader2 className="animate-spin text-emerald-600" size={22} />
                      </div>
                    ) : quiz === false ? (
                      <div className="text-sm text-slate-500 p-3">Không tải được bài tập này.</div>
                    ) : (
                      <>
                        <SectionMedia quiz={quiz} />
                        {quiz.type === "word_bank_gap_fill" ? (
                          <WordBankGapFillExercise
                            quiz={quiz}
                            user={user}
                            courseId={courseId}
                            lessonId={e.lesson.id}
                            initialAnswers={pr.fillInAnswers[quiz.id]}
                            onAnswersChange={(qId, a) => save(e.lesson.id, "fillInAnswers", qId, a, vw)}
                            onRequireAuth={onRequireAuth}
                          />
                        ) : quiz.type === "key_word_transformation" ? (
                          <KeyWordTransformation
                            quiz={quiz}
                            user={user}
                            courseId={courseId}
                            lessonId={e.lesson.id}
                            initialAnswers={pr.fillInAnswers[quiz.id]}
                            onAnswersChange={(qId, a) => save(e.lesson.id, "fillInAnswers", qId, a, vw)}
                            onRequireAuth={onRequireAuth}
                          />
                        ) : !quiz.type || quiz.type === "imported" || quiz.type === "manual" ? (
                          <MultipleChoiceExercise
                            quiz={quiz}
                            user={user}
                            courseId={courseId}
                            lessonId={e.lesson.id}
                            initialAnswers={mcqAns}
                            onAnswersChange={(qId, a) => save(e.lesson.id, "quizAnswers", qId, a, vw)}
                            onRequireAuth={onRequireAuth}
                          />
                        ) : (
                          <Link to={`/courses/${courseId}/lessons/${e.lesson.id}`} className="text-sm text-emerald-600 underline">
                            Mở bài tập này trong đề
                          </Link>
                        )}
                      </>
                    )}
                  </div>
                  )}
                </div>
              );
            })}
          </div>
          {shown < entries.length && (
            <div className="text-center mt-6">
              <button
                type="button"
                onClick={() => setShown((s) => s + PAGE)}
                className="px-5 py-2 rounded-xl border border-emerald-600 text-emerald-700 font-semibold hover:bg-emerald-600 hover:text-white transition"
              >
                Xem thêm bài tập ({entries.length - shown} còn lại)
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
