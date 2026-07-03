"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { RiFireFill, RiTrophyFill, RiStarFill, RiArrowRightLine, RiPenNibFill, RiFileEditFill, RiFlashlightFill, RiRobot2Fill, RiCheckFill, RiVipCrownFill, RiFileTextFill, RiBookletFill, RiCheckLine, RiCloseLine } from "react-icons/ri";
import analytics from "@/data/analytics.json";
import questions from "@/data/questions.json";

const In = ({ children, delay=0, y=20, className="" }: any) => (
  <motion.div initial={{ opacity:0, y }} animate={{ opacity:1, y:0 }} transition={{ duration:.5, delay, ease:[.22,1,.36,1] }} className={className}>{children}</motion.div>
);

export default function Dashboard() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
      {/* Welcome hero */}
      <div className="relative rounded-3xl overflow-hidden mb-8 p-6 sm:p-8 border" style={{ borderColor:"var(--bdr)" }}>
        <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=1200&q=70" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20"/>
        <div className="absolute inset-0" style={{ background:"linear-gradient(135deg,rgba(7,14,26,.95),rgba(14,165,233,.15))" }}/>
        <div className="relative z-10">
          <motion.div initial={{ opacity:0,x:-20 }} animate={{ opacity:1,x:0 }} transition={{ duration:.6 }}>
            <p className="text-brand font-semibold mb-1">Good morning</p>
            <h1 className="font-display text-4xl text-white mb-2">Welcome back, Rafi!</h1>
            <p style={{ color:"rgba(255,255,255,.6)" }}>You have <span className="text-brand font-semibold">5 chapters</span> due for revision and <span className="text-brand font-semibold">2 mock exams</span> today.</p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
            {[{v:"23",s:"Day Streak",icon:<RiFireFill className="text-orange-400"/>,c:"rgba(249,115,22,.15)"},
              {v:"#12",s:"Weekly Rank",icon:<RiTrophyFill className="text-yellow-400"/>,c:"rgba(251,191,36,.15)"},
              {v:"85%",s:"Accuracy",icon:<RiStarFill className="text-green-400"/>,c:"rgba(16,185,129,.15)"},
              {v:"Lv.42",s:"Level",icon:<RiVipCrownFill className="text-sky-300"/>,c:"rgba(14,165,233,.15)"}].map((s,i)=>(
              <motion.div key={i} initial={{ opacity:0,y:15 }} animate={{ opacity:1,y:0 }} transition={{ delay:.15+i*.08 }}
                className="rounded-2xl p-3 text-center border border-white/10" style={{ background:s.c }}>
                <div className="text-xl mb-1">{s.icon}</div>
                <p className="font-bold text-white text-base">{s.v}</p>
                <p className="text-xs text-white/60 mt-0.5">{s.s}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[{ label:"Practice",href:"/practice",color:"#0ea5e9",img:"photo-1434030216411-0b793f4b4173",icon:<RiPenNibFill/> },
          { label:"Mock Exam",href:"/mock-exam",color:"#ef4444",img:"photo-1606326608606-aa0b62935f2b",icon:<RiFileEditFill/> },
          { label:"Flashcards",href:"/flashcards",color:"#8b5cf6",img:"photo-1580582932707-520aed937b7b",icon:<RiFlashlightFill/> },
          { label:"AI Chat",href:"/ai",color:"#a855f7",img:"photo-1677442135703-1787eea5ce01",icon:<RiRobot2Fill/> }].map((item,i)=>(
          <In key={i} delay={i*.07}>
            <Link href={item.href}>
              <motion.div whileHover={{ y:-5,scale:1.03 }} whileTap={{ scale:.97 }}
                className="group relative rounded-2xl overflow-hidden h-24 cursor-pointer border" style={{ borderColor:"var(--bdr)" }}>
                <img src={`https://images.unsplash.com/${item.img}?w=300&q=60`} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-110 transition-transform duration-500 group-hover:opacity-50"/>
                <div className="absolute inset-0" style={{ background:`linear-gradient(135deg,${item.color}50,${item.color}20)` }}/>
                <div className="relative z-10 flex flex-col items-center justify-center h-full gap-1.5">
                  <div className="text-2xl text-white">{item.icon}</div>
                  <p className="text-white font-bold text-sm">{item.label}</p>
                </div>
              </motion.div>
            </Link>
          </In>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <In delay={.2} className="lg:col-span-2">
          <div className="rounded-2xl p-6 border h-full" style={{ background:"var(--card)", borderColor:"var(--bdr)" }}>
            <div className="flex items-center justify-between mb-4">
              <div><h2 className="font-bold" style={{ color:"var(--txt)" }}>Weekly Activity</h2><p className="text-xs mt-0.5" style={{ color:"var(--mut)" }}>Questions solved</p></div>
              <div className="flex gap-3 text-xs" style={{ color:"var(--mut)" }}>
                <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded-full bg-brand inline-block"/>Total</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-1 rounded-full bg-green-400 inline-block"/>Correct</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={analytics.weeklyData}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#0ea5e9" stopOpacity={.3}/><stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/></linearGradient>
                  <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={.3}/><stop offset="95%" stopColor="#10b981" stopOpacity={0}/></linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fill:"#64748b",fontSize:11 }} stroke="transparent"/>
                <YAxis tick={{ fill:"#64748b",fontSize:11 }} stroke="transparent"/>
                <Tooltip contentStyle={{ background:"var(--card)",border:"1px solid var(--bdr)",borderRadius:"12px",color:"var(--txt)" }}/>
                <Area type="monotone" dataKey="questions" stroke="#0ea5e9" fill="url(#g1)" strokeWidth={2.5}/>
                <Area type="monotone" dataKey="correct"   stroke="#10b981" fill="url(#g2)" strokeWidth={2.5}/>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </In>
        <In delay={.25}>
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--bdr)" }}>
            <h2 className="font-bold mb-4" style={{ color:"var(--txt)" }}>Today's Goals</h2>
            <div className="space-y-3">
              {[{t:"Practice 50 Questions",done:true,icon:<RiFileEditFill/>},{t:"Complete Physics Ch.5",done:false,icon:<RiFlashlightFill/>},{t:"Take 1 Mock Exam",done:false,icon:<RiFileTextFill/>},{t:"Review Flashcards",done:true,icon:<RiBookletFill/>},{t:"AI Chat Session",done:false,icon:<RiRobot2Fill/>}].map((g,i)=>(
                <motion.div key={i} whileHover={{ x:3 }}
                  className="flex items-center gap-3 p-3 rounded-xl border transition-all"
                  style={g.done?{ borderColor:"transparent", opacity:.5 }:{ borderColor:"var(--bdr)", background:"var(--surf)" }}>
                  <span className="text-base flex-shrink-0">{g.icon}</span>
                  <span className={`text-sm flex-1 ${g.done?"line-through":""}`} style={{ color:g.done?"var(--mut)":"var(--txt)" }}>{g.t}</span>
                  {g.done&&<RiCheckFill className="text-green-400 flex-shrink-0"/>}
                </motion.div>
              ))}
            </div>
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1.5" style={{ color:"var(--mut)" }}><span>Progress</span><span className="text-brand font-bold">2/5</span></div>
              <div className="h-2 rounded-full overflow-hidden" style={{ background:"var(--surf)" }}>
                <motion.div initial={{ width:0 }} animate={{ width:"40%" }} transition={{ duration:1,delay:.5 }} className="h-full rounded-full pbar"/>
              </div>
            </div>
          </div>
        </In>
      </div>

      {/* Subject performance + recent */}
      <div className="grid lg:grid-cols-2 gap-6">
        <In delay={.3}>
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--bdr)" }}>
            <h2 className="font-bold mb-5" style={{ color:"var(--txt)" }}>Subject Performance</h2>
            <div className="space-y-4">
              {analytics.subjectPerformance.map((s,i)=>(
                <div key={i}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium" style={{ color:"var(--txt)" }}>{s.subject}</span>
                    <span className="font-bold" style={{ color:s.accuracy>=85?"#10b981":s.accuracy>=70?"#0ea5e9":"#ef4444" }}>{s.accuracy}%</span>
                  </div>
                  <div className="h-2 rounded-full overflow-hidden" style={{ background:"var(--surf)" }}>
                    <motion.div initial={{ width:0 }} animate={{ width:`${s.accuracy}%` }} transition={{ duration:1.2,delay:.3+i*.1 }}
                      className="h-full rounded-full" style={{ background:s.accuracy>=85?"#10b981":s.accuracy>=70?"linear-gradient(90deg,#0ea5e9,#38bdf8)":"#ef4444" }}/>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </In>
        <In delay={.35}>
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--bdr)" }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold" style={{ color:"var(--txt)" }}>Recent Questions</h2>
              <Link href="/practice" className="text-sm text-brand hover:text-brand-2 transition-colors flex items-center gap-1">More <RiArrowRightLine/></Link>
            </div>
            <div className="space-y-2.5">
              {questions.slice(0,5).map((q,i)=>(
                <motion.div key={i} whileHover={{ x:3 }}
                  className="flex items-center gap-3 p-3 rounded-xl border transition-all cursor-pointer"
                  style={{ background:"var(--surf)", borderColor:"var(--bdr)" }}
                  onMouseEnter={e=>(e.currentTarget.style.borderColor="#0ea5e9")}
                  onMouseLeave={e=>(e.currentTarget.style.borderColor="var(--bdr)")}>
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${i%3!==1?"bg-green-500/20 text-green-400":"bg-red-500/20 text-red-400"}`}>{i%3!==1?<RiCheckLine/>:<RiCloseLine/>}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate" style={{ color:"var(--txt)" }}>{q.question.slice(0,52)}…</p>
                    <p className="text-xs mt-0.5" style={{ color:"var(--mut)" }}>{q.subject}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-lg font-bold flex-shrink-0 ${q.difficulty==="easy"?"bg-green-500/15 text-green-400":q.difficulty==="medium"?"bg-yellow-500/15 text-yellow-400":"bg-red-500/15 text-red-400"}`}>{q.difficulty}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </In>
      </div>
    </div>
  );
}
