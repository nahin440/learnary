"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { getIcon } from "@/lib/icon-map";
import { RiSearchLine, RiBellFill, RiFireFill, RiCoinsLine, RiSunLine, RiMoonLine, RiCloseLine, RiArrowLeftLine } from "react-icons/ri";

const NOTIFS = [
  { icon:"trophy",       title:"Achievement Unlocked!", msg:"Earned 'Streak Master' badge", time:"2m", color:"#fbbf24" },
  { icon:"reminder",     title:"Practice Reminder",     msg:"Keep your 23-day streak!",     time:"1h", color:"#0ea5e9" },
  { icon:"announcement", title:"New Mock Exam",         msg:"HSC 2025 full mock is live",    time:"3h", color:"#10b981" },
];

export default function AppTopBar() {
  const { theme, toggle } = useTheme();
  const [showN, setShowN] = useState(false);
  const isDark = theme === "dark";

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center px-4 lg:px-6 transition-all border-b"
      style={{
        background: isDark ? "rgba(7,14,26,0.93)" : "rgba(240,249,255,0.93)",
        backdropFilter: "blur(20px)",
        borderColor: "var(--bdr)",
      }}>
      {/* Mobile: explicit back-to-home + linked logo */}
      <div className="lg:hidden flex items-center gap-1 mr-2 flex-shrink-0 min-w-0">
        <Link href="/" aria-label="Back to home" className="flex-shrink-0">
          <motion.div whileTap={{ scale:0.9 }}
            className="w-9 h-9 rounded-xl flex items-center justify-center glass mr-1"
            style={{ color:"var(--mut)" }}>
            <RiArrowLeftLine className="text-lg" />
          </motion.div>
        </Link>
        <Link href="/" className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background:"linear-gradient(135deg,#0ea5e9,#0369a1)" }}>
            <RiFireFill className="text-white text-sm"/>
          </div>
          <span className="font-display text-lg truncate" style={{ color:"var(--txt)" }}>Learnary</span>
        </Link>
      </div>

      {/* Search bar */}
      <Link href="/search"
        className="hidden sm:flex flex-1 max-w-sm items-center gap-2.5 px-4 py-2 rounded-xl border text-sm transition-all"
        style={{ background:"var(--surf)", borderColor:"var(--bdr)", color:"var(--mut)" }}
        onMouseEnter={e=>(e.currentTarget.style.borderColor="#0ea5e9")}
        onMouseLeave={e=>(e.currentTarget.style.borderColor="var(--bdr)")}>
        <RiSearchLine className="flex-shrink-0"/>
        <span>Search anything…</span>
        <kbd className="ml-auto text-xs px-1.5 py-0.5 rounded font-mono" style={{ background:"var(--bdr)", color:"var(--mut)" }}>⌘K</kbd>
      </Link>

      <div className="flex items-center gap-2 ml-auto">
        {/* Streak + Coins */}
        <div className="hidden sm:flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass text-sm">
            <RiFireFill className="text-orange-400"/>
            <span className="font-bold" style={{ color:"var(--txt)" }}>23</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl glass text-sm">
            <RiCoinsLine className="text-yellow-400"/>
            <span className="font-bold" style={{ color:"var(--txt)" }}>1,250</span>
          </div>
        </div>

        {/* Theme toggle */}
        <motion.button whileHover={{ scale:1.1 }} whileTap={{ scale:0.9 }} onClick={toggle}
          className="w-9 h-9 rounded-xl glass flex items-center justify-center" aria-label="Toggle theme">
          <AnimatePresence mode="wait" initial={false}>
            {isDark
              ? <motion.span key="s" initial={{ rotate:-90,opacity:0 }} animate={{ rotate:0,opacity:1 }} exit={{ rotate:90,opacity:0 }} transition={{ duration:.2 }}>
                  <RiSunLine className="text-yellow-400 text-lg"/>
                </motion.span>
              : <motion.span key="m" initial={{ rotate:90,opacity:0 }} animate={{ rotate:0,opacity:1 }} exit={{ rotate:-90,opacity:0 }} transition={{ duration:.2 }}>
                  <RiMoonLine className="text-brand text-lg"/>
                </motion.span>}
          </AnimatePresence>
        </motion.button>

        {/* Notifications */}
        <div className="relative">
          <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}
            onClick={() => setShowN(v=>!v)}
            className="relative w-9 h-9 rounded-xl glass flex items-center justify-center" style={{ color:"var(--mut)" }}>
            <RiBellFill className="text-lg"/>
            <motion.span initial={{ scale:0 }} animate={{ scale:1 }}
              className="absolute -top-1 -right-1 w-4 h-4 bg-brand rounded-full text-[10px] flex items-center justify-center text-white font-bold">
              3
            </motion.span>
          </motion.button>
          <AnimatePresence>
            {showN && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setShowN(false)}/>
                <motion.div
                  initial={{ opacity:0, y:-8, scale:.95 }}
                  animate={{ opacity:1, y:0,  scale:1  }}
                  exit={{   opacity:0, y:-8, scale:.95 }}
                  transition={{ duration:.15 }}
                  className="absolute right-0 top-12 w-80 rounded-2xl shadow-card-dk z-50 overflow-hidden glass"
                  style={{ border:"1px solid var(--bdr)" }}>
                  <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor:"var(--bdr)" }}>
                    <p className="font-bold" style={{ color:"var(--txt)" }}>Notifications</p>
                    <button onClick={() => setShowN(false)} style={{ color:"var(--mut)" }}><RiCloseLine/></button>
                  </div>
                  {NOTIFS.map((n,i) => {
                    const NIcon = getIcon(n.icon);
                    return (
                      <div key={i} className="flex items-start gap-3 p-4 border-b last:border-0 cursor-pointer transition-all"
                        style={{ borderColor:"var(--bdr)" }}
                        onMouseEnter={e=>(e.currentTarget.style.background="var(--surf)")}
                        onMouseLeave={e=>(e.currentTarget.style.background="")}>
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0" style={{ background:`${n.color}22` }}>
                          <NIcon style={{ color:n.color }} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold" style={{ color:"var(--txt)" }}>{n.title}</p>
                          <p className="text-xs mt-0.5" style={{ color:"var(--mut)" }}>{n.msg}</p>
                          <p className="text-xs mt-1" style={{ color:"var(--mut)", opacity:.6 }}>{n.time} ago</p>
                        </div>
                        <span className="w-2 h-2 bg-brand rounded-full flex-shrink-0 mt-1"/>
                      </div>
                    );
                  })}
                  <div className="p-3 text-center border-t" style={{ borderColor:"var(--bdr)" }}>
                    <Link href="/notifications" onClick={() => setShowN(false)} className="text-sm text-brand hover:text-brand-2 font-medium transition-colors">See all →</Link>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <Link href="/profile">
          <motion.div whileHover={{ scale:1.05 }} className="relative">
            <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=75" alt=""
              className="w-9 h-9 rounded-xl object-cover border-2 border-brand"/>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2" style={{ borderColor:"var(--card)" }}/>
          </motion.div>
        </Link>
      </div>
    </header>
  );
}
