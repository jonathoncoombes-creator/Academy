import express from "express";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json({ limit: "2mb" }));

// =====================================================================
// SUPABASE & BUNNY.NET CONFIGURATION (Runtime Env Vars in Coolify)
// =====================================================================
const SUPABASE_URL = process.env.SUPABASE_URL || "";
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || "";
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const BUNNY_LIBRARY_ID = process.env.BUNNY_STREAM_LIBRARY_ID || "";
const BUNNY_API_KEY = process.env.BUNNY_STREAM_API_KEY || "";
const BUNNY_TOKEN_KEY = process.env.BUNNY_STREAM_TOKEN_KEY || "";
const BUNNY_CDN_HOST = process.env.BUNNY_STREAM_CDN_HOST || "";

const supabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
const supabaseAdmin = supabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
      auth: { autoRefreshToken: false, persistSession: false }
    })
  : null;

const TIER_RANK = { open: 0, free: 1, pro: 2, org: 3 };

function canAccessTier(userTier, requiredTier, role) {
  if (role === "admin") return true;
  if (!requiredTier || requiredTier === "open") return true;
  if (requiredTier === "free") return Boolean(userTier);
  return (TIER_RANK[userTier] ?? 0) >= (TIER_RANK[requiredTier] ?? 99);
}

// =====================================================================
// AUTH & SESSION MIDDLEWARE
// =====================================================================
async function attachUser(req, _res, next) {
  req.user = null;
  req.profile = null;
  if (!supabaseAdmin) return next();

  const authHeader = req.headers.authorization || "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  if (!token) return next();

  try {
    const { data, error } = await supabaseAdmin.auth.getUser(token);
    if (!error && data?.user) {
      req.user = data.user;
      const { data: profile } = await supabaseAdmin
        .from("profiles")
        .select("*")
        .eq("id", data.user.id)
        .single();
      req.profile = profile || null;
      supabaseAdmin
        .from("profiles")
        .update({ last_seen_at: new Date().toISOString() })
        .eq("id", data.user.id)
        .then(() => {});
    }
  } catch {
    // Ignore invalid tokens on public routes
  }
  next();
}

function requireAuth(req, res, next) {
  if (!supabaseAdmin) {
    return res.status(503).json({ error: "Supabase is not configured on the server." });
  }
  if (!req.user || !req.profile) {
    return res.status(401).json({ error: "Authentication required." });
  }
  next();
}

function requireAdmin(req, res, next) {
  if (!supabaseAdmin) {
    return res.status(503).json({ error: "Supabase is not configured on the server." });
  }
  if (!req.user || !req.profile) {
    return res.status(401).json({ error: "Authentication required." });
  }
  if (req.profile.role !== "admin") {
    return res.status(403).json({ error: "Admin privileges required." });
  }
  next();
}

async function logSessionEvent(req, eventType, resourceRef = null, metadata = {}) {
  if (!supabaseAdmin) return;
  try {
    await supabaseAdmin.from("user_sessions").insert({
      user_id: req.user?.id || null,
      user_email: req.user?.email || null,
      event_type: eventType,
      resource_ref: resourceRef,
      ip_address: (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "").toString().split(",")[0].trim(),
      user_agent: (req.headers["user-agent"] || "").slice(0, 255),
      metadata
    });
  } catch {
    // Non-fatal audit logging
  }
}

app.use(attachUser);

// =====================================================================
// PUBLIC & MEMBER ROUTES
// =====================================================================
app.get("/healthz", (_req, res) => {
  res.status(200).json({
    ok: true,
    service: "freeshow-academy",
    supabaseConfigured,
    bunnyConfigured: Boolean(BUNNY_LIBRARY_ID && BUNNY_TOKEN_KEY)
  });
});

app.get("/api/config", (_req, res) => {
  res.json({
    supabaseConfigured,
    supabaseUrl: SUPABASE_URL,
    supabaseAnonKey: SUPABASE_ANON_KEY,
    bunnyConfigured: Boolean(BUNNY_LIBRARY_ID && BUNNY_TOKEN_KEY)
  });
});

app.get("/api/me", requireAuth, async (req, res) => {
  await logSessionEvent(req, "login", "portal");
  res.json({ profile: req.profile });
});

