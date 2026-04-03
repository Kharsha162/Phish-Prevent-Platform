import React from "react";

export default function ModuleCard({ title, value }) {
  return (
    <div className="card">
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center"}}>
        <div>
          <div style={{fontSize:12, color:"var(--muted)"}}>{title}</div>
          <div style={{fontSize:28, fontWeight:700}}>{value}</div>
        </div>
        <div style={{fontSize:12, color:"var(--muted)"}}>live</div>
      </div>
    </div>
  );
}
