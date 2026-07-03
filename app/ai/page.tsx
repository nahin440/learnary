"use client";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiRobot2Fill, RiSendPlaneFill, RiRefreshLine, RiLightbulbFlashFill, RiFileEditFill, RiBookOpenFill, RiCalendarEventFill, RiSearchEyeLine, RiFlashlightFill } from "react-icons/ri";

const suggestions = [
  { icon:RiLightbulbFlashFill, label:"Explain a concept", prompt:"Explain photosynthesis in simple terms with examples" },
  { icon:RiFileEditFill,       label:"Generate MCQs",     prompt:"Generate 5 MCQs on Newton's Laws of Motion for SSC" },
  { icon:RiBookOpenFill,       label:"Chapter summary",   prompt:"Summarize the Periodic Table chapter for HSC Chemistry" },
  { icon:RiCalendarEventFill,  label:"Study plan",        prompt:"Create a 30-day BCS exam preparation study plan" },
  { icon:RiSearchEyeLine,      label:"Weak area help",    prompt:"Help me improve in Organic Chemistry for HSC" },
  { icon:RiFlashlightFill,     label:"Quick revision",    prompt:"Quick revision of Cell Biology for Medical admission" },
];

const demoReply = (msg: string) => {
  const lo = msg.toLowerCase();
  if (lo.includes("photosynthesis")) return `## Photosynthesis\n\nPhotosynthesis is how plants convert sunlight into food.\n\n**The equation:**\n> 6CO₂ + 6H₂O + Light → C₆H₁₂O₆ + 6O₂\n\n**Two key stages:**\n1. **Light Reactions** (thylakoid) — captures light, splits water, releases O₂\n2. **Calvin Cycle** (stroma) — fixes CO₂ into glucose\n\n**Exam tips:** Occurs in chloroplasts. Chlorophyll absorbs light. Glucose is the product.`;
  if (lo.includes("newton") || lo.includes("mcq")) return `## MCQs — Newton's Laws\n\n**Q1.** F = ma represents which law?\n- A) First Law\n- **B) Second Law — correct**\n- C) Third Law\n\n*F = mass × acceleration (Second Law)*\n\n**Q2.** A rocket launch demonstrates which law?\n- A) First Law\n- B) Second Law\n- **C) Third Law — correct**\n\n*Action = exhaust, Reaction = rocket upward*\n\n**Q3.** Inertia depends on:\n- A) Velocity\n- **B) Mass — correct**\n- C) Acceleration`;
  if (lo.includes("study plan") || lo.includes("30-day") || lo.includes("bcs")) return `## 30-Day BCS Study Plan\n\n**Week 1-2: Foundation**\n- 2 hrs theory + 30 questions/day\n- Focus: Bangla, English, Math basics\n- Use AI to clarify doubts instantly\n\n**Week 3-4: Practice**\n- 50+ MCQs/day from question bank\n- Previous year BCS papers (2015-2023)\n- 1 full mock exam each weekend\n\n**Week 5-6: Revision**\n- Weak area targeting from analytics\n- All bookmarked questions review\n- 3 full mock exams per week\n\n**Daily routine:** Morning theory → Afternoon practice → Evening review`;
  return `## Great question!\n\nBased on your query about **"${msg.slice(0,40)}…"**, here's what I can help with:\n\nThis topic is crucial for your exam preparation. Let me break it down into key concepts:\n\n**Core Principles:**\n1. Foundation concepts you must master\n2. Common exam patterns and question types\n3. High-yield topics that appear frequently\n\n**Study Strategy:**\n- Practice daily with targeted MCQs\n- Use flashcards for key definitions\n- Review weak areas with detailed explanations\n\nWant me to generate specific practice questions or create a revision plan?`;
};

type Msg = { role:"user"|"ai"; text:string };

const WELCOME = "## Hey there! I'm **Learnary AI**!\n\nI can help you with:\n- **Explaining** complex concepts simply\n- **Generating** custom MCQs for practice\n- **Creating** personalized study plans\n- **Summarizing** chapters for quick revision\n\nWhat would you like to learn today?";

