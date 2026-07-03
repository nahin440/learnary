"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/lib/theme";
import {
  RiHome5Fill, RiPenNibFill, RiFileEditFill, RiTrophyFill, RiRobot2Fill,
  RiMenuLine, RiCloseLine, RiFileListFill, RiVideoFill, RiBook3Fill,
  RiFlashlightFill, RiRefreshLine, RiBarChartBoxFill, RiCommunityFill,
  RiMedalFill, RiBookmarkFill, RiUserFill, RiSettingsFill,
} from "react-icons/ri";

// Primary tabs — the 5 most-used destinations, always one tap away.
const TABS = [
  { href:"/dashboard",   icon:RiHome5Fill,   label:"Home"    },
  { href:"/practice",    icon:RiPenNibFill,  label:"Practice"},
  { href:"/mock-exam",   icon:RiFileEditFill,label:"Mock"    },
  { href:"/leaderboard", icon:RiTrophyFill,  label:"Ranks"   },
  { href:"/ai",          icon:RiRobot2Fill,  label:"AI"      },
];

// Everything else lives in the "More" sheet — same routes the desktop
// sidebar exposes directly, just tucked behind one extra tap on mobile.
const MORE_ITEMS = [
  { href:"/question-bank", label:"Question Bank", icon:RiFileListFill,    c:"#f97316" },
  { href:"/courses",       label:"Courses",       icon:RiVideoFill,       c:"#eab308" },
  { href:"/books",         label:"Books & Notes", icon:RiBook3Fill,       c:"#ec4899" },
  { href:"/flashcards",    label:"Flashcards",    icon:RiFlashlightFill,  c:"#6366f1" },
  { href:"/revision",      label:"Revision",      icon:RiRefreshLine,     c:"#14b8a6" },
  { href:"/analytics",     label:"Analytics",     icon:RiBarChartBoxFill, c:"#0ea5e9" },
  { href:"/community",     label:"Community",     icon:RiCommunityFill,   c:"#10b981" },
  { href:"/achievements",  label:"Achievements",  icon:RiMedalFill,       c:"#f97316" },
  { href:"/bookmarks",     label:"Bookmarks",     icon:RiBookmarkFill,    c:"#0ea5e9" },
  { href:"/profile",       label:"Profile",       icon:RiUserFill,        c:"#ec4899" },
  { href:"/settings",      label:"Settings",      icon:RiSettingsFill,    c:"#6b7280" },
];

export default function AppMobileNav() {
  const path = usePathname();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [open, setOpen] = useState(false);

  // Close the sheet automatically on route change, and lock page scroll
  // while it's open so the sheet doesn't fight the page for touch input.
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const moreActive = MORE_ITEMS.some(i => i.href === path);

  return (
    <>
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t"
        style={{
          background: isDark ? "rgba(6,13,24,0.96)" : "rgba(255,255,255,0.96)",
          backdropFilter:"blur(20px)",
          borderColor:"var(--bdr)",
          paddingBottom:"env(safe-area-inset-bottom)",
        }}>
        <div className="flex items-center justify-around px-1 py-2">
          {TABS.map(item => {
            const active = path === item.href;
            const Icon = item.icon;
            return (
              <Link key={item.href} href={item.href} prefetch>
                <motion.div whileTap={{ scale:0.82 }} className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl relative">
                  {active && (
                    <motion.div layoutId="mob-indicator" className="absolute inset-0 rounded-xl"
                      style={{ background:"rgba(14,165,233,.16)" }} transition={{ duration:.2 }}/>
                  )}
                  <Icon className="text-xl z-10" style={{ color: active ? "#38bdf8" : "var(--mut)" }}/>
                  <span className="text-[10px] z-10 font-medium" style={{ color: active ? "#38bdf8" : "var(--mut)" }}>{item.label}</span>
                </motion.div>
              </Link>
            );
          })}

          {/* Hamburger trigger — opens the "More" sheet with every other route */}
          <motion.button whileTap={{ scale:0.82 }} onClick={() => setOpen(true)}
            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl relative"
            aria-label="More menu">
            {moreActive && (
              <motion.div layoutId="mob-indicator" className="absolute inset-0 rounded-xl"
                style={{ background:"rgba(14,165,233,.16)" }} transition={{ duration:.2 }}/>
            )}
            <RiMenuLine className="text-xl z-10" style={{ color: moreActive ? "#38bdf8" : "var(--mut)" }}/>
            <span className="text-[10px] z-10 font-medium" style={{ color: moreActive ? "#38bdf8" : "var(--mut)" }}>More</span>
          </motion.button>
        </div>
      </nav>

      {/* "More" sheet — slides up from below, holds every route not in the tab bar */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
              transition={{ duration:0.2 }}
              className="lg:hidden fixed inset-0 z-[60]"
              style={{ background:"rgba(0,0,0,0.5)" }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ y:"100%" }} animate={{ y:0 }} exit={{ y:"100%" }}
              transition={{ type:"spring", damping:28, stiffness:280 }}
              className="lg:hidden fixed bottom-0 left-0 right-0 z-[61] rounded-t-3xl border-t max-h-[75vh] overflow-y-auto"
              style={{
                background: isDark ? "#0a1220" : "#ffffff",
                borderColor:"var(--bdr)",
                paddingBottom:"calc(env(safe-area-inset-bottom) + 16px)",
              }}
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 rounded-full" style={{ background:"var(--bdr)" }} />
              </div>

              <div className="flex items-center justify-between px-5 pt-2 pb-4">
                <h2 className="font-display text-xl" style={{ color:"var(--txt)" }}>More</h2>
                <button onClick={() => setOpen(false)}
                  className="w-8 h-8 rounded-full flex items-center justify-center glass"
                  style={{ color:"var(--mut)" }} aria-label="Close menu">
                  <RiCloseLine className="text-lg" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 px-5 pb-2">
                {MORE_ITEMS.map((item, i) => {
                  const Icon = item.icon;
                  const active = path === item.href;
                  return (
                    <Link key={item.href} href={item.href} prefetch>
                      <motion.div
                        initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
                        transition={{ delay:i*0.03 }}
                        whileTap={{ scale:0.94 }}
                        className="flex flex-col items-center gap-2 p-3 rounded-2xl border text-center"
                        style={active
                          ? { background:`${item.c}18`, borderColor:`${item.c}40` }
                          : { background:"var(--surface)", borderColor:"var(--bdr)" }}
                      >
                        <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                          style={{ background:`${item.c}22`, color:item.c }}>
                          <Icon />
                        </div>
                        <span className="text-xs font-medium leading-tight" style={{ color:"var(--txt)" }}>{item.label}</span>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
