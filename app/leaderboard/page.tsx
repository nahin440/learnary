"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { RiFireFill, RiTrophyFill, RiArrowUpLine, RiMedalFill, RiVipCrownFill, RiAwardFill } from "react-icons/ri";
import leaderboard from "@/data/leaderboard.json";

const tabs = ["Global","Weekly","Monthly","Friends"];

export default function Leaderboard() {
  const [tab, setTab] = useState("Global");
  const users = leaderboard.global;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden mb-8 h-44">
        <img src="https://images.unsplash.com/photo-1530099486328-e021101a494a?w=900&q=70" alt="" className="w-full h-full object-cover opacity-40"/>
        <div className="absolute inset-0 flex items-center px-8" style={{ background:"linear-gradient(90deg,rgba(8,14,24,0.95),rgba(8,14,24,0.5))" }}>
          <div>
            <div className="flex items-center gap-2 mb-2"><RiTrophyFill className="text-yellow-400 text-2xl"/><h1 className="font-display text-4xl text-white">Leaderboard</h1></div>
            <p style={{ color:"var(--text-muted)" }}>Top performers across Bangladesh — updated live</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-2xl border mb-8 w-fit" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
        {tabs.map(t=>(
          <button key={t} onClick={()=>setTab(t)}
            className="px-5 py-2 rounded-xl text-sm font-semibold transition-all"
            style={tab===t?{background:"#0ea5e9",color:"#fff"}:{color:"var(--text-muted)"}}>
            {t}
          </button>
        ))}
      </div>

      {/* Podium */}
      <div className="flex items-end justify-center gap-4 mb-10">
        {[users[1],users[0],users[2]].map((u,i)=>{
          const positions=[2,1,3];
          const heights=["h-32","h-44","h-24"];
          const colors=["#94a3b8","#fbbf24","#f97316"];
          const icons=[<RiAwardFill key="s"/>,<RiVipCrownFill key="g"/>,<RiAwardFill key="b"/>];
          const sizes=["w-16 h-16","w-20 h-20","w-14 h-14"];
          return (
            <motion.div key={i} initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.15 }}
              className="flex flex-col items-center gap-2">
              <div className="relative">
                <img src={u.avatar} alt={u.name} loading="lazy" className={`${sizes[i]} rounded-2xl object-cover border-2`} style={{ borderColor:colors[i] }}/>
                <span className="absolute -top-2 -right-2 text-xl" style={{ color:colors[i] }}>{icons[i]}</span>
              </div>
              <p className="font-bold text-sm text-center" style={{ color:"var(--text)" }}>{u.name.split(" ")[0]}</p>
              <p className="font-bold text-sm" style={{ color:colors[i] }}>{u.xp.toLocaleString()} XP</p>
              <div className={`${heights[i]} w-24 sm:w-28 rounded-t-2xl flex items-end justify-center pb-3`}
                style={{ background:`linear-gradient(180deg,${colors[i]}30,${colors[i]}12)`, border:`1px solid ${colors[i]}40` }}>
                <span className="font-display text-3xl font-bold" style={{ color:colors[i] }}>#{positions[i]}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full list */}
      <div className="space-y-2.5">
        {users.map((u,i)=>(
          <motion.div key={u.rank} initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.05 }}
            className="flex items-center gap-4 p-4 rounded-2xl border transition-all"
            style={{ background:i===11?"rgba(14,165,233,0.06)":"var(--card)", borderColor:i===11?"#0ea5e9":"var(--border)" }}
            onMouseEnter={e=>(e.currentTarget.style.borderColor="#0ea5e9")}
            onMouseLeave={e=>(e.currentTarget.style.borderColor=i===11?"#0ea5e9":"var(--border)")}
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0 ${i===0?"text-yellow-400":i===1?"text-slate-300":i===2?"text-orange-400":"text-slate-500"}`}
              style={{ background:i<3?"":"var(--surface)" }}>
              {i<3?[<RiVipCrownFill key="g"/>,<RiAwardFill key="s"/>,<RiAwardFill key="b"/>][i]:`#${u.rank}`}
            </div>
            <img src={u.avatar} alt="" loading="lazy" className="w-11 h-11 rounded-xl object-cover border flex-shrink-0" style={{ borderColor:"var(--border)" }}/>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold truncate" style={{ color:"var(--text)" }}>{u.name}</p>
                {i===11&&<span className="text-xs px-2 py-0.5 rounded-full border flex-shrink-0" style={{ color:"#38bdf8", borderColor:"#0ea5e9", background:"rgba(14,165,233,0.12)" }}>You</span>}
              </div>
              <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>{u.questions.toLocaleString()} Qs · {u.accuracy}% accuracy</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-brand-300 font-bold">{u.xp.toLocaleString()}</p>
              <div className="flex items-center gap-1 justify-end mt-0.5">
                <RiFireFill className="text-orange-400 text-xs"/><span className="text-xs" style={{ color:"var(--text-muted)" }}>{u.streak}d</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* My Rank summary */}
      <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.6 }}
        className="mt-6 rounded-2xl p-5 border flex items-center gap-4" style={{ background:"rgba(14,165,233,0.06)", borderColor:"#0ea5e9" }}>
        <RiTrophyFill className="text-brand-300 text-2xl flex-shrink-0"/>
        <div className="flex-1">
          <p className="font-bold" style={{ color:"var(--text)" }}>Your position</p>
          <p className="text-sm" style={{ color:"var(--text-muted)" }}>You're in the top 1% nationally! Keep going!</p>
        </div>
        <div className="text-right">
          <p className="font-display text-3xl text-brand-300 font-bold">#12</p>
          <p className="text-green-400 text-xs flex items-center gap-0.5 justify-end"><RiArrowUpLine/> +5 this week</p>
        </div>
      </motion.div>
    </div>
  );
}
