const TUTORIALS = [
  {
    id: "tut-1",
    title: "FreeShow 101: Sunday Morning Volunteer Operator Foundations",
    category: "Fundamentals",
    certCode: "FS-CO",
    tier: "free",
    duration: "14:20",
    level: "Beginner",
    desc: "Complete walkthrough of shows, projects, CCLI lyric imports, scripture lookup, and emergency clear triggers for weekend volunteers.",
    chapters: ["00:00 Workspace & Show Layout", "04:12 CCLI & OpenLyrics Import", "09:45 Output Lock & Panic Clear"]
  },
  {
    id: "tut-2",
    title: "Multi-Layer Stage Display Layouts & Broadcast Lower-Thirds",
    category: "Fundamentals",
    certCode: "FS-CD",
    tier: "free",
    duration: "19:05",
    level: "Intermediate",
    desc: "Build glassmorphic broadcast lower-thirds, dynamic auto-scaling lyric boxes, and custom chord-chart stage monitors for musicians.",
    chapters: ["00:00 Multi-Layer Template Engine", "06:30 Dynamic CSS Text Scaling", "13:10 Band Leader Stage Clock & Chords"]
  },
  {
    id: "tut-3",
    title: "Zero-Latency NDI Alpha Keying into OBS & ATEM Switchers",
    category: "NDI & Broadcast",
    certCode: "FS-BE",
    tier: "pro",
    duration: "24:50",
    level: "Advanced",
    desc: "Configure independent NDI streams with alpha transparency, IGMP snooping on Ubiquiti/Cisco switches, and subnet discovery servers.",
    chapters: ["00:00 NDI Bandwidth Math on VLAN 10", "08:15 Alpha Channel Keying in OBS", "17:40 Diagnosing UDP Frame Drops"]
  },
  {
    id: "tut-4",
    title: "Bitfocus Companion, Elgato Stream Deck & MIDI Cue Sync",
    category: "MIDI & Companion",
    certCode: "FS-AC",
    tier: "pro",
    duration: "21:15",
    level: "Advanced",
    desc: "Trigger FreeShow slides, stage timers, and camera cuts simultaneously from a single Elgato Stream Deck button or Ableton MIDI track.",
    chapters: ["00:00 FreeShow REST & WebSocket API :5506", "07:20 Companion Button Feedbacks", "15:00 Ableton Live MIDI Timecode Sync"]
  },
  {
    id: "tut-5",
    title: "AI Sermon-to-Slides Automation with the FreeShow MCP Server",
    category: "MCP & Automation",
    certCode: "FS-AC",
    tier: "pro",
    duration: "16:40",
    level: "Intermediate",
    desc: "Connect Claude Desktop directly to FreeShow via our Model Context Protocol (MCP) server to parse sermon PDFs into formatted slide decks automatically.",
    chapters: ["00:00 Installing the FreeShow MCP Binary", "05:30 Prompting Scripture & Lower-Thirds", "12:15 Automated Show Playlist Generation"]
  },
  {
    id: "tut-6",
    title: "Full MELT Observability: Outbound Telegraf to Cloud Grafana",
    category: "AV Observability",
    certCode: "FS-SA",
    tier: "pro",
    duration: "29:10",
    level: "Architect",
    desc: "Deploy our single-binary Telegraf agent behind church NAT firewalls, push metrics to VictoriaMetrics, and profile Electron V8 GPU threads.",
    chapters: ["00:00 Why Outbound Push Beats Port Forwarding", "10:20 Configuring telegraf.conf", "21:00 Reading Pyroscope V8 Flame Graphs"]
  }
];

const STORE_PRODUCTS = [
  {
    id: "prod-1",
    title: "Broadcast Lower-Thirds & Slide Template Pack (Vol. 5)",
    category: "FreeShow Lower-Thirds & Slide Template Packs",
    price: 24,
    tag: "FS-CD Ready",
    desc: "30+ ready-to-import FreeShow templates featuring clean gradients, scripture ribbons, and auto-sizing typography."
  },
  {
    id: "prod-2",
    title: "Sunday Morning Sermon & Scripture Slide Deck System",
    category: "FreeShow Lower-Thirds & Slide Template Packs",
    price: 19,
    tag: "Template Pack",
    desc: "Modular sermon point slides, bilingual lyric split-screens, and automated announcement loops."
  },
  {
    id: "prod-3",
    title: "Worship Leader & Pastor Confidence Stage Display Layouts",
    category: "Motion Worship Backgrounds & Stage Display Layouts",
    price: 22,
    tag: "Stage Display",
    desc: "6 responsive stage monitor layouts with live Nashville number/chord support, giant countdown timers, and FOH chat alerts."
  },
  {
    id: "prod-4",
    title: "4K 60fps Seamless Motion Worship Backgrounds ( GPU Optimized )",
    category: "Motion Worship Backgrounds & Stage Display Layouts",
    price: 29,
    tag: "NVDEC Ready",
    desc: "25 hardware-accelerated H.264/ProRes loop backgrounds engineered for zero VRAM bloat in FreeShow."
  },
  {
    id: "prod-5",
    title: "Elgato Stream Deck XL 32-Key Bitfocus Companion Profile",
    category: "Bitfocus Companion & Elgato Stream Deck Profiles",
    price: 29,
    tag: "AV // OPS",
    desc: "Complete Bitfocus Companion configuration with custom key icons for FreeShow slide control, OBS scenes, and NDI routing."
  },
  {
    id: "prod-6",
    title: "FreeShow Model Context Protocol (MCP) AI Server Utility",
    category: "FreeShow MCP Server Utility",
    price: 39,
    tag: "Flagship AI Tool",
    desc: "Node.js/Go MCP bridge allowing Claude Desktop or local LLMs to build Sunday services, pull scriptures, and format slides via port 5506."
  }
];

