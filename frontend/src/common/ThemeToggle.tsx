import { Moon, Sun } from "lucide-react";
import { useThemeStore } from "../stores/useThemeStore";

const ThemeToggle = ({ className = "btn-icon" }: { className?: string }) => {
  const { theme, toggleTheme } = useThemeStore((state) => state);
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={className}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {isDark ? <Sun className="size-5" /> : <Moon className="size-5" />}
    </button>
  );
};

export default ThemeToggle;
