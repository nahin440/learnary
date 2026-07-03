"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { RiFileEditFill, RiFocus3Fill, RiTimeFill, RiFireFill } from "react-icons/ri";
import analytics from "@/data/analytics.json";

const COLORS = ["#0ea5e9","#10b981","#8b5cf6","#f97316","#ec4899","#eab308"];
const In = ({ children, delay=0, className="" }: any) => (
  <motion.div initial={{ opacity:0, y:18 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.5, delay }} className={className}>{children}</motion.div>
);

export default function Analytics() {
  const { stats, weeklyData, monthlyData, subjectPerformance } = analytics;
  const pieData = subjectPerformance.map(s=>({ name:s.subject, value:s.questions }));

  // Computed once on mount (not on every re-render) — avoids unnecessary
  // work and keeps server/client output consistent.
  const [heatmap] = useState(() =>
    Array.from({ length:35 }, () => {
      const intensity = Math.random();
      return intensity<0.3?0:intensity<0.5?0.25:intensity<0.7?0.55:intensity<0.9?0.8:1;
    })
  );

  const STAT_CARDS = [
    { l:"Total Questions", v:stats.totalQuestions.toLocaleString(), icon:RiFileEditFill, c:"#0ea5e9", sub:"All time" },
    { l:"Accuracy",        v:`${stats.accuracy}%`, icon:RiFocus3Fill, c:"#10b981", sub:"+3% this week" },
    { l:"Study Hours",     v:`${stats.studyHours}h`, icon:RiTimeFill, c:"#8b5cf6", sub:"This month" },
    { l:"Day Streak",      v:`${stats.streak}d`, icon:RiFireFill, c:"#f97316", sub:"Personal best!" },
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="relative rounded-3xl overflow-hidden mb-8 h-40">
        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=70" alt="" className="w-full h-full object-cover opacity-30"/>
        <div className="absolute inset-0 flex items-center px-8" style={{ background:"linear-gradient(90deg,rgba(8,14,24,0.95),rgba(8,14,24,0.5))" }}>
          <div><h1 className="font-display text-4xl text-white mb-1">Analytics</h1><p style={{ color:"rgba(255,255,255,0.6)" }}>Your complete learning performance overview</p></div>
        </div>
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STAT_CARDS.map((s,i)=>{
          const StatIcon = s.icon;
          return (
            <In key={i} delay={i*0.07}>
              <div className="rounded-2xl p-5 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
                <div className="text-2xl mb-2" style={{ color:s.c }}><StatIcon/></div>
                <p className="text-2xl font-bold" style={{ color:s.c }}>{s.v}</p>
                <p className="text-sm mt-0.5" style={{ color:"var(--text-muted)" }}>{s.l}</p>
                <p className="text-xs mt-1 font-semibold" style={{ color:s.c }}>{s.sub}</p>
              </div>
            </In>
          );
        })}
      </div>

      {/* Charts row 1 */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <In delay={0.15}>
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Weekly Practice</h2>
            <ResponsiveContainer width="100%" height={210}>
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="ag1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/><stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/></linearGradient>
                  <linearGradient id="ag2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fill:"#64748b", fontSize:11 }} stroke="transparent"/>
                <YAxis tick={{ fill:"#64748b", fontSize:11 }} stroke="transparent"/>
                <Tooltip contentStyle={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:"12px", color:"var(--text)" }}/>
                <Area type="monotone" dataKey="questions" stroke="#0ea5e9" fill="url(#ag1)" strokeWidth={2.5}/>
                <Area type="monotone" dataKey="correct" stroke="#10b981" fill="url(#ag2)" strokeWidth={2.5}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </In>
        <In delay={0.2}>
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Subject Accuracy</h2>
            <div className="space-y-4">
              {subjectPerformance.map((s,i)=>(
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium" style={{ color:"var(--text)" }}>{s.subject}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs" style={{ color:"var(--text-muted)" }}>{s.questions} Qs</span>
                      <span className="font-bold" style={{ color:COLORS[i%COLORS.length] }}>{s.accuracy}%</span>
                    </div>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background:"var(--surface)" }}>
                    <motion.div initial={{ width:0 }} animate={{ width:`${s.accuracy}%` }} transition={{ duration:1.2, delay:0.3+i*0.1 }}
                      className="h-full rounded-full" style={{ background:`linear-gradient(90deg,${COLORS[i%COLORS.length]},${COLORS[i%COLORS.length]}99)` }}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </In>
      </div>

      {/* Charts row 2 */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <In delay={0.25}>
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Question Distribution</h2>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={48} outerRadius={75} paddingAngle={3} dataKey="value">
                  {pieData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                </Pie>
                <Tooltip contentStyle={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:"8px", color:"var(--text)" }}/>
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1 mt-2">
              {pieData.map((d,i)=>(
                <div key={i} className="flex items-center gap-1.5 text-xs" style={{ color:"var(--text-muted)" }}>
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background:COLORS[i%COLORS.length] }}/>
                  {d.name}
                </div>
              ))}
            </div>
          </div>
        </In>
        <In delay={0.3} className="lg:col-span-2">
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Monthly Progress</h2>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={monthlyData}>
                <XAxis dataKey="week" tick={{ fill:"#64748b", fontSize:11 }} stroke="transparent"/>
                <YAxis tick={{ fill:"#64748b", fontSize:11 }} stroke="transparent"/>
                <Tooltip contentStyle={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:"12px", color:"var(--text)" }}/>
                <Bar dataKey="questions" fill="#1a2d42" radius={[4,4,0,0]}/>
                <Bar dataKey="correct" fill="#0ea5e9" radius={[4,4,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </In>
      </div>

      {/* Activity Heatmap */}
      <In delay={0.35}>
        <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <h2 className="font-bold mb-5" style={{ color:"var(--text)" }}>Activity Heatmap</h2>
          <div className="flex gap-1.5 flex-wrap">
            {heatmap.map((opacity,i)=>(
              <motion.div key={i} initial={{ opacity:0, scale:0 }} animate={{ opacity:1, scale:1 }} transition={{ delay:i*0.012 }}
                className="w-7 h-7 rounded-md cursor-pointer transition-all hover:ring-2 hover:ring-brand-400 hover:scale-110"
                style={{ background:opacity===0?"var(--surface)":`rgba(14,165,233,${opacity})` }}/>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-3 text-xs" style={{ color:"var(--text-muted)" }}>
            <span>Less</span>
            {[0.1,0.3,0.55,0.8,1].map((o,i)=><span key={i} className="w-4 h-4 rounded" style={{ background:`rgba(14,165,233,${o})` }}/>)}
            <span>More</span>
          </div>
        </div>
      </In>
    </div>
  );
}