const CERTIFICATIONS = [
  {
    code: "FS-CO",
    level: "Tier 1",
    title: "FreeShow Certified Operator",
    subtitle: "FUNDAMENTALS",
    primary: "#38bdf8",
    secondary: "#0284c7",
    bg: "#1e293b",
    audience: "Volunteer Operators & Weekend Techs",
    desc: "Validates core proficiency in running live playlists, importing CCLI lyrics, triggering scripture overlays, and handling live edits.",
    svgType: "operator",
    quizQuestion: "Which FreeShow feature prevents a volunteer from accidentally clearing the main sanctuary projector while editing a slide mid-service?",
    quizOptions: [
      { text: "Output Lock Toggle (Top-Right Output Panel)", correct: true },
      { text: "Disabling Port 5506 in Network Settings", correct: false },
      { text: "Deleting the Stage Display Layout", correct: false }
    ]
  },
  {
    code: "FS-CD",
    level: "Tier 2",
    title: "FreeShow Certified Designer",
    subtitle: "MEDIA SPECIALIST",
    primary: "#e879f9",
    secondary: "#c084fc",
    bg: "#2e1065",
    audience: "Creative Directors & Media Leads",
    desc: "Validates mastery over multi-layer templates, motion background loops, alpha overlays, and custom stage display design.",
    svgType: "designer",
    quizQuestion: "When designing a lower-third template for both in-house projection and NDI livestreaming, how does FreeShow handle layer stacking?",
    quizOptions: [
      { text: "Independent Background, Slide Content, and Overlay layers per Output", correct: true },
      { text: "All outputs must share the exact same background layer", correct: false },
      { text: "Overlays only render on HDMI outputs, not NDI", correct: false }
    ]
  },
  {
    code: "FS-BE",
    level: "Tier 3",
    title: "FreeShow Broadcast Engineer",
    subtitle: "NDI / IP VIDEO",
    primary: "#34d399",
    secondary: "#14b8a6",
    bg: "#064e3b",
    audience: "Livestream Engineers & OBS/vMix Techs",
    desc: "Validates expertise in multi-output NDI routing, alpha channel keying, VLAN bandwidth management, and broadcast sync.",
    svgType: "broadcast",
    quizQuestion: "Approximate network bandwidth consumed by a single 1080p60 NDI stream with Alpha Channel transparency on your AV VLAN:",
    quizOptions: [
      { text: "~120 to 150 Mbps over Gigabit Ethernet", correct: true },
      { text: "~2 Mbps over 2.4GHz Wi-Fi", correct: false },
      { text: "~2.5 Gbps requiring Fiber Channel", correct: false }
    ]
  },
  {
    code: "FS-AC",
    level: "Tier 4",
    title: "FreeShow Automation Specialist",
    subtitle: "CONTROL SYSTEMS",
    primary: "#fbbf24",
    secondary: "#f59e0b",
    bg: "#451a03",
    audience: "Systems Integrators & MIDI Programmers",
    desc: "Validates Bitfocus Companion macro programming, MIDI IN/OUT cueing, DMX lighting triggers, and MCP AI automation.",
    svgType: "automation",
    quizQuestion: "Which local ports does FreeShow expose by default for REST API and WebSocket control from Bitfocus Companion or the MCP Server?",
    quizOptions: [
      { text: "Ports 5505 (WebSocket) and 5506 (REST API)", correct: true },
      { text: "Ports 80 and 443", correct: false },
      { text: "Port 3306 (MySQL)", correct: false }
    ]
  },
  {
    code: "FS-SA",
    level: "Tier 5",
    title: "FreeShow Certified Architect",
    subtitle: "SOLUTIONS & SYSTEMS",
    primary: "#fde047",
    secondary: "#eab308",
    bg: "#1e1b4b",
    audience: "Senior Technical Directors & Multi-Site Leads",
    desc: "Validates end-to-end hardware specification, redundant failover rigs, and MELT telemetry via Telegraf & Grafana.",
    svgType: "architect",
    quizQuestion: "Why does our Cloud AV Observability architecture use an Outbound Telegraf Agent pushing over port 443 instead of cloud Prometheus scraping?",
    quizOptions: [
      { text: "It bypasses church NAT firewalls securely without opening inbound ports", correct: true },
      { text: "Prometheus cannot read numerical metrics", correct: false },
      { text: "Telegraf replaces the need for a GPU in the presentation PC", correct: false }
    ]
  }
];

let currentRole = "free";
let currentCategory = "All";
let currentStoreCategory = "all";
let activeCheckoutItem = null;

