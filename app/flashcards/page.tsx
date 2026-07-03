"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { RiArrowLeftLine, RiArrowRightLine, RiCheckFill, RiCloseLine, RiFlashlightFill, RiShuffleLine, RiCheckLine } from "react-icons/ri";
import flashcards from "@/data/flashcards.json";

export default function Flashcards() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [learned, setLearned] = useState<Set<string>>(new Set(flashcards.filter(f=>f.learned).map(f=>f.id)));
  const [cards, setCards] = useState(flashcards);

  const card = cards[current];
  const progress = (learned.size / cards.length) * 100;

  const goNext = () => { setFlipped(false); setTimeout(()=>setCurrent(p=>Math.min(p+1, cards.length-1)), 100); };
  const goPrev = () => { setFlipped(false); setTimeout(()=>setCurrent(p=>Math.max(p-1, 0)), 100); };
  const shuffle = () => { setCards([...cards].sort(()=>Math.random()-0.5)); setCurrent(0); setFlipped(false); };
  const markLearned = () => { const l=new Set(learned); l.has(card.id)?l.delete(card.id):l.add(card.id); setLearned(l); };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-2xl mx-auto">
      <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-4xl mb-1" style={{ color:"var(--text)" }}>Flashcards</h1>
            <p style={{ color:"var(--text-muted)" }}>{learned.size}/{cards.length} mastered</p>
          </div>
          <button onClick={shuffle} className="flex items-center gap-2 px-4 py-2 rounded-xl border text-sm transition-all"
            style={{ background:"var(--card)", borderColor:"var(--border)", color:"var(--text-muted)" }}>
            <RiShuffleLine/> Shuffle
          </button>
        </div>
        <div className="mt-4 h-2 rounded-full overflow-hidden" style={{ background:"var(--surface)" }}>
          <motion.div animate={{ width:`${progress}%` }} transition={{ duration:0.5 }} className="h-full rounded-full progress-bar"/>
        </div>
      </motion.div>

      <div className="relative h-72 mb-8 cursor-pointer" style={{ perspective:"1000px" }} onClick={()=>setFlipped(!flipped)}>
        <motion.div animate={{ rotateY:flipped?180:0 }} transition={{ duration:0.5, type:"spring", stiffness:200 }}
          className="absolute inset-0 rounded-3xl" style={{ transformStyle:"preserve-3d" }}>
          {/* Front */}
          <div className="absolute inset-0 rounded-3xl border flex flex-col items-center justify-center p-8 text-center"
            style={{ backfaceVisibility:"hidden", background:"var(--card)", borderColor:"var(--border)" }}>
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4" style={{ background:"rgba(14,165,233,0.12)" }}>
              <RiFlashlightFill className="text-brand-400 text-2xl"/>
            </div>
            <p className="text-xl font-bold leading-relaxed" style={{ color:"var(--text)" }}>{card?.question}</p>
            <p className="text-sm mt-4" style={{ color:"var(--text-muted)" }}>Tap to reveal answer</p>
          </div>
          {/* Back */}
          <div className="absolute inset-0 rounded-3xl border flex flex-col items-center justify-center p-8 text-center"
            style={{ backfaceVisibility:"hidden", transform:"rotateY(180deg)", background:"linear-gradient(135deg,rgba(14,165,233,0.1),rgba(56,189,248,0.04))", borderColor:"rgba(14,165,233,0.3)" }}>
            <p className="text-lg leading-relaxed text-brand-300">{card?.answer}</p>
            <div className="flex items-center gap-2 mt-4 px-3 py-1.5 rounded-full border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <span className={`text-xs font-bold ${card?.difficulty==="easy"?"text-green-400":card?.difficulty==="medium"?"text-yellow-400":"text-red-400"}`}>{card?.difficulty}</span>
              <span style={{ color:"var(--text-muted)" }}>•</span>
              <span className="text-xs" style={{ color:"var(--text-muted)" }}>{card?.category}</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <button onClick={goPrev} disabled={current===0}
          className="w-12 h-12 rounded-xl border flex items-center justify-center disabled:opacity-30 transition-all"
          style={{ background:"var(--card)", borderColor:"var(--border)", color:"var(--text-muted)" }}>
          <RiArrowLeftLine/>
        </button>
        <div className="flex-1 text-center">
          <span className="text-brand-400 font-bold text-lg">{current+1}</span>
          <span style={{ color:"var(--text-muted)" }}> / {cards.length}</span>
        </div>
        <button onClick={goNext} disabled={current===cards.length-1}
          className="w-12 h-12 rounded-xl border flex items-center justify-center disabled:opacity-30 transition-all"
          style={{ background:"var(--card)", borderColor:"var(--border)", color:"var(--text-muted)" }}>
          <RiArrowRightLine/>
        </button>
      </div>

      <div className="flex gap-3">
        <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
          onClick={()=>{markLearned(); if(current<cards.length-1)goNext();}}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 font-semibold transition-all"
          style={{ borderColor:"rgba(16,185,129,0.4)", color:"#4ade80" }}>
          <RiCheckFill/> I know this
        </motion.button>
        <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
          onClick={()=>{if(current<cards.length-1)goNext();}}
          className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl border-2 font-semibold transition-all"
          style={{ borderColor:"rgba(239,68,68,0.4)", color:"#f87171" }}>
          <RiCloseLine/> Study again
        </motion.button>
      </div>

      <div className="mt-8">
        <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>All Cards</h2>
        <div className="grid grid-cols-2 gap-3">
          {cards.map((c,i)=>(
            <motion.button key={c.id} onClick={()=>{setCurrent(i);setFlipped(false);}} whileHover={{ scale:1.02 }}
              className="p-4 rounded-xl border text-left transition-all"
              style={i===current?{ borderColor:"#0ea5e9", background:"rgba(14,165,233,0.1)" }:{ borderColor:"var(--border)", background:"var(--card)" }}>
              <p className="text-xs font-medium line-clamp-2" style={{ color:"var(--text)" }}>{c.question}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs" style={{ color:"var(--text-muted)" }}>{c.category}</span>
                {learned.has(c.id) && <RiCheckLine className="text-green-400 text-xs"/>}
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
