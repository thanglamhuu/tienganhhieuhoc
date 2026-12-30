// Nghe, tô màu và viết chữ vào tranh (Listening Part 5).
// Vật cần tô có đường viền khoanh sẵn (areas); chỗ khác thì đổ màu tự do như vở tô.
import { useEffect, useRef, useState } from "react";
import { Eraser } from "lucide-react";
import { PictureExerciseProps, PictureFrame, PictureResult, isPictureCorrect, isScored, usePictureExercise } from "./shared";

export const COLOURS: Record<string, { hex: string; vi: string }> = {
  red: { hex: "#ef4444", vi: "đỏ" },
  orange: { hex: "#fb923c", vi: "cam" },
  yellow: { hex: "#fde047", vi: "vàng" },
  green: { hex: "#4ade80", vi: "xanh lá" },
  blue: { hex: "#60a5fa", vi: "xanh dương" },
  purple: { hex: "#c084fc", vi: "tím" },
  pink: { hex: "#f9a8d4", vi: "hồng" },
  brown: { hex: "#b07a4b", vi: "nâu" },
  grey: { hex: "#9ca3af", vi: "xám" },
  black: { hex: "#4b5563", vi: "đen" },
};

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

// Nét vẽ in có chỗ hở; vùng đổ lớn hơn mức này coi như màu bị tràn ra nền nên bỏ qua.
const MAX_FILL = 0.05;

/** Đổ màu vùng liền nhau quanh (px, py); dừng ở nét vẽ đậm của tranh gốc. */
function floodFill(ctx: CanvasRenderingContext2D, line: Uint8Array, px: number, py: number, hex: string) {
  const { width: w, height: h } = ctx.canvas;
  if (px < 0 || py < 0 || px >= w || py >= h || line[py * w + px]) return;
  const img = ctx.getImageData(0, 0, w, h);
  const [r, g, b] = rgb(hex);
  const seen = new Uint8Array(w * h);
  const stack = [py * w + px];
  seen[stack[0]] = 1;
  let filled = 0;
  while (stack.length) {
    const i = stack.pop()!;
    if (++filled > w * h * MAX_FILL) return;
    img.data[i * 4] = r;
    img.data[i * 4 + 1] = g;
    img.data[i * 4 + 2] = b;
    if (line[i]) continue; // tô lấn 1 điểm vào viền cho kín
    const x = i % w;
    if (x > 0 && !seen[i - 1]) { seen[i - 1] = 1; stack.push(i - 1); }
    if (x < w - 1 && !seen[i + 1]) { seen[i + 1] = 1; stack.push(i + 1); }
    if (i >= w && !seen[i - w]) { seen[i - w] = 1; stack.push(i - w); }
    if (i < w * (h - 1) && !seen[i + w]) { seen[i + w] = 1; stack.push(i + w); }
  }
  ctx.putImageData(img, 0, 0);
}

