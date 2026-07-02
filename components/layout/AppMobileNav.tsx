"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { RiHome5Fill, RiPenNibFill, RiFileEditFill, RiTrophyFill, RiRobot2Fill, RiUserFill } from "react-icons/ri";

const ITEMS = [
  { href:"/dashboard",   icon:RiHome5Fill,   label:"Home"    },
  { href:"/practice",    icon:RiPenNibFill,  label:"Practice"},
  { href:"/mock-exam",   icon:RiFileEditFill,label:"Mock"    },
  { href:"/leaderboard", icon:RiTrophyFill,  label:"Ranks"   },
  { href:"/ai",          icon:RiRobot2Fill,  label:"AI"      },
  { href:"/profile",     icon:RiUserFill,    label:"Profile" },
];

export default function AppMobileNav() {
  const path = usePathname();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 border-t"
      style={{ background: isDark ? "rgba(6,13,24,0.96)" : "rgba(255,255,255,0.96)", backdropFilter:"blur(20px)", borderColor:"var(--bdr)" }}>
      <div className="flex items-center justify-around px-1 py-2">
        {ITEMS.map(item => {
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
      </div>
    </nav>
  );
}
