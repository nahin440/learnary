"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiArrowRightLine, RiArrowLeftLine, RiBookmarkLine, RiBookmarkFill, RiLightbulbLine, RiCheckboxCircleFill, RiCloseCircleFill, RiRefreshLine, RiTrophyFill, RiStarFill, RiEmotionHappyFill } from "react-icons/ri";
import exams from "@/data/exams.json";
import subjects from "@/data/subjects.json";
import questions from "@/data/questions.json";

export default function Practice() {
  const [stage, setStage] = useState<"setup"|"session"|"result">("setup");
  const [selExam, setSelExam] = useState("");
  const [diff, setDiff] = useState("all");
  const [qCount, setQCount] = useState(20);
  const [cur, setCur] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number|null>(null);
  const [bookmarks, setBookmarks] = useState<Set<string>>(new Set());

  const filteredSubs = selExam ? subjects.filter(s => s.examId === selExam) : [];
  const practiceQs = questions
    .filter(q => !selExam || q.exam === selExam)
    .filter(q => diff === "all" || q.difficulty === diff)
    .slice(0, qCount);

  const q = practiceQs[cur];
  const score = answers.filter((a,i) => a === practiceQs[i]?.correct).length;
  const accuracy = practiceQs.length ? Math.round((score/practiceQs.length)*100) : 0;

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const a = [...answers]; a[cur] = idx; setAnswers(a);
  };

  const handleNext = () => {
    if (cur+1 >= practiceQs.length) { setStage("result"); return; }
    setCur(c => c+1); setSelected(null);
  };

  if (stage === "setup") return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
      {/* Hero banner */}
      <div className="relative rounded-3xl overflow-hidden mb-8 h-40">
        <img src="https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=70" alt="" className="w-full h-full object-cover opacity-40" />
        <div className="absolute inset-0 flex flex-col justify-center px-8" style={{ background:"linear-gradient(90deg,rgba(8,14,24,0.95),rgba(8,14,24,0.5))" }}>
          <h1 className="font-display text-4xl" style={{ color:"var(--text)" }}>Start Practice</h1>
          <p className="text-slate-400 mt-1">Customize your session and sharpen your skills</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* Exam grid */}
        <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Select Exam</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {exams.map(exam => (
              <motion.button key={exam.id} whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}
                onClick={() => setSelExam(selExam === exam.id ? "" : exam.id)}
                className="p-4 rounded-xl border-2 text-center transition-all"
                style={selExam === exam.id ? { background:`${exam.color}18`, borderColor:exam.color } : { borderColor:"var(--border)", background:"var(--surface)" }}
              >
                <div className="text-2xl mb-1.5">{exam.icon}</div>
                <p className="text-sm font-semibold" style={{ color:selExam===exam.id?exam.color:"var(--text)" }}>{exam.name}</p>
                <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>{(exam.totalQuestions/1000).toFixed(0)}K Qs</p>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Difficulty</h2>
            <div className="flex gap-2">
              {["all","easy","medium","hard"].map(d => (
                <button key={d} onClick={() => setDiff(d)}
                  className="flex-1 py-2.5 rounded-xl border-2 text-sm font-semibold capitalize transition-all"
                  style={diff===d ? { borderColor:"#0ea5e9", color:"#38bdf8", background:"rgba(14,165,233,0.12)" } : { borderColor:"var(--border)", color:"var(--text-muted)", background:"var(--surface)" }}>
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <div className="flex justify-between mb-4">
              <h2 className="font-bold" style={{ color:"var(--text)" }}>Questions</h2>
              <span className="text-brand-300 font-bold text-lg">{qCount}</span>
            </div>
            <input type="range" min={5} max={50} step={5} value={qCount} onChange={e => setQCount(+e.target.value)}
              className="w-full accent-brand-400 h-1.5 rounded-full" />
            <div className="flex justify-between text-xs mt-2" style={{ color:"var(--text-muted)" }}><span>5</span><span>50</span></div>
          </div>
        </div>

        <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
          onClick={() => { setCur(0); setAnswers([]); setSelected(null); setStage("session"); }}
          className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-3">
          Start Practice <RiArrowRightLine className="text-xl" />
        </motion.button>
      </div>
    </div>
  );

  if (stage === "result") return (
    <div className="px-4 sm:px-6 lg:px-8 py-10 max-w-2xl mx-auto text-center">
      <motion.div initial={{ scale:0 }} animate={{ scale:1 }} transition={{ type:"spring", bounce:0.5 }} className="text-7xl mb-5 flex justify-center"
        style={{ color: accuracy>=80?"#fbbf24":accuracy>=60?"#38bdf8":"#f97316" }}>
        {accuracy>=80?<RiTrophyFill/>:accuracy>=60?<RiStarFill/>:<RiEmotionHappyFill/>}
      </motion.div>
      <h1 className="font-display text-5xl mb-2" style={{ color:"var(--text)" }}>Session Complete!</h1>
      <p className="mb-8" style={{ color:"var(--text-muted)" }}>Here's your performance breakdown</p>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { l:"Score", v:`${score}/${practiceQs.length}`, c:"#0ea5e9" },
          { l:"Accuracy", v:`${accuracy}%`, c:accuracy>=80?"#10b981":accuracy>=60?"#fbbf24":"#ef4444" },
          { l:"Bookmarked", v:`${bookmarks.size}`, c:"#8b5cf6" },
        ].map((s,i)=>(
          <motion.div key={i} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.12 }}
            className="rounded-2xl p-5 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <p className="text-2xl font-bold" style={{ color:s.c }}>{s.v}</p>
            <p className="text-sm mt-1" style={{ color:"var(--text-muted)" }}>{s.l}</p>
          </motion.div>
        ))}
      </div>
      <div className="flex gap-4">
        <button onClick={() => { setStage("setup"); setCur(0); setAnswers([]); setSelected(null); }}
          className="flex-1 btn-secondary py-3.5 flex items-center justify-center gap-2">
          <RiRefreshLine /> New Session
        </button>
        <button onClick={() => { setCur(0); setSelected(null); setStage("session"); }}
          className="flex-1 btn-primary py-3.5">Retry</button>
      </div>
    </div>
  );

  if (!q) return null;
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-5">
        <div>
          <p className="text-brand-300 text-sm font-semibold">{q.exam} · {q.subject}</p>
          <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>{q.chapter}</p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => { const b=new Set(bookmarks); b.has(q.id)?b.delete(q.id):b.add(q.id); setBookmarks(b); }}
            className="text-xl transition-colors" style={{ color:bookmarks.has(q.id)?"#fbbf24":"var(--text-muted)" }}>
            {bookmarks.has(q.id)?<RiBookmarkFill/>:<RiBookmarkLine/>}
          </button>
          <div className="px-4 py-2 rounded-xl border text-sm" style={{ background:"var(--surface)", borderColor:"var(--border)" }}>
            <span className="text-brand-300 font-bold">{cur+1}</span>
            <span style={{ color:"var(--text-muted)" }}>/{practiceQs.length}</span>
          </div>
        </div>
      </div>

      <div className="h-2 rounded-full mb-7 overflow-hidden" style={{ background:"var(--surface)" }}>
        <motion.div animate={{ width:`${((cur+1)/practiceQs.length)*100}%` }} transition={{ duration:0.4 }}
          className="h-full rounded-full progress-bar" />
      </div>

      <motion.div key={cur} initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }}
        className="rounded-3xl p-6 sm:p-8 border mb-5" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
        <div className="flex gap-4 mb-6">
          <p className="text-lg leading-relaxed flex-1" style={{ color:"var(--text)" }}>{q.question}</p>
          <span className={`px-2.5 py-1 rounded-xl text-xs font-bold flex-shrink-0 h-fit ${q.difficulty==="easy"?"bg-green-500/15 text-green-400":q.difficulty==="medium"?"bg-yellow-500/15 text-yellow-400":"bg-red-500/15 text-red-400"}`}>{q.difficulty}</span>
        </div>
        <div className="space-y-3">
          {q.options.map((opt,idx)=>{
            const isSel=selected===idx, isCorrect=idx===q.correct, showR=selected!==null;
            let style: React.CSSProperties = { borderColor:"var(--border)", background:"var(--surface)", color:"var(--text)" };
            if (showR && isCorrect) style = { borderColor:"#10b981", background:"rgba(16,185,129,0.12)", color:"#4ade80" };
            else if (showR && isSel && !isCorrect) style = { borderColor:"#ef4444", background:"rgba(239,68,68,0.12)", color:"#f87171" };
            else if (!showR && isSel) style = { borderColor:"#0ea5e9", background:"rgba(14,165,233,0.12)", color:"#38bdf8" };
            return (
              <motion.button key={idx} whileHover={selected===null?{scale:1.01}:{}} whileTap={selected===null?{scale:0.99}:{}}
                onClick={()=>handleAnswer(idx)} disabled={selected!==null}
                className="w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all"
                style={style}>
                <span className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background:"var(--surface)" }}>{String.fromCharCode(65+idx)}</span>
                <span className="flex-1">{opt}</span>
                {showR && isCorrect && <RiCheckboxCircleFill className="text-green-400 text-xl flex-shrink-0"/>}
                {showR && isSel && !isCorrect && <RiCloseCircleFill className="text-red-400 text-xl flex-shrink-0"/>}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence>
        {selected!==null && (
          <motion.div initial={{ opacity:0, y:8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
            className="rounded-2xl p-4 border mb-5 border-yellow-500/25" style={{ background:"rgba(234,179,8,0.06)" }}>
            <div className="flex gap-2 items-center mb-1.5">
              <RiLightbulbLine className="text-yellow-400" />
              <span className="text-yellow-400 font-semibold text-sm">Explanation</span>
            </div>
            <p className="text-sm leading-relaxed" style={{ color:"var(--text-muted)" }}>{q.explanation}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex gap-3">
        <button onClick={() => { if(cur>0){setCur(c=>c-1); setSelected(answers[cur-1]??null); }}} disabled={cur===0}
          className="flex items-center gap-2 px-5 py-3 rounded-xl border font-medium text-sm transition-all disabled:opacity-30"
          style={{ borderColor:"var(--border)", color:"var(--text-muted)", background:"var(--surface)" }}>
          <RiArrowLeftLine/> Back
        </button>
        <button onClick={handleNext} disabled={selected===null}
          className="flex-1 btn-primary py-3 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
          {cur+1>=practiceQs.length?"Finish":"Next"} <RiArrowRightLine/>
        </button>
      </div>
    </div>
  );
}
