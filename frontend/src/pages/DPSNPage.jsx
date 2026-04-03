import React, { useEffect, useState } from "react";
import api from "../apiClient";

export default function DPSNPage(){
  const [reqs, setReqs] = useState([]);
  const [loading,setLoading] = useState(false);

  async function load(){
    setLoading(true);
    try{
      const res = await api.get("/dpsn/traffic");
      setReqs(res.requests || []);
    }catch(e){
      console.error(e);
    } finally { setLoading(false); }
  }

  useEffect(()=>{ load(); }, []);

  return (
    <div>
      <div className="header-row">
        <h2>DPSN — Sinkhole</h2>
        <div style={{color:"var(--muted)"}}>Captured redirected/phishy traffic</div>
      </div>

      <div className="card">
        <button className="btn" onClick={load}>Refresh</button>
      </div>

      <div className="card">
        <table className="table">
          <thead><tr><th>Time</th><th>Path</th><th>IP</th><th>Headers</th></tr></thead>
          <tbody>
            {reqs.map(r => (
              <tr key={r.id}>
                <td>{new Date(r.ts).toLocaleString()}</td>
                <td className="small">{r.path}</td>
                <td>{r.ip}</td>
                <td className="small">{JSON.stringify(JSON.parse(r.headers||"{}"))}</td>
              </tr>
            ))}
            {reqs.length===0 && <tr><td colSpan={4} className="small">No sink requests yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
