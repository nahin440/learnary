"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { RiSearchLine, RiDownloadLine, RiEyeLine, RiBookmarkLine, RiBookmarkFill } from "react-icons/ri";

const books = [
  { id:"b1", title:"SSC Physics Complete Notes", author:"Dr. Rahman", category:"Notes", pages:245, cover:"https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&q=70", popular:true },
  { id:"b2", title:"HSC Chemistry Textbook", author:"NCTB", category:"Textbook", pages:380, cover:"https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&q=70", popular:true },
  { id:"b3", title:"Medical Biology Digest", author:"Prof. Sultana", category:"Study Guide", pages:520, cover:"https://images.unsplash.com/photo-1517971071642-34a2d3eaac27?w=300&q=70", popular:false },
  { id:"b4", title:"BCS Preparation Guide", author:"BCS Academy", category:"Study Guide", pages:680, cover:"https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&q=70", popular:true },
  { id:"b5", title:"SSC Math Solved Papers", author:"Multiple Authors", category:"Past Papers", pages:310, cover:"https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&q=70", popular:false },
  { id:"b6", title:"Advanced English Grammar", author:"Oxford Press", category:"Grammar", pages:420, cover:"https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=300&q=70", popular:true },
];
const categories = ["All","Textbook","Notes","Study Guide","Past Papers","Grammar"];

export default function Books() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  const filtered = books.filter(b => (!search || b.title.toLowerCase().includes(search.toLowerCase())) && (category==="All"||b.category===category));

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto">
      <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="mb-8">
        <h1 className="font-display text-4xl mb-1" style={{ color:"var(--text)" }}>Books & Notes</h1>
        <p style={{ color:"var(--text-muted)" }}>Study materials curated for Bangladeshi students</p>
      </motion.div>
      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <RiSearchLine className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color:"var(--text-muted)" }}/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search books, notes…"
            className="w-full pl-11 pr-4 py-3 rounded-xl border focus:outline-none transition-colors"
            style={{ background:"var(--card)", borderColor:"var(--border)", color:"var(--text)" }}/>
        </div>
      </div>
      <div className="flex gap-2 flex-wrap mb-8">
        {categories.map(c=>(
          <button key={c} onClick={()=>setCategory(c)} className="px-4 py-2 rounded-xl text-sm font-medium border-2 transition-all"
            style={category===c?{ borderColor:"#0ea5e9", color:"#38bdf8", background:"rgba(14,165,233,0.1)" }:{ borderColor:"var(--border)", color:"var(--text-muted)" }}>{c}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
        {filtered.map((b,i)=>(
          <motion.div key={b.id} initial={{ opacity:0, y:15 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.06 }}
            whileHover={{ y:-6, scale:1.02 }} className="group rounded-2xl overflow-hidden border transition-all cursor-pointer" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <div className="relative">
              <img src={b.cover} alt={b.title} loading="lazy" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"/>
              <div className="absolute inset-0" style={{ background:"linear-gradient(0deg,rgba(8,14,24,0.8) 0%,transparent 50%)" }}/>
              {b.popular && <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-xs font-bold bg-orange-500 text-white">Popular</span>}
              <button onClick={e=>{e.stopPropagation();const s=new Set(bookmarked);s.has(b.id)?s.delete(b.id):s.add(b.id);setBookmarked(s);}}
                className="absolute top-2 right-2 w-8 h-8 rounded-lg glass flex items-center justify-center text-sm">
                {bookmarked.has(b.id)?<RiBookmarkFill className="text-yellow-400"/>:<RiBookmarkLine className="text-white"/>}
              </button>
            </div>
            <div className="p-3">
              <span className="text-xs text-brand-400 font-semibold">{b.category}</span>
              <h3 className="text-sm font-bold mt-1 line-clamp-2 leading-snug" style={{ color:"var(--text)" }}>{b.title}</h3>
              <p className="text-xs mt-1" style={{ color:"var(--text-muted)" }}>{b.author}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs" style={{ color:"var(--text-muted)" }}>{b.pages} pages</span>
                <div className="flex gap-1.5">
                  <button className="w-7 h-7 rounded-lg flex items-center justify-center text-brand-400" style={{ background:"rgba(14,165,233,0.1)" }}><RiEyeLine className="text-xs"/></button>
                  <button className="w-7 h-7 rounded-lg flex items-center justify-center text-green-400" style={{ background:"rgba(16,185,129,0.1)" }}><RiDownloadLine className="text-xs"/></button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
