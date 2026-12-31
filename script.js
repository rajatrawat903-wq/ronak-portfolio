/* =========================================================
   PIXEL SAKURA PORTFOLIO — script.js
   1) SITE CONFIG
   2) LUSH CHERRY BLOSSOM TREE (fixed left background, static)
   3) FALLING PETALS + GLOW SPARKLES
   4) UI (reveal, bars, ratings, nav)
   ========================================================= */

/* =========================================================
   1) LUSH PIXEL CHERRY BLOSSOM TREE
   ========================================================= */
const TW = 92, TH = 118;
const treeEl    = document.getElementById("tree");
const treeCanvas = document.getElementById("treeCanvas");
let tctx = null;
if (treeCanvas) tctx = treeCanvas.getContext("2d");

let blossoms = [];
let pixelMap = [];
let rng = mulberry32(20260401);

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function setPx(x, y, color, isBlossom) {
  x = Math.round(x); y = Math.round(y);
  if (x < 0 || y < 0 || x >= TW || y >= TH) return;
  pixelMap[y * TW + x] = color;
  if (isBlossom) blossoms.push({ x, y });
}

function buildTree(seed) {
  rng = mulberry32(seed);
  blossoms = [];
  pixelMap = new Array(TW * TH).fill(null);

  /* ---- ground silhouette ---- */
  for (let x = 0; x < TW; x++) {
    const gy = TH - 14 + Math.round(Math.sin(x * 0.09) * 2 + Math.cos(x * 0.19) * 1.2);
    for (let y = gy; y < TH; y++) {
      setPx(x, y, y < gy + 2 ? "#2a1d28" : "#140e16");
    }
  }

  /* ---- dark rocks around the base ---- */
  const rocks = [
    [18, TH - 13, 6, 4], [29, TH - 11, 4, 3],
    [63, TH - 12, 7, 5], [76, TH - 14, 5, 4],
    [48, TH - 10, 5, 3], [10, TH - 15, 4, 3],
  ];
  const rockShades = ["#3b2c3b", "#4a384b", "#2c212e", "#554157"];
  rocks.forEach(([cx, cy, rx, ry]) => {
    for (let y = cy - ry; y <= cy + ry; y++) {
      for (let x = cx - rx; x <= cx + rx; x++) {
        const dx = (x - cx) / rx, dy = (y - cy) / ry;
        if (dx * dx + dy * dy > 1 + (rng() - 0.5) * 0.35) continue;
        const shade = y < cy - ry * 0.3 ? rockShades[3] : rockShades[(rng() * 3) | 0];
        setPx(x, y, shade);
      }
    }
  });

  /* ---- trunk & spreading branches ---- */
  const trunk = [];
  function branch(x, y, angle, len, thick, depth) {
    let cx = x, cy = y, a = angle;
    const steps = Math.ceil(len);
    for (let i = 0; i < steps; i++) {
      a += (rng() - 0.5) * 0.1;
      cx += Math.cos(a);
      cy += Math.sin(a);
      for (let t = -thick; t <= thick; t++) {
        const px = Math.round(cx - Math.sin(a) * t);
        const py = Math.round(cy + Math.cos(a) * t);
        trunk.push({ x: px, y: py, d: depth });
      }
      if (depth < 3 && i > steps * 0.3 && rng() < 0.09 && thick > 0) {
        const dir = rng() < 0.5 ? -1 : 1;
        branch(cx, cy, a + dir * (0.4 + rng() * 0.5), len * 0.68, thick - 1, depth + 1);
      }
    }
  }
  branch(TW / 2, TH - 14, -Math.PI / 2, 36, 5, 0);

  const bark = ["#1a0f13", "#241419", "#311c22"];
  trunk.forEach(p => {
    if (p.x > 1 && p.x < TW - 2 && p.y > 1 && p.y < TH - 1)
      setPx(p.x, p.y, bark[Math.min(p.d, 2)]);
  });

  /* ---- dense lush blossom crown ---- */
  const cx = TW / 2, cy = 38, rx = 39, ry = 27;
  const pinks = ["#ff6fb3", "#ff8fc7", "#ffb7da", "#ffd6ea", "#e0559a", "#fff0f6"];

  for (let y = Math.max(1, cy - ry - 4); y <= cy + ry + 4; y++) {
    for (let x = Math.max(1, cx - rx - 4); x <= cx + rx + 4; x++) {
      const dx = (x - cx) / rx, dy = (y - cy) / ry;
      const dist = dx * dx + dy * dy;
      const ragged = (rng() - 0.5) * 0.36;
      if (dist + ragged > 1.02) continue;

      // fuller in the middle, airy at edges
      const density = 0.96 - dist * 0.42;
      if (rng() > density) continue;

      // brighter highlights toward the top
      let color;
      const roll = rng();
      if (y < cy - 8 && roll > 0.82) color = "#fff0f6";
      else if (roll > 0.7) color = pinks[(rng() * 2 + 2) | 0];
      else color = pinks[(rng() * 5) | 0];

      // keep some dark branch pixels peeking through
      const existing = pixelMap[y * TW + x];
      if (existing && existing.startsWith("#2") || existing && existing.startsWith("#1") || existing && existing.startsWith("#3")) {
        if (rng() < 0.45) continue;
      }
      setPx(x, y, color, true);
    }
  }

  /* ---- extra organic lobes around the crown ---- */
  const lobes = [
    [cx - 26, cy - 6, 11], [cx + 26, cy - 8, 12],
    [cx - 14, cy - 18, 10], [cx + 12, cy - 17, 11],
    [cx - 32, cy + 8, 8], [cx + 32, cy + 6, 9],
    [cx, cy - 22, 9],
  ];
  lobes.forEach(([lx, ly, r]) => {
    for (let y = Math.floor(ly - r); y <= ly + r; y++) {
      for (let x = Math.floor(lx - r); x <= lx + r; x++) {
        const d = Math.hypot(x - lx, y - ly);
        if (d > r + (rng() - 0.5) * 3) continue;
        if (rng() < 0.18 + (d / r) * 0.35) continue;
        const c = rng() < 0.18 ? "#fff0f6" : pinks[(rng() * 6) | 0];
        if (!pixelMap[y * TW + x] || rng() < 0.4) setPx(x, y, c, true);
      }
    }
  });

  /* ---- white glowing specks in & around the canopy ---- */
  for (let i = 0; i < 70; i++) {
    const gx = Math.round(cx + (rng() - 0.5) * rx * 2.1);
    const gy = Math.round(cy + (rng() - 0.5) * ry * 2.0);
    if (gx > 1 && gx < TW - 2 && gy > 1 && gy < TH - 2) {
      setPx(gx, gy, rng() < 0.5 ? "#ffffff" : "#ffe4f1");
    }
  }

  /* ---- fallen pink petals on the ground ---- */
  for (let i = 0; i < 55; i++) {
    const gx = Math.round(4 + rng() * (TW - 8));
    const gy = Math.round(TH - 14 + rng() * 11);
    if (gy > TH - 2) continue;
    if (rng() < 0.55) setPx(gx, gy, pinks[(rng() * 6) | 0]);
  }

  paintFromState();
}

