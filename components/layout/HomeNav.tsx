"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { RiFireFill, RiSunLine, RiMoonLine, RiMenuLine, RiCloseLine, RiArrowRightLine } from "react-icons/ri";

export default function HomeNav() {
  const { theme, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const isDark = theme === "dark";

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22,1,0.36,1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? (isDark ? "rgba(7,14,26,0.92)" : "rgba(240,249,255,0.92)") : "transparent",
          backdropFilter: scrolled ? "blur(20px)" : "none",
          borderBottom: scrolled ? `1px solid var(--bdr)` : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <motion.div animate={{ rotate:360 }} transition={{ duration:20, repeat:Infinity, ease:"linear" }}
              className="w-9 h-9 rounded-xl flex items-center justify-center shadow-sky-sm"
              style={{ background:"linear-gradient(135deg,#0ea5e9,#0369a1)" }}>
              <RiFireFill className="text-white text-lg"/>
            </motion.div>
            <span className="font-display text-xl" style={{ color:"var(--txt)" }}>learnry</span>
          </Link>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-1">
            {["Features","Exams","Courses","Leaderboard","Community"].map(l => (
              <a key={l} href={`#${l.toLowerCase()}`}
                className="px-4 py-2 rounded-xl text-sm font-medium transition-all hover:text-brand"
                style={{ color:"var(--mut)" }}
                onMouseEnter={e=>(e.currentTarget.style.background="rgba(14,165,233,.08)")}
                onMouseLeave={e=>(e.currentTarget.style.background="")}>
                {l}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <motion.button whileHover={{ scale:1.1 }} whileTap={{ scale:0.9 }} onClick={toggle}
              className="w-9 h-9 rounded-xl flex items-center justify-center glass" aria-label="Toggle theme">
              <AnimatePresence mode="wait" initial={false}>
                {isDark
                  ? <motion.span key="s" initial={{ rotate:-90,opacity:0 }} animate={{ rotate:0,opacity:1 }} exit={{ rotate:90,opacity:0 }} transition={{ duration:.2 }}><RiSunLine className="text-yellow-400 text-lg"/></motion.span>
                  : <motion.span key="m" initial={{ rotate:90,opacity:0 }} animate={{ rotate:0,opacity:1 }} exit={{ rotate:-90,opacity:0 }} transition={{ duration:.2 }}><RiMoonLine className="text-brand text-lg"/></motion.span>}
              </AnimatePresence>
            </motion.button>

            <Link href="/dashboard" className="hidden sm:block">
              <motion.button whileHover={{ scale:1.04 }} whileTap={{ scale:0.97 }}
                className="btn-sky flex items-center gap-1.5 px-5 py-2 text-sm">
                Dashboard <RiArrowRightLine/>
              </motion.button>
            </Link>

            <button onClick={() => setOpen(!open)} className="md:hidden w-9 h-9 rounded-xl glass flex items-center justify-center" style={{ color:"var(--txt)" }}>
              {open ? <RiCloseLine className="text-xl"/> : <RiMenuLine className="text-xl"/>}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            className="fixed inset-0 z-40 md:hidden pt-16"
            style={{ background:"var(--bg)", backdropFilter:"blur(20px)" }}>
            <div className="p-5 space-y-3">
              {["Features","Exams","Courses","Leaderboard","Community"].map(l => (
                <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)}
                  className="block px-5 py-3.5 rounded-2xl text-lg font-semibold"
                  style={{ color:"var(--txt)", background:"var(--surf)" }}>
                  {l}
                </a>
              ))}
              <Link href="/dashboard" onClick={() => setOpen(false)}>
                <div className="btn-sky w-full py-3.5 rounded-2xl text-lg mt-4">Go to Dashboard →</div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
