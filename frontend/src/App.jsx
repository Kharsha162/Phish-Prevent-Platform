import React from "react";
import { Routes, Route } from "react-router-dom";
import Nav from "./components/Nav";
import Dashboard from "./pages/Dashboard";
import APDNPage from "./pages/APDNPage";
import CBUSPage from "./pages/CBUSPage";
import DPSNPage from "./pages/DPSNPage";
import ICDCPage from "./pages/ICDCPage";
import HAPFPage from "./pages/HAPFPage";
import TTSLPage from "./pages/TTSLPage";
import AGDPPage from "./pages/AGDPPage";

export default function App() {
  return (
    <div className="app">
      <Nav />
      <main className="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/apdn" element={<APDNPage />} />
          <Route path="/cbus" element={<CBUSPage />} />
          <Route path="/dpsn" element={<DPSNPage />} />
          <Route path="/icdc" element={<ICDCPage />} />
          <Route path="/hapf" element={<HAPFPage />} />
          <Route path="/ttsl" element={<TTSLPage />} />
          <Route path="/agdp" element={<AGDPPage />} />
        </Routes>
      </main>
    </div>
  );
}
