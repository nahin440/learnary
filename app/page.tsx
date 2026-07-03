"use client";
import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import HomeNav from "@/components/layout/HomeNav";
import { RiFireFill, RiTrophyFill, RiStarFill, RiArrowRightLine, RiPlayCircleFill,
  RiCheckboxCircleFill, RiRobot2Fill, RiFlashlightFill, RiBarChartBoxFill,
  RiShieldCheckFill, RiFileEditFill, RiArrowDownLine, RiUserFill,
  RiFocus3Fill, RiGroupFill, RiBookOpenFill, RiGraduationCapFill,
  RiRocketFill, RiCheckLine, RiHeartFill, RiVipCrownFill, RiAwardFill,
  RiMedalFill } from "react-icons/ri";
import exams from "@/data/exams.json";
import courses from "@/data/courses.json";
import leaderboard from "@/data/leaderboard.json";
import { getIcon } from "@/lib/icon-map";

function FadeIn({children,delay=0,x=0,y=30,once=true,className=""}:any){
  const ref=useRef(null);
  const inV=useInView(ref,{once,margin:"-70px"});
  return(
    <motion.div ref={ref}
      initial={{opacity:0,y,x}}
      animate={inV?{opacity:1,y:0,x:0}:{}}
      transition={{duration:.65,delay,ease:[.22,1,.36,1]}}
      className={className}>
      {children}
    </motion.div>
  );
}

function Pill({children}:{children:string}){
  return(
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm font-bold uppercase tracking-widest mb-5" style={{color:"#38bdf8"}}>
      <span className="w-1.5 h-1.5 rounded-full bg-brand animate-bounce-soft inline-block"/>
      {children}
    </div>
  );
}

const FEATURES=[
  {icon:<RiRobot2Fill/>,    title:"AI Learning",         desc:"Instant explanations, chapter summaries and custom study plans powered by AI.",color:"#a855f7",img:"photo-1677442135703-1787eea5ce01"},
  {icon:<RiFlashlightFill/>,title:"Smart Practice",       desc:"Adaptive MCQs that zero in on your weak areas for maximum score improvement.",color:"#0ea5e9",img:"photo-1434030216411-0b793f4b4173"},
  {icon:<RiTrophyFill/>,    title:"Gamified XP",          desc:"Earn XP, unlock badges, maintain streaks and climb live leaderboards daily.",color:"#fbbf24",img:"photo-1530099486328-e021101a494a"},
  {icon:<RiBarChartBoxFill/>,title:"Deep Analytics",      desc:"Beautiful charts show your accuracy, weak topics and improvement over time.",color:"#10b981",img:"photo-1551288049-bebda4e38f71"},
  {icon:<RiFileEditFill/>,  title:"Realistic Mock Exams", desc:"Full-length timed mocks with instant rank, percentile and detailed review.",color:"#ec4899",img:"photo-1606326608606-aa0b62935f2b"},
  {icon:<RiShieldCheckFill/>,title:"Expert-Verified MCQs",desc:"Every question vetted by top educators. Board papers from 2010–2024.",    color:"#14b8a6",img:"photo-1532012197267-da84d127e765"},
];

const STEPS=[
  {n:"01",title:"Choose Exam",  desc:"SSC, HSC, Medical, Engineering, BCS — every major Bangladeshi exam covered.",  icon:<RiFocus3Fill/>,c:"#0ea5e9"},
  {n:"02",title:"Practice Daily",desc:"Adaptive MCQs + AI doubt-clearing + video lectures every single day.",         icon:<RiBookOpenFill/>,c:"#8b5cf6"},
  {n:"03",title:"Track Growth", desc:"Analytics pinpoint weak chapters; spaced revision reminds you before you forget.",icon:<RiBarChartBoxFill/>,c:"#10b981"},
  {n:"04",title:"Ace The Exam", desc:"Mock exams build confidence. Learnary students score an average 30% higher.",    icon:<RiTrophyFill/>,c:"#fbbf24"},
];