export default function AI() {
  const [msgs, setMsgs] = useState<Msg[]>([{ role:"ai", text:WELCOME }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs, loading]);

  const send = async (text?: string) => {
    const m = text || input.trim();
    if (!m) return;
    setInput("");
    setMsgs(p => [...p, { role:"user", text:m }]);
    setLoading(true);
    await new Promise(r => setTimeout(r, 900 + Math.random()*700));
    setMsgs(p => [...p, { role:"ai", text:demoReply(m) }]);
    setLoading(false);
  };

  const renderText = (t: string) => t
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--text)">$1</strong>')
    .replace(/## (.*)/g, '<h3 class="font-display text-lg mb-2 mt-3" style="color:var(--text)">$1</h3>')
    .replace(/> (.*)/g, '<blockquote class="border-l-2 border-brand-400 pl-3 my-2 text-brand-200 italic">$1</blockquote>')
    .replace(/\n/g, '<br/>');

  return (
    <div className="flex flex-col" style={{ height:"calc(100vh - 64px)" }}>
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b flex-shrink-0" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ background:"linear-gradient(135deg,#a855f7,#6366f1)" }}>
              <RiRobot2Fill className="text-white text-xl"/>
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-400 rounded-full border-2" style={{ borderColor:"var(--card)" }}/>
          </div>
          <div>
            <p className="font-bold" style={{ color:"var(--text)" }}>Learnary AI</p>
            <div className="flex items-center gap-1.5 text-xs" style={{ color:"var(--text-muted)" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"/>
              Always ready to help
            </div>
          </div>
        </div>
        <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}
          onClick={() => setMsgs([{ role:"ai", text:WELCOME }])}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl border text-sm transition-all"
          style={{ background:"var(--surface)", borderColor:"var(--border)", color:"var(--text-muted)" }}>
          <RiRefreshLine/> Clear
        </motion.button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 space-y-5">
        {msgs.map((m,i)=>(
          <motion.div key={i} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }}
            className={`flex gap-3 ${m.role==="user"?"flex-row-reverse":""}`}>
            <div className={`w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center ${m.role==="ai"?"":"bg-brand-400/20"}`}
              style={m.role==="ai"?{ background:"linear-gradient(135deg,#a855f7,#6366f1)" }:{}}>
              {m.role==="ai"?<RiRobot2Fill className="text-white text-lg"/>:<span className="text-sm font-bold text-brand-300">R</span>}
            </div>
            <div className={`max-w-[80%] px-5 py-4 rounded-2xl text-sm leading-relaxed ${m.role==="user"?"text-white rounded-tr-sm":"rounded-tl-sm"}`}
              style={m.role==="user"?{ background:"#0ea5e9" }:{ background:"var(--card)", border:"1px solid var(--border)", color:"var(--text-muted)" }}
              dangerouslySetInnerHTML={{ __html:renderText(m.text) }}
            />
          </motion.div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div className="w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center" style={{ background:"linear-gradient(135deg,#a855f7,#6366f1)" }}>
              <RiRobot2Fill className="text-white text-lg"/>
            </div>
            <div className="px-5 py-4 rounded-2xl rounded-tl-sm border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <div className="flex gap-1.5">
                {[0,1,2].map(i=>(
                  <motion.span key={i} animate={{ opacity:[0.3,1,0.3] }} transition={{ duration:1, repeat:Infinity, delay:i*0.2 }}
                    className="w-2 h-2 rounded-full" style={{ background:"#a855f7" }}/>
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef}/>
      </div>

      {/* Suggestions */}
      {msgs.length<=1 && !loading && (
        <div className="px-4 sm:px-6 pb-3 flex-shrink-0">
          <p className="text-xs mb-2.5" style={{ color:"var(--text-muted)" }}>Try asking:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s,i)=>{
              const SIcon = s.icon;
              return (
                <motion.button key={i} whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}
                  onClick={()=>send(s.prompt)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm transition-all"
                  style={{ background:"var(--surface)", borderColor:"var(--border)", color:"var(--text-muted)" }}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="#a855f7"; e.currentTarget.style.color="var(--text)";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)"; e.currentTarget.style.color="var(--text-muted)";}}>
                  <SIcon className="text-purple-400" /> {s.label}
                </motion.button>
              );
            })}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 sm:px-6 py-4 border-t flex-shrink-0" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
        <div className="flex gap-3">
          <input value={input} onChange={e=>setInput(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&send()}
            placeholder="Ask anything about your studies…"
            className="flex-1 px-5 py-3.5 rounded-2xl border text-sm focus:outline-none transition-colors"
            style={{ background:"var(--surface)", borderColor:"var(--border)", color:"var(--text)" }}
            onFocus={e=>(e.target.style.borderColor="#a855f7")}
            onBlur={e=>(e.target.style.borderColor="var(--border)")}
          />
          <motion.button whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}
            onClick={()=>send()} disabled={!input.trim()||loading}
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white disabled:opacity-40 transition-all"
            style={{ background:"linear-gradient(135deg,#a855f7,#6366f1)" }}>
            <RiSendPlaneFill className="text-lg"/>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
