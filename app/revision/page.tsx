"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { RiRefreshLine, RiCheckFill, RiArrowRightLine, RiClipboardLine } from "react-icons/ri";

const revisionItems = [
  { id:"r1", subject:"Physics", chapter:"Mechanics", topic:"Newton's Laws", dueIn:"Today", priority:"high", lastRevised:"3 days ago", mastery:72 },
  { id:"r2", subject:"Chemistry", chapter:"Organic Chemistry", topic:"Hydrocarbons", dueIn:"Today", priority:"high", lastRevised:"5 days ago", mastery:58 },
  { id:"r3", subject:"Biology", chapter:"Genetics", topic:"DNA Replication", dueIn:"Tomorrow", priority:"medium", lastRevised:"4 days ago", mastery:81 },
  { id:"r4", subject:"Mathematics", chapter:"Calculus", topic:"Integration", dueIn:"In 2 days", priority:"low", lastRevised:"2 days ago", mastery:65 },
  { id:"r5", subject:"Physics", chapter:"Waves & Optics", topic:"Light Refraction", dueIn:"In 3 days", priority:"low", lastRevised:"1 day ago", mastery:88 },
];

export default function Revision() {
  const [completed, setCompleted] = useState<Set<string>>(new Set());
  const [tab, setTab] = useState("today");
  const today = revisionItems.filter(r=>r.dueIn==="Today");
  const upcoming = revisionItems.filter(r=>r.dueIn!=="Today");

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
      <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="mb-8">
        <div className="flex items-center gap-3 mb-1"><RiRefreshLine className="text-teal-400 text-2xl"/><h1 className="font-display text-4xl" style={{ color:"var(--text)" }}>Revision Center</h1></div>
        <p style={{ color:"var(--text-muted)" }}>Spaced repetition for long-term memory</p>
      </motion.div>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[{l:"Due Today",v:today.length,c:"#ef4444"},{l:"Completed",v:completed.size,c:"#10b981"},{l:"Upcoming",v:upcoming.length,c:"#0ea5e9"}].map((s,i)=>(
          <motion.div key={i} initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.1 }}
            className="rounded-2xl p-5 border text-center" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <p className="font-display text-3xl font-bold" style={{ color:s.c }}>{s.v}</p>
            <p className="text-sm mt-1" style={{ color:"var(--text-muted)" }}>{s.l}</p>
          </motion.div>
        ))}
      </div>
      <div className="flex gap-1 p-1 rounded-xl border mb-6 w-fit" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
        {["today","upcoming","completed"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} className="px-5 py-2 rounded-lg text-sm font-medium capitalize transition-all"
            style={tab===t?{background:"#14b8a6",color:"#fff"}:{color:"var(--text-muted)"}}>{t}</button>
        ))}
      </div>
      <div className="space-y-3">
        {(tab==="today"?today:tab==="upcoming"?upcoming:revisionItems.filter(r=>completed.has(r.id))).map((item,i)=>(
          <motion.div key={item.id} initial={{ opacity:0, x:-10 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.07 }}
            className="rounded-2xl p-5 border transition-all" style={{ background:"var(--card)", borderColor:"var(--border)", opacity:completed.has(item.id)?0.6:1 }}>
            <div className="flex items-start gap-4">
              <div className="w-2 h-full min-h-[3rem] rounded-full flex-shrink-0" style={{ background:item.priority==="high"?"#ef4444":item.priority==="medium"?"#eab308":"#14b8a6" }}/>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div><p className="font-semibold" style={{ color:"var(--text)" }}>{item.topic}</p><p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>{item.subject} · {item.chapter}</p></div>
                  <div className="text-right flex-shrink-0"><p className={`text-xs font-bold ${item.dueIn==="Today"?"text-red-400":"text-brand-400"}`}>{item.dueIn}</p><p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>Last: {item.lastRevised}</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex justify-between text-xs mb-1" style={{ color:"var(--text-muted)" }}><span>Mastery</span><span>{item.mastery}%</span></div>
                    <div className="h-1.5 rounded-full" style={{ background:"var(--surface)" }}>
                      <div className="h-full rounded-full transition-all" style={{ width:`${item.mastery}%`, background:item.mastery>=80?"#10b981":item.mastery>=60?"#0ea5e9":"#ef4444" }}/>
                    </div>
                  </div>
                  <button onClick={()=>{const s=new Set(completed);s.has(item.id)?s.delete(item.id):s.add(item.id);setCompleted(s);}}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all flex-shrink-0"
                    style={completed.has(item.id)?{ background:"rgba(16,185,129,0.15)", color:"#4ade80", border:"1px solid rgba(16,185,129,0.3)" }:{}}
                    >
                    {completed.has(item.id) ? <span className="flex items-center gap-2"><RiCheckFill/> Done</span> : <span className="btn-primary px-4 py-2 flex items-center gap-2">Revise <RiArrowRightLine/></span>}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        {tab==="completed" && completed.size===0 && (
          <div className="text-center py-12">
            <div className="text-5xl mb-4 flex justify-center" style={{ color:"var(--text-muted)" }}><RiClipboardLine/></div>
            <p className="font-bold text-xl mb-2" style={{ color:"var(--text)" }}>No completed revisions</p>
            <p style={{ color:"var(--text-muted)" }}>Complete today's items to see them here</p>
          </div>
        )}
      </div>
    </div>
  );
}
