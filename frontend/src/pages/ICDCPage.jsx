import React, { useState } from "react";
import api from "../apiClient";

export default function ICDCPage(){
  const [email,setEmail] = useState("");
  const [alias, setAlias] = useState(null);
  const [loading,setLoading] = useState(false);

  async function create(){
    setLoading(true);
    try{
      const res = await api.post("/icdc/create-alias", { realEmail: email, ttlDays: 7 });
      setAlias(res.alias);
    }catch(e){
      console.error(e);
    } finally { setLoading(false); }
  }

  async function hit(){
    if(!alias?.alias_email) return;
    const url = `/icdc/hit?alias=${encodeURIComponent(alias.alias_email)}`;
    try{
      const res = await api.get(url);
      alert("Alias hit: destroyed");
    }catch(e){ console.error(e) }
  }

  return (
    <div>
      <div className="header-row">
        <h2>ICDC — Alias Manager</h2>
        <div style={{color:"var(--muted)"}}>Create rotating aliases to hide real emails</div>
      </div>

      <div className="card">
        <div style={{display:"flex", gap:8}}>
          <input className="search" placeholder="alice@company.test" value={email} onChange={e=>setEmail(e.target.value)} />
          <button className="btn" onClick={create} disabled={!email || loading}>Create</button>
        </div>
        {alias && (
          <div style={{marginTop:12}}>
            <div><strong>Alias:</strong> <span className="small">{alias.alias}</span></div>
            <div style={{marginTop:8}}>
              <button className="btn" onClick={hit}>Simulate Alias Hit (destroy)</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
