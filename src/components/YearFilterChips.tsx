// Hàng thẻ "Năm thi" dùng chung cho trang khóa học và trang luyện theo dạng bài.
// Năm lấy từ tiêu đề đề thi: "[2026–2027]" → 2026 (năm diễn ra kỳ thi); không có thì lấy năm 20xx đầu tiên.
// Đề không ghi năm (đề luyện, đề mock, sách…) gom vào thẻ "Đề luyện".

export const NO_YEAR = "none";
const BASE_YEARS = ["2021", "2022", "2023", "2024", "2025", "2026"];

export function lessonYear(title: string): string {
  const t = title || "";
  const m = t.match(/\[\s*(20\d\d)\s*[–\-\/]\s*20\d\d\s*\]/) || t.match(/\b(20\d\d)\b/);
  return m ? m[1] : "";
}

/** Mục có khớp thẻ năm đang chọn không ("" = tất cả) */
export function matchYear(title: string, filter: string): boolean {
  if (!filter) return true;
  return lessonYear(title) === (filter === NO_YEAR ? "" : filter);
}

/** Đếm số mục theo năm từ danh sách tiêu đề đề thi (mỗi mục một tiêu đề) */
export function yearCountsOf(titles: string[]): Record<string, number> {
  const c: Record<string, number> = {};
  titles.forEach((t) => {
    const y = lessonYear(t) || NO_YEAR;
    c[y] = (c[y] || 0) + 1;
  });
  return c;
}

type Props = {
  /** Tiêu đề đề thi của từng mục đang lọc (bài học, hoặc bài tập → tiêu đề đề chứa nó) */
  titles: string[];
  value: string;
  onChange: (y: string) => void;
  className?: string;
};

export default function YearFilterChips({ titles, value, onChange, className = "mb-3" }: Props) {
  const counts = yearCountsOf(titles);
  const years = Object.keys(counts).filter((y) => y !== NO_YEAR);
  if (!years.length) return null; // khóa không có đề nào ghi năm: không hiện hàng lọc
  const chips = [
    "",
    ...Array.from(new Set([...BASE_YEARS, ...years])).sort((a, b) => b.localeCompare(a)),
    ...(counts[NO_YEAR] ? [NO_YEAR] : []),
  ];
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`} role="group" aria-label="Lọc theo năm thi">
      <span className="text-xs font-semibold text-slate-500 mr-1">Năm thi:</span>
      {chips.map((y) => {
        const n = y ? counts[y] || 0 : titles.length;
        const active = value === y;
        return (
          <button
            key={y || "all"}
            type="button"
            disabled={!n}
            aria-pressed={active}
            onClick={() => onChange(active && y ? "" : y)}
            className={`px-3 py-1 rounded-full text-sm font-semibold border transition-colors ${
              active
                ? "bg-emerald-600 border-emerald-600 text-white"
                : n
                  ? "bg-white border-slate-300 text-slate-700 hover:border-emerald-500"
                  : "bg-white border-slate-200 text-slate-300 cursor-not-allowed"
            }`}
          >
            {y ? (y === NO_YEAR ? "Đề luyện" : y) : "Tất cả"}
            <span className={`ml-1 text-xs ${active ? "text-emerald-100" : "text-slate-400"}`}>{n}</span>
          </button>
        );
      })}
    </div>
  );
}

export function yearFilterLabel(filter: string): string {
  return !filter ? "" : filter === NO_YEAR ? " trong nhóm đề luyện" : ` trong năm ${filter}`;
}
