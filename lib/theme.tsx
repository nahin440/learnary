"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type T = "dark"|"light";
const Ctx = createContext<{theme:T;toggle:()=>void}>({theme:"dark",toggle:()=>{}});

export function ThemeProvider({children}:{children:ReactNode}) {
  const [theme, setTheme] = useState<T>("dark");
  const [ready, setReady] = useState(false);

  useEffect(()=>{
    const saved = localStorage.getItem("learnry_theme") as T|null;
    const sys   = window.matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";
    const t     = saved ?? sys;
    setTheme(t);
    document.documentElement.classList.remove("dark","light");
    document.documentElement.classList.add(t);
    setReady(true);
  },[]);

  const toggle = ()=>{
    const next = theme==="dark"?"light":"dark";
    setTheme(next);
    document.documentElement.classList.remove("dark","light");
    document.documentElement.classList.add(next);
    localStorage.setItem("learnry_theme", next);
  };

  return <Ctx.Provider value={{theme,toggle}}>{children}</Ctx.Provider>;
}

export const useTheme = ()=>useContext(Ctx);