app.get("/api/catalog", async (_req, res) => {
  if (!supabaseAdmin) {
    return res.json({ source: "demo", categories: [], tutorials: [], resources: [] });
  }

  try {
    const [{ data: categories }, { data: tutorials }, { data: resources }] = await Promise.all([
      supabaseAdmin.from("categories").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
      supabaseAdmin
        .from("tutorials")
        .select("id, slug, title, description, category_id, cert_code, access_tier, skill_level, platform, duration, chapters, transcript, is_published, categories(name, slug)")
        .eq("is_published", true)
        .order("created_at", { ascending: true }),
      supabaseAdmin
        .from("resources")
        .select("id, tutorial_id, title, category, tag, description, file_size, price_usd, access_tier, is_store_item")
        .eq("is_published", true)
        .order("created_at", { ascending: true })
    ]);

    const mappedTutorials = (tutorials || []).map((t) => ({
      id: t.id,
      slug: t.slug,
      title: t.title,
      desc: t.description,
      category: t.categories?.name || "Fundamentals",
      categoryId: t.category_id,
      certCode: t.cert_code,
      tier: t.access_tier,
      level: t.skill_level,
      platform: t.platform,
      duration: t.duration,
      chapters: Array.isArray(t.chapters) ? t.chapters : []
    }));

    const mappedResources = (resources || []).map((r) => ({
      id: r.id,
      tutorialId: r.tutorial_id,
      title: r.title,
      category: r.category,
      tag: r.tag,
      desc: r.description,
      fileSize: r.file_size,
      price: Number(r.price_usd || 0),
      tier: r.access_tier,
      isStoreItem: r.is_store_item
    }));

    res.json({
      source: "supabase",
      categories: categories || [],
      tutorials: mappedTutorials,
      resources: mappedResources
    });
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to load catalog" });
  }
});

// Signed Bunny.net Stream Token Minting
app.post("/api/stream/token", async (req, res) => {
  const { tutorialId } = req.body ?? {};
  if (!tutorialId) {
    return res.status(400).json({ error: "tutorialId is required" });
  }

  if (!supabaseAdmin) {
    return res.json({
      mode: "demo",
      streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
      token: `hls_tok_${Math.random().toString(36).substring(2, 8)}_demo`
    });
  }

  const { data: tut, error } = await supabaseAdmin
    .from("tutorials")
    .select("*")
    .eq("id", tutorialId)
    .single();

  if (error || !tut) {
    return res.status(404).json({ error: "Tutorial not found" });
  }

  const userTier = req.profile?.tier || null;
  const userRole = req.profile?.role || "guest";

  if (!canAccessTier(userTier, tut.access_tier, userRole)) {
    return res.status(403).json({
      error: `This tutorial requires '${tut.access_tier.toUpperCase()}' access.`,
      requiredTier: tut.access_tier
    });
  }

  const expires = Math.floor(Date.now() / 1000) + 3600;
  const videoId = tut.bunny_video_id;
  const libraryId = tut.bunny_library_id || BUNNY_LIBRARY_ID;

  await logSessionEvent(req, "stream_token", tut.slug, {
    tutorial_id: tut.id,
    access_tier: tut.access_tier,
    bunny_video_id: videoId || null
  });

  if (videoId && BUNNY_TOKEN_KEY && libraryId) {
    const embedToken = crypto
      .createHash("sha256")
      .update(`${BUNNY_TOKEN_KEY}${videoId}${expires}`)
      .digest("hex");

    const embedUrl = `https://iframe.mediadelivery.net/embed/${libraryId}/${videoId}?token=${embedToken}&expires=${expires}&autoplay=true&responsive=true`;

    let hlsUrl = null;
    if (BUNNY_CDN_HOST) {
      const signedPath = `/${videoId}/playlist.m3u8`;
      const rawHash = crypto
        .createHash("sha256")
        .update(`${BUNNY_TOKEN_KEY}${signedPath}${expires}`)
        .digest("base64")
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=/g, "");
      hlsUrl = `https://${BUNNY_CDN_HOST}${signedPath}?token=${rawHash}&expires=${expires}`;
    }

    return res.json({
      mode: "bunny",
      embedUrl,
      streamUrl: hlsUrl,
      token: embedToken.slice(0, 18) + "...",
      expires
    });
  }

  return res.json({
    mode: "demo",
    streamUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    token: `hls_tok_${Math.random().toString(36).substring(2, 8)}_demo`,
    note: "Attach a Bunny.net Video ID in /admin and set BUNNY_STREAM_TOKEN_KEY in Coolify for live DRM playback."
  });
});

