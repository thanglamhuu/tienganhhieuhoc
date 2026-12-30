// Trắc nghiệm chọn tranh (Listening Part 4, Odd one out, học từ qua tranh).
import AudioButton from "../../AudioButton";
import { PictureExerciseProps, PictureFrame, PictureResult, QuestionText, isPictureCorrect, isScored, usePictureExercise } from "./shared";

export default function PictureChoiceExercise(props: PictureExerciseProps) {
  const { quiz } = props;
  const ex = usePictureExercise(props);
  const scored = quiz.questions.filter(isScored);

  return (
    <PictureFrame quiz={quiz} ex={ex}>
      <div className="space-y-5">
        {quiz.questions.map((q) => {
          const value = q.isExample ? q.answer : ex.answers[q.id];
          const options = q.pictureOptions || [];
          const hasPictures = options.some((o) => o.imageUrl);
          const reveal = ex.submitted || q.isExample;
          return (
            <div key={q.id} className="space-y-2">
              <div className="flex items-start gap-2">
                <div className="flex-1"><QuestionText q={q} number={scored.indexOf(q) + 1} /></div>
                {q.speak && <AudioButton text={q.speak} iconSize={24} />}
              </div>
              {q.imageUrl && <img src={q.imageUrl} alt="" className="h-36 rounded-2xl border border-slate-200" />}
              <div className={`grid gap-3 ${hasPictures ? (options.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4") : "grid-cols-2 sm:grid-cols-4"} max-w-3xl`}>
                {options.map((o) => {
                  const right = reveal && o.id === q.answer;
                  const wrong = ex.submitted && value === o.id && o.id !== q.answer;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      disabled={reveal}
                      onClick={() => ex.setAnswer(q.id, o.id)}
                      aria-pressed={value === o.id}
                      className={`rounded-2xl border-4 bg-white overflow-hidden transition cursor-pointer disabled:cursor-default ${
                        right ? "border-emerald-500" : wrong ? "border-rose-500" : value === o.id ? "border-amber-500" : "border-slate-200 hover:border-amber-300"
                      }`}
                    >
                      {o.imageUrl && <img src={o.imageUrl} alt={`Tranh ${o.id}`} className="w-full" loading="lazy" />}
                      <span className="block py-1 px-2 text-base font-bold text-slate-800">{o.text || o.id}</span>
                    </button>
                  );
                })}
              </div>
              {ex.submitted && isScored(q) && (
                <PictureResult
                  q={q}
                  ok={isPictureCorrect(quiz.type, q, value)}
                  answerText={options.find((o) => o.id === q.answer)?.text || q.answer}
                />
              )}
            </div>
          );
        })}
      </div>
    </PictureFrame>
  );
}