function getBadgeSVG(cert) {
  let centerGraphic = "";
  if (cert.svgType === "operator") {
    centerGraphic = `
      <rect x="135" y="145" width="130" height="82" rx="6" fill="#090d16" stroke="${cert.primary}" stroke-width="5"/>
      <line x1="125" y1="145" x2="275" y2="145" stroke="${cert.primary}" stroke-width="7" stroke-linecap="round"/>
      <polygon points="188,168 222,186 188,204" fill="${cert.primary}"/>
      <line x1="200" y1="227" x2="200" y2="255" stroke="#94a3b8" stroke-width="5"/>
      <line x1="200" y1="245" x2="170" y2="268" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
      <line x1="200" y1="245" x2="230" y2="268" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
    `;
  } else if (cert.svgType === "designer") {
    centerGraphic = `
      <rect x="155" y="140" width="115" height="75" rx="6" fill="#090d16" stroke="${cert.secondary}" stroke-width="4"/>
      <polygon points="205,163 230,177 205,191" fill="${cert.primary}"/>
      <path d="M 135,210 C 135,180 185,175 195,200 C 202,215 182,225 192,238 C 200,248 165,258 145,240 C 132,228 135,210 135,210 Z" fill="${cert.bg}" stroke="${cert.primary}" stroke-width="4"/>
      <circle cx="155" cy="212" r="5" fill="#38bdf8"/>
      <circle cx="172" cy="204" r="5" fill="#fde047"/>
      <circle cx="162" cy="230" r="5" fill="#34d399"/>
    `;
  } else if (cert.svgType === "broadcast") {
    centerGraphic = `
      <path d="M 132,175 A 30,30 0 0,0 132,225" fill="none" stroke="${cert.primary}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 120,163 A 45,45 0 0,0 120,237" fill="none" stroke="${cert.secondary}" stroke-width="3" stroke-dasharray="4 4" stroke-linecap="round"/>
      <polygon points="180,170 210,185 210,220 180,235 150,220 150,185" fill="${cert.secondary}" stroke="${cert.primary}" stroke-width="3"/>
      <text x="180" y="208" font-family="'JetBrains Mono', monospace" font-size="18" font-weight="700" fill="#090d16" text-anchor="middle">NDI</text>
      <rect x="225" y="182" width="42" height="34" rx="5" fill="#090d16" stroke="${cert.primary}" stroke-width="3.5"/>
      <polygon points="267,192 282,182 282,216 267,206" fill="${cert.primary}"/>
      <circle cx="235" cy="191" r="3.5" fill="#ef4444"/>
    `;
  } else if (cert.svgType === "automation") {
    centerGraphic = `
      <rect x="150" y="150" width="100" height="100" rx="14" fill="#090d16" stroke="${cert.primary}" stroke-width="4"/>
      <rect x="164" y="164" width="18" height="18" rx="3" fill="${cert.secondary}"/>
      <rect x="191" y="164" width="18" height="18" rx="3" fill="${cert.primary}"/>
      <rect x="218" y="164" width="18" height="18" rx="3" fill="${cert.secondary}"/>
      <rect x="164" y="191" width="18" height="18" rx="3" fill="${cert.primary}"/>
      <rect x="191" y="191" width="18" height="18" rx="3" fill="#fde047"/>
      <rect x="218" y="191" width="18" height="18" rx="3" fill="${cert.primary}"/>
      <rect x="164" y="218" width="18" height="18" rx="3" fill="${cert.secondary}"/>
      <rect x="191" y="218" width="18" height="18" rx="3" fill="${cert.primary}"/>
      <rect x="218" y="218" width="18" height="18" rx="3" fill="${cert.secondary}"/>
      <line x1="130" y1="173" x2="150" y2="173" stroke="${cert.primary}" stroke-width="3"/>
      <circle cx="126" cy="173" r="4" fill="${cert.primary}"/>
      <line x1="250" y1="227" x2="270" y2="227" stroke="${cert.primary}" stroke-width="3"/>
      <circle cx="274" cy="227" r="4" fill="${cert.primary}"/>
    `;
  } else {
    centerGraphic = `
      <polygon points="200,195 255,218 200,241 145,218" fill="none" stroke="${cert.secondary}" stroke-width="3"/>
      <polygon points="200,178 255,201 200,224 145,201" fill="#090d16" stroke="${cert.primary}" stroke-width="3.5"/>
      <line x1="200" y1="145" x2="165" y2="170" stroke="${cert.primary}" stroke-width="2.5"/>
      <line x1="200" y1="145" x2="235" y2="170" stroke="${cert.primary}" stroke-width="2.5"/>
      <line x1="165" y1="170" x2="200" y2="190" stroke="${cert.primary}" stroke-width="2.5"/>
      <line x1="235" y1="170" x2="200" y2="190" stroke="${cert.primary}" stroke-width="2.5"/>
      <circle cx="200" cy="145" r="7" fill="${cert.primary}"/>
      <circle cx="165" cy="170" r="6" fill="${cert.secondary}"/>
      <circle cx="235" cy="170" r="6" fill="${cert.secondary}"/>
      <circle cx="200" cy="190" r="7" fill="${cert.primary}"/>
    `;
  }

  return `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" class="w-40 h-40 mx-auto drop-shadow-xl">
      <circle cx="200" cy="200" r="185" fill="#090d16" stroke="${cert.primary}" stroke-width="8"/>
      <circle cx="200" cy="200" r="168" fill="none" stroke="${cert.secondary}" stroke-width="2" stroke-dasharray="5 5"/>
      <circle cx="200" cy="200" r="122" fill="${cert.bg}" stroke="${cert.primary}" stroke-width="4"/>
      ${centerGraphic}
      <text x="200" y="76" font-family="'Inter', sans-serif" font-size="14.5" font-weight="900" fill="#f8fafc" text-anchor="middle" letter-spacing="1.8">${cert.title.toUpperCase()}</text>
      <text x="200" y="345" font-family="'JetBrains Mono', monospace" font-size="13.5" font-weight="700" fill="${cert.primary}" text-anchor="middle" letter-spacing="2.5">${cert.subtitle}</text>
    </svg>
  `;
}

function renderTutorials() {
  const search = document.getElementById('tutorial-search').value.toLowerCase();
  const grid = document.getElementById('tutorials-grid');

  const filtered = TUTORIALS.filter(t => {
    const matchCat = currentCategory === 'All' || t.category === currentCategory;
    const matchSearch = t.title.toLowerCase().includes(search) || t.desc.toLowerCase().includes(search) || t.certCode.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });

  document.getElementById('tutorial-count-heading').innerText = `Masterclass & Runbook Library (${filtered.length})`;

  grid.innerHTML = filtered.map(t => {
    const isLocked = t.tier === 'pro' && currentRole === 'free';
    return `
      <div onclick="handleTutorialClick('${t.id}')" class="group bg-booth-elevated hover:bg-slate-800 border border-slate-700/80 hover:border-booth-cyan rounded-2xl overflow-hidden shadow-lg transition flex flex-col justify-between cursor-pointer">
        <div>
          <div class="relative aspect-video bg-booth-navy flex items-center justify-center overflow-hidden border-b border-slate-700/80">
            <div class="absolute inset-0 bg-gradient-to-br from-booth-cyan/10 via-transparent to-booth-indigo/20 group-hover:scale-105 transition duration-500"></div>
            <div class="w-12 h-12 rounded-full ${isLocked ? 'bg-telemetry-warn/20 border-telemetry-warn text-telemetry-warn' : 'bg-booth-cyan/20 border-booth-cyan text-booth-cyan'} border flex items-center justify-center group-hover:scale-110 transition shadow-lg">
              <i class="ph-fill ${isLocked ? 'ph-lock-key' : 'ph-play'} text-xl"></i>
            </div>
            <div class="absolute top-3 left-3 flex items-center space-x-1.5">
              <span class="px-2 py-0.5 rounded bg-booth-navy/90 border border-slate-700 font-mono text-[10px] font-bold text-booth-cyan">${t.certCode}</span>
              <span class="px-2 py-0.5 rounded bg-booth-navy/90 text-[10px] text-booth-muted font-medium">${t.category}</span>
            </div>
            <div class="absolute top-3 right-3">
              ${t.tier === 'pro' ? `<span class="px-2.5 py-0.5 rounded-full bg-booth-indigo/30 border border-booth-indigo text-indigo-200 font-mono text-[10px] font-bold">PRO PASS</span>` : `<span class="px-2.5 py-0.5 rounded-full bg-telemetry-ok/20 border border-telemetry-ok/50 text-telemetry-ok font-mono text-[10px] font-bold">FREE</span>`}
            </div>
            <span class="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-booth-navy/90 font-mono text-[10px] text-booth-white">${t.duration}</span>
          </div>
          <div class="p-5 space-y-2">
            <h3 class="font-extrabold text-booth-white text-base group-hover:text-booth-cyan transition">${t.title}</h3>
            <p class="text-xs text-booth-muted leading-relaxed line-clamp-2">${t.desc}</p>
          </div>
        </div>
        <div class="px-5 py-3.5 bg-booth-slate/80 border-t border-slate-700/70 flex items-center justify-between text-xs">
          <span class="font-mono text-[11px] text-booth-muted">${t.chapters.length} Chapters + Runbook</span>
          <span class="font-bold ${isLocked ? 'text-telemetry-warn' : 'text-booth-cyan'} flex items-center space-x-1">
            <span>${isLocked ? 'Unlock w/ Pro Pass' : 'Watch HLS Stream'}</span>
            <i class="ph ph-arrow-right"></i>
          </span>
        </div>
      </div>
    `;
  }).join('');
}

