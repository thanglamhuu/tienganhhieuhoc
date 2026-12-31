import { Eye, EyeOff, KeyRound } from "lucide-react";
import { CourseVisibility } from "../utils/courses";

const OPTIONS = [
  { value: "public", label: "Công khai", icon: Eye, active: "bg-emerald-600 text-white shadow" },
  { value: "private", label: "Riêng tư", icon: KeyRound, active: "bg-blue-600 text-white shadow" },
  { value: "hidden", label: "Ẩn", icon: EyeOff, active: "bg-amber-600 text-white shadow" },
] as const;

export default function VisibilityPicker({
  value,
  onChange,
  disabled,
}: {
  value: CourseVisibility;
  onChange: (v: CourseVisibility) => void;
  disabled?: boolean;
}) {
  return (
    <div role="group" aria-label="Chế độ hiển thị" className="inline-flex items-center bg-slate-900 border border-slate-800 rounded-xl p-1 shrink-0">
      {OPTIONS.map(({ value: v, label, icon: Icon, active }) => (
        <button
          key={v}
          type="button"
          disabled={disabled}
          aria-pressed={value === v}
          onClick={() => value !== v && onChange(v)}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 disabled:opacity-60 ${
            value === v ? active : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <Icon size={14} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
