import React, { useEffect, useState } from "react";
import api from "../apiClient";
import ModuleCard from "../components/ModuleCard";

export default function Dashboard() {
  const [stats, setStats] = useState({
    attacks: 0,
    sink: 0,
    aliases: 0,
    humanPending: 0,
    transactions: 0,
    decoys: 0,
  });

  useEffect(() => {
    async function load() {
      try {
        const apdn = await api.get("/apdn/list");
        const dpsn = await api.get("/dpsn/traffic");
        const hapf = await api.get("/hapf/pending");
        const ttx = await api.get("/ttsl/list");
        const dec = await api.get("/agdp/list");
        // aliases simple count via icdc hit? (no listing endpoint) -> skip
        setStats({
          attacks: apdn.attacks?.length || 0,
          sink: dpsn.requests?.length || 0,
          aliases: 0,
          humanPending: hapf.tasks?.length || 0,
          transactions: ttx.transactions?.length || 0,
          decoys: dec.decoys?.length || 0,
        });
      } catch (e) {
        console.error(e);
      }
    }
    load();
  }, []);

  return (
    <div>
      <div className="header-row">
        <div>
          <h1 style={{margin:0}}>Phish Prevent — Dashboard</h1>
          <div style={{color:"var(--muted)",marginTop:6}}>Unified view of deception, user shield & sinkhole</div>
        </div>
      </div>

      <div style={{display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginTop:12}}>
        <ModuleCard title="Honeypot Captures" value={stats.attacks} />
        <ModuleCard title="Sinkhole Requests" value={stats.sink} />
        <ModuleCard title="Human Queue" value={stats.humanPending} />
        <ModuleCard title="Transactions" value={stats.transactions} />
        <ModuleCard title="Decoy Personas" value={stats.decoys} />
      </div>

      <div className="card" style={{marginTop:12}}>
        <h3>Quick actions</h3>
        <div style={{display:"flex", gap:8, marginTop:8}}>
          <button className="btn" onClick={() => { navigator.clipboard.writeText("curl -X POST http://localhost:4000/api/apdn/check-url -H \"Content-Type: application/json\" -d '{\"url\":\"http://tiny-bad-example.tk/login\"}'"); alert("curl example copied to clipboard") }}>Copy APDN curl</button>
        </div>
      </div>
    </div>
  );
}
