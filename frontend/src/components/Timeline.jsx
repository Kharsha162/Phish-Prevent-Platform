import React from "react";

export default function Timeline({ items = [] }) {
  return (
    <div>
      {items.map(it => (
        <div key={it.id} style={{padding:10, borderBottom:"1px dashed rgba(255,255,255,0.03)"}}>
          <div style={{fontWeight:700}}>{it.title}</div>
          <div style={{color:"var(--muted)"}}>{it.subtitle}</div>
        </div>
      ))}
    </div>
  );
}
