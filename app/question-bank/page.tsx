"use client";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiSearchLine, RiFilterLine, RiBookmarkLine, RiBookmarkFill, RiArrowDownSLine, RiLightbulbLine, RiCloseLine, RiCheckLine, RiSearchEyeLine } from "react-icons/ri";
import questions from "@/data/questions.json";
import exams from "@/data/exams.json";

export default function QuestionBank() {
  const [search, setSearch] = useState("");
  const [filterExam, setFilterExam] = useState("all");
  const [filterDiff, setFilterDiff] = useState("all");
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());
  const [expandedQ, setExpandedQ] = useState<string|null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [page, setPage] = useState(1);
  const PER_PAGE = 10;

  const filtered = useMemo(() => questions.filter(q => {
    const ms = !search || q.question.toLowerCase().includes(search.toLowerCase()) || q.subject.toLowerCase().includes(search.toLowerCase()) || q.chapter.toLowerCase().includes(search.toLowerCase());
    const me = filterExam==="all" || q.exam===filterExam;
    const md = filterDiff==="all" || q.difficulty===filterDiff;
    return ms && me && md;
  }), [search, filterExam, filterDiff]);

  const paged = filtered.slice(0, page*PER_PAGE);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-5xl mx-auto">
      <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="mb-8">
        <h1 className="font-display text-4xl mb-1" style={{ color:"var(--text)" }}>Question Bank</h1>
        <p style={{ color:"var(--text-muted)" }}>{filtered.length} questions found</p>
      </motion.div>

      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2 text-lg" style={{ color:"var(--text-muted)" }}/>
          <input value={search} onChange={e=>{setSearch(e.target.value);setPage(1);}}
            placeholder="Search questions, subjects, chapters…"
            className="w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none transition-colors"
            style={{ background:"var(--card)", borderColor:"var(--border)", color:"var(--text)" }}
            onFocus={e=>(e.target.style.borderColor="#0ea5e9")} onBlur={e=>(e.target.style.borderColor="var(--border)")}
          />
          {search && <button onClick={()=>setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color:"var(--text-muted)" }}><RiCloseLine/></button>}
        </div>
        <button onClick={()=>setShowFilters(!showFilters)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl border font-medium transition-all"
          style={showFilters?{ borderColor:"#0ea5e9", color:"#38bdf8", background:"rgba(14,165,233,0.1)" }:{ borderColor:"var(--border)", color:"var(--text-muted)", background:"var(--card)" }}>
          <RiFilterLine/> Filters
        </button>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }} exit={{ opacity:0, height:0 }} className="overflow-hidden mb-6">
            <div className="rounded-2xl p-5 border grid sm:grid-cols-2 gap-4" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <div>
                <p className="text-sm font-medium mb-2" style={{ color:"var(--text-muted)" }}>Exam</p>
                <div className="flex flex-wrap gap-2">
                  <button onClick={()=>{setFilterExam("all");setPage(1);}} className="px-3 py-1.5 rounded-lg text-sm border transition-all"
                    style={filterExam==="all"?{ borderColor:"#0ea5e9", color:"#38bdf8", background:"rgba(14,165,233,0.1)" }:{ borderColor:"var(--border)", color:"var(--text-muted)" }}>All</button>
                  {exams.map(e=>(
                    <button key={e.id} onClick={()=>{setFilterExam(e.id);setPage(1);}} className="px-3 py-1.5 rounded-lg text-sm border transition-all"
                      style={filterExam===e.id?{ borderColor:"#0ea5e9", color:"#38bdf8", background:"rgba(14,165,233,0.1)" }:{ borderColor:"var(--border)", color:"var(--text-muted)" }}>{e.name}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm font-medium mb-2" style={{ color:"var(--text-muted)" }}>Difficulty</p>
                <div className="flex gap-2">
                  {["all","easy","medium","hard"].map(d=>(
                    <button key={d} onClick={()=>{setFilterDiff(d);setPage(1);}} className="px-3 py-1.5 rounded-lg text-sm border capitalize transition-all"
                      style={filterDiff===d?{ borderColor:"#0ea5e9", color:"#38bdf8", background:"rgba(14,165,233,0.1)" }:{ borderColor:"var(--border)", color:"var(--text-muted)" }}>{d}</button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-3">
        {paged.map((q,i)=>(
          <motion.div key={q.id} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.03 }}
            className="rounded-2xl border overflow-hidden" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <div className="p-5 cursor-pointer transition-all" onClick={()=>setExpandedQ(expandedQ===q.id?null:q.id)}
              onMouseEnter={e=>(e.currentTarget.style.background="rgba(14,165,233,0.04)")}
              onMouseLeave={e=>(e.currentTarget.style.background="")}>
              <div className="flex items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ background:"rgba(14,165,233,0.1)", color:"#38bdf8", border:"1px solid rgba(14,165,233,0.2)" }}>{q.exam}</span>
                    <span className="text-xs" style={{ color:"var(--text-muted)" }}>{q.subject}</span>
                    <span className="text-xs" style={{ color:"var(--text-muted)" }}>•</span>
                    <span className="text-xs" style={{ color:"var(--text-muted)" }}>{q.chapter}</span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color:"var(--text)" }}>{q.question}</p>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className={`px-2 py-0.5 rounded-lg text-xs font-bold ${q.difficulty==="easy"?"bg-green-500/15 text-green-400":q.difficulty==="medium"?"bg-yellow-500/15 text-yellow-400":"bg-red-500/15 text-red-400"}`}>{q.difficulty}</span>
                  <button onClick={e=>{e.stopPropagation();const b=new Set(bookmarks);b.has(q.id)?b.delete(q.id):b.add(q.id);setBookmarks(b);}}
                    className="text-lg p-1 transition-colors" style={{ color:bookmarks.has(q.id)?"#fbbf24":"var(--text-muted)" }}>
                    {bookmarks.has(q.id)?<RiBookmarkFill/>:<RiBookmarkLine/>}
                  </button>
                  <motion.div animate={{ rotate:expandedQ===q.id?180:0 }} transition={{ duration:0.2 }}>
                    <RiArrowDownSLine style={{ color:"var(--text-muted)" }}/>
                  </motion.div>
                </div>
              </div>
            </div>
            <AnimatePresence>
              {expandedQ===q.id && (
                <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }} exit={{ opacity:0, height:0 }}
                  className="overflow-hidden border-t" style={{ borderColor:"var(--border)" }}>
                  <div className="p-5 space-y-2">
                    {q.options.map((opt,idx)=>(
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-xl text-sm border"
                        style={idx===q.correct?{ borderColor:"rgba(16,185,129,0.4)", background:"rgba(16,185,129,0.1)", color:"#4ade80" }:{ borderColor:"var(--border)", color:"var(--text-muted)" }}>
                        <span className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background:"var(--surface)" }}>{String.fromCharCode(65+idx)}</span>
                        <span className="flex-1">{opt}</span>
                        {idx===q.correct && <span className="text-green-400 text-xs font-bold flex items-center gap-1"><RiCheckLine/> Correct</span>}
                      </div>
                    ))}
                    <div className="flex items-start gap-2 p-4 rounded-xl mt-3" style={{ background:"rgba(234,179,8,0.06)", border:"1px solid rgba(234,179,8,0.2)" }}>
                      <RiLightbulbLine className="text-yellow-400 text-lg flex-shrink-0 mt-0.5"/>
                      <p className="text-sm leading-relaxed" style={{ color:"var(--text-muted)" }}>{q.explanation}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {q.tags.map((tag,ti)=>(
                        <span key={ti} className="px-2 py-0.5 rounded-full text-xs border" style={{ background:"var(--surface)", color:"var(--text-muted)", borderColor:"var(--border)" }}>#{tag}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>

      {paged.length<filtered.length && (
        <div className="text-center mt-8">
          <button onClick={()=>setPage(p=>p+1)} className="px-8 py-3 rounded-xl border font-medium transition-all"
            style={{ borderColor:"#0ea5e9", color:"#38bdf8" }}>
            Load More ({filtered.length-paged.length} remaining)
          </button>
        </div>
      )}
      {filtered.length===0 && (
        <div className="text-center py-16">
          <div className="text-5xl mb-4 flex justify-center" style={{ color:"var(--text-muted)" }}><RiSearchEyeLine/></div>
          <p className="font-bold text-xl mb-2" style={{ color:"var(--text)" }}>No questions found</p>
          <p style={{ color:"var(--text-muted)" }}>Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
}
