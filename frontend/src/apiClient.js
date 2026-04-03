const BASE = import.meta.env.VITE_API_BASE_URL || (window.location.origin + "/api");

function joinUrl(base, path) {
  if (!path) path = "";
  return base.replace(/\/+$/, "") + (path.startsWith("/") ? path : "/" + path);
}

async function api(path, opts = {}) {
  const url = joinUrl(BASE, path);
  const res = await fetch(url, opts);
  const text = await res.text().catch(()=>"");
  if (!res.ok) {
    // try to parse json fallback to text (helpful for nginx/html 404 bodies)
    let body = text;
    try { body = JSON.parse(text); } catch(e){}
    throw new Error(`API ${res.status}: ${typeof body === "string" ? body : JSON.stringify(body)}`);
  }
  // prefer json, but guard against empty body
  try { return text ? JSON.parse(text) : null; } catch(e) { return text; }
}

export default {
  get: (p) => api(p, { method: "GET" }),
  post: (p, body) => api(p, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  })
};