function setTutorialCategory(cat) {
  currentCategory = cat;
  document.querySelectorAll('.cat-pill').forEach(btn => {
    if (btn.dataset.cat === cat) {
      btn.className = "cat-pill px-3.5 py-1.5 rounded-lg text-xs font-bold bg-booth-cyan text-booth-navy transition";
    } else {
      btn.className = "cat-pill px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-booth-elevated text-booth-muted hover:text-booth-white border border-slate-700/80 transition";
    }
  });
  renderTutorials();
}

function handleTutorialClick(id) {
  const tut = TUTORIALS.find(t => t.id === id);
  if (!tut) return;
  if (tut.tier === 'pro' && currentRole === 'free') {
    showToast('Pro Masterclass Locked — Upgrade to Pro Pass ($14/mo) or toggle tier in top right!');
    openPricingModal();
    return;
  }

  document.getElementById('player-track-badge').innerText = tut.certCode;
  document.getElementById('player-modal-title').innerText = tut.title;
  document.getElementById('player-modal-desc').innerText = tut.desc;
  document.getElementById('hls-token-string').innerText = `hls_tok_${Math.random().toString(36).substring(2, 8)}_${currentRole}`;

  document.getElementById('player-chapters').innerHTML = tut.chapters.map(ch => `
    <div onclick="showToast('Seeking HLS stream to ${ch.split(' ')[0]}')" class="p-2.5 rounded-xl bg-booth-elevated hover:bg-slate-700 border border-slate-700 cursor-pointer flex items-center justify-between transition">
      <span class="text-booth-white font-medium">${ch}</span>
      <i class="ph-fill ph-play text-booth-cyan"></i>
    </div>
  `).join('');

  document.getElementById('video-modal').classList.remove('hidden');
}

function closeVideoModal() {
  document.getElementById('video-modal').classList.add('hidden');
  document.getElementById('hls-video-el').pause();
}

function renderStore() {
  const grid = document.getElementById('store-grid');
  const items = currentStoreCategory === 'all' ? STORE_PRODUCTS : STORE_PRODUCTS.filter(p => p.category === currentStoreCategory);

  grid.innerHTML = items.map(item => {
    const unlockedViaSub = currentRole === 'pro' || currentRole === 'org';
    return `
      <div class="bg-booth-elevated border border-slate-700/80 hover:border-booth-cyan/60 rounded-2xl p-6 flex flex-col justify-between space-y-5 shadow-lg transition">
        <div class="space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-2.5 py-1 rounded bg-booth-navy font-mono text-[10px] font-bold text-booth-cyan border border-slate-700">${item.tag}</span>
            <span class="text-lg font-black text-booth-white font-mono">${unlockedViaSub ? '<span class="text-telemetry-ok text-xs">INCLUDED IN PASS</span>' : '$' + item.price}</span>
          </div>
          <div class="text-[11px] font-mono text-booth-muted">${item.category}</div>
          <h3 class="text-base font-extrabold text-booth-white">${item.title}</h3>
          <p class="text-xs text-booth-muted leading-relaxed">${item.desc}</p>
        </div>
        <button onclick="handleStoreAction('${item.id}')" class="w-full py-2.5 rounded-xl ${unlockedViaSub ? 'bg-telemetry-ok text-booth-navy' : 'brand-gradient text-booth-navy'} font-extrabold text-xs transition flex items-center justify-center space-x-2 shadow">
          <i class="ph-bold ${unlockedViaSub ? 'ph-download-simple' : 'ph-shopping-cart'}"></i>
          <span>${unlockedViaSub ? '1-Click Subscriber Download' : 'Buy via Lemon Squeezy ($' + item.price + ')'}</span>
        </button>
      </div>
    `;
  }).join('');
}

function filterStore(cat) {
  currentStoreCategory = cat;
  document.querySelectorAll('.store-pill').forEach(btn => {
    if (btn.dataset.scat === cat) {
      btn.className = "store-pill px-4 py-2 rounded-xl text-xs font-bold bg-booth-cyan text-booth-navy transition";
    } else {
      btn.className = "store-pill px-4 py-2 rounded-xl text-xs font-semibold bg-booth-elevated text-booth-muted hover:text-booth-white border border-slate-700 transition";
    }
  });
  renderStore();
}

