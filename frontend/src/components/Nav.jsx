import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/apdn", label: "APDN" },
  { to: "/cbus", label: "CBUS" },
  { to: "/dpsn", label: "DPSN" },
  { to: "/icdc", label: "ICDC" },
  { to: "/hapf", label: "HAPF" },
  { to: "/ttsl", label: "TTSL" },
  { to: "/agdp", label: "AGDP" },
];

export default function Nav(){
  return (
    <nav>
      <div className="brand">Phish Prevent</div>
      <div style={{color:"var(--muted)", fontSize:13, marginBottom:10}}>Adaptive Prevention Platform</div>
      {links.map(l => (
        <NavLink key={l.to} to={l.to} className="nav-link" end>{l.label}</NavLink>
      ))}
      <div style={{marginTop:12, color:"var(--muted)", fontSize:12}}>API: <code style={{color:"var(--accent)"}}>{(import.meta.env.VITE_API_BASE_URL) || "/api"}</code></div>
    </nav>
  );
}
