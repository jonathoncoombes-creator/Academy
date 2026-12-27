-- =====================================================================
-- FREESHOW ACADEMY — SUPABASE SCHEMA (Auth, Sessions, Catalog, Bunny.net)
-- Run this in Supabase SQL Editor (Dashboard -> SQL Editor -> New Query)
-- =====================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. USER PROFILES (Synced from auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id           UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email        TEXT UNIQUE NOT NULL,
  full_name    TEXT DEFAULT '',
  role         TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin')),
  tier         TEXT NOT NULL DEFAULT 'free' CHECK (tier IN ('free', 'pro', 'org')),
  org_id       TEXT,
  last_seen_at TIMESTAMPTZ DEFAULT NOW(),
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create profile row when a new user signs up via Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, tier)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
    'member',
    'free'
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 2. SESSION & PLAYBACK AUDIT LOGS
CREATE TABLE IF NOT EXISTS public.user_sessions (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  user_email   TEXT,
  event_type   TEXT NOT NULL CHECK (event_type IN ('login', 'stream_token', 'resource_download', 'admin_action')),
  resource_ref TEXT,
  ip_address   TEXT,
  user_agent   TEXT,
  metadata     JSONB DEFAULT '{}'::jsonb,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_sessions_created ON public.user_sessions (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_sessions_user ON public.user_sessions (user_id);

-- 3. CATEGORIES (Dynamic management for Fundamentals, NDI, MCP, etc.)
CREATE TABLE IF NOT EXISTS public.categories (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        TEXT UNIQUE NOT NULL,
  name        TEXT NOT NULL,
  description TEXT DEFAULT '',
  sort_order  INT NOT NULL DEFAULT 0,
  is_active   BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. TUTORIALS (Metadata + Access Tier + Skill Level + Bunny.net Video ID)
CREATE TABLE IF NOT EXISTS public.tutorials (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             TEXT UNIQUE NOT NULL,
  title            TEXT NOT NULL,
  description      TEXT NOT NULL DEFAULT '',
  category_id      UUID REFERENCES public.categories(id) ON DELETE SET NULL,
  cert_code        TEXT NOT NULL DEFAULT 'FS-CO',
  access_tier      TEXT NOT NULL DEFAULT 'open' CHECK (access_tier IN ('open', 'free', 'pro', 'org')),
  skill_level      TEXT NOT NULL DEFAULT 'beginner' CHECK (skill_level IN ('beginner', 'intermediate', 'advanced', 'architect')),
  platform         TEXT NOT NULL DEFAULT 'both' CHECK (platform IN ('both', 'mac', 'win')),
  duration         TEXT NOT NULL DEFAULT '05:00',
  bunny_video_id   TEXT DEFAULT '',
  bunny_library_id TEXT DEFAULT '',
  chapters         JSONB NOT NULL DEFAULT '[]'::jsonb,
  transcript       JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_published     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tutorials_facets ON public.tutorials (access_tier, skill_level, is_published);

-- 5. RESOURCES & DIGITAL STORE ASSETS
CREATE TABLE IF NOT EXISTS public.resources (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tutorial_id   UUID REFERENCES public.tutorials(id) ON DELETE SET NULL,
  title         TEXT NOT NULL,
  category      TEXT NOT NULL DEFAULT 'FreeShow Lower-Thirds & Slide Template Packs',
  tag           TEXT NOT NULL DEFAULT 'Template Pack',
  description   TEXT NOT NULL DEFAULT '',
  file_url      TEXT DEFAULT '',
  file_size     TEXT DEFAULT '',
  price_usd     NUMERIC(10,2) NOT NULL DEFAULT 0,
  access_tier   TEXT NOT NULL DEFAULT 'pro' CHECK (access_tier IN ('open', 'free', 'pro', 'org')),
  is_store_item BOOLEAN NOT NULL DEFAULT TRUE,
  is_published  BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================================
-- ROW LEVEL SECURITY (RLS)
-- Note: The Express backend uses SUPABASE_SERVICE_ROLE_KEY for Admin CRUD
-- and token signing; RLS protects direct client-side Supabase queries.
-- =====================================================================
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tutorials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

DROP POLICY IF EXISTS "Users can update own name" ON public.profiles;
CREATE POLICY "Users can update own name"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "Public can read active categories" ON public.categories;
CREATE POLICY "Public can read active categories"
  ON public.categories FOR SELECT
  USING (is_active = TRUE);

-- =====================================================================
-- SEED DATA (Matches FreeShow Academy Official Brand Experience)
-- =====================================================================
INSERT INTO public.categories (slug, name, description, sort_order) VALUES
  ('fundamentals', 'Fundamentals', 'Core FreeShow setup, projects, lyrics & volunteer workflows', 1),
  ('ndi-broadcast', 'NDI & Broadcast', 'Multi-output alpha keying, OBS/ATEM & VLAN routing', 2),
  ('midi-companion', 'MIDI & Companion', 'Bitfocus Companion, Stream Deck & Ableton MIDI sync', 3),
  ('mcp-automation', 'MCP & Automation', 'AI Sermon-to-Slides via Model Context Protocol & APIs', 4),
  ('av-observability', 'AV Observability', 'Telegraf, VictoriaMetrics, Grafana & MELT diagnostics', 5)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.tutorials (slug, title, description, category_id, cert_code, access_tier, skill_level, duration, chapters)
VALUES
  (
    'freeshow-101-foundations',
    'FreeShow 101: Sunday Morning Volunteer Operator Foundations',
    'Complete walkthrough of shows, projects, CCLI lyric imports, scripture lookup, and emergency clear triggers for weekend volunteers.',
    (SELECT id FROM public.categories WHERE slug = 'fundamentals'),
    'FS-CO', 'open', 'beginner', '14:20',
    '["00:00 Workspace & Show Layout", "04:12 CCLI & OpenLyrics Import", "09:45 Output Lock & Panic Clear"]'::jsonb
  ),
  (
    'multi-layer-stage-displays',
    'Multi-Layer Stage Display Layouts & Broadcast Lower-Thirds',
    'Build glassmorphic broadcast lower-thirds, dynamic auto-scaling lyric boxes, and custom chord-chart stage monitors for musicians.',
    (SELECT id FROM public.categories WHERE slug = 'fundamentals'),
    'FS-CD', 'free', 'intermediate', '19:05',
    '["00:00 Multi-Layer Template Engine", "06:30 Dynamic CSS Text Scaling", "13:10 Band Leader Stage Clock & Chords"]'::jsonb
  ),
  (
    'zero-latency-ndi-alpha',
    'Zero-Latency NDI Alpha Keying into OBS & ATEM Switchers',
    'Configure independent NDI streams with alpha transparency, IGMP snooping on Ubiquiti/Cisco switches, and subnet discovery servers.',
    (SELECT id FROM public.categories WHERE slug = 'ndi-broadcast'),
    'FS-BE', 'pro', 'advanced', '24:50',
    '["00:00 NDI Bandwidth Math on VLAN 10", "08:15 Alpha Channel Keying in OBS", "17:40 Diagnosing UDP Frame Drops"]'::jsonb
  ),
  (
    'companion-stream-deck-midi',
    'Bitfocus Companion, Elgato Stream Deck & MIDI Cue Sync',
    'Trigger FreeShow slides, stage timers, and camera cuts simultaneously from a single Elgato Stream Deck button or Ableton MIDI track.',
    (SELECT id FROM public.categories WHERE slug = 'midi-companion'),
    'FS-AC', 'pro', 'advanced', '21:15',
    '["00:00 FreeShow REST & WebSocket API :5506", "07:20 Companion Button Feedbacks", "15:00 Ableton Live MIDI Timecode Sync"]'::jsonb
  ),
  (
    'ai-sermon-to-slides-mcp',
    'AI Sermon-to-Slides Automation with the FreeShow MCP Server',
    'Connect Claude Desktop directly to FreeShow via our Model Context Protocol (MCP) server to parse sermon PDFs into formatted slide decks automatically.',
    (SELECT id FROM public.categories WHERE slug = 'mcp-automation'),
    'FS-AC', 'pro', 'intermediate', '16:40',
    '["00:00 Installing the FreeShow MCP Binary", "05:30 Prompting Scripture & Lower-Thirds", "12:15 Automated Show Playlist Generation"]'::jsonb
  ),
  (
    'melt-observability-grafana',
    'Full MELT Observability: Outbound Telegraf to Cloud Grafana',
    'Deploy our single-binary Telegraf agent behind church NAT firewalls, push metrics to VictoriaMetrics, and profile Electron V8 GPU threads.',
    (SELECT id FROM public.categories WHERE slug = 'av-observability'),
    'FS-SA', 'org', 'architect', '29:10',
    '["00:00 Why Outbound Push Beats Port Forwarding", "10:20 Configuring telegraf.conf", "21:00 Reading Pyroscope V8 Flame Graphs"]'::jsonb
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.resources (title, category, tag, description, price_usd, access_tier, is_store_item) VALUES
  ('Broadcast Lower-Thirds & Slide Template Pack (Vol. 5)', 'FreeShow Lower-Thirds & Slide Template Packs', 'FS-CD Ready', '30+ ready-to-import FreeShow templates featuring clean gradients, scripture ribbons, and auto-sizing typography.', 24, 'pro', TRUE),
  ('Sunday Morning Sermon & Scripture Slide Deck System', 'FreeShow Lower-Thirds & Slide Template Packs', 'Template Pack', 'Modular sermon point slides, bilingual lyric split-screens, and automated announcement loops.', 19, 'pro', TRUE),
  ('Worship Leader & Pastor Confidence Stage Display Layouts', 'Motion Worship Backgrounds & Stage Display Layouts', 'Stage Display', '6 responsive stage monitor layouts with live Nashville number/chord support, giant countdown timers, and FOH chat alerts.', 22, 'pro', TRUE),
  ('4K 60fps Seamless Motion Worship Backgrounds (GPU Optimized)', 'Motion Worship Backgrounds & Stage Display Layouts', 'NVDEC Ready', '25 hardware-accelerated H.264/ProRes loop backgrounds engineered for zero VRAM bloat in FreeShow.', 29, 'pro', TRUE),
  ('Elgato Stream Deck XL 32-Key Bitfocus Companion Profile', 'Bitfocus Companion & Elgato Stream Deck Profiles', 'AV // OPS', 'Complete Bitfocus Companion configuration with custom key icons for FreeShow slide control, OBS scenes, and NDI routing.', 29, 'pro', TRUE),
  ('FreeShow Model Context Protocol (MCP) AI Server Utility', 'FreeShow MCP Server Utility', 'Flagship AI Tool', 'Node.js/Go MCP bridge allowing Claude Desktop or local LLMs to build Sunday services, pull scriptures, and format slides via port 5506.', 39, 'pro', TRUE);

-- =====================================================================
-- PROMOTE YOUR FIRST ADMIN ACCOUNT (Run after signing up once):
-- UPDATE public.profiles SET role = 'admin', tier = 'org' WHERE email = 'you@yourdomain.com';
-- =====================================================================