function handleStoreAction(prodId) {
  const item = STORE_PRODUCTS.find(p => p.id === prodId);
  if (!item) return;
  if (currentRole === 'pro' || currentRole === 'org') {
    showToast(`Instant Pro Download started: ${item.title}`);
    return;
  }
  activeCheckoutItem = item;
  const tax = (item.price * 0.10).toFixed(2);
  const total = (item.price * 1.10).toFixed(2);
  document.getElementById('checkout-item-cat').innerText = item.category;
  document.getElementById('checkout-item-title').innerText = item.title;
  document.getElementById('checkout-subtotal').innerText = `$${item.price}.00 USD`;
  document.getElementById('checkout-tax').innerText = `$${tax} USD`;
  document.getElementById('checkout-total').innerText = `$${total} USD`;
  document.getElementById('checkout-action-area').innerHTML = `
    <button onclick="completeSimulatedPurchase()" class="w-full py-3 rounded-xl brand-gradient text-booth-navy font-black text-xs uppercase tracking-wider shadow-lg hover:brightness-110 transition flex items-center justify-center space-x-2">
      <i class="ph-bold ph-lock-key-open"></i>
      <span>Pay $${total} USD &amp; Unlock Instant Download</span>
    </button>
  `;
  document.getElementById('checkout-modal').classList.remove('hidden');
}

function completeSimulatedPurchase() {
  if (!activeCheckoutItem) return;
  document.getElementById('checkout-action-area').innerHTML = `
    <button onclick="showToast('Downloading ${activeCheckoutItem.title} (.zip)...'); closeCheckoutModal();" class="w-full py-3 rounded-xl bg-telemetry-ok text-booth-navy font-black text-xs uppercase tracking-wider shadow-lg flex items-center justify-center space-x-2">
      <i class="ph-bold ph-check-circle text-base"></i>
      <span>Payment Verified! Click to Download ZIP</span>
    </button>
  `;
  showToast('Lemon Squeezy MoR webhook fired -> Asset unlocked!');
}

function closeCheckoutModal() {
  document.getElementById('checkout-modal').classList.add('hidden');
}

function renderCertifications() {
  const grid = document.getElementById('certifications-grid');
  grid.innerHTML = CERTIFICATIONS.map(c => `
    <div class="bg-booth-elevated border border-slate-700/80 rounded-3xl p-6 flex flex-col justify-between space-y-5 shadow-xl">
      <div class="space-y-4 text-center">
        ${getBadgeSVG(c)}
        <div>
          <span class="px-2.5 py-0.5 rounded-full font-mono text-[10px] font-bold bg-booth-navy text-booth-cyan border border-slate-700">${c.code} • ${c.level}</span>
          <h3 class="text-lg font-black text-booth-white mt-2">${c.title}</h3>
          <p class="text-[11px] font-mono text-booth-muted">${c.audience}</p>
        </div>
        <p class="text-xs text-booth-muted leading-relaxed">${c.desc}</p>
        <div class="flex justify-center space-x-1.5 pt-1 font-mono text-[10px]">
          <span class="px-2 py-0.5 rounded bg-booth-navy text-booth-muted border border-slate-800">${c.primary}</span>
          <span class="px-2 py-0.5 rounded bg-booth-navy text-booth-muted border border-slate-800">${c.secondary}</span>
          <span class="px-2 py-0.5 rounded bg-booth-navy text-booth-muted border border-slate-800">${c.bg}</span>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2 pt-3 border-t border-slate-700/80">
        <button onclick="openCertificatePreview('${c.code}')" class="py-2.5 px-3 rounded-xl bg-booth-slate hover:bg-slate-800 border border-slate-700 text-xs font-bold text-booth-white transition">
          View Diploma
        </button>
        <button onclick="openQuizModal('${c.code}')" class="py-2.5 px-3 rounded-xl brand-gradient text-booth-navy font-extrabold text-xs transition">
          Take Quiz Exam
        </button>
      </div>
    </div>
  `).join('');
}

function openQuizModal(code) {
  const cert = CERTIFICATIONS.find(c => c.code === code) || CERTIFICATIONS[0];
  document.getElementById('quiz-tier-code').innerText = `${cert.code} PRACTICAL ASSESSMENT`;
  document.getElementById('quiz-tier-title').innerText = cert.title;
  document.getElementById('quiz-question-text').innerText = cert.quizQuestion;
  document.getElementById('quiz-options-list').innerHTML = cert.quizOptions.map((opt) => `
    <button onclick="submitQuizAnswer('${cert.code}', ${opt.correct})" class="w-full text-left p-3.5 rounded-xl bg-booth-elevated hover:bg-slate-700 border border-slate-700 hover:border-booth-cyan text-booth-white font-semibold transition flex items-center justify-between">
      <span>${opt.text}</span>
      <i class="ph ph-caret-right text-booth-cyan"></i>
    </button>
  `).join('');
  document.getElementById('quiz-modal').classList.remove('hidden');
}

function submitQuizAnswer(code, isCorrect) {
  if (isCorrect) {
    closeQuizModal();
    showToast(`Passed ${code}! n8n Webhook -> Open Badges 3.0 Credential Issued!`);
    openCertificatePreview(code);
  } else {
    showToast('Not quite right — review the track runbook and try again!');
  }
}

function closeQuizModal() {
  document.getElementById('quiz-modal').classList.add('hidden');
}

function openCertificatePreview(code) {
  const cert = CERTIFICATIONS.find(c => c.code === code) || CERTIFICATIONS[0];
  document.getElementById('cert-modal-title').innerText = `${cert.title} (${cert.code})`;
  document.getElementById('cert-modal-hash').innerText = `urn:uuid:fsa-2026-${cert.code.toLowerCase()}-884920`;
  document.getElementById('certificate-modal').classList.remove('hidden');
}

function closeCertificateModal() {
  document.getElementById('certificate-modal').classList.add('hidden');
}

const INITIAL_LOGS = [
  { time: "10:42:01", level: "INFO", msg: '{"event":"ws_connected","client":"Companion_FOH","port":5505}' },
  { time: "10:42:05", level: "INFO", msg: '{"event":"slide_trigger","show":"Sunday_Worship","slide":4,"latency_ms":11}' },
  { time: "10:42:10", level: "INFO", msg: '{"event":"ndi_stream_ok","output":"LowerThirds_Alpha","fps":60}' }
];

