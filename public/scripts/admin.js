let sb = null;
let token = null;
let cachedCategories = [];
let cachedTutorials = [];

function toast(msg) {
  const box = document.getElementById("toast-box");
  const el = document.createElement("div");
  el.className = "pointer-events-auto px-4 py-3 rounded-xl bg-booth-elevated border border-booth-cyan text-booth-white text-xs font-semibold shadow-2xl";
  el.textContent = msg;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

async function api(url, opts = {}) {
  const res = await fetch(url, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      ...(opts.headers || {})
    }
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
  return data;
}

async function initAdmin() {
  const cfg = await (await fetch("/api/config")).json();
  if (!cfg.supabaseConfigured) {
    document.getElementById("admin-auth-error").textContent =
      "Supabase is not configured. Add SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY in Coolify.";
    return;
  }
  sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
  const { data: { session } } = await sb.auth.getSession();
  if (session) await enterAdmin(session);
}

async function adminSignIn(e) {
  e.preventDefault();
  const errEl = document.getElementById("admin-auth-error");
  errEl.textContent = "";
  if (!sb) return;

  const email = document.getElementById("admin-email").value.trim();
  const password = document.getElementById("admin-password").value;
  const { data, error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    errEl.textContent = error.message;
    return;
  }
  await enterAdmin(data.session);
}

async function enterAdmin(session) {
  token = session.access_token;
  try {
    const overview = await api("/api/admin/overview");
    document.getElementById("admin-login-gate").classList.add("hidden");
    document.getElementById("admin-workspace").classList.remove("hidden");
    document.getElementById("admin-logout-btn").classList.remove("hidden");
    document.getElementById("admin-email-badge").textContent = session.user.email;

    document.getElementById("kpi-accounts").textContent = overview.counts.accounts;
    document.getElementById("kpi-tutorials").textContent = overview.counts.tutorials;
    document.getElementById("kpi-resources").textContent = overview.counts.resources;
    document.getElementById("kpi-categories").textContent = overview.counts.categories;

    renderSessions(overview.recentSessions);
    await Promise.all([loadCategories(), loadTutorials(), loadResources(), loadAccounts()]);
  } catch (err) {
    document.getElementById("admin-auth-error").textContent = err.message;
  }
}

async function adminSignOut() {
  if (sb) await sb.auth.signOut();
  location.reload();
}

function switchAdminTab(tab) {
  ["tutorials", "categories", "resources", "accounts", "sessions"].forEach((t) => {
    document.getElementById(`apanel-${t}`).classList.toggle("hidden", t !== tab);
    const btn = document.getElementById(`atab-${t}`);
    btn.className = t === tab
      ? "atab-btn px-4 py-2 rounded-xl text-xs font-bold bg-booth-cyan text-booth-navy"
      : "atab-btn px-4 py-2 rounded-xl text-xs font-bold text-booth-muted hover:text-booth-white";
  });
}

async function loadCategories() {
  cachedCategories = await api("/api/admin/categories");
  const select = document.getElementById("tut-category");
  select.innerHTML = cachedCategories.map((c) => `<option value="${c.id}">${c.name}</option>`).join("");

  document.getElementById("admin-categories-list").innerHTML = cachedCategories.map((c) => `
    <div class="flex items-center justify-between p-3 rounded-xl bg-booth-navy border border-booth-elevated text-xs">
      <div>
        <strong class="text-booth-white">${c.name}</strong>
        <span class="font-mono text-[11px] text-booth-muted ml-2">/${c.slug} · order ${c.sort_order}</span>
      </div>
      <button onclick="deleteCategory('${c.id}')" class="text-telemetry-crit font-mono text-[11px] hover:underline">Delete</button>
    </div>
  `).join("");
}

async function saveCategory(e) {
  e.preventDefault();
  try {
    await api("/api/admin/categories", {
      method: "POST",
      body: JSON.stringify({
        name: document.getElementById("cat-name").value.trim(),
        slug: document.getElementById("cat-slug").value.trim(),
        sort_order: Number(document.getElementById("cat-order").value || 0)
      })
    });
    e.target.reset();
    toast("Category created!");
    await loadCategories();
  } catch (err) { toast(err.message); }
}

async function deleteCategory(id) {
  if (!confirm("Delete this category?")) return;
  await api(`/api/admin/categories/${id}`, { method: "DELETE" });
  toast("Category deleted.");
  await loadCategories();
}

async function loadTutorials() {
  cachedTutorials = await api("/api/admin/tutorials");
  document.getElementById("admin-tutorials-list").innerHTML = cachedTutorials.map((t) => `
    <div class="p-4 rounded-xl bg-booth-navy border border-booth-elevated flex items-start justify-between gap-3 text-xs">
      <div class="space-y-1">
        <div class="flex items-center flex-wrap gap-1.5 font-mono text-[10px]">
          <span class="px-2 py-0.5 rounded bg-booth-elevated text-booth-cyan font-bold">${t.access_tier.toUpperCase()}</span>
          <span class="px-2 py-0.5 rounded bg-booth-elevated text-booth-white">${t.skill_level}</span>
          <span class="px-2 py-0.5 rounded bg-booth-elevated text-booth-muted">${t.categories?.name || "Uncategorized"}</span>
          <span class="${t.bunny_video_id ? "text-telemetry-ok" : "text-telemetry-warn"}">${t.bunny_video_id ? "Bunny Linked" : "No Bunny ID"}</span>
        </div>
        <div class="font-bold text-booth-white text-sm">${t.title}</div>
        <div class="text-booth-muted line-clamp-1">${t.description}</div>
      </div>
      <div class="flex flex-col gap-1.5 flex-shrink-0 font-mono text-[11px]">
        <button onclick="editTutorial('${t.id}')" class="px-2.5 py-1 rounded bg-booth-elevated text-booth-cyan">Edit</button>
        <button onclick="deleteTutorial('${t.id}')" class="px-2.5 py-1 rounded bg-red-500/15 text-telemetry-crit">Delete</button>
      </div>
    </div>
  `).join("");
}

function editTutorial(id) {
  const t = cachedTutorials.find((x) => x.id === id);
  if (!t) return;
  document.getElementById("tut-id").value = t.id;
  document.getElementById("tut-title").value = t.title;
  document.getElementById("tut-slug").value = t.slug;
  document.getElementById("tut-desc").value = t.description || "";
  if (t.category_id) document.getElementById("tut-category").value = t.category_id;
  document.getElementById("tut-cert").value = t.cert_code || "FS-CO";
  document.getElementById("tut-tier").value = t.access_tier || "open";
  document.getElementById("tut-level").value = t.skill_level || "beginner";
  document.getElementById("tut-duration").value = t.duration || "05:00";
  document.getElementById("tut-bunny-id").value = t.bunny_video_id || "";
  document.getElementById("tut-chapters").value = Array.isArray(t.chapters) ? t.chapters.join("\n") : "";
  document.getElementById("tut-published").checked = Boolean(t.is_published);
}

function resetTutorialForm() {
  document.getElementById("tutorial-form").reset();
  document.getElementById("tut-id").value = "";
}

async function saveTutorial(e) {
  e.preventDefault();
  const id = document.getElementById("tut-id").value;
  const chapters = document.getElementById("tut-chapters").value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const payload = {
    title: document.getElementById("tut-title").value.trim(),
    slug: document.getElementById("tut-slug").value.trim(),
    description: document.getElementById("tut-desc").value.trim(),
    category_id: document.getElementById("tut-category").value || null,
    cert_code: document.getElementById("tut-cert").value.trim(),
    access_tier: document.getElementById("tut-tier").value,
    skill_level: document.getElementById("tut-level").value,
    duration: document.getElementById("tut-duration").value.trim(),
    bunny_video_id: document.getElementById("tut-bunny-id").value.trim(),
    chapters,
    is_published: document.getElementById("tut-published").checked
  };

  try {
    await api(id ? `/api/admin/tutorials/${id}` : "/api/admin/tutorials", {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(payload)
    });
    toast(id ? "Tutorial updated!" : "Tutorial created!");
    resetTutorialForm();
    await loadTutorials();
  } catch (err) { toast(err.message); }
}

async function deleteTutorial(id) {
  if (!confirm("Delete this tutorial?")) return;
  await api(`/api/admin/tutorials/${id}`, { method: "DELETE" });
  toast("Tutorial deleted.");
  await loadTutorials();
}

async function loadBunnyVideos() {
  const list = document.getElementById("bunny-picker-list");
  list.classList.remove("hidden");
  list.innerHTML = `<div class="text-booth-muted">Fetching Bunny.net Stream library...</div>`;
  try {
    const data = await api("/api/admin/bunny/videos");
    list.innerHTML = data.videos.map((v) => `
      <div onclick="document.getElementById('tut-bunny-id').value='${v.guid}'; toast('Selected Bunny Video: ${v.title.replace(/'/g, "")}')" class="p-2 rounded bg-booth-slate hover:bg-slate-700 cursor-pointer flex justify-between">
        <span class="truncate text-booth-white">${v.title}</span>
        <span class="font-mono text-booth-cyan ml-2">${v.guid.slice(0, 8)}…</span>
      </div>
    `).join("") || `<div class="text-booth-muted">No videos found in Bunny library.</div>`;
  } catch (err) {
    list.innerHTML = `<div class="text-telemetry-warn">${err.message}</div>`;
  }
}

async function loadResources() {
  const rows = await api("/api/admin/resources");
  document.getElementById("admin-resources-list").innerHTML = rows.map((r) => `
    <div class="p-3.5 rounded-xl bg-booth-navy border border-booth-elevated flex items-center justify-between gap-3 text-xs">
      <div>
        <span class="font-mono text-[10px] text-booth-cyan">${r.access_tier.toUpperCase()} · $${r.price_usd}</span>
        <div class="font-bold text-booth-white">${r.title}</div>
        <div class="text-booth-muted text-[11px]">${r.category}</div>
      </div>
      <button onclick="deleteResource('${r.id}')" class="text-telemetry-crit font-mono text-[11px] hover:underline">Delete</button>
    </div>
  `).join("");
}

async function saveResource(e) {
  e.preventDefault();
  try {
    await api("/api/admin/resources", {
      method: "POST",
      body: JSON.stringify({
        title: document.getElementById("res-title").value.trim(),
        category: document.getElementById("res-category").value.trim(),
        tag: document.getElementById("res-tag").value.trim(),
        price_usd: Number(document.getElementById("res-price").value || 0),
        access_tier: document.getElementById("res-tier").value,
        file_url: document.getElementById("res-url").value.trim(),
        description: document.getElementById("res-desc").value.trim()
      })
    });
    e.target.reset();
    toast("Resource added!");
    await loadResources();
  } catch (err) { toast(err.message); }
}

async function deleteResource(id) {
  if (!confirm("Delete this resource?")) return;
  await api(`/api/admin/resources/${id}`, { method: "DELETE" });
  toast("Resource deleted.");
  await loadResources();
}

async function loadAccounts() {
  const accounts = await api("/api/admin/accounts");
  document.getElementById("admin-accounts-body").innerHTML = accounts.map((u) => `
    <tr>
      <td class="p-3 font-bold text-booth-white">${u.email}</td>
      <td class="p-3">
        <select onchange="updateAccount('${u.id}', { tier: this.value })" class="bg-booth-navy border border-booth-elevated rounded px-2 py-1 font-mono text-booth-cyan">
          <option value="free" ${u.tier === "free" ? "selected" : ""}>free</option>
          <option value="pro" ${u.tier === "pro" ? "selected" : ""}>pro</option>
          <option value="org" ${u.tier === "org" ? "selected" : ""}>org</option>
        </select>
      </td>
      <td class="p-3">
        <select onchange="updateAccount('${u.id}', { role: this.value })" class="bg-booth-navy border border-booth-elevated rounded px-2 py-1 font-mono text-amber-300">
          <option value="member" ${u.role === "member" ? "selected" : ""}>member</option>
          <option value="admin" ${u.role === "admin" ? "selected" : ""}>admin</option>
        </select>
      </td>
      <td class="p-3 font-mono text-booth-muted">${u.org_id || "—"}</td>
      <td class="p-3 font-mono text-booth-muted">${u.last_seen_at ? new Date(u.last_seen_at).toLocaleString() : "—"}</td>
    </tr>
  `).join("");
}

async function updateAccount(id, patch) {
  try {
    await api(`/api/admin/accounts/${id}`, { method: "PATCH", body: JSON.stringify(patch) });
    toast("Account updated!");
  } catch (err) { toast(err.message); }
}

function renderSessions(sessions) {
  document.getElementById("admin-sessions-list").innerHTML = (sessions || []).map((s) => `
    <div class="p-2.5 rounded-lg bg-booth-navy border border-booth-elevated flex flex-wrap justify-between gap-2">
      <span><strong class="text-booth-cyan">${s.event_type}</strong> · ${s.user_email || "guest"} · <span class="text-booth-white">${s.resource_ref || ""}</span></span>
      <span class="text-booth-muted">${new Date(s.created_at).toLocaleString()}</span>
    </div>
  `).join("") || `<div class="text-booth-muted">No session events recorded yet.</div>`;
}

window.addEventListener("DOMContentLoaded", initAdmin);
