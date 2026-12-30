// Nói hoặc viết tự do theo tranh, có câu mẫu để so sánh (Speaking, Writing Part 6).
import { useState } from "react";
import { Eye, EyeOff, Mic } from "lucide-react";
import AudioButton from "../../AudioButton";
import { PictureExerciseProps, PictureFrame, QuestionText, isScored, usePictureExercise } from "./shared";

const SPOKEN = "✓ đã nói";

export default function OpenAnswerExercise(props: PictureExerciseProps) {
  const { quiz } = props;
  const ex = usePictureExercise(props);
  const [shown, setShown] = useState<Record<string, boolean>>({});
  const scored = quiz.questions.filter(isScored);

  return (
    <PictureFrame quiz={quiz} ex={ex}>
      <div className="space-y-4">
        {quiz.questions.map((q) => {
          const value = ex.answers[q.id] || "";
          const spoken = value === SPOKEN;
          const show = q.isExample || ex.submitted || shown[q.id];
          return (
            <div key={q.id} className="flex flex-col sm:flex-row gap-4 bg-white border border-slate-200 rounded-2xl p-3">
              {q.imageUrl && <img src={q.imageUrl} alt="" loading="lazy" className="w-full sm:w-72 self-start rounded-xl" />}
              <div className="flex-1 space-y-2 min-w-0">
                <div className="flex items-start gap-2">
                  <div className="flex-1"><QuestionText q={q} number={scored.indexOf(q) + 1} /></div>
                  {q.speak && <AudioButton text={q.speak} iconSize={22} />}
                </div>
                {!q.isExample && (
                  <>
                    <textarea
                      rows={2}
                      value={spoken ? "" : value}
                      disabled={ex.submitted}
                      onChange={(e) => ex.setAnswer(q.id, e.target.value)}
                      placeholder={spoken ? "Con đã nói câu này rồi, giỏi lắm!" : "Con viết câu của mình ở đây…"}
                      className="w-full px-3 py-2 text-base rounded-xl border-2 border-slate-200 bg-white text-slate-800 focus:outline-none focus:border-amber-500"
                    />
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        disabled={ex.submitted}
                        onClick={() => ex.setAnswer(q.id, spoken ? "" : SPOKEN)}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold border-2 cursor-pointer ${
                          spoken ? "bg-emerald-600 border-emerald-600 text-white" : "bg-white !border-emerald-500 !text-emerald-400"
                        }`}
                      >
                        <Mic size={16} /> Con đã nói xong
                      </button>
                      <button
                        type="button"
                        onClick={() => setShown((s) => ({ ...s, [q.id]: !s[q.id] }))}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-bold border-2 border-slate-300 bg-white text-slate-700 cursor-pointer"
                      >
                        {show ? <EyeOff size={16} /> : <Eye size={16} />} Câu mẫu
                      </button>
                    </div>
                  </>
                )}
                {show && q.sampleAnswer && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-emerald-900">
                    <div className="flex items-start gap-2">
                      <p className="flex-1 font-semibold whitespace-pre-line">{q.sampleAnswer}</p>
                      <AudioButton text={q.sampleAnswer} />
                    </div>
                    {q.explanation && <p className="text-sm mt-1 whitespace-pre-line">{q.explanation}</p>}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </PictureFrame>
  );
}
