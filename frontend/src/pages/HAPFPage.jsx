import React, { useEffect, useState } from "react";
import api from "../apiClient";

export default function HAPFPage(){
  const [tasks, setTasks] = useState([]);

  async function load(){
    try{
      const res = await api.get("/hapf/pending");
      setTasks(res.tasks || []);
    }catch(e){ console.error(e) }
  }

  useEffect(()=>{ load(); }, []);

  async function resolve(id, decision){
    await api.post("/hapf/resolve", { id, decision });
    load();
  }

  return (
    <div>
      <div className="header-row">
        <h2>HAPF — Human Tasks</h2>
        <div style={{color:"var(--muted)"}}>Approve or reject edge-case items</div>
      </div>

      <div className="card">
        {tasks.length===0 && <div className="small">No pending tasks</div>}
        {tasks.map(t => (
          <div key={t.id} style={{marginBottom:10, padding:10, borderRadius:6, border:"1px solid rgba(255,255,255,0.02)"}}>
            <div style={{fontWeight:700}}>{t.type} <span style={{color:"var(--muted)", fontWeight:400, marginLeft:8}}>{new Date(t.created_at).toLocaleString()}</span></div>
            <pre className="small" style={{marginTop:6, color:"var(--muted)"}}>{t.payload}</pre>
            <div style={{marginTop:8, display:"flex", gap:6}}>
              <button className="btn" onClick={()=>resolve(t.id,"approved")}>Approve</button>
              <button className="btn" style={{background:"#ef4444"}} onClick={()=>resolve(t.id,"rejected")}>Reject</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
