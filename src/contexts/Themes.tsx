import {
  createContext,
  useContext,
  useState,
  type PropsWithChildren,
} from "react";
import type { themeType } from "../types/themes";

const ThemeContext = createContext();

const ThemeProvider = ({ children }: PropsWithChildren) => {
  const [theme, setTheme] = useState<themeType>("light");

  const toggleTheme = (newTheme: themeType) => {
    setTheme(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export { ThemeContext, ThemeProvider };
