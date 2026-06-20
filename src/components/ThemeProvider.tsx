"use client";
import { createContext, useContext, useEffect, useState } from "react";
type Theme = "dark" | "light";
const Ctx = createContext<{ theme: Theme; toggle: () => void }>({ theme: "dark", toggle: () => {} });
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  useEffect(() => {
    const t = (document.documentElement.getAttribute("data-theme") || "dark") as Theme;
    setTheme(t);
  }, []);
  const toggle = () => {
    const n = theme === "dark" ? "light" : "dark";
    setTheme(n);
    document.documentElement.setAttribute("data-theme", n);
  };
  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}
export const useTheme = () => useContext(Ctx);
