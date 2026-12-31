/* =========================================================
   PIXEL SAKURA — CENTRAL DATA + LOCAL STORAGE
   Every section's content lives here. Edit in library.html
   and it updates across the whole site automatically.
   ========================================================= */

const DATA_KEY = "sakura-portfolio-data-v1";

/* ---- OWNER ACCESS (change your passcode here) ---- */
const OWNER = {
  passcode: "ronak2026",   // <-- your private passcode
  key: "sakura-portfolio-owner",
};

window.isOwner = function () {
  try { return localStorage.getItem(OWNER.key) === "1"; } catch (e) { return false; }
};
window.unlockOwner = function (pass) {
  const value = pass !== undefined ? pass : prompt("Owner passcode:");
  if (value === null || String(value).trim() !== OWNER.passcode) return false;
  try { localStorage.setItem(OWNER.key, "1"); } catch (e) {}
  document.body.classList.add("owner");
  return true;
};
window.lockOwner = function () {
  try { localStorage.removeItem(OWNER.key); } catch (e) {}
  document.body.classList.remove("owner");
};
if (window.isOwner()) document.body.classList.add("owner");

const DEFAULT_DATA = {
  profile: {
    name: "Ronak (james)",
    role: "UI/UX MAKER, EDITOR",
    email: "your@email.com",
    about1: "Hey! I'm Ronak (james) — a designer who believes interfaces should feel like arcades, not spreadsheets. I design products that are loud, readable and a little bit fun.",
    about2: "I grew up on Saturday-morning cartoons, JRPGs and MS Paint, and honestly? That's still my whole design language. Big color, chunky shapes, zero boring gray.",
    animeWhy: "Great anime is just great UX: clear hierarchy, strong color coding, and pacing that respects your time. I steal composition ideas from it constantly.",
    gamesNote: "a good HUD disappears. Games taught me more about hierarchy than any tutorial.",
  },

  stats: [
    { value: "4+",   label: "YEARS DESIGNING",   color: "pink" },
    { value: "30+",  label: "PROJECTS SHIPPED",  color: "cyan" },
    { value: "1.2K", label: "ANIME EPISODES",    color: "yellow" },
    { value: "2K+",  label: "HOURS GAMING",      color: "violet" },
  ],

  skills: [
    { name: "FIGMA",            level: 95 },
    { name: "PHOTOSHOP",        level: 90 },
    { name: "ILLUSTRATOR",      level: 85 },
    { name: "AFTER EFFECTS",    level: 78 },
    { name: "FRAMER / WEBFLOW", level: 70 },
    { name: "BLENDER (3D)",     level: 55 },
    { name: "HTML / CSS / JS",  level: 65 },
  ],

  chips: [
    { label: "UI DESIGN",        color: "pink" },
    { label: "UX RESEARCH",      color: "cyan" },
    { label: "DESIGN SYSTEMS",   color: "yellow" },
    { label: "BRAND IDENTITY",   color: "violet" },
    { label: "POSTERS",          color: "pink" },
    { label: "ILLUSTRATION",     color: "cyan" },
    { label: "MOTION GRAPHICS",  color: "yellow" },
    { label: "GAME UI",          color: "violet" },
    { label: "PIXEL ART",        color: "pink" },
    { label: "PROTOTYPING",      color: "cyan" },
  ],

  workflow: [
    "Scribble ugly ideas fast",
    "Research + user flows",
    "Wireframe → hi-fi in Figma",
    "Prototype, test, iterate",
    "Ship it. Water the sakura.",
  ],

  projects: [
    { title: "NEON MART",      tag: "UI/UX · MOBILE",  desc: "Rebuilt a grocery app checkout. Drop-off down 38%, dopamine up 100%.", color: "a" },
    { title: "STUDIO KITSUNE", tag: "BRAND · IDENTITY", desc: "Full identity for an indie game studio: logo, palette, merch, key art.", color: "b" },
    { title: "PIXEL RAID",     tag: "GAME UI",         desc: "HUD + inventory system for a roguelike. 100% hand-placed pixels.", color: "c" },
    { title: "SAKURA FM",      tag: "WEB · LANDING",   desc: "Lo-fi music player site with an animated cherry blossom canvas.", color: "d" },
  ],

  anime: [
    { title: "Frieren: Beyond Journey's End", type: "anime", status: "watched",  rating: 10, year: 2023, genre: "Fantasy / Drama", notes: "Quiet, gorgeous, quietly devastating." },
    { title: "Cowboy Bebop",                  type: "anime", status: "watched",  rating: 10, year: 1998, genre: "Sci-Fi / Noir", notes: "The gold standard of style and melancholy." },
    { title: "Attack on Titan",               type: "anime", status: "watched",  rating: 9,  year: 2013, genre: "Action / Dark Fantasy", notes: "Survival horror into geopolitical epic." },
    { title: "Death Note",                    type: "anime", status: "watched",  rating: 9,  year: 2006, genre: "Thriller / Psychological", notes: "Two geniuses, one notebook." },
    { title: "Jujutsu Kaisen",                type: "anime", status: "watched",  rating: 8,  year: 2020, genre: "Action / Supernatural", notes: "Fluid fights, sharp writing." },
    { title: "Haikyuu!!",                     type: "anime", status: "watched",  rating: 9,  year: 2014, genre: "Sports / Drama", notes: "Pure emotional momentum." },
    { title: "Mob Psycho 100",                type: "anime", status: "watched",  rating: 9,  year: 2016, genre: "Action / Comedy", notes: "Incredible animation and genuine heart." },
    { title: "Chainsaw Man",                  type: "anime", status: "watching", rating: 8,  year: 2022, genre: "Action / Horror", notes: "Chaotic, gory, weirdly tender." },
    { title: "One Piece",                     type: "anime", status: "watching", rating: 9,  year: 1999, genre: "Adventure / Shonen", notes: "Worldbuilding on another level." },
    { title: "Frieren Season 2",              type: "anime", status: "plan",     rating: 0,  year: 0,    genre: "Fantasy", notes: "Waiting patiently." },
    { title: "Berserk (1997)",                type: "anime", status: "watched",  rating: 10, year: 1997, genre: "Dark Fantasy", notes: "Bleak, beautiful, unforgettable." },
    { title: "Vagabond",                      type: "manga", status: "watched",  rating: 10, year: 0,    genre: "Historical / Seinen", notes: "The life of Miyamoto Musashi. Essential reading." },
    { title: "Monster",                       type: "anime", status: "watched",  rating: 9,  year: 2004, genre: "Thriller / Mystery", notes: "Slow-burn masterpiece across Europe." },
    { title: "Spirited Away",                 type: "movie", status: "watched",  rating: 10, year: 2001, genre: "Fantasy / Ghibli", notes: "The definitive Ghibli film." },
    { title: "Your Name.",                    type: "movie", status: "watched",  rating: 9,  year: 2016, genre: "Romance / Fantasy", notes: "Stunning visuals, emotional core." },
    { title: "A Silent Voice",                type: "movie", status: "watched",  rating: 9,  year: 2016, genre: "Drama", notes: "Kyoto Animation at its most delicate." },
  ],

  games: [
    { title: "Elden Ring",        status: "completed", rating: 10, platform: "Multi",   hours: 312, genre: "Soulslike / Open World", notes: "Died 1,400 times and would do it again." },
    { title: "Minecraft",         status: "playing",   rating: 10, platform: "Multi",   hours: 9999, genre: "Sandbox", notes: "Since 2012. Builder main." },
    { title: "Valorant",          status: "playing",   rating: 8,  platform: "PC",      hours: 800, genre: "Tactical FPS", notes: "Ascendant · controller main." },
    { title: "Hollow Knight",     status: "completed", rating: 10, platform: "Multi",   hours: 120, genre: "Metroidvania", notes: "100%. Path of Pain survivor." },
    { title: "Celeste",           status: "completed", rating: 10, platform: "Multi",   hours: 40,  genre: "Platformer", notes: "B-Sides cleared · 87 deaths." },
    { title: "Slay the Spire",    status: "completed", rating: 9,  platform: "Multi",   hours: 300, genre: "Roguelike / Deckbuilder", notes: "A20 on all 4 characters." },
    { title: "NieR: Automata",    status: "completed", rating: 10, platform: "Multi",   hours: 60,  genre: "Action RPG", notes: "Multiple endings that recontextualize everything." },
    { title: "Breath of the Wild",status: "completed", rating: 10, platform: "Switch",  hours: 150, genre: "Open World", notes: "Redefined open-world freedom." },
    { title: "Hades",             status: "completed", rating: 10, platform: "Multi",   hours: 100, genre: "Roguelike", notes: "Every death advances the story." },
    { title: "Disco Elysium",     status: "completed", rating: 10, platform: "Multi",   hours: 30,  genre: "CRPG / Narrative", notes: "Writing so good it hurts." },
    { title: "Outer Wilds",       status: "completed", rating: 10, platform: "Multi",   hours: 20,  genre: "Exploration / Mystery", notes: "Go in blind. Do not look anything up." },
    { title: "Stardew Valley",    status: "playing",   rating: 9,  platform: "Multi",   hours: 200, genre: "Farming Sim", notes: "Digital comfort food." },
    { title: "Balatro",           status: "playing",   rating: 9,  platform: "Multi",   hours: 60,  genre: "Roguelike / Poker", notes: "One more ante turns into 3 a.m." },
    { title: "Silksong",          status: "plan",      rating: 0,  platform: "TBD",    hours: 0,   genre: "Metroidvania", notes: "Still waiting. Wishlisted forever." },
  ],

  culture: [
    { group: "music", text: "Lo-fi beats while I pixel" },
    { group: "music", text: "City pop — sunset drives" },
    { group: "music", text: "Game OSTs (NieR, Celeste)" },
    { group: "music", text: "Indie rock, loud guitar" },
    { group: "film",  text: "Spirited Away" },
    { group: "film",  text: "Spider-Verse (visual bible)" },
    { group: "film",  text: "Blade Runner 2049" },
    { group: "film",  text: "Whiplash" },
    { group: "book",  text: "The Design of Everyday Things" },
    { group: "book",  text: "Steal Like an Artist" },
    { group: "book",  text: "Übermind — typography" },
    { group: "book",  text: "Art of Pixel Art" },
  ],

  hobbies: [
    { emoji: "🍳", title: "COOKING",      desc: "Perfecting ramen from scratch. Broth: 12 hours, patience: 0." },
    { emoji: "♟", title: "CHESS",        desc: "1650 rapid. My opening is 'panic in the center'." },
    { emoji: "🏸", title: "BADMINTON",    desc: "Weekly doubles. Faster reflexes than my Figma hotkeys." },
    { emoji: "📷", title: "PHOTOGRAPHY",  desc: "Night streets, neon signs, and way too many sakura shots." },
    { emoji: "🔭", title: "STARGAZING",   desc: "Clear skies + a telescope = my favourite rendering engine." },
    { emoji: "🌱", title: "PLANTS",       desc: "Real plants stay alive too. The pixel one just looks cooler." },
  ],

  socials: [
    { label: "INSTAGRAM", url: "#", color: "pink" },
    { label: "GITHUB",    url: "#", color: "cyan" },
  ],
};