function renderInitialLogs() {
  const box = document.getElementById('telemetry-logs-box');
  box.innerHTML = INITIAL_LOGS.map(l => formatLogLine(l.time, l.level, l.msg)).join('');
}

function formatLogLine(time, level, msg) {
  const color = level === 'CRITICAL' ? 'text-telemetry-crit' : level === 'WARN' ? 'text-telemetry-warn' : 'text-telemetry-ok';
  return `<div class="border-b border-slate-900 pb-1"><span class="text-booth-muted">[${time}]</span> <span class="${color} font-bold">${level}</span> <span class="text-booth-white">${msg}</span></div>`;
}

function appendSimulatedSlideLog() {
  const box = document.getElementById('telemetry-logs-box');
  const now = new Date().toTimeString().split(' ')[0];
  const slideNum = Math.floor(Math.random() * 12) + 1;
  box.insertAdjacentHTML('afterbegin', formatLogLine(now, 'INFO', `{"event":"slide_trigger","show":"Amazing_Grace","slide":${slideNum},"operator":"StreamDeck_FOH"}`));
}

function setTelemetryMode(mode) {
  const now = new Date().toTimeString().split(' ')[0];
  const box = document.getElementById('telemetry-logs-box');

  if (mode === 'healthy') {
    document.getElementById('metric-api-val').className = "text-3xl font-extrabold text-telemetry-ok";
    document.getElementById('metric-api-val').innerText = "ONLINE (4ms)";
    document.getElementById('metric-ndi-val').className = "text-3xl font-extrabold text-booth-cyan";
    document.getElementById('metric-ndi-val').innerText = "412 Mbps";
    document.getElementById('metric-ndi-bar').style.width = "41%";
    document.getElementById('metric-ndi-bar').className = "bg-booth-cyan h-full transition-all duration-500";
    document.getElementById('metric-fps-val').className = "text-3xl font-extrabold text-telemetry-ok";
    document.getElementById('metric-fps-val').innerText = "60.0 FPS";
    document.getElementById('span-decode-bar').className = "bg-telemetry-ok h-full rounded ml-[35%] transition-all duration-500";
    document.getElementById('span-decode-bar').style.width = "22%";
    document.getElementById('span-decode-ms').innerText = "15ms";
    document.getElementById('span-decode-ms').className = "col-span-2 text-right text-[11px] text-telemetry-ok font-bold";
    document.getElementById('trace-total-ms').innerText = "End-to-End Cue Latency: 48ms";
    document.getElementById('trace-total-ms').className = "text-telemetry-ok font-bold";
    box.insertAdjacentHTML('afterbegin', formatLogLine(now, 'INFO', '{"event":"system_recovered","status":"all_outputs_nominal"}'));
  } else if (mode === 'warning') {
    document.getElementById('metric-fps-val').className = "text-3xl font-extrabold text-telemetry-warn";
    document.getElementById('metric-fps-val').innerText = "52.4 FPS";
    document.getElementById('span-decode-bar').className = "bg-telemetry-warn h-full rounded ml-[35%] transition-all duration-500";
    document.getElementById('span-decode-bar').style.width = "58%";
    document.getElementById('span-decode-ms').innerText = "430ms (USB 2.0)";
    document.getElementById('span-decode-ms').className = "col-span-2 text-right text-[11px] text-telemetry-warn font-bold";
    document.getElementById('trace-total-ms').innerText = "End-to-End Cue Latency: 463ms (BOTTLENECK)";
    document.getElementById('trace-total-ms').className = "text-telemetry-warn font-bold";
    box.insertAdjacentHTML('afterbegin', formatLogLine(now, 'WARN', '{"span":"disk_decode","msg":"Slow media read (430ms) on E:/WorshipLoop_4K.mp4"}'));
  } else if (mode === 'critical') {
    document.getElementById('metric-ndi-val').className = "text-3xl font-extrabold text-telemetry-crit";
    document.getElementById('metric-ndi-val').innerText = "965 Mbps";
    document.getElementById('metric-ndi-bar').style.width = "96%";
    document.getElementById('metric-ndi-bar').className = "bg-telemetry-crit h-full transition-all duration-500";
    document.getElementById('metric-fps-val').className = "text-3xl font-extrabold text-telemetry-crit";
    document.getElementById('metric-fps-val').innerText = "38.2 FPS";
    box.insertAdjacentHTML('afterbegin', formatLogLine(now, 'CRITICAL', '{"error":"ENOENT","msg":"Missing media asset C:/Shows/Background_Sermon.mp4"}'));
  }
}

function toggleFlightRecorder() {
  const checked = document.getElementById('flight-recorder-toggle').checked;
  const drawer = document.getElementById('pyroscope-drawer');
  if (checked) {
    drawer.classList.remove('hidden');
    showToast('Pyroscope V8 Inspector attached: Sampling Electron renderer stack.');
  } else {
    drawer.classList.add('hidden');
  }
}

function updateAgentCommand() {
  const org = document.getElementById('agent-org-input').value || 'church_01';
  const rig = document.getElementById('agent-rig-input').value || 'FOH_PC';
  const os = document.getElementById('agent-os-select').value;
  const out = document.getElementById('agent-command-output');

  if (os === 'win') {
    out.innerText = `irm "https://telemetry.freeshowacademy.com/install.ps1?org=${org}&rig=${rig}&token=fsa_live_98a7b6" | iex`;
  } else {
    out.innerText = `curl -sSL "https://telemetry.freeshowacademy.com/install.sh?org=${org}&rig=${rig}&token=fsa_live_98a7b6" | sudo bash`;
  }

  document.getElementById('telegraf-conf-drawer').innerText = `# FREESHOW ACADEMY OUTBOUND TELEGRAF CONFIG (${os === 'win' ? 'Windows Service' : 'macOS launchd'})
[global_tags]
  org_id = "${org}"
  rig_role = "${rig}"

[agent]
  interval = "5s"
  metric_buffer_limit = 10000

[[outputs.http]]
  url = "https://telemetry.freeshowacademy.com/api/v1/write"
  method = "POST"
  data_format = "influx"
  content_encoding = "gzip"
  [outputs.http.headers]
    Authorization = "Bearer fsa_live_98a7b6c5d4e3f2a1"

[[inputs.http]]
  urls = ["http://localhost:5506"]
  method = "POST"
  body = '{"action": "get_status"}'
  name_override = "freeshow_state"
  data_format = "json_v2"

[[inputs.net]]
[[inputs.nvidia_smi]]
[[inputs.procstat]]
  pattern = "(?i)freeshow|obs64"`;
}

