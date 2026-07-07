// Vercel Serverless Function (CommonJS, máxima compatibilidad).
// Hace de proxy hacia Dismac (VTEX) desde el servidor: sin restricción CORS.
// Abre /api/proxy directamente en el navegador para verificar que está desplegada.

const ALLOWED = /(^|\.)dismac\.com\.bo$|(^|\.)vtexassets\.com$|(^|\.)vteximg\.com\.br$|(^|\.)vtexcommercestable\.com\.br$|(^|\.)myvtex\.com$/i;

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") { res.status(204).end(); return; }

  const target = req.query && req.query.url;

  // Sin ?url= -> respuesta de salud, para confirmar que la función existe.
  if (!target) {
    res.status(200).json({ ok: true, service: "dismac-proxy", usage: "/api/proxy?url=<url-de-dismac>" });
    return;
  }
  if (!/^https?:\/\//i.test(target)) { res.status(400).json({ error: "URL inválida" }); return; }

  let host;
  try { host = new URL(target).hostname; }
  catch { res.status(400).json({ error: "URL mal formada" }); return; }
  if (!ALLOWED.test(host)) { res.status(403).json({ error: "Dominio no permitido: " + host }); return; }

  try {
    const upstream = await fetch(target, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; DismacImageTool/1.0)",
        "Accept": "*/*",
        "Accept-Language": "es-BO,es;q=0.9",
      },
    });
    const ct = upstream.headers.get("content-type") || "application/octet-stream";
    res.setHeader("Content-Type", ct);
    if (ct.includes("application/json") || ct.startsWith("text/")) {
      const text = await upstream.text();
      res.status(upstream.status).send(text);
    } else {
      const buf = Buffer.from(await upstream.arrayBuffer());
      res.setHeader("Cache-Control", "public, max-age=86400");
      res.status(upstream.status).send(buf);
    }
  } catch (e) {
    res.status(502).json({ error: "No se pudo contactar el origen: " + (e.message || String(e)) });
  }
};