export default function PictureColourExercise(props: PictureExerciseProps) {
  const { quiz } = props;
  const ex = usePictureExercise(props);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const lineRef = useRef<Uint8Array | null>(null);
  const [ready, setReady] = useState(false);
  const [colour, setColour] = useState("red");
  const [free, setFree] = useState<{ x: number; y: number; hex: string }[]>([]);

  const colourItems = quiz.questions.filter((q) => q.kind !== "write");
  const writeItems = quiz.questions.filter((q) => q.kind === "write");
  const scored = quiz.questions.filter(isScored);

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      const c = canvasRef.current;
      if (!c) return;
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext("2d", { willReadFrequently: true })!;
      ctx.drawImage(img, 0, 0);
      const d = ctx.getImageData(0, 0, c.width, c.height).data;
      const line = new Uint8Array(c.width * c.height);
      for (let i = 0; i < line.length; i++) line[i] = d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2] < 640 ? 1 : 0;
      imageRef.current = img;
      lineRef.current = line;
      setReady(true);
    };
    img.src = quiz.imageUrl || "";
  }, [quiz.imageUrl]);

  // Vẽ lại từ đầu: các mảng tô tự do, rồi đến các vật cần tô.
  useEffect(() => {
    const c = canvasRef.current;
    if (!ready || !c || !imageRef.current || !lineRef.current) return;
    const ctx = c.getContext("2d", { willReadFrequently: true })!;
    const line = lineRef.current;
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(imageRef.current, 0, 0);
    const at = (p: { x: number; y: number }) => [Math.round((p.x / 100) * c.width), Math.round((p.y / 100) * c.height)] as const;
    free.forEach((f) => floodFill(ctx, line, ...at(f), f.hex));
    colourItems.forEach((q) => {
      const name = q.isExample ? "" : ex.answers[q.id];
      if (!name || !COLOURS[name]) return;
      ctx.fillStyle = COLOURS[name].hex;
      (q.areas || []).forEach(({ points }) => {
        ctx.beginPath();
        points.forEach((p, i) => (i ? ctx.lineTo(...at(p)) : ctx.moveTo(...at(p))));
        ctx.closePath();
        ctx.fill();
      });
    });
    // Chồng nét gốc lên trên để đường viền vẫn rõ.
    ctx.globalCompositeOperation = "multiply";
    ctx.drawImage(imageRef.current, 0, 0);
    ctx.globalCompositeOperation = "source-over";
  }, [ready, ex.answers, free]);

  const tap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (ex.submitted) return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - box.left) / box.width) * 100;
    const y = ((e.clientY - box.top) / box.height) * 100;
    const ratio = box.height / box.width;
    const dist = (q: { x?: number; y?: number }) => Math.hypot(x - (q.x || 0), (y - (q.y || 0)) * ratio);
    const hit = colourItems
      .filter((q) => !q.isExample && dist(q) <= (q.r || 5))
      .sort((a, b) => dist(a) - dist(b))[0];
    if (hit) ex.setAnswer(hit.id, colour === "eraser" ? "" : colour);
    else if (colour === "eraser") setFree([]);
    else setFree((f) => [...f, { x, y, hex: COLOURS[colour].hex }]);
  };

  return (
    <PictureFrame quiz={quiz} ex={{ ...ex, reset: () => { setFree([]); ex.reset(); } }}>
      <div className="flex flex-wrap justify-center gap-2 sticky top-2 z-20 bg-white rounded-2xl p-2 border border-slate-200">
        {Object.entries(COLOURS).map(([name, c]) => (
          <button
            key={name}
            type="button"
            onClick={() => setColour(name)}
            title={`${name} – ${c.vi}`}
            aria-label={`Màu ${c.vi}`}
            style={{ backgroundColor: c.hex }}
            className={`w-10 h-10 rounded-full border-4 cursor-pointer transition ${colour === name ? "border-black scale-110 ring-4 ring-amber-400" : "border-white"}`}
          />
        ))}
        <button
          type="button"
          onClick={() => setColour("eraser")}
          title="Tẩy"
          aria-label="Tẩy màu"
          className={`w-10 h-10 rounded-full border-2 flex items-center justify-center cursor-pointer text-slate-700 ${colour === "eraser" ? "!border-amber-400 bg-amber-700" : "border-slate-300 bg-white"}`}
        >
          <Eraser size={20} />
        </button>
      </div>

      <div className="relative mx-auto w-full max-w-[21rem]">
        <canvas ref={canvasRef} onClick={tap} className="w-full rounded-2xl border border-slate-200 cursor-crosshair" />
        {writeItems.map((q) => (
          <input
            key={q.id}
            type="text"
            value={ex.answers[q.id] || ""}
            disabled={ex.submitted}
            onChange={(e) => ex.setAnswer(q.id, e.target.value)}
            placeholder="viết…"
            aria-label="Viết chữ vào tranh"
            autoComplete="off"
            style={{ left: `clamp(2.5rem, ${q.x}%, calc(100% - 2.5rem))`, top: `${q.y}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 w-20 h-7 text-center text-base font-bold rounded-lg border-2 !bg-[#ffffff] !text-[#0f172a] ${
              ex.submitted ? (isPictureCorrect(quiz.type, q, ex.answers[q.id]) ? "!border-emerald-500" : "!border-rose-500") : "!border-sky-500"
            }`}
          />
        ))}
        {ex.submitted &&
          colourItems.filter(isScored).map((q) => (
            <span
              key={q.id}
              style={{ left: `${q.x}%`, top: `${q.y}%`, width: `${(q.r || 5) * 2}%` }}
              className={`absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border-4 pointer-events-none ${
                isPictureCorrect(quiz.type, q, ex.answers[q.id]) ? "border-emerald-500" : "border-rose-500"
              }`}
            />
          ))}
      </div>

      {ex.submitted && (
        <div className="grid gap-2 sm:grid-cols-2">
          {scored.map((q) => (
            <PictureResult
              key={q.id}
              q={q}
              ok={isPictureCorrect(quiz.type, q, ex.answers[q.id])}
              answerText={q.kind === "write" ? q.answer : `${q.answer} (${COLOURS[q.answer || ""]?.vi || ""})`}
            />
          ))}
        </div>
      )}
    </PictureFrame>
  );
}