function copyAgentCommand() {
  const cmd = document.getElementById('agent-command-output').innerText;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(cmd);
  } else {
    const temp = document.createElement('textarea');
    temp.value = cmd;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
  }
  showToast('Outbound Telegraf 1-liner copied to clipboard!');
}

function toggleTelegrafPreview() {
  document.getElementById('telegraf-conf-drawer').classList.toggle('hidden');
}

function calculateB2BQuote() {
  const base = parseInt(document.getElementById('b2b-service-select').value, 10);
  const scale = parseInt(document.getElementById('b2b-scale-select').value, 10);
  const sla = document.getElementById('b2b-sla-check').checked ? 99 : 0;
  const total = base + scale + sla;
  document.getElementById('b2b-total-price').innerText = `$${total}`;
}

function switchTab(tab) {
  ['tutorials', 'store', 'certifications', 'observability', 'b2b'].forEach(t => {
    document.getElementById('view-' + t).classList.add('hidden');
    const navBtn = document.getElementById('nav-' + t);
    if (navBtn) {
      navBtn.className = "nav-btn px-3.5 py-2 rounded-lg text-xs font-bold text-booth-muted hover:text-booth-white transition flex items-center space-x-2";
    }
  });

  document.getElementById('view-' + tab).classList.remove('hidden');
  const activeBtn = document.getElementById('nav-' + tab);
  if (activeBtn) {
    activeBtn.className = "nav-btn px-3.5 py-2 rounded-lg text-xs font-bold transition flex items-center space-x-2 bg-booth-elevated text-booth-cyan shadow-sm";
  }
}

function handleRoleSwitch(role) {
  currentRole = role;
  document.getElementById('role-switcher').value = role;
  const dot = document.getElementById('tier-dot');
  const label = document.getElementById('tier-label');
  const upgBtn = document.getElementById('upgrade-btn-label');

  if (role === 'free') {
    dot.className = "w-2 h-2 rounded-full bg-booth-muted";
    label.innerText = "Free Volunteer ($0)";
    upgBtn.innerText = "Pro Pass ($14/mo)";
  } else if (role === 'pro') {
    dot.className = "w-2 h-2 rounded-full bg-booth-cyan";
    label.innerText = "Pro Masterclass Pass";
    upgBtn.innerText = "Pro Active";
  } else {
    dot.className = "w-2 h-2 rounded-full bg-telemetry-ok";
    label.innerText = "Org License (10 Seats)";
    upgBtn.innerText = "Org Active";
  }

  renderTutorials();
  renderStore();
  showToast(`Simulated Tier switched to: ${label.innerText}`);
}

function openPricingModal() { document.getElementById('pricing-modal').classList.remove('hidden'); }
function closePricingModal() { document.getElementById('pricing-modal').classList.add('hidden'); }

function showToast(msg) {
  const box = document.getElementById('toast-box');
  const el = document.createElement('div');
  el.className = "pointer-events-auto px-4 py-3 rounded-xl bg-booth-elevated border border-booth-cyan text-booth-white text-xs font-semibold shadow-2xl flex items-center space-x-2";
  el.innerHTML = `<i class="ph-fill ph-check-circle text-booth-cyan text-base"></i><span>${msg}</span>`;
  box.appendChild(el);
  setTimeout(() => el.remove(), 3400);
}

window.addEventListener('DOMContentLoaded', function() {
  renderTutorials();
  renderStore();
  renderCertifications();
  renderInitialLogs();
  updateAgentCommand();
  calculateB2BQuote();
});


// =====================================================================
// SUPABASE LIVE AUTH, CATALOG HYDRATION & BUNNY.NET SIGNED PLAYBACK
// =====================================================================
let sbClient = null;
let sbAccessToken = null;
let currentProfile = null;
window.__authMode = "signin";

async function initSupabaseAndCatalog() {
  try {
    const cfgRes = await fetch("/api/config");
    const cfg = await cfgRes.json();

    if (cfg.supabaseConfigured && window.supabase) {
      sbClient = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
      const { data: { session } } = await sbClient.auth.getSession();
      if (session) {
        await applyAuthSession(session);
      }
      sbClient.auth.onAuthStateChange(async (_event, session) => {
        if (session) await applyAuthSession(session);
        else clearAuthSession();
      });
    }

    const catRes = await fetch("/api/catalog", {
      headers: sbAccessToken ? { Authorization: `Bearer ${sbAccessToken}` } : {}
    });
    const cat = await catRes.json();
    if (cat.source === "supabase") {
      if (cat.tutorials && cat.tutorials.length) {
        TUTORIALS.length = 0;
        TUTORIALS.push(...cat.tutorials);
      }
      if (cat.resources && cat.resources.length) {
        STORE_PRODUCTS.length = 0;
        STORE_PRODUCTS.push(...cat.resources);
      }
      if (cat.categories && cat.categories.length) {
        const pills = document.getElementById("category-pills");
        if (pills) {
          pills.innerHTML =
            `<button onclick="setTutorialCategory('All')" data-cat="All" class="cat-pill px-3.5 py-1.5 rounded-lg text-xs font-bold bg-booth-cyan text-booth-navy transition">All</button>` +
            cat.categories.map(c =>
              `<button onclick="setTutorialCategory('${c.name.replace(/'/g, "\\'")}')" data-cat="${c.name}" class="cat-pill px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-booth-elevated text-booth-muted hover:text-booth-white border border-slate-700/80 transition">${c.name}</button>`
            ).join("");
        }
      }
      renderTutorials();
      renderStore();
    }
  } catch (e) {
    console.warn("Running in offline/demo mode:", e);
  }
}

