"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RiHeart2Line, RiHeart2Fill, RiChat1Line, RiShareLine, RiSendPlaneFill, RiImageAddLine, RiTrophyFill, RiFireFill, RiGroupFill } from "react-icons/ri";
import posts from "@/data/communityPosts.json";
import leaderboard from "@/data/leaderboard.json";

const In = ({ children, delay=0, className="" }: any) => (
  <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true, margin:"-50px" }} transition={{ duration:0.45, delay }} className={className}>{children}</motion.div>
);

export default function Community() {
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [allPosts, setAllPosts] = useState(posts);
  const [input, setInput] = useState("");
  const [expanded, setExpanded] = useState<string|null>(null);
  const [tab, setTab] = useState("feed");

  const submitPost = () => {
    if (!input.trim()) return;
    setAllPosts([{ id:`p${Date.now()}`, author:"Rafi Ahmed", avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=75", title:input.slice(0,60), content:input, likes:0, comments:0, tags:["Discussion"], time:"Just now", category:"Discussion" } as any, ...allPosts]);
    setInput("");
  };

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="relative rounded-3xl overflow-hidden mb-8 h-44">
        <img src="https://images.unsplash.com/photo-1529390079861-591de354faf5?w=1200&q=70" alt="" className="w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 flex items-center px-8" style={{ background:"linear-gradient(90deg,rgba(8,14,24,0.95),rgba(8,14,24,0.5))" }}>
          <div>
            <h1 className="font-display text-4xl text-white mb-1">Community</h1>
            <p style={{ color:"var(--text-muted)" }}>Connect · Discuss · Grow with 2.5M+ students</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Feed */}
        <div className="lg:col-span-2 space-y-5">
          {/* Tabs */}
          <div className="flex gap-1 p-1 rounded-2xl border w-fit" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
            {["feed","trending","groups"].map(t=>(
              <button key={t} onClick={()=>setTab(t)}
                className="px-5 py-2 rounded-xl text-sm font-semibold capitalize transition-all"
                style={tab===t?{background:"#0ea5e9",color:"#fff"}:{color:"var(--text-muted)"}}>
                {t}
              </button>
            ))}
          </div>

          {/* Compose */}
          <In>
            <div className="rounded-2xl p-5 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <div className="flex gap-3 mb-4">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&q=75" alt="" className="w-10 h-10 rounded-xl object-cover flex-shrink-0 border" style={{ borderColor:"var(--border)" }} />
                <textarea value={input} onChange={e=>setInput(e.target.value)} rows={2} placeholder="Share tips, questions, achievements..."
                  className="flex-1 rounded-xl p-3 text-sm resize-none focus:outline-none border transition-colors"
                  style={{ background:"var(--surface)", borderColor:"var(--border)", color:"var(--text)" }}
                  onFocus={e=>(e.target.style.borderColor="#0ea5e9")}
                  onBlur={e=>(e.target.style.borderColor="var(--border)")}
                />
              </div>
              <div className="flex justify-between items-center">
                <button className="flex items-center gap-1.5 text-sm transition-colors" style={{ color:"var(--text-muted)" }}
                  onMouseEnter={e=>(e.currentTarget.style.color="#0ea5e9")} onMouseLeave={e=>(e.currentTarget.style.color="var(--text-muted)")}>
                  <RiImageAddLine /> Photo
                </button>
                <motion.button whileHover={{ scale:1.03 }} whileTap={{ scale:0.97 }}
                  onClick={submitPost} disabled={!input.trim()}
                  className="btn-primary flex items-center gap-2 px-5 py-2 text-sm disabled:opacity-40">
                  <RiSendPlaneFill/> Post
                </motion.button>
              </div>
            </div>
          </In>

          {/* Posts */}
          {allPosts.map((post,i)=>(
            <In key={post.id} delay={i*0.06}>
              <div className="rounded-2xl border overflow-hidden transition-all" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={post.avatar} alt="" loading="lazy" className="w-10 h-10 rounded-xl object-cover border" style={{ borderColor:"var(--border)" }} />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm" style={{ color:"var(--text)" }}>{post.author}</p>
                      <p className="text-xs" style={{ color:"var(--text-muted)" }}>{post.time} · <span className="text-brand-400">{post.category}</span></p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold border" style={{ color:"var(--text-muted)", borderColor:"var(--border)", background:"var(--surface)" }}>{(post.tags||["Post"])[0]}</span>
                  </div>
                  <h3 className="font-bold mb-2" style={{ color:"var(--text)" }}>{post.title}</h3>
                  <p className="text-sm leading-relaxed mb-4" style={{ color:"var(--text-muted)" }}>{post.content}</p>
                  {(post as any).image && (
                    <div className="rounded-xl overflow-hidden mb-4 h-48">
                      <img src={(post as any).image} alt="" loading="lazy" className="w-full h-full object-cover" />
                    </div>
                  )}
                  {post.tags && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {post.tags.map((t,ti)=>(
                        <span key={ti} className="px-2.5 py-0.5 rounded-full text-xs border" style={{ background:"var(--surface)", borderColor:"var(--border)", color:"var(--text-muted)" }}>#{t}</span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-5 pt-3 border-t" style={{ borderColor:"var(--border)" }}>
                    <button onClick={()=>{const l=new Set(liked);l.has(post.id)?l.delete(post.id):l.add(post.id);setLiked(l);}}
                      className="flex items-center gap-1.5 text-sm transition-all"
                      style={{ color:liked.has(post.id)?"#f43f5e":"var(--text-muted)" }}>
                      {liked.has(post.id)?<RiHeart2Fill/>:<RiHeart2Line/>} {post.likes+(liked.has(post.id)?1:0)}
                    </button>
                    <button onClick={()=>setExpanded(expanded===post.id?null:post.id)}
                      className="flex items-center gap-1.5 text-sm transition-all"
                      style={{ color:"var(--text-muted)" }}
                      onMouseEnter={e=>(e.currentTarget.style.color="#0ea5e9")} onMouseLeave={e=>(e.currentTarget.style.color="var(--text-muted)")}>
                      <RiChat1Line/> {post.comments}
                    </button>
                    <button className="flex items-center gap-1.5 text-sm ml-auto transition-all"
                      style={{ color:"var(--text-muted)" }}
                      onMouseEnter={e=>(e.currentTarget.style.color="#10b981")} onMouseLeave={e=>(e.currentTarget.style.color="var(--text-muted)")}>
                      <RiShareLine/> Share
                    </button>
                  </div>
                </div>
                <AnimatePresence>
                  {expanded===post.id && (
                    <motion.div initial={{ height:0, opacity:0 }} animate={{ height:"auto", opacity:1 }} exit={{ height:0, opacity:0 }}
                      className="overflow-hidden border-t" style={{ borderColor:"var(--border)" }}>
                      <div className="p-5">
                        {[{ name:"Tasnim", text:"This is super helpful! Thank you", t:"1h" },{ name:"Mehedi", text:"Mock exams are truly game changers!", t:"30m" }].map((c,ci)=>(
                          <div key={ci} className="flex gap-3 mb-3">
                            <div className="w-8 h-8 rounded-full bg-brand-400/20 flex items-center justify-center text-brand-300 font-bold text-xs flex-shrink-0">{c.name[0]}</div>
                            <div className="flex-1 rounded-xl px-3 py-2" style={{ background:"var(--surface)" }}>
                              <p className="text-xs font-semibold" style={{ color:"var(--text)" }}>{c.name} <span style={{ color:"var(--text-muted)" }}>· {c.t}</span></p>
                              <p className="text-xs mt-0.5" style={{ color:"var(--text-muted)" }}>{c.text}</p>
                            </div>
                          </div>
                        ))}
                        <div className="flex gap-2 mt-3">
                          <input placeholder="Write a comment…" className="flex-1 rounded-xl px-3 py-2 text-xs border focus:outline-none"
                            style={{ background:"var(--surface)", borderColor:"var(--border)", color:"var(--text)" }}
                            onFocus={e=>(e.target.style.borderColor="#0ea5e9")} onBlur={e=>(e.target.style.borderColor="var(--border)")} />
                          <button className="w-9 h-9 rounded-xl flex items-center justify-center text-white" style={{ background:"#0ea5e9" }}>
                            <RiSendPlaneFill className="text-sm"/>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </In>
          ))}
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Top contributors */}
          <In>
            <div className="rounded-2xl p-5 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <div className="flex items-center gap-2 mb-4">
                <RiTrophyFill className="text-yellow-400"/>
                <h3 className="font-bold" style={{ color:"var(--text)" }}>Top Contributors</h3>
              </div>
              {leaderboard.global.slice(0,5).map((u,i)=>(
                <div key={i} className="flex items-center gap-3 mb-3 last:mb-0">
                  <span className="text-xs font-bold w-4 flex-shrink-0" style={{ color:"var(--text-muted)" }}>#{i+1}</span>
                  <img src={u.avatar} alt="" loading="lazy" className="w-8 h-8 rounded-lg object-cover border" style={{ borderColor:"var(--border)" }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color:"var(--text)" }}>{u.name}</p>
                    <p className="text-xs" style={{ color:"var(--text-muted)" }}>{u.questions.toLocaleString()} Qs</p>
                  </div>
                  <div className="flex items-center gap-1">
                    <RiFireFill className="text-orange-400 text-xs"/>
                    <span className="text-xs" style={{ color:"var(--text-muted)" }}>{u.streak}d</span>
                  </div>
                </div>
              ))}
            </div>
          </In>

          {/* Study groups */}
          <In delay={0.1}>
            <div className="rounded-2xl p-5 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <div className="flex items-center gap-2 mb-4">
                <RiGroupFill className="text-brand-300"/>
                <h3 className="font-bold" style={{ color:"var(--text)" }}>Study Groups</h3>
              </div>
              {[
                { name:"SSC 2025 Batch", members:4520, img:"https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&q=60" },
                { name:"Medical Prep Gang", members:2340, img:"https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=100&q=60" },
                { name:"BCS Warriors", members:8900, img:"https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=100&q=60" },
              ].map((g,i)=>(
                <div key={i} className="flex items-center gap-3 mb-3 last:mb-0">
                  <img src={g.img} alt="" className="w-10 h-10 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold" style={{ color:"var(--text)" }}>{g.name}</p>
                    <p className="text-xs" style={{ color:"var(--text-muted)" }}>{g.members.toLocaleString()} members</p>
                  </div>
                  <button className="text-xs text-brand-400 font-semibold hover:text-brand-300 transition-colors">Join</button>
                </div>
              ))}
            </div>
          </In>

          {/* Photo wall */}
          <In delay={0.15}>
            <div className="rounded-2xl p-5 border" style={{ background:"var(--card)", borderColor:"var(--border)" }}>
              <h3 className="font-bold mb-3" style={{ color:"var(--text)" }}>Student Life</h3>
              <div className="grid grid-cols-3 gap-1.5">
                {["photo-1503676260728-1c00da094a0b","photo-1488521787991-ed7bbaae773c","photo-1571260899304-425eee4c7efc","photo-1427504494785-3a9ca7044f45","photo-1523050854058-8df90110c9f1","photo-1529390079861-591de354faf5"].map((id,i)=>(
                  <div key={i} className="aspect-square rounded-xl overflow-hidden">
                    <img src={`https://images.unsplash.com/${id}?w=120&q=60`} alt="" loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300 cursor-pointer" />
                  </div>
                ))}
              </div>
            </div>
          </In>
        </div>
      </div>
    </div>
  );
}
