"use client";
import { motion } from "framer-motion";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { RiFireFill, RiTrophyFill, RiStarFill, RiUserFill, RiEditLine, RiCameraLine, RiFileEditFill, RiFocus3Fill, RiMedalFill } from "react-icons/ri";
import { getIcon } from "@/lib/icon-map";
import analytics from "@/data/analytics.json";
import achievements from "@/data/achievements.json";

const In = ({ children, delay=0, className="" }: any) => (
  <motion.div initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5, delay }} className={className}>{children}</motion.div>
);

const unlocked = achievements.filter(a => a.unlocked);

const STAT_CARDS = [
  { l:"Questions Solved", v:"3,250", icon:RiFileEditFill, c:"#0ea5e9" },
  { l:"Current Streak",   v:"23 days", icon:RiFireFill, c:"#f97316" },
  { l:"Accuracy Rate",    v:"87%",  icon:RiFocus3Fill, c:"#10b981" },
  { l:"Badges Earned",    v:`${unlocked.length}`, icon:RiMedalFill, c:"#fbbf24" },
];

export default function Profile() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-5xl mx-auto">
      {/* Profile hero */}
      <In>
        <div className="relative rounded-3xl overflow-hidden mb-6 border" style={{ borderColor:"var(--border)" }}>
          {/* Cover */}
          <div className="relative h-48">
            <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=70" alt="" className="w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0" style={{ background:"linear-gradient(0deg,var(--card) 0%,transparent 70%)" }} />
            <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}
              className="absolute top-4 right-4 flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold glass border border-white/20 text-white">
              <RiCameraLine/> Change Cover
            </motion.button>
          </div>

          {/* Info bar */}
          <div className="px-6 sm:px-8 pb-6 -mt-14 relative" style={{ background:"var(--card)" }}>
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-5">
              <div className="relative w-24 h-24 flex-shrink-0">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80" alt=""
                  className="w-24 h-24 rounded-2xl object-cover border-4" style={{ borderColor:"var(--card)", boxShadow:"0 0 0 3px #0ea5e9" }} />
                <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-lg bg-brand-400 flex items-center justify-center text-white shadow-md">
                  <RiCameraLine className="text-xs"/>
                </button>
              </div>
              <div className="flex-1 pt-2 sm:pb-2">
                <div className="flex flex-wrap items-center gap-3 mb-1">
                  <h1 className="font-display text-3xl" style={{ color:"var(--text)" }}>Rafi Ahmed</h1>
                  <span className="px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1" style={{ background:"rgba(251,191,36,0.15)", color:"#fbbf24", border:"1px solid rgba(251,191,36,0.3)" }}>
                    <RiTrophyFill/> Level 42
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1" style={{ background:"rgba(14,165,233,0.15)", color:"#38bdf8", border:"1px solid rgba(14,165,233,0.3)" }}>
                    <RiFireFill/> 23 Day Streak
                  </span>
                </div>
                <p className="text-sm" style={{ color:"var(--text-muted)" }}>Dhaka College · SSC 2025 · Joined August 2024</p>
              </div>
              <motion.button whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}
                className="btn-secondary flex items-center gap-2 px-5 py-2.5 text-sm sm:mb-2">
                <RiEditLine/> Edit Profile
              </motion.button>
            </div>

            {/* XP bar */}
            <div className="mb-5">
              <div className="flex justify-between text-xs mb-1.5">
                <span style={{ color:"var(--text-muted)" }}>8,750 / 10,000 XP — Level 43</span>
                <span className="text-brand-300 font-bold">87%</span>
              </div>
              <div className="h-2.5 rounded-full overflow-hidden" style={{ background:"var(--surface)" }}>
                <motion.div initial={{ width:0 }} animate={{ width:"87%" }} transition={{ duration:1.5, delay:0.3 }}
                  className="h-full rounded-full progress-bar"/>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STAT_CARDS.map((s,i)=>{
                const StatIcon = s.icon;
                return (
                  <div key={i} className="rounded-2xl p-4 border text-center" style={{ background:"var(--surface)", borderColor:"var(--border)" }}>
                    <div className="text-xl mb-1 flex justify-center" style={{ color:s.c }}><StatIcon/></div>
                    <p className="font-bold text-lg" style={{ color:s.c }}>{s.v}</p>
                    <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>{s.l}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </In>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Activity chart */}
        <In delay={0.1} className="lg:col-span-2">
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Weekly Activity</h2>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={analytics.weeklyData}>
                <defs>
                  <linearGradient id="pg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fill:"#64748b", fontSize:11 }} stroke="transparent"/>
                <Tooltip contentStyle={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:"10px", color:"var(--text)" }}/>
                <Area type="monotone" dataKey="questions" stroke="#0ea5e9" fill="url(#pg)" strokeWidth={2.5} dot={{ fill:"#0ea5e9", r:4 }}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </In>

        {/* Badges */}
        <In delay={0.15}>
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Recent Badges</h2>
            <div className="grid grid-cols-3 gap-2">
              {unlocked.slice(0,9).map((b,i)=>{
                const BIcon = getIcon(b.icon);
                return (
                  <motion.div key={b.id} whileHover={{ scale:1.15 }}
                    className="flex flex-col items-center gap-1 p-2 rounded-xl cursor-pointer transition-all"
                    style={{ background:"var(--surface)" }}>
                    <span className="text-2xl" style={{ color:"#fbbf24" }}><BIcon/></span>
                    <span className="text-xs text-center leading-tight" style={{ color:"var(--text-muted)" }}>{b.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </In>
      </div>

      {/* Subject mastery */}
      <In delay={0.2} className="mt-6">
        <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <h2 className="font-bold mb-5" style={{ color:"var(--text)" }}>Subject Mastery</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {analytics.subjectPerformance.map((s,i)=>(
              <div key={i} className="p-4 rounded-xl border" style={{ background:"var(--surface)", borderColor:"var(--border)" }}>
                <div className="flex justify-between mb-2">
                  <span className="font-semibold text-sm" style={{ color:"var(--text)" }}>{s.subject}</span>
                  <span className="text-xs font-bold" style={{ color:s.accuracy>=85?"#10b981":s.accuracy>=70?"#0ea5e9":"#ef4444" }}>{s.accuracy}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background:"var(--border)" }}>
                  <motion.div initial={{ width:0 }} whileInView={{ width:`${s.accuracy}%` }} viewport={{ once:true }} transition={{ duration:1.2, delay:i*0.1 }}
                    className="h-full rounded-full"
                    style={{ background:s.accuracy>=85?"#10b981":s.accuracy>=70?"linear-gradient(90deg,#0ea5e9,#38bdf8)":"#ef4444" }}/>
                </div>
                <p className="text-xs mt-1.5" style={{ color:"var(--text-muted)" }}>{s.questions} questions solved</p>
              </div>
            ))}
          </div>
        </div>
      </In>
    </div>
  );
}