function paintFromState() {
  if (!tctx) return;
  tctx.clearRect(0, 0, TW, TH);
  for (let y = 0; y < TH; y++) {
    for (let x = 0; x < TW; x++) {
      const c = pixelMap[y * TW + x];
      if (c) { tctx.fillStyle = c; tctx.fillRect(x, y, 1, 1); }
    }
  }
}

function rebuildTree(seed) {
  if (!treeCanvas) return;
  treeCanvas.width = TW;
  treeCanvas.height = TH;
  pixelMap = new Array(TW * TH).fill(null);
  buildTree(seed);
}

/* =========================================================
   3) FALLING PETALS + GLOW SPARKLES
   ========================================================= */
const petalCanvas = document.getElementById("petals");
let pctx = null;
if (petalCanvas) pctx = petalCanvas.getContext("2d");
let petals = [], sparks = [], DPR = 1;

const PETAL_COLORS = ["#ff8fc7", "#ffb7da", "#ffd6ea", "#e0559a", "#ffffff"];
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resizePetals() {
  if (!petalCanvas) return;
  DPR = Math.min(window.devicePixelRatio || 1, 2);
  petalCanvas.width = Math.floor(window.innerWidth * DPR);
  petalCanvas.height = Math.floor(window.innerHeight * DPR);
}

