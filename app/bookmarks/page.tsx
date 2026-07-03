"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import questions from "@/data/questions.json";
import courses from "@/data/courses.json";
import { RiBookmarkFill, RiLightbulbLine, RiStarFill, RiFileTextLine } from "react-icons/ri";

const tabs = ["Questions","Courses","Notes"];

export default function Bookmarks() {
  const [tab, setTab] = useState("Questions");
  const bq = questions.slice(0,6);
  const bc = courses.slice(0,3);
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
      <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="mb-8">
        <div className="flex items-center gap-3 mb-1"><RiBookmarkFill className="text-yellow-400 text-2xl"/><h1 className="font-display text-4xl" style={{ color:"var(--text)" }}>Bookmarks</h1></div>
        <p style={{ color:"var(--text-muted)" }}>Your saved content</p>
      </motion.div>
      <div className="flex gap-1 p-1 rounded-xl border mb-8 w-fit" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
        {tabs.map(t=>(
          <button key={t} onClick={()=>setTab(t)} className="px-5 py-2 rounded-lg text-sm font-medium transition-all"
            style={tab===t?{background:"#0ea5e9",color:"#fff"}:{color:"var(--text-muted)"}}>{t}</button>
        ))}
      </div>
      {tab==="Questions" && (
        <div className="space-y-3">
          {bq.map((q,i)=>(
            <motion.div key={q.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}
              className="rounded-2xl p-5 border transition-all" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <div className="flex items-start justify-between gap-4 mb-3">
                <p className="text-sm leading-relaxed" style={{ color:"var(--text)" }}>{q.question}</p>
                <RiBookmarkFill className="text-yellow-400 text-lg flex-shrink-0"/>
              </div>
              <div className="flex items-center gap-3 text-xs" style={{ color:"var(--text-muted)" }}>
                <span className="px-2 py-0.5 rounded-full border" style={{ background:"rgba(14,165,233,0.1)", color:"#38bdf8", borderColor:"rgba(14,165,233,0.2)" }}>{q.exam}</span>
                <span>{q.subject} · {q.chapter}</span>
                <span className={q.difficulty==="easy"?"text-green-400":q.difficulty==="medium"?"text-yellow-400":"text-red-400"}>{q.difficulty}</span>
              </div>
              <div className="mt-3 p-3 rounded-xl" style={{ background:"rgba(16,185,129,0.06)", border:"1px solid rgba(16,185,129,0.2)" }}>
                <div className="flex items-center gap-2 mb-1"><RiLightbulbLine className="text-yellow-400 text-sm"/><span className="text-yellow-400 text-xs font-semibold">Correct: {q.options[q.correct]}</span></div>
                <p className="text-xs" style={{ color:"var(--text-muted)" }}>{q.explanation}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      {tab==="Courses" && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {bc.map((c,i)=>(
            <motion.div key={c.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.1 }}
              whileHover={{ y:-4 }} className="rounded-2xl overflow-hidden border transition-all" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <img src={c.thumbnail} alt="" className="w-full h-40 object-cover"/>
              <div className="p-4">
                <h3 className="font-bold text-sm mb-2" style={{ color:"var(--text)" }}>{c.title}</h3>
                <div className="flex items-center justify-between text-xs" style={{ color:"var(--text-muted)" }}>
                  <span>{c.instructor}</span><span className="flex items-center gap-1"><RiStarFill className="text-yellow-400"/>{c.rating}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
      {tab==="Notes" && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4 flex justify-center" style={{ color:"var(--text-muted)" }}><RiFileTextLine/></div>
          <p className="font-bold text-xl mb-2" style={{ color:"var(--text)" }}>No notes bookmarked</p>
          <p style={{ color:"var(--text-muted)" }}>Save notes from Books & Notes section</p>
        </div>
      )}
    </div>
  );
}
