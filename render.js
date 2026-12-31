/* =========================================================
   PIXEL SAKURA — PAGE RENDERER
   Reads Store data and fills every page. Edit in library.html
   → changes appear everywhere automatically.
   ========================================================= */

function renderAllPages(data) {
  const p = data.profile;

  /* name / email / role everywhere */
  document.querySelectorAll("[data-name]").forEach(el => (el.textContent = p.name));
  const mail = document.querySelector("[data-email]");
  if (mail) { mail.textContent = p.email; mail.href = "mailto:" + p.email; }
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
  const heading = document.querySelector(".sec-title, .mgr__title, .library-hero h1");
  const sectionName = heading ? heading.textContent.replace(/\s+/g, " ").trim() : "PORTFOLIO";
  document.title = `${sectionName} // ${p.name}`;

  /* ABOUT */
  const aboutBody = document.getElementById("about-body");
  if (aboutBody) {
    aboutBody.innerHTML = `
      <p>${esc(p.about1).replace(esc(p.name), `<b>${esc(p.name)}</b>`)}</p>
      <p>${esc(p.about2)}</p>
      <p class="about-sign">— <span>${esc(p.name)}</span> <span class="hl-yellow">(◕‿◕✿)</span></p>
    `;
  }
  setHTML("about-stats", data.stats.map(s => `
    <div class="stat"><span class="stat__num hl-${s.color || "pink"}">${esc(s.value)}</span><span class="stat__label">${esc(s.label)}</span></div>
  `).join(""));

  /* TOOLKIT */
  setHTML("toolkit-bars", data.skills.map(s => `
    <div class="bar" data-level="${Number(s.level) || 0}">
      <div class="bar__head"><span>${esc(s.name)}</span><span>${Number(s.level) || 0}</span></div>
      <div class="bar__track"><i></i></div>
    </div>
  `).join(""));
  setHTML("toolkit-chips", data.chips.map(c => `<span class="chip chip--${c.color || "pink"}">${esc(c.label)}</span>`).join(""));
  setHTML("toolkit-steps", data.workflow.map((w, i) => {
    const text = typeof w === "string" ? w : w.text;
    return `<li><b>${i + 1}.</b> ${esc(text)}</li>`;
  }).join(""));

  /* WORK */
  setHTML("work-grid", data.projects.map(pr => `
    <article class="work-card reveal">
      <div class="thumb thumb--${pr.color || "a"}"><span>${{ a: "◍", b: "✦", c: "♥", d: "◆" }[pr.color] || "◍"}</span></div>
      <div class="work-card__body">
        <span class="work-tag">${esc(pr.tag)}</span>
        <h3>${esc(pr.title)}</h3>
        <p>${esc(pr.desc)}</p>
        <a class="link" href="contact.html">VIEW CASE →</a>
      </div>
    </article>
  `).join(""));

  /* ANIME PAGE */
  const watched = data.anime.filter(a => a.status === "watched").sort((a, b) => (b.rating || 0) - (a.rating || 0));
  const watching = data.anime.filter(a => a.status === "watching");
  const manga = data.anime.filter(a => a.type === "manga" || a.type === "movie");

  setHTML("anime-watched", watched.length ? watched.map(a => `
    <li><span class="list__name">${esc(a.title)}</span><span class="rating" data-rate="${Number(a.rating) || 0}"></span></li>
  `).join("") : `<li class="muted">Nothing here yet — add some in LIBRARY!</li>`);

  setHTML("anime-watching", watching.length ? watching.map(a => `
    <div class="watch"><span class="dot"></span> ${esc(a.title)} ${a.notes ? "— " + esc(a.notes) : ""}</div>
  `).join("") : `<p class="muted">Not watching anything right now.</p>`);

  setHTML("anime-manga", manga.length ? manga.map(a => `<span class="chip chip--pink">${esc(a.title)}</span>`).join("") : `<span class="muted">No entries.</span>`);
  setHTML("anime-why", esc(p.animeWhy));

  /* GAMES PAGE */
  const iconMap = ["⚔", "🍄", "🎯", "🦢", "🌸", "🃏", "✨", "🗡", "🎮", "🚀"];
  const gClass = ["g1", "g2", "g3", "g4", "g5", "g6"];
  setHTML("games-grid", data.games.map((g, i) => `
    <div class="game reveal">
      <div class="game__icon ${gClass[i % gClass.length]}">${iconMap[i % iconMap.length]}</div>
      <h3>${esc(g.title)}</h3>
      <p>${g.hours ? esc(g.hours) + " hrs" : ""}${g.hours && g.notes ? " · " : ""}${esc(g.status || "")}</p>
    </div>
  `).join(""));
  setHTML("games-note", `<span class="hl-yellow">${esc(p.gamesNote)}</span>`);

  /* CULTURE PAGE */
  setList("culture-music", data.culture.filter(c => c.group === "music"));
  setList("culture-film",  data.culture.filter(c => c.group === "film"));
  setList("culture-book",  data.culture.filter(c => c.group === "book"));

  /* HOBBIES */
  setHTML("hobbies-grid", data.hobbies.map(h => `
    <div class="hobby reveal">
      <span class="hobby__emoji">${esc(h.emoji)}</span>
      <h3>${esc(h.title)}</h3>
      <p>${esc(h.desc)}</p>
    </div>
  `).join(""));

  /* CONTACT */
  setHTML("contact-socials", data.socials.map(s => `
    <a class="chip chip--${s.color || "pink"}" href="${esc(s.url || "#")}" target="_blank" rel="noopener">${esc(s.label)}</a>
  `).join(""));

  /* re-run ratings + reveal after DOM updates */
  if (window.initRatings) window.initRatings();
  if (window.initReveal) window.initReveal();
  if (window.initBars) window.initBars();
}

function setHTML(id, html) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = html;
}
function setList(id, items) {
  setHTML(id, items.length
    ? `<ul class="list list--plain">${items.map(c => `<li>${esc(c.text)}</li>`).join("")}</ul>`
    : `<p class="muted">No entries yet.</p>`);
}

document.addEventListener("DOMContentLoaded", () => {
  renderAllPages(Store.load());
});
