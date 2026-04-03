import React, { useState } from "react";
import api from "../apiClient";

export default function CBUSPage(){
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [loading,setLoading] = useState(false);

  async function check(){
    setLoading(true);
    setResult(null);
    try{
      const res = await api.post("/cbus/check", { url });
      setResult(res);
    }catch(e){
      setResult({ error: e.message });
    } finally { setLoading(false); }
  }

  return (
    <div>
      <div className="header-row">
        <h2>CBUS — User Shield</h2>
        <div style={{color:"var(--muted)"}}>Check a URL and get risk/advice (used by extension)</div>
      </div>

      <div className="card">
        <div style={{display:"flex", gap:8}}>
          <input className="search" placeholder="https://example.com/..." value={url} onChange={e=>setUrl(e.target.value)} />
          <button className="btn" onClick={check} disabled={!url || loading}>{loading ? "Checking..." : "Check"}</button>
        </div>
        {result && <pre style={{marginTop:12, color:"var(--muted)"}}>{JSON.stringify(result, null, 2)}</pre>}
      </div>
    </div>
  );
}
