"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { RiTimeLine, RiCheckboxCircleFill, RiArrowRightLine, RiArrowLeftLine, RiGridFill, RiFileEditFill, RiTimerFlashFill, RiBookOpenFill, RiTrophyFill, RiStarFill, RiEmotionHappyFill } from "react-icons/ri";
import questions from "@/data/questions.json";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const EXAM_QUESTIONS = questions.slice(0,30);

export default function MockExam() {
  const [stage, setStage] = useState<"setup"|"exam"|"result">("setup");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number|null)[]>(new Array(EXAM_QUESTIONS.length).fill(null));
  const [timeLeft, setTimeLeft] = useState(30*60);
  const [showPalette, setShowPalette] = useState(false);
  const [negativeMarking, setNegativeMarking] = useState(false);
  const [examDuration, setExamDuration] = useState(30);

  useEffect(() => {
    if (stage!=="exam") return;
    const t = setInterval(() => setTimeLeft(p => { if(p<=1){clearInterval(t); setStage("result"); return 0;} return p-1; }), 1000);
    return () => clearInterval(t);
  }, [stage]);

  const formatTime = (s:number) => `${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
  const timePercent = (timeLeft/(examDuration*60))*100;
  const score = answers.reduce((acc:number,a,i) => { if(a===null) return acc; if(a===EXAM_QUESTIONS[i].correct) return acc+1; return negativeMarking?acc-0.25:acc; }, 0);
  const correct = answers.filter((a,i)=>a===EXAM_QUESTIONS[i]?.correct).length;
  const wrong = answers.filter((a,i)=>a!==null && a!==EXAM_QUESTIONS[i]?.correct).length;
  const accuracy = correct>0 ? Math.round((correct/EXAM_QUESTIONS.length)*100) : 0;
  const subjectData = ["Physics","Chemistry","Biology","Mathematics"].map(sub => ({
    subject:sub, correct: answers.filter((a,i)=>EXAM_QUESTIONS[i]?.subject===sub && a===EXAM_QUESTIONS[i]?.correct).length,
  }));

  if (stage==="setup") return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-2xl mx-auto">
      <div className="relative rounded-3xl overflow-hidden mb-8 h-40">
        <img src="https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&q=70" alt="" className="w-full h-full object-cover opacity-35"/>
        <div className="absolute inset-0 flex items-center px-8" style={{ background:"linear-gradient(90deg,rgba(8,14,24,0.95),rgba(8,14,24,0.5))" }}>
          <div><h1 className="font-display text-4xl text-white mb-1">Mock Exam</h1><p style={{ color:"var(--text-muted)" }}>Full-length realistic exam simulation</p></div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Exam Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div><p className="font-medium" style={{ color:"var(--text)" }}>Negative Marking</p><p className="text-xs" style={{ color:"var(--text-muted)" }}>-0.25 for wrong answers</p></div>
              <button onClick={()=>setNegativeMarking(!negativeMarking)} className="w-12 h-6 rounded-full transition-all" style={{ background:negativeMarking?"#0ea5e9":"var(--surface)" }}>
                <div className={`w-5 h-5 bg-white rounded-full transition-transform mx-0.5 ${negativeMarking?"translate-x-6":"translate-x-0"}`}/>
              </button>
            </div>
            <div>
              <div className="flex justify-between mb-2"><p className="font-medium" style={{ color:"var(--text)" }}>Duration</p><p className="text-brand-400 font-bold">{examDuration} min</p></div>
              <input type="range" min={15} max={60} step={5} value={examDuration} onChange={e=>{setExamDuration(+e.target.value); setTimeLeft(+e.target.value*60);}} className="w-full accent-brand-400"/>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[{l:"Questions",v:"30",icon:RiFileEditFill},{l:"Duration",v:`${examDuration}m`,icon:RiTimerFlashFill},{l:"Subjects",v:"Mixed",icon:RiBookOpenFill}].map((s,i)=>{
            const SIcon = s.icon;
            return (
            <div key={i} className="rounded-xl p-4 border text-center" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <div className="text-2xl mb-1 flex justify-center" style={{ color:"#38bdf8" }}><SIcon/></div>
              <p className="font-bold" style={{ color:"var(--text)" }}>{s.v}</p>
              <p className="text-xs" style={{ color:"var(--text-muted)" }}>{s.l}</p>
            </div>
            );
          })}
        </div>

        <div className="rounded-2xl p-5 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <h3 className="font-bold mb-3" style={{ color:"var(--text)" }}>Instructions</h3>
          <ul className="space-y-2 text-sm" style={{ color:"var(--text-muted)" }}>
            {["Each correct answer earns 1 mark", negativeMarking?"Wrong answers deduct 0.25 marks":"No negative marking", "You can navigate between questions", "Submit when ready or timer ends"].map((inst,i)=>(
              <li key={i} className="flex items-center gap-2"><RiCheckboxCircleFill className="text-brand-400 flex-shrink-0"/>{inst}</li>
            ))}
          </ul>
        </div>

        <motion.button whileHover={{ scale:1.02 }} whileTap={{ scale:0.97 }}
          onClick={()=>{setStage("exam"); setTimeLeft(examDuration*60); setAnswers(new Array(EXAM_QUESTIONS.length).fill(null)); setCurrent(0);}}
          className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2">
          Start Exam <RiArrowRightLine className="text-xl"/>
        </motion.button>
      </div>
    </div>
  );

  if (stage==="result") return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <motion.div initial={{ scale:0 }} animate={{ scale:1 }} transition={{ type:"spring", bounce:0.5 }} className="text-6xl mb-4 flex justify-center"
          style={{ color: accuracy>=80?"#fbbf24":accuracy>=60?"#38bdf8":"#f97316" }}>
          {accuracy>=80?<RiTrophyFill/>:accuracy>=60?<RiStarFill/>:<RiEmotionHappyFill/>}
        </motion.div>
        <h1 className="font-display text-5xl mb-2" style={{ color:"var(--text)" }}>Exam Complete!</h1>
        <p style={{ color:"var(--text-muted)" }}>You scored {Math.max(0,score).toFixed(2)} out of {EXAM_QUESTIONS.length}</p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[{l:"Score",v:Math.max(0,score).toFixed(1),c:"#0ea5e9"},{l:"Correct",v:correct,c:"#10b981"},{l:"Wrong",v:wrong,c:"#ef4444"},{l:"Accuracy",v:`${accuracy}%`,c:"#fbbf24"}].map((s,i)=>(
          <motion.div key={i} initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.1 }}
            className="rounded-2xl p-5 border text-center" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <p className="text-3xl font-bold" style={{ color:s.c }}>{s.v}</p><p className="text-sm mt-1" style={{ color:"var(--text-muted)" }}>{s.l}</p>
          </motion.div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Subject Performance</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={subjectData}>
              <XAxis dataKey="subject" tick={{ fill:"#64748b", fontSize:11 }}/>
              <YAxis tick={{ fill:"#64748b", fontSize:11 }}/>
              <Tooltip contentStyle={{ background:"var(--card)", border:"1px solid var(--border)", borderRadius:"8px", color:"var(--text)" }}/>
              <Bar dataKey="correct" fill="#0ea5e9" radius={[4,4,0,0]}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <h2 className="font-bold mb-4" style={{ color:"var(--text)" }}>Question Review</h2>
          <div className="grid grid-cols-6 gap-1.5">
            {EXAM_QUESTIONS.map((q,i)=>{
              const a=answers[i]; const isCorrect=a===q.correct; const isSkipped=a===null;
              return <div key={i} className={`h-8 w-full rounded flex items-center justify-center text-xs font-bold ${isSkipped?"bg-slate-700/40 text-slate-400":isCorrect?"bg-green-500/20 text-green-400 border border-green-500/30":"bg-red-500/20 text-red-400 border border-red-500/30"}`}>{i+1}</div>;
            })}
          </div>
          <div className="flex gap-4 mt-4 text-xs" style={{ color:"var(--text-muted)" }}>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-green-500/30 inline-block"/>Correct</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500/30 inline-block"/>Wrong</span>
            <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-slate-700/40 inline-block"/>Skipped</span>
          </div>
        </div>
      </div>
      <button onClick={()=>setStage("setup")} className="w-full btn-primary py-4 text-lg">Take Another Exam</button>
    </div>
  );

  const q = EXAM_QUESTIONS[current];
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6 rounded-2xl p-4 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
        <div className="flex items-center gap-3">
          <RiTimeLine className={`text-xl ${timeLeft<300?"text-red-400 animate-pulse":"text-brand-400"}`}/>
          <span className={`font-bold text-2xl font-mono ${timeLeft<300?"text-red-400":""}`} style={timeLeft>=300?{ color:"var(--text)" }:{}}>{formatTime(timeLeft)}</span>
        </div>
        <div className="flex-1 mx-6 h-2 rounded-full overflow-hidden" style={{ background:"var(--surface)" }}>
          <motion.div animate={{ width:`${timePercent}%` }} className="h-full rounded-full transition-all duration-1000" style={{ background:timePercent>50?"#0ea5e9":timePercent>25?"#fbbf24":"#ef4444" }}/>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={()=>setShowPalette(!showPalette)} className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-lg border transition-all" style={{ color:"var(--text-muted)", borderColor:"var(--border)" }}><RiGridFill/> Palette</button>
          <button onClick={()=>setStage("result")} className="btn-primary px-4 py-2 text-sm">Submit</button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <motion.div key={current} initial={{ opacity:0, x:15 }} animate={{ opacity:1, x:0 }} className="rounded-2xl p-6 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            <div className="flex items-center justify-between mb-4">
              <span className="text-brand-400 font-bold">Q{current+1}</span>
              <div className="flex items-center gap-2"><span className="text-xs" style={{ color:"var(--text-muted)" }}>{q.subject}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-bold ${q.difficulty==="easy"?"bg-green-500/20 text-green-400":q.difficulty==="medium"?"bg-yellow-500/20 text-yellow-400":"bg-red-500/20 text-red-400"}`}>{q.difficulty}</span>
              </div>
            </div>
            <p className="text-base leading-relaxed mb-6" style={{ color:"var(--text)" }}>{q.question}</p>
            <div className="space-y-2.5">
              {q.options.map((opt,idx)=>{
                const isSelected = answers[current]===idx;
                return (
                  <motion.button key={idx} whileHover={{ scale:1.01 }} whileTap={{ scale:0.99 }}
                    onClick={()=>{const a=[...answers]; a[current]=idx; setAnswers(a);}}
                    className="w-full flex items-center gap-3 p-3.5 rounded-xl border-2 text-left text-sm transition-all"
                    style={isSelected?{ borderColor:"#0ea5e9", background:"rgba(14,165,233,0.1)", color:"#38bdf8" }:{ borderColor:"var(--border)", color:"var(--text)" }}>
                    <span className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0" style={{ background:"var(--surface)" }}>{String.fromCharCode(65+idx)}</span>
                    {opt}
                  </motion.button>
                );
              })}
            </div>
            <div className="flex gap-3 mt-5">
              <button onClick={()=>{if(current>0)setCurrent(c=>c-1);}} disabled={current===0}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl border disabled:opacity-30 transition-all text-sm font-medium" style={{ borderColor:"var(--border)", color:"var(--text-muted)" }}>
                <RiArrowLeftLine/> Prev
              </button>
              <button onClick={()=>{const a=[...answers]; a[current]=null; setAnswers(a);}} className="px-4 py-2.5 rounded-xl border text-sm transition-all" style={{ borderColor:"var(--border)", color:"var(--text-muted)" }}>Clear</button>
              <button onClick={()=>{if(current+1<EXAM_QUESTIONS.length) setCurrent(c=>c+1); else setStage("result");}} className="flex-1 btn-primary py-2.5 text-sm flex items-center justify-center gap-1.5">
                {current+1===EXAM_QUESTIONS.length?"Finish":"Next"} <RiArrowRightLine/>
              </button>
            </div>
          </motion.div>
        </div>

        <div className="rounded-2xl p-5 border h-fit" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
          <p className="font-bold mb-4 text-sm" style={{ color:"var(--text)" }}>Question Palette</p>
          <div className="grid grid-cols-5 gap-1.5 mb-4">
            {EXAM_QUESTIONS.map((_,i)=>{
              const a=answers[i]; const isActive=i===current;
              return (
                <button key={i} onClick={()=>setCurrent(i)} className={`h-9 rounded-lg text-xs font-bold transition-all ${isActive?"ring-2 ring-brand-400 scale-110":""}`}
                  style={a!==null?{ background:"rgba(14,165,233,0.15)", color:"#38bdf8", border:"1px solid rgba(14,165,233,0.3)" }:{ background:"var(--surface)", color:"var(--text-muted)", border:"1px solid var(--border)" }}>{i+1}</button>
              );
            })}
          </div>
          <div className="space-y-1.5 text-xs" style={{ color:"var(--text-muted)" }}>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded inline-block" style={{ background:"rgba(14,165,233,0.15)", border:"1px solid rgba(14,165,233,0.3)" }}/>Answered ({answers.filter(a=>a!==null).length})</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded inline-block" style={{ background:"var(--surface)", border:"1px solid var(--border)" }}/>Not answered ({answers.filter(a=>a===null).length})</div>
          </div>
        </div>
      </div>
    </div>
  );
}