const REVIEWS=[
  {name:"Aisha Rahman",  role:"Medical 2024",   score:"92%",    av:"photo-1494790108377-be9c29b29330",bg:"photo-1559757148-5c350d0d3c56",q:"AI explanations made Biology crystal clear. Jumped from 70% to 92% in 45 days!"},
  {name:"Farhan Hossain",role:"BCS 44th Batch", score:"Top 50", av:"photo-1507003211169-0a1dd7228f2d",bg:"photo-1481627834876-b7833e8f5570",q:"Every board question since 2010 is here. Mock exams felt exactly like the real BCS."},
  {name:"Nadia Islam",   role:"SSC Golden A+",  score:"GPA 5.0",av:"photo-1438761681033-6461ffad8d80",bg:"photo-1522202176988-66273c2fd55f",q:"60-day streak! The gamification kept me motivated every single day."},
];

const IMGS=["photo-1523050854058-8df90110c9f1","photo-1571260899304-425eee4c7efc","photo-1488521787991-ed7bbaae773c","photo-1529390079861-591de354faf5","photo-1427504494785-3a9ca7044f45","photo-1503676260728-1c00da094a0b","photo-1541339907198-e08756dedf3f","photo-1580582932707-520aed937b7b"];

const STATS=[{v:"2.5M+",l:"Students",e:<RiGroupFill/>},{v:"500K+",l:"Questions",e:<RiFileEditFill/>},{v:"20+",l:"Exams",e:<RiGraduationCapFill/>},{v:"94%",l:"Pass Rate",e:<RiStarFill/>}];