function spawnPetal(x, y) {
  if (petals.length > 160) return;
  petals.push({
    x, y,
    vx: (Math.random() - 0.5) * 0.35,
    vy: 0.35 + Math.random() * 0.55,
    size: Math.random() < 0.45 ? 3 : 5,
    sway: 0.6 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    color: PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0],
  });
}

function spawnFromTree() {
  if (!blossoms.length || !treeCanvas) return;
  const r = treeCanvas.getBoundingClientRect();
  const b = blossoms[(Math.random() * blossoms.length) | 0];
  const x = r.left + ((b.x + 0.5) / TW) * r.width;
  const y = r.top + ((b.y + 0.5) / TH) * r.height;
  spawnPetal(x, y);
}

function initSparks() {
  sparks = [];
  for (let i = 0; i < 30; i++) {
    sparks.push({
      x: Math.random() * Math.min(window.innerWidth * 0.45, 480),
      y: 60 + Math.random() * Math.max(window.innerHeight * 0.65, 300),
      size: 2 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.01 + Math.random() * 0.02,
    });
  }
}

let spawnAcc = 0, lastT = 0;

function tick(t) {
  if (!pctx) return;
  const dt = Math.min((t - lastT) / 16.7 || 1, 3);
  lastT = t;

  if (!reduced) {
    spawnAcc += 0.42 * dt;
    while (spawnAcc >= 1) { spawnAcc -= 1; spawnFromTree(); }
  }

  pctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  pctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  // twinkling glow specks near the tree
  for (const s of sparks) {
    s.phase += s.speed * dt;
    const alpha = 0.25 + 0.6 * (0.5 + 0.5 * Math.sin(s.phase));
    pctx.globalAlpha = alpha;
    pctx.fillStyle = "#ffffff";
    pctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
  }
  pctx.globalAlpha = 1;

  // falling petals
  for (let i = petals.length - 1; i >= 0; i--) {
    const p = petals[i];
    p.phase += 0.035 * dt;
    p.x += (p.vx + Math.sin(p.phase) * p.sway) * dt;
    p.y += p.vy * dt;
    p.vy = Math.min(p.vy + 0.006 * dt, 1.5);

    if (p.y > window.innerHeight + 20 || p.x < -30 || p.x > window.innerWidth + 30) {
      petals.splice(i, 1); continue;
    }
    pctx.fillStyle = p.color;
    pctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    pctx.fillStyle = "rgba(255,255,255,.55)";
    pctx.fillRect(Math.round(p.x), Math.round(p.y), Math.max(2, p.size / 2), 2);
  }
  requestAnimationFrame(tick);
}

/* =========================================================
   4) UI
   ========================================================= */
window.initReveal = function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in");
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el, i) => {
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    io.observe(el);
  });
};

function initBars() {
  const bars = document.querySelectorAll(".bar");
  if (!bars.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const level = en.target.dataset.level || 0;
      const track = en.target.querySelector("i");
      if (track) track.style.width = level + "%";
      io.unobserve(en.target);
    });
  }, { threshold: 0.4 });
  bars.forEach(b => io.observe(b));
}

function initRatings() {
  document.querySelectorAll(".rating").forEach(el => {
    const n = parseInt(el.dataset.rate || "0", 10);
    for (let i = 1; i <= 10; i++) {
      const seg = document.createElement("i");
      if (i <= n) seg.className = "on";
      el.appendChild(seg);
    }
  });
}

function initNav() {
  const links = [...document.querySelectorAll(".nav__links a")];
  if (!links.length) return;
  const current = window.location.pathname.split("/").pop() || "index.html";
  links.forEach(a => {
    const href = a.getAttribute("href");
    if (href === current) a.classList.add("active");
  });
}

/* =========================================================
   BOOT
   ========================================================= */
function boot() {
  if (treeEl) rebuildTree(20260401);

  if (petalCanvas) {
    resizePetals();
    initSparks();
    for (let i = 0; i < 26; i++) spawnPetal(Math.random() * window.innerWidth, Math.random() * window.innerHeight);
    lastT = performance.now();
    requestAnimationFrame(tick);
  }

  window.addEventListener("resize", () => {
    if (petalCanvas) { resizePetals(); initSparks(); }
  });

  initReveal();
  initBars();
  initRatings();
  initNav();
}

document.addEventListener("DOMContentLoaded", boot);
