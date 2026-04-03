import React, { useEffect, useState } from "react";
import api from "../apiClient";

export default function AGDPPage(){
  const [decoys, setDecoys] = useState([]);
  useEffect(()=>{ load(); }, []);

  async function load(){
    try{
      const res = await api.get("/agdp/list");
      setDecoys(res.decoys || []);
    }catch(e){ console.error(e); }
  }

  async function loadSample(){
    try{
      await api.post("/agdp/load-sample");
      load();
    }catch(e){ console.error(e); }
  }

  async function interact(id){
    await api.post("/agdp/interaction", { decoyId: id });
    load();
  }

  return (
    <div>
      <div className="header-row"><h2>AGDP — Decoy Personas</h2><div style={{color:"var(--muted)"}}>List of decoys and interactions</div></div>

      <div className="card">
        <button className="btn" onClick={loadSample}>Load sample decoys</button>
      </div>

      <div className="card">
        <table className="table">
          <thead><tr><th>Name</th><th>Email</th><th>Interactions</th><th>Action</th></tr></thead>
          <tbody>
            {decoys.map(d => {
              const p = JSON.parse(d.persona || "{}");
              return (
                <tr key={d.id}>
                  <td>{p.name || "—"}</td>
                  <td className="small">{d.email}</td>
                  <td>{d.interactions}</td>
                  <td><button className="btn" onClick={()=>interact(d.id)}>Simulate Interaction</button></td>
                </tr>
              );
            })}
            {decoys.length===0 && <tr><td colSpan={4} className="small">No decoys loaded</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
