// Nối tên với người trong tranh (Listen and draw lines) và tìm điểm khác nhau (picture_find).
import { useState } from "react";
import { PictureExerciseProps, PictureFrame, PictureResult, isPictureCorrect, isScored, usePictureExercise } from "./shared";

export default function PictureLabelExercise(props: PictureExerciseProps) {
  return props.quiz.type === "picture_find" ? <FindDifferences {...props} /> : <LabelPicture {...props} />;
}

function LabelPicture(props: PictureExerciseProps) {
  const { quiz } = props;
  const ex = usePictureExercise(props);
  const [name, setName] = useState<string | null>(null);
  const [spot, setSpot] = useState<string | null>(null);
  const example = quiz.questions.find((q) => q.isExample);
  const scored = quiz.questions.filter(isScored);

  // Mỗi tên gắn cho một người (hai người trùng tên thì hai lần): gắn quá số đó thì gỡ chỗ cũ nhất.
  const assign = (id: string, label: string) => {
    const next = { ...ex.answers };
    const limit = Math.max(1, scored.filter((q) => q.answer === label).length);
    const old = Object.keys(next).filter((k) => k !== id && next[k] === label);
    old.slice(0, Math.max(0, old.length - limit + 1)).forEach((k) => delete next[k]);
    delete next[id];
    next[id] = label;
    ex.update(next);
    setName(null);
    setSpot(null);
  };
  const clickSpot = (id: string) => {
    if (ex.submitted) return;
    if (name) assign(id, name);
    else if (ex.answers[id]) ex.setAnswer(id, "");
    else setSpot(spot === id ? null : id);
  };
  const used = new Set(Object.values(ex.answers));

  return (
    <PictureFrame quiz={quiz} ex={ex}>
      <div className="flex flex-wrap justify-center gap-2 sticky top-2 z-20 bg-white rounded-2xl p-2 border border-slate-200">
        {(quiz.wordBank || []).map((label) => {
          const isExample = example?.answer === label;
          return (
            <button
              key={label}
              type="button"
              disabled={ex.submitted || isExample}
              onClick={() => (spot ? assign(spot, label) : setName(name === label ? null : label))}
              className={`px-4 py-2 rounded-full text-base font-bold border-2 transition cursor-pointer disabled:cursor-default ${
                name === label
                  ? "bg-amber-400 border-amber-600 text-black"
                  : used.has(label) || isExample
                    ? "bg-slate-100 border-slate-200 text-slate-400"
                    : "bg-amber-50 border-amber-300 text-amber-900"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <div className="relative mx-auto w-full max-w-[21rem] select-none">
        <img src={quiz.imageUrl} alt="Tranh của bài" className="w-full rounded-2xl" draggable={false} />
        {quiz.questions.map((q) => {
          const value = q.isExample ? q.answer : ex.answers[q.id];
          const ok = isPictureCorrect(quiz.type, q, value);
          const state = q.isExample
            ? "bg-slate-600 border-white text-white"
            : ex.submitted && !q.isDecoy
              ? ok ? "bg-emerald-600 border-white text-white" : "bg-rose-600 border-white text-white"
              : ex.submitted && value
                ? "bg-rose-600 border-white text-white"
                : spot === q.id
                  ? "bg-amber-400 border-slate-900 text-black"
                  : value
                    ? "bg-sky-600 border-white text-white"
                    : "bg-white/90 border-sky-600 text-sky-700";
          return (
            <button
              key={q.id}
              type="button"
              disabled={q.isExample}
              onClick={() => clickSpot(q.id)}
              aria-label={value ? `Người này là ${value}` : "Chọn người này"}
              style={{ left: `${q.x}%`, top: `${q.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-5 h-5 px-1 rounded-full border shadow text-[11px] leading-none font-bold cursor-pointer before:absolute before:-inset-1.5 before:content-[''] ${state}`}
            >
              {ex.submitted && !ok && q.answer ? q.answer : value || "?"}
            </button>
          );
        })}
      </div>

      {ex.submitted && (
        <div className="grid gap-2 sm:grid-cols-2">
          {scored.map((q) => (
            <PictureResult key={q.id} q={q} ok={isPictureCorrect(quiz.type, q, ex.answers[q.id])} answerText={q.answer} />
          ))}
        </div>
      )}
    </PictureFrame>
  );
}

function FindDifferences(props: PictureExerciseProps) {
  const { quiz } = props;
  const ex = usePictureExercise(props);
  const [miss, setMiss] = useState<{ x: number; y: number } | null>(null);
  const scored = quiz.questions.filter(isScored);

  const tap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (ex.submitted) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;
    // Bán kính r tính theo % chiều rộng tranh.
    const ratio = box.height / box.width;
    const hit = scored.find((q) => Math.hypot(x - (q.x || 0), (y - (q.y || 0)) * ratio) <= (q.r || 8));
    if (hit) {
      setMiss(null);
      ex.setAnswer(hit.id, "1");
    } else setMiss({ x, y });
  };

  return (
    <PictureFrame quiz={quiz} ex={ex}>
      <div className="grid gap-3 md:grid-cols-2 max-w-2xl mx-auto">
        <img src={quiz.imageUrl} alt="Tranh 1" className="w-full rounded-2xl border border-slate-200" />
        <div className="relative cursor-pointer select-none" onClick={tap}>
          <img src={quiz.imageUrl2} alt="Tranh 2, chạm vào chỗ khác tranh 1" className="w-full rounded-2xl border border-slate-200" draggable={false} />
          {quiz.questions.map((q) =>
            q.isExample || ex.answers[q.id] || ex.submitted ? (
              <span
                key={q.id}
                style={{ left: `${q.x}%`, top: `${q.y}%`, width: `${(q.r || 8) * 2}%` }}
                className={`absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border-4 pointer-events-none ${
                  q.isExample ? "border-slate-500" : ex.answers[q.id] ? "border-emerald-500" : "border-rose-500"
                }`}
              />
            ) : null,
          )}
          {miss && !ex.submitted && (
            <span
              style={{ left: `${miss.x}%`, top: `${miss.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 text-3xl font-black text-rose-600 pointer-events-none"
            >
              ✕
            </span>
          )}
        </div>
      </div>
      <p className="text-center text-base font-bold text-slate-700">Đã tìm thấy {ex.stats.correct} / {ex.stats.total} chỗ khác nhau</p>
      <div className="grid gap-2">
        {quiz.questions
          .filter((q) => q.isExample || ex.answers[q.id] || ex.submitted)
          .map((q) =>
            q.isExample ? (
              <p key={q.id} className="text-sm text-slate-600 whitespace-pre-line"><b>Ví dụ:</b> {q.explanation}</p>
            ) : (
              <PictureResult key={q.id} q={q} ok={!!ex.answers[q.id]} />
            ),
          )}
      </div>
    </PictureFrame>
  );
}
