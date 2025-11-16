import { useState, useContext, useEffect } from "react";
import { ThemeContext } from "../contexts/Themes";
import type { themeType } from "../types/themes";

export default function SwitchTheme() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const [themeState, setThemeState] = useState<themeType>("light");

  useEffect(() => {
    // console.log(theme);
  }, [theme]);

  return (
    <div className="*:border-[#496CB5] *:px-4 *:py-2 *:w-20 *:transition-all *:duration-400 *:ease-in-out">
      <button
        onClick={() => toggleTheme("light")}
        className={`rounded-s ${theme === "light" ? "bg-[#6888CE] text-white" : "bg-white text-dark "} border border-e-0`}
      >
        Light
      </button>
      <button
        onClick={() => toggleTheme("dark")}
        className={`rounded-e ${theme === "dark" ? "bg-[#6888CE] text-white " : "bg-white text-dark"} border border-s-0`}
      >
        Dark
      </button>
    </div>
  );
}