/* ---------- schema drives the editor forms ---------- */
const SCHEMA = {
  anime: {
    label: "ANIME / MANGA / MOVIES",
    icon: "🎬",
    statusKey: "status",
    statuses: ["watching", "watched", "plan"],
    fields: [
      { key: "title",  label: "TITLE",  type: "text" },
      { key: "type",   label: "TYPE",   type: "select", options: ["anime", "manga", "movie"] },
      { key: "status", label: "STATUS", type: "select", options: ["watching", "watched", "plan"] },
      { key: "rating", label: "RATING (0-10)", type: "number", min: 0, max: 10 },
      { key: "year",   label: "YEAR",   type: "text" },
      { key: "genre",  label: "GENRE",  type: "text" },
      { key: "notes",  label: "NOTES",  type: "textarea" },
    ],
  },
  games: {
    label: "GAMES",
    icon: "🎮",
    statusKey: "status",
    statuses: ["playing", "completed", "plan"],
    fields: [
      { key: "title",    label: "TITLE",  type: "text" },
      { key: "status",   label: "STATUS", type: "select", options: ["playing", "completed", "plan"] },
      { key: "rating",   label: "RATING (0-10)", type: "number", min: 0, max: 10 },
      { key: "platform", label: "PLATFORM", type: "text" },
      { key: "hours",    label: "HOURS",  type: "number" },
      { key: "genre",    label: "GENRE",  type: "text" },
      { key: "notes",    label: "NOTES",  type: "textarea" },
    ],
  },
  culture: {
    label: "CULTURE & MEDIA",
    icon: "🎵",
    fields: [
      { key: "group", label: "CATEGORY", type: "select", options: ["music", "film", "book"] },
      { key: "text",  label: "TITLE",    type: "text" },
    ],
  },
  hobbies: {
    label: "HOBBIES",
    icon: "🌱",
    fields: [
      { key: "emoji", label: "EMOJI", type: "text" },
      { key: "title", label: "TITLE", type: "text" },
      { key: "desc",  label: "DESCRIPTION", type: "textarea" },
    ],
  },
  projects: {
    label: "PROJECTS / WORK",
    icon: "💼",
    fields: [
      { key: "title", label: "TITLE", type: "text" },
      { key: "tag",   label: "TAG",   type: "text" },
      { key: "desc",  label: "DESCRIPTION", type: "textarea" },
      { key: "color", label: "THUMB COLOR", type: "select", options: ["a", "b", "c", "d"] },
    ],
  },
  skills: {
    label: "SKILLS",
    icon: "🛠",
    fields: [
      { key: "name",  label: "TOOL / SKILL", type: "text" },
      { key: "level", label: "LEVEL (0-100)", type: "number", min: 0, max: 100 },
    ],
  },
  stats: {
    label: "STATS",
    icon: "📊",
    fields: [
      { key: "value", label: "VALUE", type: "text" },
      { key: "label", label: "LABEL", type: "text" },
      { key: "color", label: "COLOR", type: "select", options: ["pink", "cyan", "yellow", "violet"] },
    ],
  },
  chips: {
    label: "SERVICES / TAGS",
    icon: "🏷",
    fields: [
      { key: "label", label: "LABEL", type: "text" },
      { key: "color", label: "COLOR", type: "select", options: ["pink", "cyan", "yellow", "violet"] },
    ],
  },
  workflow: {
    label: "WORKFLOW STEPS",
    icon: "📋",
    simple: true,
    fields: [{ key: "text", label: "STEP", type: "text" }],
  },
  socials: {
    label: "SOCIAL LINKS",
    icon: "🔗",
    fields: [
      { key: "label", label: "PLATFORM", type: "text" },
      { key: "url",   label: "URL",      type: "text" },
      { key: "color", label: "COLOR",    type: "select", options: ["pink", "cyan", "yellow", "violet"] },
    ],
  },
};

/* ---------- storage helpers ---------- */
const Store = {
  load() {
    try {
      const raw = localStorage.getItem(DATA_KEY);
      if (!raw) return deepClone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      return mergeDefaults(parsed, DEFAULT_DATA);
    } catch (e) {
      return deepClone(DEFAULT_DATA);
    }
  },
  save(data) {
    try { localStorage.setItem(DATA_KEY, JSON.stringify(data)); return true; }
    catch (e) { return false; }
  },
  reset() {
    const fresh = deepClone(DEFAULT_DATA);
    this.save(fresh);
    return fresh;
  },
};

function deepClone(obj) { return JSON.parse(JSON.stringify(obj)); }

function mergeDefaults(saved, defaults) {
  const out = deepClone(defaults);
  Object.keys(defaults).forEach(k => {
    if (saved[k] !== undefined) out[k] = saved[k];
  });
  return out;
}

/* ---------- shared render helpers ---------- */
function esc(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function stars(n) {
  const v = Math.max(0, Math.min(10, Number(n) || 0));
  return "★".repeat(v) + "☆".repeat(10 - v);
}