async function applyAuthSession(session) {
  sbAccessToken = session.access_token;
  try {
    const res = await fetch("/api/me", {
      headers: { Authorization: `Bearer ${sbAccessToken}` }
    });
    if (res.ok) {
      const { profile } = await res.json();
      currentProfile = profile;
      currentRole = profile.tier || "free";
      document.getElementById("role-switcher").value = currentRole;
      document.getElementById("tier-label").innerText = `${profile.email.split("@")[0]} (${profile.tier})`;
      document.getElementById("tier-dot").className =
        profile.role === "admin" ? "w-2 h-2 rounded-full bg-amber-400" :
        profile.tier === "org" ? "w-2 h-2 rounded-full bg-telemetry-ok" :
        profile.tier === "pro" ? "w-2 h-2 rounded-full bg-booth-cyan" : "w-2 h-2 rounded-full bg-booth-muted";

      if (profile.role === "admin") {
        document.getElementById("admin-nav-link")?.classList.remove("hidden");
        document.getElementById("auth-admin-btn")?.classList.remove("hidden");
      }

      document.getElementById("auth-form")?.classList.add("hidden");
      document.getElementById("auth-signed-in-panel")?.classList.remove("hidden");
      document.getElementById("auth-user-email").innerText = profile.email;
      document.getElementById("auth-user-role-tier").innerText = `${profile.role.toUpperCase()} / ${profile.tier.toUpperCase()}`;

      renderTutorials();
      renderStore();
    }
  } catch {}
}

function clearAuthSession() {
  sbAccessToken = null;
  currentProfile = null;
  document.getElementById("admin-nav-link")?.classList.add("hidden");
  document.getElementById("auth-admin-btn")?.classList.add("hidden");
  document.getElementById("auth-form")?.classList.remove("hidden");
  document.getElementById("auth-signed-in-panel")?.classList.add("hidden");
  document.getElementById("tier-label").innerText = "Sign In";
}

function openAuthModal() { document.getElementById("auth-modal").classList.remove("hidden"); }
function closeAuthModal() { document.getElementById("auth-modal").classList.add("hidden"); }

async function handleAuthSubmit(e) {
  e.preventDefault();
  const statusEl = document.getElementById("auth-status-msg");
  if (!sbClient) {
    statusEl.innerText = "Supabase env vars not set in Coolify yet.";
    return;
  }
  const email = document.getElementById("auth-email").value.trim();
  const password = document.getElementById("auth-password").value;
  statusEl.innerText = "Authenticating...";

  const result = window.__authMode === "signup"
    ? await sbClient.auth.signUp({ email, password })
    : await sbClient.auth.signInWithPassword({ email, password });

  if (result.error) {
    statusEl.innerText = result.error.message;
  } else {
    statusEl.innerText = window.__authMode === "signup"
      ? "Account created! Check email or sign in."
      : "Signed in!";
    if (result.data?.session) {
      await applyAuthSession(result.data.session);
      setTimeout(closeAuthModal, 500);
    }
  }
}

async function handleSignOut() {
  if (sbClient) await sbClient.auth.signOut();
  clearAuthSession();
  closeAuthModal();
  showToast("Signed out.");
}

handleTutorialClick = async function(id) {
  const tut = TUTORIALS.find(t => t.id === id);
  if (!tut) return;

  const isLocked = (tut.tier === "pro" && currentRole === "free") || (tut.tier === "org" && currentRole !== "org" && currentProfile?.role !== "admin");
  if (isLocked) {
    showToast(`Locked (${tut.tier.toUpperCase()}) — Sign in or upgrade tier to watch.`);
    openPricingModal();
    return;
  }

  document.getElementById("player-track-badge").innerText = tut.certCode || "FSA";
  document.getElementById("player-modal-title").innerText = tut.title;
  document.getElementById("player-modal-desc").innerText = tut.desc || "";
  document.getElementById("player-chapters").innerHTML = (tut.chapters || []).map(ch => `
    <div onclick="showToast('Seeking HLS stream to ${String(ch).split(' ')[0]}')" class="p-2.5 rounded-xl bg-booth-elevated hover:bg-slate-700 border border-slate-700 cursor-pointer flex items-center justify-between transition">
      <span class="text-booth-white font-medium">${ch}</span>
      <i class="ph-fill ph-play text-booth-cyan"></i>
    </div>
  `).join("");

  const videoEl = document.getElementById("hls-video-el");
  const iframeEl = document.getElementById("bunny-embed-el");
  videoEl.classList.remove("hidden");
  iframeEl.classList.add("hidden");
  iframeEl.src = "";
  document.getElementById("hls-token-string").innerText = "Minting signed Bunny.net token...";
  document.getElementById("video-modal").classList.remove("hidden");

  try {
    const res = await fetch("/api/stream/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(sbAccessToken ? { Authorization: `Bearer ${sbAccessToken}` } : {})
      },
      body: JSON.stringify({ tutorialId: tut.id })
    });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Access denied");
      closeVideoModal();
      openAuthModal();
      return;
    }
    if (data.mode === "bunny" && data.embedUrl) {
      videoEl.pause();
      videoEl.classList.add("hidden");
      iframeEl.src = data.embedUrl;
      iframeEl.classList.remove("hidden");
      document.getElementById("hls-token-string").innerText = `BUNNY SIGNED: ${data.token}`;
    } else {
      videoEl.src = data.streamUrl;
      document.getElementById("hls-token-string").innerText = data.token || "demo_stream";
    }
  } catch {
    document.getElementById("hls-token-string").innerText = "offline_demo_stream";
  }
};

const _origCloseVideoModal = closeVideoModal;
closeVideoModal = function() {
  _origCloseVideoModal();
  const iframeEl = document.getElementById("bunny-embed-el");
  if (iframeEl) iframeEl.src = "";
};

window.addEventListener("DOMContentLoaded", initSupabaseAndCatalog);
