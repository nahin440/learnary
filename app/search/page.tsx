"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiSearchLine, RiCloseLine, RiSearchEyeLine } from "react-icons/ri";
import questions from "@/data/questions.json";
import courses from "@/data/courses.json";
import subjects from "@/data/subjects.json";

export default function Search() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return null;
    const q = query.toLowerCase();
    return {
      questions: questions.filter(x=>x.question.toLowerCase().includes(q)||x.subject.toLowerCase().includes(q)||x.chapter.toLowerCase().includes(q)).slice(0,5),
      courses: courses.filter(x=>x.title.toLowerCase().includes(q)||x.subject.toLowerCase().includes(q)).slice(0,3),
      subjects: subjects.filter(x=>x.name.toLowerCase().includes(q)).slice(0,4),
    };
  }, [query]);

  const total = results ? results.questions.length+results.courses.length+results.subjects.length : 0;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="mb-8 text-center">
        <h1 className="font-display text-4xl mb-6" style={{ color:"var(--text)" }}>Search Everything</h1>
        <div className="relative">
          <RiSearchLine className="absolute left-5 top-1/2 -translate-y-1/2 text-xl" style={{ color:"var(--text-muted)" }}/>
          <input autoFocus value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search questions, subjects, courses…"
            className="w-full pl-14 pr-12 py-4 rounded-2xl border text-lg focus:outline-none transition-colors"
            style={{ background:"var(--card)", borderColor:"var(--border)", color:"var(--text)" }}
            onFocus={e=>(e.target.style.borderColor="#0ea5e9")} onBlur={e=>(e.target.style.borderColor="var(--border)")}
          />
          {query && <button onClick={()=>setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors" style={{ color:"var(--text-muted)" }}><RiCloseLine className="text-xl"/></button>}
        </div>
      </motion.div>

      {!query && (
        <div>
          <p className="text-sm mb-4" style={{ color:"var(--text-muted)" }}>Popular searches:</p>
          <div className="flex flex-wrap gap-2">
            {["Newton's Laws","Photosynthesis","Periodic Table","BCS Preparation","Medical Biology","SSC Math"].map(s=>(
              <button key={s} onClick={()=>setQuery(s)} className="px-4 py-2 rounded-xl border text-sm transition-all"
                style={{ background:"var(--card)", borderColor:"var(--border)", color:"var(--text-muted)" }}>{s}</button>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {results && (
          <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}>
            <p className="text-sm mb-5" style={{ color:"var(--text-muted)" }}>{total} results for "<span style={{ color:"var(--text)" }}>{query}</span>"</p>
            {results.questions.length>0 && (
              <div className="mb-6">
                <h2 className="font-bold mb-3 text-sm uppercase tracking-wider" style={{ color:"var(--text-muted)" }}>Questions</h2>
                <div className="space-y-2">
                  {results.questions.map((q,i)=>(
                    <motion.div key={q.id} initial={{ opacity:0, y:5 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.05 }}
                      className="rounded-xl p-4 border cursor-pointer transition-all" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
                      <p className="text-sm mb-1.5" style={{ color:"var(--text)" }}>{q.question}</p>
                      <div className="flex items-center gap-2 text-xs" style={{ color:"var(--text-muted)" }}>
                        <span className="text-brand-400">{q.exam}</span> · <span>{q.subject}</span> · <span>{q.chapter}</span>
                        <span className={`ml-auto ${q.difficulty==="easy"?"text-green-400":q.difficulty==="medium"?"text-yellow-400":"text-red-400"}`}>{q.difficulty}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
            {results.subjects.length>0 && (
              <div className="mb-6">
                <h2 className="font-bold mb-3 text-sm uppercase tracking-wider" style={{ color:"var(--text-muted)" }}>Subjects</h2>
                <div className="grid grid-cols-2 gap-3">
                  {results.subjects.map((s,i)=>(
                    <motion.div key={s.id} initial={{ opacity:0, y:5 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.05 }}
                      className="rounded-xl p-4 border flex items-center gap-3 cursor-pointer transition-all" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
                      <span className="text-2xl">{s.icon}</span>
                      <div><p className="text-sm font-medium" style={{ color:"var(--text)" }}>{s.name}</p><p className="text-xs" style={{ color:"var(--text-muted)" }}>{s.totalQuestions} questions</p></div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
            {results.courses.length>0 && (
              <div className="mb-6">
                <h2 className="font-bold mb-3 text-sm uppercase tracking-wider" style={{ color:"var(--text-muted)" }}>Courses</h2>
                <div className="space-y-2">
                  {results.courses.map((c,i)=>(
                    <motion.div key={c.id} initial={{ opacity:0, y:5 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.05 }}
                      className="rounded-xl p-4 border flex items-center gap-4 cursor-pointer transition-all" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
                      <img src={c.thumbnail} alt="" className="w-12 h-12 rounded-lg object-cover flex-shrink-0"/>
                      <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate" style={{ color:"var(--text)" }}>{c.title}</p><p className="text-xs" style={{ color:"var(--text-muted)" }}>{c.instructor} · {c.lessons} lessons</p></div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
            {total===0 && (
              <div className="text-center py-12">
                <div className="text-5xl mb-4 flex justify-center" style={{ color:"var(--text-muted)" }}><RiSearchEyeLine/></div>
                <p className="font-bold text-xl mb-2" style={{ color:"var(--text)" }}>No results found</p>
                <p style={{ color:"var(--text-muted)" }}>Try different keywords</p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