export default function Home(){
  const heroRef=useRef(null);
  const {scrollYProgress}=useScroll({target:heroRef,offset:["start start","end start"]});
  const hY=useTransform(scrollYProgress,[0,1],[0,100]);
  const hO=useTransform(scrollYProgress,[0,.7],[1,0]);

  return(
    <div style={{background:"var(--bg)"}} className="overflow-x-hidden">
      <HomeNav/>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute inset-0 grid-bg opacity-100"/>
          <div className="orb w-[500px] h-[500px] -top-20 -left-20 opacity-20 animate-float" style={{background:"radial-gradient(circle,#0ea5e9,transparent)"}}/>
          <div className="orb w-[400px] h-[400px] top-1/3 -right-20 opacity-15 animate-float-r" style={{background:"radial-gradient(circle,#8b5cf6,transparent)"}}/>
          <div className="orb w-[300px] h-[300px] bottom-1/4 left-1/3 opacity-10 animate-float-slow" style={{background:"radial-gradient(circle,#10b981,transparent)"}}/>
          {[...Array(14)].map((_,i)=>(
            <div key={i} className="absolute rounded-full opacity-40 particle-drift"
              style={{left:`${6+i*6.5}%`,top:`${10+(i*43)%75}%`,
                width:i%3===0?8:i%3===1?5:3,height:i%3===0?8:i%3===1?5:3,
                background:["#0ea5e9","#8b5cf6","#10b981","#fbbf24","#ec4899"][i%5],
                "--pd":`${5+i*.8}s`, "--pdd":`${i*.35}s`} as React.CSSProperties}
            />
          ))}
        </div>

        <motion.div style={{y:hY,opacity:hO}} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            {/* LEFT */}
            <div>
              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6}}
                className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass text-sm font-bold mb-7" style={{color:"#38bdf8"}}>
                <RiFireFill className="text-orange-400 animate-bounce-soft"/>
                Bangladesh's #1 Exam Prep Platform
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"/>
              </motion.div>

              <motion.h1 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.1}}
                className="font-display leading-tight mb-6" style={{fontSize:"clamp(2.8rem,6vw,5rem)",color:"var(--txt)"}}>
                Crack Every<br/>
                <span className="g-text">Exam</span> You'll<br/>
                Ever <span className="g-text-gold">Face</span>
              </motion.h1>

              <motion.p initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.2}}
                className="text-lg leading-relaxed mb-9 max-w-lg" style={{color:"var(--mut)"}}>
                Practice <strong style={{color:"var(--txt)"}}>500,000+ MCQs</strong> for SSC, HSC, Medical, Engineering & BCS. AI explanations, live leaderboards and daily streaks.
              </motion.p>

              <motion.div initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:.6,delay:.3}}
                className="flex flex-wrap gap-4 mb-10">
                <Link href="/dashboard">
                  <motion.button whileHover={{scale:1.04}} whileTap={{scale:.97}}
                    className="btn-sky flex items-center gap-2.5 px-8 py-4 text-lg">
                    Start Free Now <RiArrowRightLine className="text-xl"/>
                  </motion.button>
                </Link>
                <a href="#features">
                  <motion.button whileHover={{scale:1.04}} whileTap={{scale:.97}}
                    className="btn-ghost flex items-center gap-2.5 px-8 py-4 text-lg">
                    <RiPlayCircleFill style={{color:"#38bdf8"}}/> See Features
                  </motion.button>
                </a>
              </motion.div>

              <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.55}} className="flex items-center gap-5 flex-wrap">
                <div className="flex -space-x-3">
                  {leaderboard.global.slice(0,5).map((u,i)=>(
                    <img key={i} src={u.avatar} alt="" loading="lazy"
                      className="w-10 h-10 rounded-full object-cover border-2" style={{borderColor:"var(--bg)",zIndex:5-i}}/>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5">{[...Array(5)].map((_,i)=><RiStarFill key={i} className="text-yellow-400 text-sm"/>)}<span className="font-bold text-sm ml-1.5" style={{color:"var(--txt)"}}>4.9</span></div>
                  <p className="text-xs" style={{color:"var(--mut)"}}>Trusted by <strong style={{color:"var(--txt)"}}>2.5M+</strong> students</p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl glass">
                  <RiFireFill className="text-orange-400"/>
                  <span className="text-sm font-bold" style={{color:"var(--txt)"}}>48K studying now</span>
                </div>
              </motion.div>
            </div>

            {/* RIGHT */}
            <div className="relative hidden lg:block">
              <motion.div initial={{opacity:0,scale:.88,x:40}} animate={{opacity:1,scale:1,x:0}} transition={{duration:.9,delay:.2,ease:[.22,1,.36,1]}}>
                <div className="absolute -inset-8 rounded-3xl opacity-20 blur-3xl" style={{background:"radial-gradient(circle,#0ea5e9,transparent)"}}/>
                <div className="relative rounded-3xl overflow-hidden border" style={{boxShadow:"0 0 80px rgba(14,165,233,.2),0 40px 80px rgba(0,0,0,.5)",borderColor:"rgba(14,165,233,.25)"}}>
                  <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=700&q=80" alt="" className="w-full h-[480px] object-cover"/>
                  <div className="absolute inset-0" style={{background:"linear-gradient(0deg,rgba(7,14,26,.55) 0%,transparent 60%)"}}/>
                </div>
                {[
                  {top:40,left:-40,  icon:<RiTrophyFill className="text-yellow-400 text-xl"/>, v:"Rank #1",         s:"Weekly Board",   c:"rgba(251,191,36,.15)", anim:"animate-float"},
                  {top:80,right:-32, icon:<RiCheckboxCircleFill className="text-green-400 text-xl"/>,v:"95%",s:"Accuracy",c:"rgba(16,185,129,.15)", anim:"animate-float-r"},
                  {bottom:100,right:-28,icon:<RiFireFill className="text-orange-400 text-xl"/>,v:"23-Day Streak!",s:"Keep going",c:"rgba(249,115,22,.15)", anim:"animate-float-slow"},
                  {bottom:60,left:-36, icon:<RiRobot2Fill className="text-purple-400 text-xl"/>,v:"AI Explained!",s:"Instant answers",c:"rgba(168,85,247,.15)", anim:"animate-float"},
                ].map((c,i)=>(
                  <div key={i} className={`absolute glass rounded-2xl px-4 py-3 border ${c.anim}`}
                    style={{...{top:c.top,bottom:(c as any).bottom,left:(c as any).left,right:(c as any).right},background:c.c,borderColor:"rgba(14,165,233,.2)"}}>
                    <div className="flex items-center gap-2.5">
                      {c.icon}
                      <div><p className="font-bold text-white text-sm">{c.v}</p><p className="text-xs" style={{color:"rgba(255,255,255,.6)"}}>{c.s}</p></div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 z-10 animate-bounce-soft" style={{color:"var(--mut)"}}>
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <RiArrowDownLine className="text-brand"/>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div className="py-4 border-y overflow-hidden" style={{borderColor:"var(--bdr)",background:"var(--bg2)"}}>
        <div className="flex animate-ticker" style={{width:"max-content"}}>
          {[...STATS,...STATS,...STATS,...STATS].map((s,i)=>(
            <span key={i} className="inline-flex items-center gap-2.5 px-8 text-sm font-semibold flex-shrink-0" style={{color:"var(--mut)"}}>
              <span className="text-xl" style={{ color:"#38bdf8" }}>{s.e}</span>
              <span className="font-display text-2xl" style={{color:"var(--txt)"}}>{s.v}</span>
              <span>{s.l}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-brand mx-4 inline-block"/>
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{background:"var(--bg2)"}}>
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((s,i)=>(
            <FadeIn key={i} delay={i*.1}>
              <motion.div whileHover={{scale:1.05,y:-4}} className="rounded-2xl p-6 text-center c-card c-card-hover">
                <div className="text-4xl mb-3 flex justify-center" style={{ color:"#38bdf8" }}>{s.e}</div>
                <p className="font-display text-5xl g-text font-bold">{s.v}</p>
                <p className="text-sm mt-2" style={{color:"var(--mut)"}}>{s.l}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── EXAMS ── */}
      <section id="exams" className="py-20 px-4 sm:px-6 lg:px-8" style={{background:"var(--bg)"}}>
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-14">
            <Pill>Choose Your Path</Pill>
            <h2 className="font-display" style={{fontSize:"clamp(2rem,4vw,3.5rem)",color:"var(--txt)"}}>Every Major Exam, <span className="g-text">Covered</span></h2>
            <p className="mt-4 text-lg max-w-2xl mx-auto" style={{color:"var(--mut)"}}>From school boards to government jobs — one platform, every exam.</p>
          </FadeIn>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {exams.map((ex,i)=>{
              const ExIcon = getIcon(ex.icon);
              return (
              <FadeIn key={ex.id} delay={i*.07}>
                <Link href="/dashboard">
                  <motion.div whileHover={{y:-8,scale:1.03}} whileTap={{scale:.97}}
                    className="group relative rounded-2xl p-5 c-card c-card-hover cursor-pointer overflow-hidden">
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl"
                      style={{background:`radial-gradient(circle at 50% 0%,${ex.color}22,transparent 70%)`}}/>
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-4 transition-transform group-hover:scale-110" style={{background:`${ex.color}22`,color:ex.color}}><ExIcon/></div>
                    <h3 className="font-bold text-lg mb-0.5" style={{color:"var(--txt)"}}>{ex.name}</h3>
                    <p className="text-xs mb-1.5" style={{color:"var(--mut)"}}>{ex.totalSubjects} Subjects</p>
                    <p className="text-sm font-bold" style={{color:ex.color}}>{ex.totalQuestions.toLocaleString()} Qs</p>
                    <div className="flex items-center gap-1 mt-2"><RiUserFill className="text-xs" style={{color:"var(--mut)"}}/><span className="text-xs" style={{color:"var(--mut)"}}>{(ex.students/1000).toFixed(0)}K students</span></div>
                  </motion.div>
                </Link>
              </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8" style={{background:"var(--bg2)"}}>
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-14">
            <Pill>Platform Features</Pill>
            <h2 className="font-display" style={{fontSize:"clamp(2rem,4vw,3.5rem)",color:"var(--txt)"}}>Everything You Need to <span className="g-text">Succeed</span></h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f,i)=>(
              <FadeIn key={i} delay={i*.08}>
                <motion.div whileHover={{y:-7}} className="group rounded-2xl overflow-hidden c-card c-card-hover cursor-pointer">
                  <div className="relative h-44 overflow-hidden">
                    <img src={`https://images.unsplash.com/${f.img}?w=600&q=70`} alt={f.title} loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"/>
                    <div className="absolute inset-0" style={{background:"linear-gradient(0deg,var(--card) 0%,transparent 55%)"}}/>
                    <div className="absolute top-4 left-4 w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                      style={{background:`${f.color}33`,color:f.color,border:`1px solid ${f.color}40`}}>{f.icon}</div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold text-lg mb-2 group-hover:text-brand transition-colors" style={{color:"var(--txt)"}}>{f.title}</h3>
                    <p className="text-sm leading-relaxed" style={{color:"var(--mut)"}}>{f.desc}</p>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8" style={{background:"var(--bg)"}}>
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-14">
            <Pill>How It Works</Pill>
            <h2 className="font-display" style={{fontSize:"clamp(2rem,4vw,3.5rem)",color:"var(--txt)"}}>Simple Steps to <span className="g-text-gold">Success</span></h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((s,i)=>(
              <FadeIn key={i} delay={i*.1}>
                <motion.div whileHover={{y:-5}} className="relative rounded-2xl p-6 c-card c-card-hover">
                  {i<3&&<div className="hidden lg:block absolute top-10 -right-3 w-6 h-px" style={{background:`linear-gradient(90deg,${s.c},transparent)`}}/>}
                  <div className="text-4xl mb-3" style={{ color:s.c }}>{s.icon}</div>
                  <div className="font-display text-6xl font-bold mb-3 select-none" style={{color:`${s.c}30`}}>{s.n}</div>
                  <h3 className="font-bold text-base mb-2" style={{color:"var(--txt)"}}>{s.title}</h3>
                  <p className="text-sm leading-relaxed" style={{color:"var(--mut)"}}>{s.desc}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── STACKED CARDS SHOWCASE ── */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{background:"var(--bg)"}}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn>
            <Pill>Why Students Trust Us</Pill>
            <h2 className="font-display mb-5" style={{fontSize:"clamp(2rem,4vw,3rem)",color:"var(--txt)"}}>Built Different, <span className="g-text">Stacked Right</span></h2>
            <p className="text-lg mb-8 leading-relaxed" style={{color:"var(--mut)"}}>From verified content to real-time AI support — every layer of Learnary is designed around one goal: your next exam.</p>
            <div className="space-y-3">
              {[{icon:<RiCheckboxCircleFill/>,t:"Board-verified answer keys"},{icon:<RiFlashlightFill/>,t:"Sub-second AI response time"},{icon:<RiShieldCheckFill/>,t:"Your data, always private"}].map((f,i)=>(
                <div key={i} className="flex items-center gap-3">
                  <span className="text-lg text-green-400">{f.icon}</span>
                  <span className="text-sm font-medium" style={{color:"var(--txt)"}}>{f.t}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Stacked card deck */}
          <div className="relative h-96 flex items-center justify-center" style={{ perspective: "1200px" }}>
            {[
              { rot:-10, x:-70, y:20,  z:1, img:"photo-1434030216411-0b793f4b4173", tag:"Practice",   c:"#0ea5e9" },
              { rot:6,   x:60,  y:10,  z:2, img:"photo-1606326608606-aa0b62935f2b", tag:"Mock Exams", c:"#ef4444" },
              { rot:-3,  x:-15, y:-30, z:3, img:"photo-1677442135703-1787eea5ce01", tag:"AI Tutor",    c:"#a855f7" },
              { rot:0,   x:15,  y:0,   z:4, img:"photo-1522202176988-66273c2fd55f", tag:"Community",  c:"#10b981" },
            ].map((card,i) => (
              <motion.div key={i}
                initial={{ opacity:0, rotate:card.rot, x:card.x, y:card.y+40, scale:.9 }}
                whileInView={{ opacity:1, rotate:card.rot, x:card.x, y:card.y, scale:1 }}
                viewport={{ once:true, margin:"-100px" }}
                whileHover={{ rotate:0, scale:1.06, y:card.y-14, zIndex:10, transition:{ duration:.25 } }}
                transition={{ duration:.6, delay:i*.12, ease:[.22,1,.36,1] }}
                className="absolute w-52 h-64 rounded-2xl overflow-hidden cursor-pointer border"
                style={{ zIndex:card.z, boxShadow:"0 20px 50px rgba(0,0,0,.35)", borderColor:"var(--bdr)" }}
              >
                <img src={`https://images.unsplash.com/${card.img}?w=400&q=70`} alt={card.tag} loading="lazy" className="w-full h-full object-cover"/>
                <div className="absolute inset-0" style={{ background:"linear-gradient(0deg,rgba(7,14,26,.85) 0%,transparent 55%)" }}/>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="px-2.5 py-1 rounded-lg text-xs font-bold text-white" style={{ background:card.c }}>{card.tag}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COURSES ── */}
      <section id="courses" className="py-24 px-4 sm:px-6 lg:px-8" style={{background:"var(--bg2)"}}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <FadeIn>
              <Pill>Featured Courses</Pill>
              <h2 className="font-display" style={{fontSize:"clamp(1.8rem,3.5vw,3rem)",color:"var(--txt)"}}>Learn from <span className="g-text">Top Educators</span></h2>
            </FadeIn>
            <Link href="/courses" className="text-brand hover:text-brand-2 text-sm font-semibold flex items-center gap-1 transition-colors flex-shrink-0">All Courses <RiArrowRightLine/></Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.slice(0,3).map((c,i)=>(
              <FadeIn key={c.id} delay={i*.1}>
                <motion.div whileHover={{y:-7}} className="group rounded-2xl overflow-hidden c-card cursor-pointer"
                  style={{transition:"border-color .2s"}}
                  onMouseEnter={e=>(e.currentTarget.style.borderColor="#0ea5e9")}
                  onMouseLeave={e=>(e.currentTarget.style.borderColor="var(--bdr)")}>
                  <div className="relative h-48 overflow-hidden">
                    <img src={c.thumbnail} alt={c.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-600"/>
                    <div className="absolute inset-0" style={{background:"linear-gradient(0deg,rgba(7,14,26,.9) 0%,transparent 55%)"}}/>
                    <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg text-xs font-bold text-white" style={{background:c.color}}>{c.subject}</div>
                    {c.progress>0&&<div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-bold text-white" style={{background:"rgba(7,14,26,.8)",border:"1px solid rgba(255,255,255,.15)"}}>{c.progress}%</div>}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{background:"rgba(14,165,233,.9)"}}><RiPlayCircleFill className="text-white text-2xl ml-0.5"/></div>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-bold mb-2 group-hover:text-brand transition-colors" style={{color:"var(--txt)"}}>{c.title}</h3>
                    <div className="flex items-center gap-2 mb-3"><img src={c.instructorAvatar} alt="" className="w-6 h-6 rounded-full object-cover"/><span className="text-xs" style={{color:"var(--mut)"}}>{c.instructor}</span></div>
                    <div className="flex items-center justify-between text-xs" style={{color:"var(--mut)"}}>
                      <span>{c.lessons} lessons · {c.duration}</span>
                      <div className="flex items-center gap-1"><RiStarFill className="text-yellow-400"/><span className="font-bold" style={{color:"var(--txt)"}}>{c.rating}</span></div>
                    </div>
                    {c.progress>0&&<div className="mt-3 h-1.5 rounded-full overflow-hidden" style={{background:"var(--surf)"}}><div className="h-full rounded-full" style={{width:`${c.progress}%`,background:c.color}}/></div>}
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERBOARD ── */}
      <section id="leaderboard" className="py-24 px-4 sm:px-6 lg:px-8" style={{background:"var(--bg)"}}>
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn x={-30} y={0}>
            <Pill>Live Leaderboard</Pill>
            <h2 className="font-display mb-5" style={{fontSize:"clamp(2rem,4vw,3rem)",color:"var(--txt)"}}>Compete with <span className="g-text-gold">The Best</span></h2>
            <p className="text-lg mb-8 leading-relaxed" style={{color:"var(--mut)"}}>Climb the weekly rankings. Top performers earn special badges and rewards every week!</p>
            <Link href="/leaderboard">
              <motion.button whileHover={{scale:1.03}} whileTap={{scale:.97}} className="btn-sky flex items-center gap-2 px-7 py-3.5">Full Leaderboard <RiTrophyFill/></motion.button>
            </Link>
          </FadeIn>
          <div className="space-y-3">
            {leaderboard.global.slice(0,5).map((u,i)=>(
              <FadeIn key={i} delay={i*.09} x={30} y={0}>
                <motion.div whileHover={{x:4}} className="flex items-center gap-4 p-4 rounded-2xl c-card cursor-pointer transition-all"
                  onMouseEnter={e=>(e.currentTarget.style.borderColor="#0ea5e9")}
                  onMouseLeave={e=>(e.currentTarget.style.borderColor="var(--bdr)")}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm flex-shrink-0"
                    style={i===0?{background:"rgba(251,191,36,.2)",color:"#fbbf24"}:i===1?{background:"rgba(148,163,184,.2)",color:"#94a3b8"}:i===2?{background:"rgba(249,115,22,.2)",color:"#f97316"}:{background:"var(--surf)",color:"var(--mut)"}}>
                    {i<3?[<RiVipCrownFill key="g"/>,<RiAwardFill key="s"/>,<RiAwardFill key="b"/>][i]:`#${u.rank}`}
                  </div>
                  <img src={u.avatar} alt="" className="w-10 h-10 rounded-xl object-cover border" style={{borderColor:"var(--bdr)"}}/>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate" style={{color:"var(--txt)"}}>{u.name}</p>
                    <p className="text-xs" style={{color:"var(--mut)"}}>{u.questions.toLocaleString()} Qs · {u.accuracy}%</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-brand font-bold text-sm">{u.xp.toLocaleString()} XP</p>
                    <div className="flex items-center gap-1 justify-end mt-0.5"><RiFireFill className="text-orange-400 text-xs"/><span className="text-xs" style={{color:"var(--mut)"}}>{u.streak}d</span></div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── PHOTO STRIP ── */}
      <div className="py-10 overflow-hidden border-y" style={{borderColor:"var(--bdr)",background:"var(--bg2)"}}>
        <div className="flex animate-ticker" style={{width:"max-content"}}>
          {[...IMGS,...IMGS].map((id,i)=>(
            <div key={i} className="w-52 h-36 rounded-2xl overflow-hidden flex-shrink-0 mx-2 border" style={{borderColor:"var(--bdr)"}}>
              <img src={`https://images.unsplash.com/${id}?w=300&q=60`} alt="" loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"/>
            </div>
          ))}
        </div>
      </div>

      {/* ── COMMUNITY ── */}
      <section id="community" className="py-24 px-4 sm:px-6 lg:px-8" style={{background:"var(--bg)"}}>
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-14">
            <Pill>Student Reviews</Pill>
            <h2 className="font-display" style={{fontSize:"clamp(2rem,4vw,3.5rem)",color:"var(--txt)"}}>Real Results, <span className="g-text">Real Students</span></h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((r,i)=>(
              <FadeIn key={i} delay={i*.1}>
                <motion.div whileHover={{y:-7}} className="group rounded-2xl overflow-hidden c-card c-card-hover">
                  <div className="relative h-36 overflow-hidden">
                    <img src={`https://images.unsplash.com/${r.bg}?w=500&q=60`} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-50"/>
                    <div className="absolute inset-0" style={{background:"linear-gradient(180deg,transparent,var(--card))"}}/>
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl glass text-brand font-bold text-sm border" style={{borderColor:"rgba(14,165,233,.3)"}}>{r.score}</div>
                  </div>
                  <div className="p-5 pt-0">
                    <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_,j)=><RiStarFill key={j} className="text-yellow-400 text-sm"/>)}</div>
                    <p className="text-sm leading-relaxed mb-5 italic" style={{color:"var(--mut)"}}>&ldquo;{r.q}&rdquo;</p>
                    <div className="flex items-center gap-3">
                      <img src={`https://images.unsplash.com/${r.av}?w=80&q=70`} alt="" className="w-10 h-10 rounded-xl object-cover border" style={{borderColor:"rgba(14,165,233,.3)"}}/>
                      <div><p className="font-bold text-sm" style={{color:"var(--txt)"}}>{r.name}</p><p className="text-xs text-brand">{r.role}</p></div>
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-28 px-4 sm:px-6 lg:px-8" style={{background:"var(--bg2)"}}>
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="relative rounded-3xl overflow-hidden" style={{background:"linear-gradient(135deg,#0c1e35,#0a1828)"}}>
              <div className="absolute inset-0 pointer-events-none">
                <div className="orb w-80 h-80 -top-20 -right-20 opacity-25" style={{background:"radial-gradient(circle,#0ea5e9,transparent)"}}/>
                <div className="orb w-60 h-60 -bottom-10 -left-10 opacity-15" style={{background:"radial-gradient(circle,#8b5cf6,transparent)"}}/>
                <div className="absolute inset-0 opacity-[.04] grid-bg"/>
              </div>
              <div className="relative z-10 text-center py-20 px-8">
                <div className="rocket-wiggle text-6xl mb-6" style={{ color:"#38bdf8" }}><RiRocketFill/></div>
                <h2 className="font-display text-white mb-4" style={{fontSize:"clamp(2rem,5vw,4rem)"}}>Ready to Start <span className="g-text">Winning?</span></h2>
                <p className="text-lg mb-10 max-w-2xl mx-auto" style={{color:"rgba(255,255,255,.6)"}}>Join 2.5 million students. Free forever. No credit card.</p>
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <Link href="/dashboard"><motion.button whileHover={{scale:1.05}} whileTap={{scale:.97}} className="btn-sky px-10 py-4 text-lg flex items-center gap-3">Start Learning Free <RiArrowRightLine className="text-xl"/></motion.button></Link>
                  <Link href="/courses"><motion.button whileHover={{scale:1.05}} whileTap={{scale:.97}} className="btn-ghost px-10 py-4 text-lg">Browse Courses</motion.button></Link>
                </div>
                <div className="flex flex-wrap justify-center gap-6 text-sm" style={{color:"rgba(255,255,255,.45)"}}>
                  {["No credit card","Instant access","500K+ MCQs free","Cancel anytime"].map(t=>(
                    <span key={t} className="flex items-center gap-1.5"><RiCheckLine className="text-green-400"/>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t py-14 px-4 sm:px-6 lg:px-8" style={{borderColor:"var(--bdr)",background:"var(--bg)"}}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
            <div className="col-span-2">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{background:"linear-gradient(135deg,#0ea5e9,#0369a1)"}}><RiFireFill className="text-white"/></div>
                <span className="font-display text-xl" style={{color:"var(--txt)"}}>Learnary</span>
              </div>
              <p className="text-sm leading-relaxed" style={{color:"var(--mut)"}}>Bangladesh's most loved exam prep platform. Smart learning for smart students.</p>
            </div>
            {[{title:"Platform",links:["Dashboard","Practice","Mock Exam","Analytics","Leaderboard"]},{title:"Learn",links:["Courses","Flashcards","AI Assistant","Revision","Books"]},{title:"Company",links:["About","Blog","Careers","Contact","Privacy"]}].map((col,i)=>(
              <div key={i}>
                <p className="font-bold text-sm mb-4" style={{color:"var(--txt)"}}>{col.title}</p>
                <ul className="space-y-2.5">
                  {col.links.map(l=><li key={l}><Link href="/dashboard" className="text-sm transition-colors hover:text-brand" style={{color:"var(--mut)"}}>{l}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t pt-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{borderColor:"var(--bdr)"}}>
            <p className="text-sm flex items-center gap-1.5" style={{color:"var(--mut)"}}>© 2025 Learnary. Made with <RiHeartFill className="text-red-400 text-xs"/> for Bangladeshi students.</p>
            <div className="flex gap-4 text-sm" style={{color:"var(--mut)"}}>
              {["Terms","Privacy","Cookies"].map(t=><a key={t} href="#" className="hover:text-brand transition-colors">{t}</a>)}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
