"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { RiStarFill, RiTimeLine, RiPlayCircleFill, RiUserFill, RiBookOpenLine, RiArrowRightLine, RiFireFill } from "react-icons/ri";
import { getIcon } from "@/lib/icon-map";
import courses from "@/data/courses.json";
import exams from "@/data/exams.json";

const In = ({ children, delay=0, className="" }: any) => (
  <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:"-60px" }} transition={{ duration:0.5, delay }} className={className}>{children}</motion.div>
);

export default function Courses() {
  const [filter, setFilter] = useState("all");
  const filtered = filter==="all" ? courses : courses.filter(c => c.examId===filter);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden mb-10 h-56 sm:h-64">
        <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=75" alt="" className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background:"linear-gradient(90deg,rgba(8,14,24,0.95) 0%,rgba(8,14,24,0.6) 55%,transparent 100%)" }} />
        <div className="absolute inset-0 flex items-center px-8 sm:px-12">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <RiFireFill className="text-brand-300" />
              <span className="text-brand-300 text-sm font-bold uppercase tracking-widest">Featured Collection</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl text-white mb-3">Learn from Bangladesh's<br/>Top Educators</h1>
            <button className="btn-primary flex items-center gap-2 px-6 py-3 text-sm">Browse All Courses <RiArrowRightLine/></button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 flex-wrap mb-8">
        <button onClick={() => setFilter("all")}
          className="px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all"
          style={filter==="all" ? { borderColor:"#0ea5e9", color:"#38bdf8", background:"rgba(14,165,233,0.12)" } : { borderColor:"var(--border)", color:"var(--text-muted)", background:"var(--surface)" }}>
          All
        </button>
        {exams.map(e=>{
          const EIcon = getIcon(e.icon);
          return (
            <button key={e.id} onClick={() => setFilter(e.id)}
              className="px-4 py-2 rounded-xl text-sm font-semibold border-2 transition-all flex items-center gap-1.5"
              style={filter===e.id ? { borderColor:e.color, color:e.color, background:`${e.color}18` } : { borderColor:"var(--border)", color:"var(--text-muted)", background:"var(--surface)" }}>
              <EIcon/> {e.name}
            </button>
          );
        })}
      </div>

      {/* Course grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((c,i)=>(
          <In key={c.id} delay={i*0.08}>
            <motion.div whileHover={{ y:-7 }}
              className="group rounded-2xl overflow-hidden border transition-all cursor-pointer"
              style={{ background:"var(--card)", borderColor:"var(--border)" }}
              onMouseEnter={e=>(e.currentTarget.style.borderColor="#0ea5e9")}
              onMouseLeave={e=>(e.currentTarget.style.borderColor="var(--border)")}
            >
              <div className="relative h-48 overflow-hidden">
                <img src={c.thumbnail} alt={c.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700" style={{ transitionDuration:"700ms" }} />
                <div className="absolute inset-0" style={{ background:"linear-gradient(0deg,rgba(8,14,24,0.9) 0%,transparent 55%)" }} />
                {/* Play button on hover */}
                <motion.div
                  initial={{ scale:0, opacity:0 }} whileHover={{ scale:1, opacity:1 }}
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center shadow-sky-lg" style={{ background:"rgba(14,165,233,0.9)" }}>
                    <RiPlayCircleFill className="text-white text-2xl ml-0.5" />
                  </div>
                </motion.div>
                <div className="absolute bottom-3 left-3 flex gap-2">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold text-white" style={{ background:c.color }}>{c.subject}</span>
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold text-white glass">{c.examId.toUpperCase()}</span>
                </div>
                {c.progress>0 && (
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-xl text-xs font-bold text-white backdrop-blur-sm border" style={{ background:"rgba(8,14,24,0.8)", borderColor:"rgba(255,255,255,0.15)" }}>
                    {c.progress}% done
                  </div>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-bold mb-2 group-hover:text-brand-300 transition-colors line-clamp-2" style={{ color:"var(--text)" }}>{c.title}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <img src={c.instructorAvatar} alt="" loading="lazy" className="w-7 h-7 rounded-full object-cover border" style={{ borderColor:"var(--border)" }} />
                  <span className="text-xs font-medium" style={{ color:"var(--text-muted)" }}>{c.instructor}</span>
                </div>
                <div className="flex items-center justify-between text-xs" style={{ color:"var(--text-muted)" }}>
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><RiBookOpenLine/>{c.lessons} lessons</span>
                    <span className="flex items-center gap-1"><RiTimeLine/>{c.duration}</span>
                    <span className="flex items-center gap-1"><RiUserFill/>{(c.students/1000).toFixed(0)}K</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <RiStarFill className="text-yellow-400"/>
                    <span className="font-bold" style={{ color:"var(--text)" }}>{c.rating}</span>
                    <span>({(c.reviews/1000).toFixed(1)}k)</span>
                  </div>
                </div>
                {c.progress>0 && (
                  <div className="mt-3 h-1.5 rounded-full overflow-hidden" style={{ background:"var(--surface)" }}>
                    <div className="h-full rounded-full" style={{ width:`${c.progress}%`, background:c.color }} />
                  </div>
                )}
              </div>
            </motion.div>
          </In>
        ))}
      </div>

      {/* Instructors section */}
      <div className="mt-16 mb-4 flex items-end justify-between">
        <div>
          <p className="text-brand-300 text-sm font-bold uppercase tracking-widest mb-1">Expert Faculty</p>
          <h2 className="font-display text-3xl" style={{ color:"var(--text)" }}>Meet Your Instructors</h2>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {courses.map((c,i)=>(
          <In key={c.id} delay={i*0.07}>
            <motion.div whileHover={{ y:-4 }} className="rounded-2xl overflow-hidden border cursor-pointer" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <img src={c.instructorAvatar} alt={c.instructor} loading="lazy" className="w-full h-28 object-cover" />
              <div className="p-3 text-center">
                <p className="font-semibold text-xs truncate" style={{ color:"var(--text)" }}>{c.instructor}</p>
                <p className="text-xs mt-0.5 truncate" style={{ color:"var(--text-muted)" }}>{c.subject}</p>
              </div>
            </motion.div>
          </In>
        ))}
      </div>
    </div>
  );
}
