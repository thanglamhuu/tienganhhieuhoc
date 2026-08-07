import React, { createContext, useContext, useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem("theme") as Theme;
    if (saved === "light" || saved === "dark") {
      return saved;
    }
    // Default to dark mode as per current app theme
    return "dark";
  });

  const applyTheme = (newTheme: Theme) => {
    const root = document.documentElement;
    if (newTheme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
      root.style.setProperty("--app-bg", "#030408");
      root.style.setProperty("--header-bg", "#080B11");
      root.style.setProperty("--card-bg", "#0D131F");
      root.style.setProperty("--text-primary", "#F1F5F9");
      root.style.setProperty("--text-secondary", "#94A3B8");
      root.style.setProperty("--border-color", "#1E293B");
      root.style.setProperty("--bg-gray-100", "#0f172a");
      root.style.setProperty("--bg-gray-200", "#1e293b");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
      root.style.setProperty("--app-bg", "#F8FAFC");
      root.style.setProperty("--header-bg", "#FFFFFF");
      root.style.setProperty("--card-bg", "#FFFFFF");
      root.style.setProperty("--text-primary", "#0F172A");
      root.style.setProperty("--text-secondary", "#475569");
      root.style.setProperty("--border-color", "#E2E8F0");
      root.style.setProperty("--bg-gray-100", "#f1f5f9");
      root.style.setProperty("--bg-gray-200", "#e2e8f0");
    }
  };

  useEffect(() => {
    applyTheme(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export const ThemeToggleBtn: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`p-2 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer select-none ${
        theme === "dark"
          ? "bg-slate-800 text-amber-300 hover:bg-slate-700 hover:text-amber-200 border border-slate-700"
          : "bg-slate-100 text-indigo-600 hover:bg-slate-200 hover:text-indigo-700 border border-slate-300"
      } ${className}`}
      title={theme === "dark" ? "Chuyển sang Chế độ Sáng (Light mode)" : "Chuyển sang Chế độ Tối (Dark mode)"}
      aria-label="Toggle theme"
    >
      {theme === "dark" ? (
        <>
          <Sun size={18} className="text-amber-400 animate-in spin-in-90 duration-300" />
          <span className="text-xs font-semibold text-slate-200 hidden lg:inline">Giao diện Sáng</span>
        </>
      ) : (
        <>
          <Moon size={18} className="text-indigo-600 animate-in spin-in-90 duration-300" />
          <span className="text-xs font-semibold text-slate-700 hidden lg:inline">Giao diện Tối</span>
        </>
      )}
    </button>
  );
};
