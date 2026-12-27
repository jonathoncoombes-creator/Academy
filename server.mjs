import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json());

// Healthcheck for Coolify
app.get("/healthz", (_req, res) => {
  res.status(200).json({ ok: true, service: "freeshow-academy" });
});

// Placeholder for short-lived HLS/stream token signing (keep secrets in Coolify env)
app.post("/api/stream/token", (req, res) => {
  const { assetId } = req.body ?? {};
  if (!assetId) {
    return res.status(400).json({ error: "assetId is required" });
  }
  return res.status(501).json({
    error: "Configure provider signing in server.mjs using Coolify env vars",
  });
});

// Serve built Astro static assets
app.use(express.static(path.join(__dirname, "dist")));

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(port, "0.0.0.0", () => {
  console.log(`FreeShow Academy listening on http://0.0.0.0:${port}`);
});
