import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react"; // íconos minimalistas

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-all duration-300"
      title="Cambiar modo"
    >
      {darkMode ? (
        <Sun className="w-6 h-6 text-yellow-400 transition-transform duration-500 rotate-0" />
      ) : (
        <Moon className="w-6 h-6 text-blue-400 transition-transform duration-500 rotate-0" />
      )}
    </button>
  );
}
