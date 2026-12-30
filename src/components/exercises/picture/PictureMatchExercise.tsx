// Ghép câu / tranh bên trái với tranh có chữ cái (Listening Part 3, Reading Part 1).
import { useState } from "react";
import AudioButton from "../../AudioButton";
import { PictureExerciseProps, PictureFrame, PictureResult, QuestionText, isPictureCorrect, isScored, usePictureExercise } from "./shared";

export default function PictureMatchExercise(props: PictureExerciseProps) {
  const { quiz } = props;
  const ex = usePictureExercise(props);
  const options = quiz.pictureOptions || [];
  const scored = quiz.questions.filter(isScored);
  const [active, setActive] = useState<string | null>(scored[0]?.id || null);
  const byId = (id?: string) => options.find((o) => o.id === id);
  const label = (id?: string) => (byId(id)?.text ? `${id} – ${byId(id)?.text}` : id);

  const choose = (optionId: string) => {
    if (!active || ex.submitted) return;
    ex.setAnswer(active, optionId);
    // Tự nhảy sang câu chưa làm kế tiếp để trẻ chỉ việc chạm tranh.
    const from = scored.findIndex((q) => q.id === active);
    const next = [...scored.slice(from + 1), ...scored.slice(0, from)].find((q) => !ex.answers[q.id]);
    setActive(next?.id || active);
  };

  return (
    <PictureFrame quiz={quiz} ex={ex}>
      <div className="grid gap-4 lg:grid-cols-2 items-start">
        <div className="space-y-2">
          {quiz.questions.map((q) => {
            const value = q.isExample ? q.answer : ex.answers[q.id];
            const chosen = byId(value);
            return (
              <div key={q.id} className="space-y-1">
                <div
                  onClick={() => !q.isExample && !ex.submitted && setActive(q.id)}
                  className={`flex items-center gap-3 p-2 rounded-2xl border-2 ${
                    q.isExample
                      ? "border-slate-200 bg-white"
                      : active === q.id && !ex.submitted
                        ? "!border-amber-400 ring-2 ring-amber-400/40 bg-white cursor-pointer"
                        : "border-slate-200 bg-white cursor-pointer"
                  }`}
                >
                  {q.imageUrl && <img src={q.imageUrl} alt="" className="w-20 rounded-xl shrink-0" />}
                  <div className="flex-1 min-w-0">
                    <QuestionText q={q} number={scored.indexOf(q) + 1} />
                  </div>
                  <div className="w-20 shrink-0 text-center">
                    {chosen ? (
                      <>
                        <img src={chosen.imageUrl} alt="" className="w-20 rounded-xl" />
                        <span className="text-sm font-bold text-slate-700">{chosen.text || chosen.id}</span>
                      </>
                    ) : (
                      <span className="flex items-center justify-center w-20 h-14 rounded-xl border-2 border-dashed border-slate-300 text-slate-400 text-xl font-bold">?</span>
                    )}
                  </div>
                </div>
                {ex.submitted && isScored(q) && (
                  <PictureResult q={q} ok={isPictureCorrect(quiz.type, q, value)} answerText={label(q.answer)} />
                )}
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-3 lg:sticky lg:top-2">
          {options.map((o) => (
            <div key={o.id} className="relative">
              <button
                type="button"
                disabled={ex.submitted}
                onClick={() => choose(o.id)}
                className="w-full rounded-2xl border-2 border-slate-200 bg-white overflow-hidden hover:!border-amber-400 transition cursor-pointer active:scale-95"
              >
                <img src={o.imageUrl} alt={o.text || `Tranh ${o.id}`} className="w-full" />
                <span className="block py-1 text-base font-bold text-slate-800">{o.text || o.id}</span>
              </button>
              {o.text && (
                <span className="absolute top-1 right-1 bg-white rounded-full"><AudioButton text={o.text} /></span>
              )}
            </div>
          ))}
        </div>
      </div>
    </PictureFrame>
  );
}
