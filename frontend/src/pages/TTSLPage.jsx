import React, { useEffect, useState } from "react";
import api from "../apiClient";

export default function TTSLPage(){
  const [list, setList] = useState([]);
  const [payload, setPayload] = useState({ amount: "", recipient: "", orig_domain: "" });

  async function load(){
    const res = await api.get("/ttsl/list");
    setList(res.transactions || []);
  }

  useEffect(()=>{ load(); }, []);

  async function score(){
    const p = { amount: Number(payload.amount), recipient: payload.recipient, orig_domain: payload.orig_domain };
    const res = await api.post("/ttsl/score", p);
    alert(`Score: ${res.score} action: ${res.action}`);
    load();
  }

  return (
    <div>
      <div className="header-row"><h2>TTSL — Transaction Scoring</h2><div style={{color:"var(--muted)"}}>Score / block risky transactions</div></div>

      <div className="card">
        <div style={{display:"flex", gap:8}}>
          <input className="search" placeholder="amount" value={payload.amount} onChange={e=>setPayload({...payload, amount:e.target.value})} />
          <input className="search" placeholder="recipient" value={payload.recipient} onChange={e=>setPayload({...payload, recipient:e.target.value})} />
          <input className="search" placeholder="orig_domain" value={payload.orig_domain} onChange={e=>setPayload({...payload, orig_domain:e.target.value})} />
          <button className="btn" onClick={score}>Score</button>
        </div>
      </div>

      <div className="card">
        <table className="table">
          <thead><tr><th>Time</th><th>Score</th><th>Action</th><th>Payload</th></tr></thead>
          <tbody>
            {list.map(r => (
              <tr key={r.id}><td>{new Date(r.ts).toLocaleString()}</td><td>{r.score}</td><td>{r.action}</td><td className="small">{r.payload}</td></tr>
            ))}
            {list.length===0 && <tr><td colSpan={4} className="small">No transactions yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
