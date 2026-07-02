"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/lib/theme";
import { RiSoundModuleLine, RiNotificationLine, RiShieldLine, RiPaletteLine, RiSunLine, RiMoonLine } from "react-icons/ri";

const Toggle = ({ value, onChange }: { value:boolean; onChange:()=>void }) => (
  <button onClick={onChange} className="w-12 h-6 rounded-full transition-all flex-shrink-0" style={{ background: value ? "#0ea5e9" : "var(--surface)" }}>
    <div className={`w-5 h-5 bg-white rounded-full transition-transform mx-0.5 ${value?"translate-x-6":"translate-x-0"}`} />
  </button>
);

export default function Settings() {
  const { theme, toggle } = useTheme();
  const [settings, setSettings] = useState({ animations:true, soundEffects:true, notifications:true, practiceReminder:true, weeklyReport:false });
  const toggleS = (key: string) => setSettings(p => ({ ...p, [key]: !(p as any)[key] }));

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-2xl mx-auto">
      <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="mb-8">
        <h1 className="font-display text-4xl mb-1" style={{ color:"var(--text)" }}>Settings</h1>
        <p style={{ color:"var(--text-muted)" }}>Customize your experience</p>
      </motion.div>

      <div className="space-y-5">
        {/* Appearance with real theme toggle */}
        <motion.div initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} className="rounded-2xl border overflow-hidden" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <div className="flex items-center gap-3 p-5 border-b" style={{ borderColor:"var(--border)" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background:"rgba(139,92,246,0.15)", color:"#a78bfa" }}><RiPaletteLine/></div>
            <h2 className="font-bold" style={{ color:"var(--text)" }}>Appearance</h2>
          </div>
          <div className="px-5 py-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color:"var(--text)" }}>Theme</p>
              <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>Switch between light and dark mode</p>
            </div>
            <div className="flex gap-1 p-1 rounded-xl border" style={{ background:"var(--surface)", borderColor:"var(--border)" }}>
              <button onClick={()=>theme!=="light"&&toggle()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                style={theme==="light"?{ background:"#0ea5e9", color:"#fff" }:{ color:"var(--text-muted)" }}>
                <RiSunLine/> Light
              </button>
              <button onClick={()=>theme!=="dark"&&toggle()} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all"
                style={theme==="dark"?{ background:"#0ea5e9", color:"#fff" }:{ color:"var(--text-muted)" }}>
                <RiMoonLine/> Dark
              </button>
            </div>
          </div>
          <div className="px-5 py-4 flex items-center justify-between border-t" style={{ borderColor:"var(--border)" }}>
            <div>
              <p className="text-sm font-medium" style={{ color:"var(--text)" }}>Animations</p>
              <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>Enable smooth motion effects</p>
            </div>
            <Toggle value={settings.animations} onChange={()=>toggleS("animations")} />
          </div>
        </motion.div>

        {/* Sound */}
        <motion.div initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.08 }} className="rounded-2xl border overflow-hidden" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <div className="flex items-center gap-3 p-5 border-b" style={{ borderColor:"var(--border)" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background:"rgba(14,165,233,0.15)", color:"#38bdf8" }}><RiSoundModuleLine/></div>
            <h2 className="font-bold" style={{ color:"var(--text)" }}>Sound & Media</h2>
          </div>
          <div className="px-5 py-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium" style={{ color:"var(--text)" }}>Sound Effects</p>
              <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>Play sounds for correct/wrong answers</p>
            </div>
            <Toggle value={settings.soundEffects} onChange={()=>toggleS("soundEffects")} />
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.16 }} className="rounded-2xl border overflow-hidden" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <div className="flex items-center gap-3 p-5 border-b" style={{ borderColor:"var(--border)" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background:"rgba(16,185,129,0.15)", color:"#4ade80" }}><RiNotificationLine/></div>
            <h2 className="font-bold" style={{ color:"var(--text)" }}>Notifications</h2>
          </div>
          {[
            { label:"Push Notifications", desc:"Allow browser notifications", key:"notifications" },
            { label:"Practice Reminders", desc:"Daily study reminders", key:"practiceReminder" },
            { label:"Weekly Report", desc:"Get weekly performance summary", key:"weeklyReport" },
          ].map((item,ii)=>(
            <div key={ii} className="px-5 py-4 flex items-center justify-between border-t first:border-t-0" style={{ borderColor:"var(--border)" }}>
              <div>
                <p className="text-sm font-medium" style={{ color:"var(--text)" }}>{item.label}</p>
                <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>{item.desc}</p>
              </div>
              <Toggle value={(settings as any)[item.key]} onChange={()=>toggleS(item.key)} />
            </div>
          ))}
        </motion.div>

        {/* Privacy */}
        <motion.div initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.24 }} className="rounded-2xl border overflow-hidden" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <div className="flex items-center gap-3 p-5 border-b" style={{ borderColor:"var(--border)" }}>
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg" style={{ background:"rgba(249,115,22,0.15)", color:"#fb923c" }}><RiShieldLine/></div>
            <h2 className="font-bold" style={{ color:"var(--text)" }}>Privacy & Security</h2>
          </div>
          <div className="px-5 py-4 space-y-3">
            <button className="w-full text-left text-sm transition-colors py-1" style={{ color:"var(--text-muted)" }}>Change Password →</button>
            <button className="w-full text-left text-sm transition-colors py-1" style={{ color:"var(--text-muted)" }}>Download My Data →</button>
            <button className="w-full text-left text-sm text-red-400 hover:text-red-300 transition-colors py-1">Delete Account →</button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
