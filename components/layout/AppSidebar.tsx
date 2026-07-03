"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { RiHome5Fill,RiBarChartBoxFill,RiPenNibFill,RiFileListFill,RiFileEditFill,RiVideoFill,RiBook3Fill,RiFlashlightFill,RiRefreshLine,RiRobot2Fill,RiTrophyFill,RiCommunityFill,RiMedalFill,RiBookmarkFill,RiSettingsFill,RiSearchLine,RiFireFill,RiArrowLeftSLine,RiArrowRightSLine,RiUserFill,RiHomeLine,RiArrowLeftLine } from "react-icons/ri";

const NAV=[
  {href:"/dashboard",    label:"Dashboard",     icon:RiBarChartBoxFill, c:"#8b5cf6"},
  {href:"/practice",     label:"Practice",      icon:RiPenNibFill,      c:"#10b981"},
  {href:"/question-bank",label:"Question Bank", icon:RiFileListFill,    c:"#f97316"},
  {href:"/mock-exam",    label:"Mock Exam",     icon:RiFileEditFill,    c:"#ef4444"},
  {href:"/courses",      label:"Courses",       icon:RiVideoFill,       c:"#eab308"},
  {href:"/books",        label:"Books & Notes", icon:RiBook3Fill,       c:"#ec4899"},
  {href:"/flashcards",   label:"Flashcards",    icon:RiFlashlightFill,  c:"#6366f1"},
  {href:"/revision",     label:"Revision",      icon:RiRefreshLine,     c:"#14b8a6"},
  {href:"/ai",           label:"AI Assistant",  icon:RiRobot2Fill,      c:"#a855f7"},
  {href:"/analytics",    label:"Analytics",     icon:RiBarChartBoxFill, c:"#0ea5e9"},
  {href:"/leaderboard",  label:"Leaderboard",   icon:RiTrophyFill,      c:"#fbbf24"},
  {href:"/community",    label:"Community",     icon:RiCommunityFill,   c:"#10b981"},
  {href:"/achievements", label:"Achievements",  icon:RiMedalFill,       c:"#f97316"},
  {href:"/bookmarks",    label:"Bookmarks",     icon:RiBookmarkFill,    c:"#0ea5e9"},
  {href:"/profile",      label:"Profile",       icon:RiUserFill,        c:"#ec4899"},
  {href:"/settings",     label:"Settings",      icon:RiSettingsFill,    c:"#6b7280"},
];

export default function AppSidebar() {
  const [col, setCol] = useState(false);
  const path = usePathname();
  const { theme } = useTheme();
  const dark = theme === "dark";

  return (
    <motion.aside
      animate={{ width: col ? 68 : 256 }}
      transition={{ duration: .25, ease: [.4,0,.2,1] }}
      className="hidden lg:flex flex-col fixed left-0 top-0 h-screen z-40 overflow-hidden"
      style={{ background: dark?"linear-gradient(180deg,#060d18 0%,#091522 100%)":"linear-gradient(180deg,#fff 0%,#f0f9ff 100%)", borderRight:"1px solid var(--bdr)" }}
    >
      {/* Logo — links back to the marketing home page */}
      <div className="flex items-center px-4 py-4 border-b flex-shrink-0" style={{borderColor:"var(--bdr)"}}>
        <Link href="/" className="flex items-center min-w-0 group">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sky-sm animate-spin-slow"
            style={{background:"linear-gradient(135deg,#0ea5e9,#0369a1)"}}>
            <RiFireFill className="text-white text-lg"/>
          </div>
          <AnimatePresence>
            {!col && (
              <motion.div initial={{opacity:0,x:-10}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-10}} transition={{duration:.2}} className="ml-3 overflow-hidden">
                <p className="font-display text-xl transition-colors group-hover:text-brand" style={{color:"var(--txt)"}}>Learnary</p>
                <p className="text-xs text-brand">Smart Learning</p>
              </motion.div>
            )}
          </AnimatePresence>
        </Link>
        <button onClick={()=>setCol(c=>!c)} className="ml-auto p-1 rounded-lg transition-colors flex-shrink-0" style={{color:"var(--mut)"}}>
          {col?<RiArrowRightSLine/>:<RiArrowLeftSLine/>}
        </button>
      </div>

      {/* Back to home — always visible, clear affordance */}
      <div className="px-3 pt-3 pb-1 flex-shrink-0">
        <Link href="/">
          <motion.div whileHover={{ x: col ? 0 : 3 }} whileTap={{ scale:0.97 }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium glass transition-all"
            style={{ color:"var(--mut)" }}>
            <RiArrowLeftLine className="flex-shrink-0" />
            {!col && <span>Back to Home</span>}
          </motion.div>
        </Link>
      </div>

      {/* User mini card */}
      {!col && (
        <div className="mx-3 mt-2 mb-1 p-3 rounded-2xl glass flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="relative flex-shrink-0">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=75" alt="" className="w-8 h-8 rounded-full object-cover border-2 border-brand"/>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full border-2" style={{borderColor:"var(--card)"}}/>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate" style={{color:"var(--txt)"}}>Rafi Ahmed</p>
              <div className="flex items-center gap-1"><RiFireFill className="text-orange-400 text-xs"/><span className="text-xs" style={{color:"var(--mut)"}}>23 day streak</span></div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xs font-bold text-brand">Lv.42</p>
              <p className="text-xs" style={{color:"var(--mut)"}}>8750 XP</p>
            </div>
          </div>
          <div className="mt-2 h-1.5 rounded-full overflow-hidden" style={{background:"var(--surf)"}}>
            <motion.div initial={{width:0}} animate={{width:"87%"}} transition={{duration:1.5,delay:.5}} className="h-full rounded-full pbar"/>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-1 no-sb">
        {NAV.map(item=>{
          const active = path===item.href;
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} prefetch>
              <motion.div whileHover={{x:col?0:4}} whileTap={{scale:.97}}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 transition-all relative group"
                style={active?{background:`linear-gradient(135deg,${item.c}18,${item.c}08)`,border:`1px solid ${item.c}28`}:{color:"var(--mut)"}}>
                <Icon className="flex-shrink-0 text-lg" style={{color:active?item.c:undefined}}/>
                <AnimatePresence>
                  {!col&&<motion.span initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="text-sm font-medium truncate" style={{color:active?"var(--txt)":undefined}}>{item.label}</motion.span>}
                </AnimatePresence>
                {col&&(
                  <div className="absolute left-full ml-3 px-2.5 py-1.5 text-xs rounded-xl border whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none z-50 shadow-card-dk transition-opacity"
                    style={{background:"var(--card)",color:"var(--txt)",borderColor:"var(--bdr)"}}>
                    {item.label}
                  </div>
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* Search */}
      {!col&&(
        <div className="p-3 border-t flex-shrink-0" style={{borderColor:"var(--bdr)"}}>
          <Link href="/search" prefetch>
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-all" style={{background:"var(--surf)",border:"1px solid var(--bdr)",color:"var(--mut)"}}>
              <RiSearchLine/><span>Search…</span>
              <kbd className="ml-auto text-xs px-1.5 py-0.5 rounded font-mono" style={{background:"var(--bdr)",color:"var(--mut)"}}>⌘K</kbd>
            </div>
          </Link>
        </div>
      )}
    </motion.aside>
  );
}
