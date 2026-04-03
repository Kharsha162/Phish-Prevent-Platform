import React, { useEffect, useState } from "react";
import api from "../apiClient";

export default function APDNPage() {
  const [attacks, setAttacks] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const data = await api.get("/apdn/list");
      setAttacks(data.attacks || []);
    } catch (e) {
      console.error(e);
    } finally { setLoading(false); }
  }

  useEffect(()=>{ load(); }, []);

  return (
    <div>
      <div className="header-row">
        <h2>APDN — Honeypot Captures</h2>
        <div style={{color:"var(--muted)"}}>Shows recent attacker fingerprints and keystrokes</div>
      </div>

      <div className="card">
        <button className="btn" onClick={load}>Refresh</button>
      </div>

      <div className="card">
        <table className="table">
          <thead><tr><th>Time</th><th>IP</th><th>Fingerprint</th><th>Keystrokes</th></tr></thead>
          <tbody>
            {attacks.map(a => (
              <tr key={a.id}>
                <td>{new Date(a.ts).toLocaleString()}</td>
                <td>{a.ip}</td>
                <td className="small">{a.fingerprint}</td>
                <td className="small">{a.keystrokes?.slice(0,120)}</td>
              </tr>
            ))}
            {attacks.length===0 && <tr><td colSpan={4} className="small">No attacks captured yet</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
