/* =========================================================
   PIXEL SAKURA — PERSONAL LIBRARY / CONTENT MANAGER
   Add, edit, delete, search & filter every section's data.
   ========================================================= */

(function () {
  const catList = document.getElementById("catList");
  const catTitle = document.getElementById("catTitle");
  const catCount = document.getElementById("catCount");
  const statusFilters = document.getElementById("statusFilters");
  const searchWrap = document.getElementById("searchWrap");
  const searchInput = document.getElementById("mgrSearch");
  const editorPanel = document.getElementById("editorPanel");
  const editorTitle = document.getElementById("editorTitle");
  const entryForm = document.getElementById("entryForm");
  const entryList = document.getElementById("entryList");
  const btnAdd = document.getElementById("btnAdd");

  if (!catList || !entryList) return;

  let data = Store.load();
  let cat = "anime";
  let query = "";
  let statusFilter = "all";
  let editingIndex = null;

  const PROFILE_FIELDS = [
    { key: "name",     label: "YOUR NAME / HANDLE", type: "text" },
    { key: "role",     label: "ROLE / TAGLINE", type: "text" },
    { key: "email",    label: "EMAIL", type: "text" },
    { key: "about1",   label: "ABOUT — PARAGRAPH 1", type: "textarea" },
    { key: "about2",   label: "ABOUT — PARAGRAPH 2", type: "textarea" },
    { key: "animeWhy", label: "WHY I LOVE ANIME", type: "textarea" },
    { key: "gamesNote",label: "GAMES HOT TAKE", type: "textarea" },
  ];

  function cap(s) { return String(s || "").toUpperCase(); }
  function itemTitle(item, key) {
    if (item.title != null) return item.title;
    if (item.text != null) return item.text;
    if (item.label != null) return item.label;
    if (item.name != null) return item.name;
    if (item.value != null) return `${item.value} — ${item.label || ""}`;
    return `(untitled ${key})`;
  }

  /* ---------- sidebar ---------- */
  function renderSidebar() {
    const categories = [{ key: "profile", label: "PROFILE", icon: "👤" }]
      .concat(Object.entries(SCHEMA).map(([key, s]) => ({ key, label: s.label, icon: s.icon })));

    catList.innerHTML = `<h3 class="mgr__sideTitle">SECTIONS</h3>` + categories.map(c => `
      <button class="cat-btn ${c.key === cat ? "active" : ""}" data-cat="${c.key}">
        <span>${c.icon}</span> ${c.label}
      </button>
    `).join("");

    catList.querySelectorAll(".cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        cat = btn.dataset.cat;
        query = "";
        statusFilter = "all";
        editingIndex = null;
        searchInput.value = "";
        closeEditor();
        renderSidebar();
        renderMain();
      });
    });
  }

  /* ---------- main view ---------- */
  function renderMain() {
    const isProfile = cat === "profile";
    const schema = SCHEMA[cat];
    const items = isProfile ? null : data[cat] || [];

    catTitle.textContent = isProfile ? "PROFILE & BIO" : schema.label;
    btnAdd.hidden = isProfile;
    searchWrap.hidden = isProfile;

    // status filters for anime / games
    if (schema && schema.statuses && schema.statusKey) {
      statusFilters.hidden = false;
      const chips = ["all"].concat(schema.statuses);
      statusFilters.innerHTML = chips.map(s => `
        <button class="filter-chip ${s === statusFilter ? "active" : ""}" data-status="${s}">${cap(s)}</button>
      `).join("");
      statusFilters.querySelectorAll(".filter-chip").forEach(b => {
        b.addEventListener("click", () => {
          statusFilter = b.dataset.status;
          renderMain();
        });
      });
    } else {
      statusFilters.hidden = true;
      statusFilters.innerHTML = "";
    }

    if (isProfile) {
      catCount.textContent = "Shown on every page";
      renderEditor(PROFILE_FIELDS, data.profile, null, true);
      renderProfileSummary();
      return;
    }

    catCount.textContent = `${items.length} entr${items.length !== 1 ? "ies" : "y"}`;

    const q = query.toLowerCase();
    const filtered = items.map((it, idx) => ({ it, idx })).filter(({ it }) => {
      const hay = Object.values(it).join(" ").toLowerCase();
      const matchesQuery = !q || hay.includes(q);
      const st = it[schema.statusKey];
      const matchesStatus = statusFilter === "all" || st === statusFilter;
      return matchesQuery && matchesStatus;
    });

    if (!filtered.length) {
      entryList.innerHTML = `<div class="mgr__empty">No matching entries. Click <b>+ ADD NEW</b> to create one.</div>`;
    } else {
      entryList.innerHTML = filtered.map(({ it, idx }) => renderCard(it, idx, schema)).join("");
      entryList.querySelectorAll("[data-edit]").forEach(b => {
        b.addEventListener("click", () => {
          editingIndex = Number(b.dataset.edit);
          renderEditor(schema.fields, items[editingIndex], editingIndex, false);
          editorPanel.scrollIntoView({ behavior: "smooth", block: "center" });
        });
      });
      entryList.querySelectorAll("[data-del]").forEach(b => {
        b.addEventListener("click", () => {
          const i = Number(b.dataset.del);
          if (!confirm(`Delete "${itemTitle(items[i], cat)}"?`)) return;
          items.splice(i, 1);
          commit();
        });
      });
    }
  }

  function renderCard(it, idx, schema) {
    const title = itemTitle(it, cat);
    const badges = [];
    if (it.status) badges.push(`<span class="mgr-badge st-${it.status}">${cap(it.status)}</span>`);
    if (it.type) badges.push(`<span class="mgr-badge">${cap(it.type)}</span>`);
    if (it.group) badges.push(`<span class="mgr-badge">${cap(it.group)}</span>`);
    if (it.rating) badges.push(`<span class="mgr-badge mgr-badge--star">${stars(it.rating)}</span>`);
    if (it.level != null) badges.push(`<span class="mgr-badge">${it.level}%</span>`);
    if (it.hours) badges.push(`<span class="mgr-badge">${it.hours} HRS</span>`);
    if (it.year) badges.push(`<span class="mgr-badge">${it.year}</span>`);
    if (it.platform) badges.push(`<span class="mgr-badge">${cap(it.platform)}</span>`);
    if (it.genre) badges.push(`<span class="mgr-badge mgr-badge--muted">${esc(it.genre)}</span>`);
    if (it.color) badges.push(`<span class="mgr-badge">${cap(it.color)}</span>`);
    if (it.emoji) badges.push(`<span class="mgr-badge">${esc(it.emoji)}</span>`);
    if (it.url && it.url !== "#") badges.push(`<span class="mgr-badge mgr-badge--muted">${esc(it.url)}</span>`);

    return `
      <div class="mgr-card">
        <div class="mgr-card__body">
          <h4>${esc(title)}</h4>
          <div class="mgr-card__badges">${badges.join("")}</div>
          ${it.notes ? `<p class="mgr-card__note">${esc(it.notes)}</p>` : ""}
          ${it.desc ? `<p class="mgr-card__note">${esc(it.desc)}</p>` : ""}
        </div>
        <div class="mgr-card__actions">
          <button class="mgr-act" data-edit="${idx}">✎ EDIT</button>
          <button class="mgr-act mgr-act--del" data-del="${idx}">✕</button>
        </div>
      </div>
    `;
  }

  function renderProfileSummary() {
    renderEditor(PROFILE_FIELDS, data.profile, null, true);
  }

  /* ---------- editor form ---------- */
  function closeEditor() {
    editorPanel.hidden = true;
  }

  function renderEditor(fields, record, index, isProfile) {
    editorPanel.hidden = false;
    editorTitle.textContent = isProfile
      ? "EDIT PROFILE & TEXT"
      : (index == null ? "+ ADD NEW ENTRY" : "✎ EDIT ENTRY");

    entryForm.innerHTML = fields.map(f => {
      const val = record && record[f.key] != null ? record[f.key] : "";
      let input;
      if (f.type === "textarea") {
        input = `<textarea name="${f.key}" rows="3">${esc(val)}</textarea>`;
      } else if (f.type === "select") {
        input = `<select name="${f.key}">${f.options.map(o =>
          `<option value="${esc(o)}" ${String(val) === String(o) ? "selected" : ""}>${cap(o)}</option>`
        ).join("")}</select>`;
      } else {
        input = `<input type="${f.type}" name="${f.key}" value="${esc(val)}" ${f.min != null ? `min="${f.min}"` : ""} ${f.max != null ? `max="${f.max}"` : ""} />`;
      }
      return `<label class="mgr-field"><span>${f.label}</span>${input}</label>`;
    }).join("") + `
      <div class="mgr-formActions">
        <button type="submit" class="btn btn--pink">${isProfile ? "SAVE PROFILE" : (index == null ? "ADD TO LIBRARY" : "SAVE CHANGES")}</button>
        ${isProfile ? "" : `<button type="button" class="mgr-btn" id="btnCancel">CANCEL</button>`}
      </div>
    `;

    const cancel = document.getElementById("btnCancel");
    if (cancel) cancel.addEventListener("click", closeEditor);

    entryForm.onsubmit = (e) => {
      e.preventDefault();
      const obj = {};
      const fd = new FormData(entryForm);
      fields.forEach(f => {
        let v = fd.get(f.key);
        if (f.type === "number") v = v === "" ? 0 : Number(v);
        obj[f.key] = v;
      });

      if (isProfile) {
        data.profile = obj;
        commit();
        toast("PROFILE SAVED ✓");
      } else {
        if (index == null) {
          data[cat].push(obj);
          toast("ADDED TO LIBRARY ✓");
        } else {
          data[cat][index] = obj;
          toast("CHANGES SAVED ✓");
        }
        editingIndex = null;
        closeEditor();
        commit();
      }
    };
  }

  /* ---------- commit + toast ---------- */
  function commit() {
    Store.save(data);
    renderAllPages(data);
    renderMain();
  }

  let toastTimer;
  function toast(msg) {
    let el = document.getElementById("mgrToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "mgrToast";
      el.className = "mgr__toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  /* ---------- toolbar ---------- */
  btnAdd.addEventListener("click", () => {
    editingIndex = null;
    const blank = {};
    (SCHEMA[cat].fields || []).forEach(f => {
      blank[f.key] = f.type === "select" ? f.options[0] : (f.type === "number" ? 0 : "");
    });
    if (SCHEMA[cat].statusKey) blank[SCHEMA[cat].statusKey] = SCHEMA[cat].statuses[0];
    renderEditor(SCHEMA[cat].fields, blank, null, false);
    editorPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  searchInput.addEventListener("input", (e) => {
    query = e.target.value;
    renderMain();
  });

  document.getElementById("btnExport").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "my-portfolio-library.json";
    a.click();
    URL.revokeObjectURL(a.href);
    toast("EXPORTED JSON ✓");
  });

  const fileInput = document.getElementById("importFile");
  document.getElementById("btnImport").addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        data = mergeDefaults(imported, DEFAULT_DATA);
        commit();
        toast("IMPORTED ✓");
      } catch (err) {
        alert("Could not read that JSON file.");
      }
      fileInput.value = "";
    };
    reader.readAsText(file);
  });

  document.getElementById("btnReset").addEventListener("click", () => {
    if (!confirm("Reset everything back to the default demo data?")) return;
    data = Store.reset();
    commit();
    toast("RESET TO DEFAULTS ✓");
  });

  /* ---------- owner gate ---------- */
  function showGate() {
    const layout = document.querySelector(".mgr__layout");
    const tools = document.querySelector(".mgr__tools");
    if (layout) layout.hidden = true;
    if (tools) tools.hidden = true;
    catTitle.textContent = "🔒 OWNER ONLY";
    catCount.textContent = "This library is private";

    const gate = document.createElement("div");
    gate.className = "owner-gate";
    gate.innerHTML = `
      <div class="owner-gate__icon">🔒</div>
      <h3>PRIVATE EDITOR</h3>
      <p>Only the site owner can edit this portfolio. Enter your passcode to unlock.</p>
      <form id="gateForm">
        <input type="password" id="gatePass" placeholder="PASSCODE" autocomplete="off" />
        <button type="submit" class="btn btn--pink">UNLOCK</button>
        <span class="owner-gate__err" id="gateErr"></span>
      </form>
    `;
    const main = document.querySelector(".mgr__main");
    if (main) main.appendChild(gate);

    const form = document.getElementById("gateForm");
    form.onsubmit = (e) => {
      e.preventDefault();
      const pass = document.getElementById("gatePass").value;
      if (window.unlockOwner(pass)) location.reload();
      else document.getElementById("gateErr").textContent = "WRONG PASSCODE";
    };
  }

  /* ---------- boot ---------- */
  if (!window.isOwner()) {
    showGate();
    return;
  }
  const m = (window.location.search || "").match(/[?&]cat=([^&]+)/);
  const urlCat = m ? decodeURIComponent(m[1]) : null;
  if (urlCat && (urlCat === "profile" || SCHEMA[urlCat])) cat = urlCat;
  renderSidebar();
  renderMain();
})();
