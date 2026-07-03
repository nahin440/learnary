"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type T = "dark" | "light";
const Ctx = createContext<{ theme: T; toggle: () => void }>({ theme: "dark", toggle: () => {} });

/**
 * Dark is the CSS default (no class required — see globals.css).
 * Light mode is applied purely by adding a single "light" class to <html>.
 * We NEVER add/remove two classes in the same operation, which is what
 * previously caused a flash: a brief moment with neither class present
 * meant the scoped CSS variables were undefined and the browser fell
 * back to its default white canvas before the correct theme reapplied.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<T>("dark");

  useEffect(() => {
    const saved = localStorage.getItem("learnary_theme") as T | null;
    const sys = window.matchMedia("(prefers-color-scheme:dark)").matches ? "dark" : "light";
    const t = saved ?? sys;
    setTheme(t);
    if (t === "light") document.documentElement.classList.add("light");
    else document.documentElement.classList.remove("light");
  }, []);

  const toggle = () => {
    setTheme(prev => {
      const next: T = prev === "dark" ? "light" : "dark";
      if (next === "light") document.documentElement.classList.add("light");
      else document.documentElement.classList.remove("light");
      localStorage.setItem("learnary_theme", next);
      return next;
    });
  };

  return <Ctx.Provider value={{ theme, toggle }}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
