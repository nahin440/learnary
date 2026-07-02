"use client";
import { motion } from "framer-motion";
import { RiCheckFill, RiLockLine, RiStarFill } from "react-icons/ri";
import achievementsData from "@/data/achievements.json";

const In = ({ children, delay=0, className="" }: any) => (
  <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:"-50px" }} transition={{ duration:0.45, delay }} className={className}>{children}</motion.div>
);
const unlocked = achievementsData.filter(a => a.unlocked);
const locked = achievementsData.filter(a => !a.unlocked);
const totalXP = unlocked.reduce((s,a) => s+a.xp, 0);

export default function Achievements() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="relative rounded-3xl overflow-hidden mb-8 h-40">
        <img src="https://images.unsplash.com/photo-1530099486328-e021101a494a?w=900&q=70" alt="" className="w-full h-full object-cover opacity-35"/>
        <div className="absolute inset-0 flex items-center px-8" style={{ background:"linear-gradient(90deg,rgba(8,14,24,0.95),rgba(8,14,24,0.5))" }}>
          <div><h1 className="font-display text-4xl text-white mb-1">Achievements</h1><p style={{ color:"var(--text-muted)" }}>Unlock badges and earn XP rewards</p></div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { l:"Unlocked", v:`${unlocked.length}/${achievementsData.length}`, icon:"🏆", c:"#fbbf24" },
          { l:"XP Earned", v:totalXP.toLocaleString(), icon:"⭐", c:"#0ea5e9" },
          { l:"Completion", v:`${Math.round((unlocked.length/achievementsData.length)*100)}%`, icon:"🎯", c:"#10b981" },
        ].map((s,i)=>(
          <In key={i} delay={i*0.08}>
            <div className="rounded-2xl p-5 border text-center" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <div className="text-2xl mb-1">{s.icon}</div>
              <p className="font-bold text-xl" style={{ color:s.c }}>{s.v}</p>
              <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>{s.l}</p>
            </div>
          </In>
        ))}
      </div>

      {/* Unlocked */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <RiCheckFill className="text-green-400"/>
          <h2 className="font-bold text-white text-lg">Unlocked ({unlocked.length})</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {unlocked.map((a,i)=>(
            <In key={a.id} delay={i*0.05}>
              <motion.div whileHover={{ y:-5, scale:1.03 }}
                className="rounded-2xl p-5 border text-center cursor-pointer transition-all group"
                style={{ background:"var(--card)", borderColor:"var(--border)" }}
                onMouseEnter={e=>(e.currentTarget.style.borderColor="#0ea5e9")}
                onMouseLeave={e=>(e.currentTarget.style.borderColor="var(--border)")}
              >
                <motion.div whileHover={{ rotate:[0,15,-15,0] }} transition={{ duration:0.4 }} className="text-4xl mb-3 inline-block">{a.icon}</motion.div>
                <p className="font-bold text-white text-sm mb-1">{a.name}</p>
                <p className="text-xs leading-relaxed mb-3" style={{ color:"var(--text-muted)" }}>{a.description}</p>
                <div className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-full" style={{ background:"rgba(251,191,36,0.12)", border:"1px solid rgba(251,191,36,0.25)" }}>
                  <RiStarFill className="text-yellow-400 text-xs"/>
                  <span className="text-yellow-400 text-xs font-bold">+{a.xp} XP</span>
                </div>
              </motion.div>
            </In>
          ))}
        </div>
      </div>

      {/* Locked */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <RiLockLine className="text-slate-400"/>
          <h2 className="font-bold text-white text-lg">In Progress ({locked.length})</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {locked.map((a,i)=>(
            <In key={a.id} delay={i*0.05}>
              <div className="rounded-2xl p-5 border text-center transition-all" style={{ background:"var(--surface)", borderColor:"var(--border)", opacity:0.75 }}>
                <div className="text-4xl mb-3 grayscale">{a.icon}</div>
                <p className="font-bold text-white text-sm mb-1">{a.name}</p>
                <p className="text-xs leading-relaxed mb-3" style={{ color:"var(--text-muted)" }}>{a.description}</p>
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1" style={{ color:"var(--text-muted)" }}>
                    <span>Progress</span><span>{a.progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background:"var(--border)" }}>
                    <motion.div initial={{ width:0 }} whileInView={{ width:`${a.progress}%` }} viewport={{ once:true }} transition={{ duration:1, delay:i*0.08 }}
                      className="h-full rounded-full" style={{ background:"#0ea5e9" }}/>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-1 px-3 py-1.5 rounded-full" style={{ background:"var(--card)", border:"1px solid var(--border)" }}>
                  <RiLockLine className="text-slate-500 text-xs"/>
                  <span className="text-xs" style={{ color:"var(--text-muted)" }}>+{a.xp} XP</span>
                </div>
              </div>
            </In>
          ))}
        </div>
      </div>
    </div>
  );
}
