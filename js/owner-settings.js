(function () {
  "use strict";

  var KEY = "paksquad_owner";
  var OWNER_TOKEN_KEY = "paksquad_owner_token";
  var remoteTimer = null;

  var THEME_DEFAULTS = {
    accent: "#10b981",
    accentStrong: "#059669",
    gold: "#f59e0b",
    goldSoft: "#fbbf24",
    bg: "#0a0f1e",
    bgSoft: "#0f1730",
    bgCard: "#131c38",
    bgCardHover: "#182348",
    border: "#1f2c52",
    borderSoft: "#28365f",
    text: "#eef2ff",
    textMuted: "#9aa8cf",
    accentGlow: "rgba(16,185,129,0.35)",
    radius: 14,
    font: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif'
  };

  var SITE_DEFAULTS = {
    name: "PakSquad",
    tagline: "Game Services",
    announcement: '🎉 Grand launch! Use code <code>SQUAD35</code> for 35% off your first order.',
    announcementColor: "#FF3838",
    announcementPos: "top",
    promoCode: "SQUAD35",
    promoPct: 35,
    discord: "https://discord.gg/qyzCZ3tN9R",
    logo: null
  };

  var PRESETS = {
    "OSRS Default": { accent: "#10b981", accentStrong: "#059669", gold: "#f59e0b", bg: "#0a0f1e", bgSoft: "#0f1730", bgCard: "#131c38", border: "#1f2c52", text: "#eef2ff", textMuted: "#9aa8cf" },
    "Crimson King": { accent: "#f43f5e", accentStrong: "#be123c", gold: "#fbbf24", bg: "#150a12", bgSoft: "#1f0f1c", bgCard: "#281520", border: "#4a1d2e", text: "#ffe4e6", textMuted: "#c9a3ab" },
    "Royal Blue": { accent: "#3b82f6", accentStrong: "#1d4ed8", gold: "#facc15", bg: "#0a1224", bgSoft: "#0f1a38", bgCard: "#142250", border: "#27406e", text: "#eff6ff", textMuted: "#a5b4fc" },
    "Pumpkin Gold": { accent: "#f59e0b", accentStrong: "#b45309", gold: "#10b981", bg: "#161006", bgSoft: "#201708", bgCard: "#2a1e0c", border: "#4a3513", text: "#fffbeb", textMuted: "#d6c39a" },
    "Royal Purple": { accent: "#a855f7", accentStrong: "#7e22ce", gold: "#fbbf24", bg: "#130a1c", bgSoft: "#1c1128", bgCard: "#241536", border: "#3f2456", text: "#f5f3ff", textMuted: "#c4b5fd" },
    "Ocean Blue": { accent: "#06b6d4", accentStrong: "#0e7490", gold: "#f59e0b", bg: "#071219", bgSoft: "#0b1c26", bgCard: "#10232e", border: "#1b3a47", text: "#ecfeff", textMuted: "#a5d8e0" }
  };

  function hexToRgb(h) {
    var r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h || "");
    return r ? { r: parseInt(r[1], 16), g: parseInt(r[2], 16), b: parseInt(r[3], 16) } : null;
  }

  function getSettings() {
    try { return JSON.parse(localStorage.getItem(KEY)) || null; }
    catch (e) { return null; }
  }

  function saveSettings(s) {
    try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
    pushRemote(s);
  }

  function getOwnerToken() {
    try { return sessionStorage.getItem(OWNER_TOKEN_KEY) || localStorage.getItem(OWNER_TOKEN_KEY) || null; } catch (e) { return null; }
  }

  function isOwner() { return !!getOwnerToken(); }

  /* ---------------- Price overrides ---------------- */
  function getPriceOverrides() {
    var s = getSettings();
    return (s && s.prices) || {};
  }

  function effPrice(id, base) {
    var o = getPriceOverrides();
    return (o[id] != null) ? Number(o[id]) : base;
  }

  function setPriceOverride(id, price) {
    var cur = getSettings() || {};
    cur.prices = cur.prices || {};
    cur.prices[id] = Number(price);
    saveSettings(cur);
  }

  /* Debounced push of the latest settings to the server (owner token only),
     so every visitor sees the owner's changes — same as account listings. */
  function pushRemote(s) {
    if (remoteTimer) clearTimeout(remoteTimer);
    remoteTimer = setTimeout(function () {
      var token = getOwnerToken();
      if (!token) return;
      fetch("/api/owner/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
        body: JSON.stringify({ settings: s || null })
      }).catch(function () {});
    }, 500);
  }

  /* Fetch the owner settings every page load and apply them, so all
     visitors see the live theme, icons, site and pricing changes. */
  function loadRemote() {
    fetch("/api/owner/settings")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (!data || !data.settings) return;
        var s = data.settings;
        try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {}
        if (s.theme) applyTheme(s.theme);
        if (s.site) { applySite(s.site); applyLogo(s.site.logo); }
        if (s.icons) applyIcons(s.icons);
        applySections((s.sections) || null);
        if (s.prices && Object.keys(s.prices).length) {
          document.dispatchEvent(new CustomEvent("paksquad-settings-loaded", { detail: s }));
        }
      })
      .catch(function () {});
  }

  function applyTheme(theme) {
    var st = document.documentElement.style;
    var t = theme || THEME_DEFAULTS;
    st.setProperty("--accent", t.accent);
    st.setProperty("--accent-strong", t.accentStrong);
    st.setProperty("--gold", t.gold);
    st.setProperty("--gold-soft", t.goldSoft);
    st.setProperty("--bg", t.bg);
    st.setProperty("--bg-soft", t.bgSoft);
    st.setProperty("--bg-card", t.bgCard);
    st.setProperty("--bg-card-hover", t.bgCardHover);
    st.setProperty("--border", t.border);
    st.setProperty("--border-soft", t.borderSoft);
    st.setProperty("--text", t.text);
    st.setProperty("--text-muted", t.textMuted);
    st.setProperty("--accent-glow", t.accentGlow);
    st.setProperty("--radius", (t.radius || 14) + "px");
    st.setProperty("--font", t.font);
    var a = hexToRgb(t.accent) || { r: 16, g: 185, b: 129 };
    var g = hexToRgb(t.gold) || { r: 245, g: 158, b: 11 };
    document.body.style.backgroundImage =
      "radial-gradient(900px 400px at 85% -10%, rgba(" + a.r + "," + a.g + "," + a.b + ",0.12), transparent 60%)," +
      "radial-gradient(700px 380px at -10% 20%, rgba(" + g.r + "," + g.g + "," + g.b + ",0.08), transparent 55%)";
    var header = document.querySelector(".site-header");
    if (header) header.style.background = "rgba(" + a.r + "," + a.g + "," + a.b + ",0.06)";
  }

  function applySite(site) {
    if (!site) return;
    var brandText = document.querySelectorAll(".brand > span:last-child");
    brandText.forEach(function (el) {
      var b = el.querySelector("small");
      var txt = el.childNodes[0];
      if (txt && txt.nodeValue) {
        var old = site.name;
        var first = txt.nodeValue.replace(/\S+/, old);
        txt.nodeValue = first;
      }
      if (b) b.textContent = site.tagline || "Game Services";
    });
    if (site.name) {
      var titles = document.querySelectorAll("title");
      titles.forEach(function (t) { t.textContent = t.textContent.replace(/^PakSquad|— PakSquad/g, function (m) { return m.indexOf("PakSquad") === 0 ? site.name : "— " + site.name; }); });
      document.title = document.title.replace("PakSquad", site.name);
    }
    var ann = document.querySelector(".announce");
    if (ann) {
      var aText = site.announcement || "";
      ann.innerHTML = aText
        ? '<span class="announce-track"><span class="announce-item">' + aText + '</span><span class="announce-item" aria-hidden="true">' + aText + '</span></span>'
        : "";
    }
    applyAnnouncement(site);
  }

  /* Announcement bar: injected with the owner's text, color and position.
     Positions: top (above header), header (inside nav), bottom (after footer), none (hidden). */
  function applyAnnouncement(site) {
    if (!site) return;
    var text = site.announcement;
    var pos = site.announcementPos || "top";
    var color = site.announcementColor || "#FF3838";
    var old = document.querySelector("[data-owner-announce]");
    if (old) old.remove();
    if (!text || pos === "none") return;
    var bar = document.createElement("div");
    bar.setAttribute("data-owner-announce", "1");
    bar.className = "owner-announce-bar owner-announce-" + pos;
    bar.innerHTML = text
      ? '<span class="announce-track"><span class="announce-item">' + text + '</span><span class="announce-item" aria-hidden="true">' + text + '</span></span>'
      : text;
    bar.style.background = color;
    if (pos === "header") {
      var header = document.querySelector(".site-header .navbar");
      if (header) header.insertBefore(bar, header.firstChild);
      else document.body.insertBefore(bar, document.body.firstChild);
    } else if (pos === "bottom") {
      document.body.appendChild(bar);
    } else {
      document.body.insertBefore(bar, document.body.firstChild);
    }
  }

  function applyIcons(icons) {
    if (!icons) return;
    var swap = function () {
      document.querySelectorAll("img[src]").forEach(function (img) {
        var src = img.getAttribute("src") || "";
        var m = src.match(/assets\/skills\/([a-z]+)\.png/);
        if (m && icons[m[1]]) img.src = icons[m[1]];
      });
    };
    swap();
    setTimeout(swap, 300);
    setTimeout(swap, 900);
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { setTimeout(swap, 200); });
    }
    window.addEventListener("load", function () { setTimeout(swap, 150); });
  }

  function applyLogo(logo) {
    if (!logo) return;
    document.querySelectorAll(".brand .logo img").forEach(function (img) { img.src = logo; });
    var fav = document.querySelector('link[rel="icon"]');
    if (fav) fav.href = logo;
  }

  function getPricing() {
    var s = getSettings();
    var def = (window.PakSkills && window.PakSkills.PRICING_DEFAULTS) || {
      accountMult: { Main: 1, Ironman: 1.2, HCIM: 1.5 },
      discountPct: 0,
      brackets: [{ to: 70, label: "Level 1-70" }, { to: 99, label: "Level 70-99" }],
      skills: {}
    };
    var stored = (s && s.pricing) || {};
    var out = JSON.parse(JSON.stringify(def));
    if (stored.accountMult) out.accountMult = Object.assign({}, out.accountMult, stored.accountMult);
    if (typeof stored.discountPct === "number" && !isNaN(stored.discountPct)) out.discountPct = stored.discountPct;
    if (stored.skills) {
      Object.keys(out.skills).forEach(function (id) {
        if (stored.skills[id]) {
          var o = stored.skills[id];
          if (typeof o.enabled === "boolean") out.skills[id].enabled = o.enabled;
          if (o.rates && o.rates.length) out.skills[id].rates = o.rates.map(Number);
        }
      });
    }
    return out;
  }

  function calcPrice(skillId, startLvl, endLvl, mode) {
    var p = getPricing();
    var sk = p.skills && p.skills[skillId];
    if (!sk || !sk.enabled) return { enabled: false, price: 0, totalXp: 0, mult: 1 };
    var xp = window.OSRSXP;
    var xpStart = xp ? xp.xpForLevel(startLvl) : 0;
    var xpEnd = xp ? xp.xpForLevel(endLvl) : 0;
    var totalXp = xpEnd - xpStart;
    var xp70 = xp ? xp.xpForLevel(70) : 0;
    var lowXp = Math.max(0, Math.min(xpEnd, xp70) - xpStart);
    var highXp = totalXp - lowXp;
    var price = (lowXp / 1000) * (sk.rates[0] || 0) + (highXp / 1000) * (sk.rates[1] || 0);
    var mult = (p.accountMult && p.accountMult[mode]) || 1;
    price *= mult;
    price *= 1 - (p.discountPct || 0) / 100;
    return { enabled: true, price: price, totalXp: totalXp, mult: mult, discountPct: p.discountPct || 0 };
  }

  /* ---------------- Owner edit mode (View Site as Owner) ---------------- */
  function isEditMode() {
    try { return sessionStorage.getItem("paksquad_owner_edit") === "1"; } catch (e) { return false; }
  }

  function fmtMoney(v) {
    return "$" + (v % 1 !== 0 ? v.toFixed(2) : v.toFixed(0));
  }

  function ownerPageHref() {
    var inPages = window.location.pathname.indexOf("/pages/") !== -1;
    return inPages ? "../pages/owner.html" : "pages/owner.html";
  }

  function toastMini(msg) {
    var wrap = document.querySelector(".toast-wrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
    var t = document.createElement("div");
    t.className = "toast";
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { t.classList.add("out"); }, 2200);
    setTimeout(function () { t.remove(); }, 2500);
  }

  /* Clicking any price in edit mode opens a prompt to change it live. */
  function editPriceFromPrompt(id, currentText) {
    var overrides = getPriceOverrides();
    var base = overrides[id] != null ? overrides[id] : (parseFloat(String(currentText || "").replace(/[^0-9.]/g, "")) || 0);
    var val = window.prompt("Set new price for " + id + " (USD):", String(base));
    if (val === null) return;
    val = parseFloat(val);
    if (isNaN(val) || val < 0) { toastMini("Invalid price."); return; }
    setPriceOverride(id, val);
    document.querySelectorAll('[data-edit-price="' + id + '"]').forEach(function (el) {
      el.textContent = fmtMoney(val);
    });
    toastMini("Price updated: " + id + " = " + fmtMoney(val));
  }

  function openAnnouncementEditor() {
    var s = getSettings() || {};
    var site = Object.assign({}, SITE_DEFAULTS, s.site || {});
    var overlay = document.createElement("div");
    overlay.className = "owner-ann-editor-overlay";
    overlay.innerHTML =
      '<div class="owner-ann-editor">' +
        '<h3>Announcement bar</h3>' +
        '<label>Text (HTML allowed)</label>' +
        '<input type="text" id="ann-text" value="' + (site.announcement || "").replace(/"/g, "&quot;") + '">' +
        '<div class="owner-ann-row">' +
          '<div><label>Background color</label><input type="color" id="ann-color" value="' + (site.announcementColor || "#FF3838") + '"></div>' +
          '<div><label>Position</label><select id="ann-pos">' +
            '<option value="top"' + (site.announcementPos === "top" ? " selected" : "") + '>Top of page</option>' +
            '<option value="header"' + (site.announcementPos === "header" ? " selected" : "") + '>Inside header</option>' +
            '<option value="bottom"' + (site.announcementPos === "bottom" ? " selected" : "") + '>Bottom of page</option>' +
            '<option value="none"' + (site.announcementPos === "none" ? " selected" : "") + '>Hidden</option>' +
          '</select></div>' +
        '</div>' +
        '<div class="owner-ann-actions">' +
          '<button class="owner-ann-btn" data-ann-save>Save & apply</button>' +
          '<button class="owner-ann-btn ghost" data-ann-close>Close</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    overlay.querySelector("[data-ann-save]").addEventListener("click", function () {
      var cur = getSettings() || {};
      cur.site = Object.assign({}, SITE_DEFAULTS, cur.site || {});
      cur.site.announcement = document.getElementById("ann-text").value;
      cur.site.announcementColor = document.getElementById("ann-color").value;
      cur.site.announcementPos = document.getElementById("ann-pos").value;
      saveSettings(cur);
      applySite(cur.site);
      toastMini("Announcement updated");
      overlay.remove();
    });
    overlay.querySelector("[data-ann-close]").addEventListener("click", function () { overlay.remove(); });
    overlay.addEventListener("click", function (e) { if (e.target === overlay) overlay.remove(); });
  }

  /* ---------------- Section resizer (owner edit mode) ----------------
     Lets the owner click any section in edit mode and resize it
     (bigger / taller / smaller). The size is saved server-side under
     settings.sections and applied for every visitor on every page. */
  var RESIZE_TARGETS = "section, header.site-header, footer.site-footer";
  var resizeTimer = null;
  var resizeEl = null;
  var resizeKey = "";

  function sectionKey(el) {
    if (!el || !el.tagName) return "";
    if (el.id) return el.tagName.toLowerCase() + "#" + el.id;
    var cls = "";
    if (typeof el.className === "string") {
      var c = el.className.trim().split(/\s+/);
      if (c.length && c[0]) cls = "." + c[0];
    }
    if (cls) return el.tagName.toLowerCase() + cls;
    var parent = el.parentNode;
    if (!parent) return el.tagName.toLowerCase();
    var kids = Array.prototype.slice.call(parent.children);
    var idx = kids.indexOf(el) + 1;
    return el.tagName.toLowerCase() + ":nth-child(" + idx + ")";
  }

  function getSectionOverrides() {
    var s = getSettings();
    return (s && s.sections) || {};
  }

  function applySectionToEl(el, ov) {
    if (!el || !el.style) return;
    el.style.minHeight = ov.h ? ov.h + "px" : "";
    el.style.maxWidth = ov.w ? ov.w + "px" : "";
    el.style.marginLeft = ov.w ? "auto" : "";
    el.style.marginRight = ov.w ? "auto" : "";
    el.style.paddingTop = ov.p ? ov.p + "px" : "";
    el.style.paddingBottom = ov.p ? ov.p + "px" : "";
  }

  function applySections(map) {
    if (!map) return;
    Object.keys(map).forEach(function (key) {
      var ov = map[key] || {};
      var els = [];
      try { els = document.querySelectorAll(key); } catch (e) { return; }
      els.forEach(function (el) { applySectionToEl(el, ov); });
    });
  }

  function setSectionOverride(key, patch) {
    var cur = getSettings() || {};
    cur.sections = cur.sections || {};
    cur.sections[key] = Object.assign({}, cur.sections[key] || {}, patch);
    Object.keys(cur.sections[key]).forEach(function (k) {
      if (!cur.sections[key][k]) delete cur.sections[key][k];
    });
    if (!Object.keys(cur.sections[key]).length) delete cur.sections[key];
    saveSettings(cur);
  }

  function clearSectionOverride(key) {
    var cur = getSettings() || {};
    if (cur.sections) delete cur.sections[key];
    saveSettings(cur);
  }

  function buildResizeToolbar() {
    var bar = document.createElement("div");
    bar.className = "owner-resize";
    bar.id = "owner-resize-toolbar";
    bar.innerHTML =
      '<div class="or-head"><div><b>Section Resizer</b><small id="or-key"></small></div>' +
      '<button class="or-x" id="or-close" title="Close">&times;</button></div>' +
      '<div class="or-row"><span>Height</span>' +
        '<input type="range" id="or-h" min="0" max="1200" step="10">' +
        '<b id="or-h-v">auto</b></div>' +
      '<div class="or-row"><span>Width</span>' +
        '<input type="range" id="or-w" min="0" max="2000" step="10">' +
        '<b id="or-w-v">auto</b></div>' +
      '<div class="or-row"><span>Padding</span>' +
        '<input type="range" id="or-p" min="0" max="200" step="2">' +
        '<b id="or-p-v">auto</b></div>' +
      '<div class="or-actions">' +
        '<button class="or-btn ghost" id="or-reset">Reset section</button>' +
        '<button class="or-btn" id="or-done">Done</button>' +
      '</div>' +
      '<small class="or-hint">Slide to make the section bigger / taller / smaller. Saved for all visitors.</small>';
    document.body.appendChild(bar);
    return bar;
  }

  function selectResizeSection(el) {
    if (resizeEl && resizeEl !== el) resizeEl.classList.remove("owner-resize-selected");
    resizeEl = el;
    resizeKey = sectionKey(el);
    if (!resizeKey) return;
    var ov = getSectionOverrides()[resizeKey] || {};
    var h = ov.h || el.offsetHeight || 0;
    var w = ov.w || 0;
    var p = ov.p || 0;
    var bar = document.getElementById("owner-resize-toolbar") || buildResizeToolbar();
    el.classList.add("owner-resize-selected");
    document.getElementById("or-key").textContent = resizeKey;
    var hIn = bar.querySelector("#or-h"), wIn = bar.querySelector("#or-w"), pIn = bar.querySelector("#or-p");
    var hV = bar.querySelector("#or-h-v"), wV = bar.querySelector("#or-w-v"), pV = bar.querySelector("#or-p-v");
    hIn.value = h; wIn.value = w; pIn.value = p;
    hV.textContent = h ? h + "px" : "auto";
    wV.textContent = w ? w + "px" : "auto";
    pV.textContent = p ? p + "px" : "auto";
    bar.classList.add("show");

    var commit = function () {
      var patch = {
        h: parseInt(hIn.value, 10) || 0,
        w: parseInt(wIn.value, 10) || 0,
        p: parseInt(pIn.value, 10) || 0
      };
      applySectionToEl(el, patch);
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () { setSectionOverride(resizeKey, patch); }, 400);
    };
    hIn.oninput = function () {
      var v = parseInt(hIn.value, 10) || 0;
      hV.textContent = v ? v + "px" : "auto";
      commit();
    };
    wIn.oninput = function () {
      var v = parseInt(wIn.value, 10) || 0;
      wV.textContent = v ? v + "px" : "auto";
      commit();
    };
    pIn.oninput = function () {
      var v = parseInt(pIn.value, 10) || 0;
      pV.textContent = v ? v + "px" : "auto";
      commit();
    };
    bar.querySelector("#or-reset").onclick = function () {
      clearSectionOverride(resizeKey);
      applySectionToEl(el, {});
      deselectResize();
      toastMini("Section size reset");
    };
    bar.querySelector("#or-done").onclick = function () { deselectResize(); };
    bar.querySelector("#or-close").onclick = function () { deselectResize(); };
  }

  function deselectResize() {
    if (resizeEl) { resizeEl.classList.remove("owner-resize-selected"); resizeEl = null; }
    var bar = document.getElementById("owner-resize-toolbar");
    if (bar) bar.classList.remove("show");
  }

  function bindEditMode() {
    document.addEventListener("click", function (e) {
      if (!isEditMode()) return;
      var t = e.target.closest("[data-edit-price]");
      if (t) {
        e.preventDefault();
        e.stopPropagation();
        editPriceFromPrompt(t.getAttribute("data-edit-price"), t.textContent);
        return;
      }
      var ann = e.target.closest("[data-owner-announce]");
      if (ann) {
        e.preventDefault();
        openAnnouncementEditor();
        return;
      }
      var sec = e.target.closest(RESIZE_TARGETS);
      if (sec) {
        e.preventDefault();
        selectResizeSection(sec);
        return;
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isEditMode()) deselectResize();
    });
  }

  function initOwnerBar() {
    if (!isOwner()) return;
    var bar = document.createElement("div");
    bar.className = "owner-bar";
    var on = isEditMode();
    bar.innerHTML =
      '<span class="owner-bar-tag">OWNER</span>' +
      '<button class="owner-bar-btn" data-owner-edit-toggle>' + (on ? "Edit Mode: ON" : "Edit Mode: OFF") + '</button>' +
      '<a class="owner-bar-btn" href="' + ownerPageHref() + '">Owner Panel</a>';
    document.body.appendChild(bar);
    if (on) document.body.classList.add("owner-edit-active");
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-owner-edit-toggle]");
      if (!btn) return;
      if (isEditMode()) {
        try { sessionStorage.removeItem("paksquad_owner_edit"); } catch (err) {}
        document.body.classList.remove("owner-edit-active");
        btn.textContent = "Edit Mode: OFF";
      } else {
        try { sessionStorage.setItem("paksquad_owner_edit", "1"); } catch (err) {}
        document.body.classList.add("owner-edit-active");
        btn.textContent = "Edit Mode: ON";
        toastMini("Edit mode ON — click any price, the announcement bar, or any section to resize it.");
      }
    });
  }

  function applyAll() {
    var s = getSettings();
    if (s) {
      if (s.theme) applyTheme(s.theme);
      if (s.site) { applySite(s.site); applyLogo(s.site.logo); }
      if (s.icons) applyIcons(s.icons);
      applySections((s.sections) || null);
    }
    loadRemote();
    initOwnerBar();
    bindEditMode();
  }

  function resetAll() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    pushRemote(null);
    location.reload();
  }

  window.PakOwner = {
    KEY: KEY,
    PRESETS: PRESETS,
    THEME_DEFAULTS: THEME_DEFAULTS,
    SITE_DEFAULTS: SITE_DEFAULTS,
    getSettings: getSettings,
    saveSettings: saveSettings,
    getOwnerToken: getOwnerToken,
    isOwner: isOwner,
    loadRemote: loadRemote,
    applyTheme: applyTheme,
    applySite: applySite,
    applyIcons: applyIcons,
    applyLogo: applyLogo,
    getPricing: getPricing,
    calcPrice: calcPrice,
    getPriceOverrides: getPriceOverrides,
    effPrice: effPrice,
    setPriceOverride: setPriceOverride,
    applySections: applySections,
    sectionKey: sectionKey,
    getSectionOverrides: getSectionOverrides,
    setSectionOverride: setSectionOverride,
    clearSectionOverride: clearSectionOverride,
    selectResizeSection: selectResizeSection,
    applyAll: applyAll,
    resetAll: resetAll,
    hexToRgb: hexToRgb,
    openAnnouncementEditor: openAnnouncementEditor
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", applyAll);
  else applyAll();
})();