// =====================================================================
// ADMIN API ROUTES (Protected by Supabase JWT + role === 'admin')
// =====================================================================
app.get("/api/admin/overview", requireAdmin, async (_req, res) => {
  const [users, tuts, resources, cats, sessions] = await Promise.all([
    supabaseAdmin.from("profiles").select("*", { count: "exact", head: true }),
    supabaseAdmin.from("tutorials").select("*", { count: "exact", head: true }),
    supabaseAdmin.from("resources").select("*", { count: "exact", head: true }),
    supabaseAdmin.from("categories").select("*", { count: "exact", head: true }),
    supabaseAdmin.from("user_sessions").select("*").order("created_at", { ascending: false }).limit(25)
  ]);

  res.json({
    counts: {
      accounts: users.count || 0,
      tutorials: tuts.count || 0,
      resources: resources.count || 0,
      categories: cats.count || 0
    },
    recentSessions: sessions.data || [],
    bunnyConfigured: Boolean(BUNNY_LIBRARY_ID && BUNNY_API_KEY)
  });
});

app.get("/api/admin/tutorials", requireAdmin, async (_req, res) => {
  const { data, error } = await supabaseAdmin
    .from("tutorials")
    .select("*, categories(name, slug)")
    .order("created_at", { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.post("/api/admin/tutorials", requireAdmin, async (req, res) => {
  const payload = {
    slug: req.body.slug,
    title: req.body.title,
    description: req.body.description || "",
    category_id: req.body.category_id || null,
    cert_code: req.body.cert_code || "FS-CO",
    access_tier: req.body.access_tier || "open",
    skill_level: req.body.skill_level || "beginner",
    platform: req.body.platform || "both",
    duration: req.body.duration || "05:00",
    bunny_video_id: req.body.bunny_video_id || "",
    bunny_library_id: req.body.bunny_library_id || BUNNY_LIBRARY_ID || "",
    chapters: Array.isArray(req.body.chapters) ? req.body.chapters : [],
    is_published: req.body.is_published !== false
  };
  const { data, error } = await supabaseAdmin.from("tutorials").insert(payload).select().single();
  if (error) return res.status(400).json({ error: error.message });
  await logSessionEvent(req, "admin_action", `tutorial:create:${data.slug}`);
  res.status(201).json(data);
});

app.put("/api/admin/tutorials/:id", requireAdmin, async (req, res) => {
  const updates = {
    slug: req.body.slug,
    title: req.body.title,
    description: req.body.description,
    category_id: req.body.category_id || null,
    cert_code: req.body.cert_code,
    access_tier: req.body.access_tier,
    skill_level: req.body.skill_level,
    platform: req.body.platform,
    duration: req.body.duration,
    bunny_video_id: req.body.bunny_video_id,
    bunny_library_id: req.body.bunny_library_id,
    chapters: Array.isArray(req.body.chapters) ? req.body.chapters : [],
    is_published: Boolean(req.body.is_published),
    updated_at: new Date().toISOString()
  };
  const { data, error } = await supabaseAdmin
    .from("tutorials")
    .update(updates)
    .eq("id", req.params.id)
    .select()
    .single();
  if (error) return res.status(400).json({ error: error.message });
  await logSessionEvent(req, "admin_action", `tutorial:update:${data.slug}`);
  res.json(data);
});

app.delete("/api/admin/tutorials/:id", requireAdmin, async (req, res) => {
  const { error } = await supabaseAdmin.from("tutorials").delete().eq("id", req.params.id);
  if (error) return res.status(400).json({ error: error.message });
  await logSessionEvent(req, "admin_action", `tutorial:delete:${req.params.id}`);
  res.json({ deleted: true });
});

app.get("/api/admin/categories", requireAdmin, async (_req, res) => {
  const { data, error } = await supabaseAdmin.from("categories").select("*").order("sort_order", { ascending: true });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.post("/api/admin/categories", requireAdmin, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from("categories")
    .insert({
      slug: req.body.slug,
      name: req.body.name,
      description: req.body.description || "",
      sort_order: Number(req.body.sort_order || 0),
      is_active: req.body.is_active !== false
    })
    .select()
    .single();
  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data);
});

app.delete("/api/admin/categories/:id", requireAdmin, async (req, res) => {
  const { error } = await supabaseAdmin.from("categories").delete().eq("id", req.params.id);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ deleted: true });
});

app.get("/api/admin/resources", requireAdmin, async (_req, res) => {
  const { data, error } = await supabaseAdmin.from("resources").select("*").order("created_at", { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.post("/api/admin/resources", requireAdmin, async (req, res) => {
  const { data, error } = await supabaseAdmin
    .from("resources")
    .insert({
      title: req.body.title,
      category: req.body.category || "FreeShow Lower-Thirds & Slide Template Packs",
      tag: req.body.tag || "Resource",
      description: req.body.description || "",
      file_url: req.body.file_url || "",
      file_size: req.body.file_size || "",
      price_usd: Number(req.body.price_usd || 0),
      access_tier: req.body.access_tier || "pro",
      is_store_item: req.body.is_store_item !== false,
      is_published: req.body.is_published !== false
    })
    .select()
    .single();
  if (error) return res.status(400).json({ error: error.message });
  await logSessionEvent(req, "admin_action", `resource:create:${data.title}`);
  res.status(201).json(data);
});

app.delete("/api/admin/resources/:id", requireAdmin, async (req, res) => {
  const { error } = await supabaseAdmin.from("resources").delete().eq("id", req.params.id);
  if (error) return res.status(400).json({ error: error.message });
  res.json({ deleted: true });
});

app.get("/api/admin/accounts", requireAdmin, async (_req, res) => {
  const { data, error } = await supabaseAdmin.from("profiles").select("*").order("created_at", { ascending: false });
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

app.patch("/api/admin/accounts/:id", requireAdmin, async (req, res) => {
  const allowed = {};
  if (req.body.role) allowed.role = req.body.role;
  if (req.body.tier) allowed.tier = req.body.tier;
  if (req.body.org_id !== undefined) allowed.org_id = req.body.org_id;
  allowed.updated_at = new Date().toISOString();

  const { data, error } = await supabaseAdmin
    .from("profiles")
    .update(allowed)
    .eq("id", req.params.id)
    .select()
    .single();
  if (error) return res.status(400).json({ error: error.message });
  await logSessionEvent(req, "admin_action", `account:update:${data.email}`, allowed);
  res.json(data);
});

app.get("/api/admin/bunny/videos", requireAdmin, async (_req, res) => {
  if (!BUNNY_LIBRARY_ID || !BUNNY_API_KEY) {
    return res.status(400).json({
      error: "Set BUNNY_STREAM_LIBRARY_ID and BUNNY_STREAM_API_KEY in Coolify environment variables."
    });
  }
  try {
    const response = await fetch(
      `https://video.bunnycdn.com/library/${BUNNY_LIBRARY_ID}/videos?page=1&itemsPerPage=50`,
      { headers: { AccessKey: BUNNY_API_KEY, Accept: "application/json" } }
    );
    if (!response.ok) {
      return res.status(response.status).json({ error: `Bunny API error: ${response.statusText}` });
    }
    const payload = await response.json();
    const videos = (payload.items || []).map((v) => ({
      guid: v.guid,
      title: v.title,
      length: v.length,
      views: v.views,
      status: v.status
    }));
    res.json({ libraryId: BUNNY_LIBRARY_ID, videos });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// =====================================================================
// STATIC ASTRO PAGES
// =====================================================================
app.use(express.static(path.join(__dirname, "dist")));

app.get("/admin", (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "admin.html"));
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "dist", "index.html"));
});

app.listen(port, "0.0.0.0", () => {
  console.log(`FreeShow Academy v4 listening on http://0.0.0.0:${port}`);
});
