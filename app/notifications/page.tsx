"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import notifications from "@/data/notifications.json";
import { RiCheckDoubleLine } from "react-icons/ri";

export default function Notifications() {
  const [notifs, setNotifs] = useState(notifications);
  const markAll = () => setNotifs(notifs.map(n=>({...n, read:true})));
  const unread = notifs.filter(n=>!n.read).length;
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-4xl mb-1" style={{ color:"var(--text)" }}>Notifications</h1>
          <p style={{ color:"var(--text-muted)" }}>{unread} unread</p>
        </div>
        {unread>0 && <button onClick={markAll} className="flex items-center gap-2 text-sm text-brand-400 hover:text-brand-300 transition-colors"><RiCheckDoubleLine/> Mark all read</button>}
      </div>
      <div className="space-y-3">
        {notifs.map((n,i)=>(
          <motion.div key={n.id} initial={{ opacity:0, x:-15 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.06 }}
            onClick={()=>setNotifs(notifs.map(x=>x.id===n.id?{...x,read:true}:x))}
            className="flex items-start gap-4 p-4 rounded-2xl border cursor-pointer transition-all"
            style={n.read ? { background:"var(--card)", borderColor:"var(--border)", opacity:0.65 } : { background:"rgba(14,165,233,0.05)", borderColor:"rgba(14,165,233,0.25)" }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border" style={{ background:"var(--surface)", borderColor:"var(--border)" }}>{n.icon}</div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm" style={{ color:"var(--text)" }}>{n.title}</p>
              <p className="text-xs mt-0.5 leading-relaxed" style={{ color:"var(--text-muted)" }}>{n.message}</p>
              <p className="text-xs mt-1.5" style={{ color:"var(--text-muted)", opacity:0.7 }}>{n.time}</p>
            </div>
            {!n.read && <span className="w-2.5 h-2.5 bg-brand-400 rounded-full flex-shrink-0 mt-1.5"/>}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
