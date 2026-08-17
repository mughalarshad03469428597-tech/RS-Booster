(function () {
  "use strict";

  var AUTH_KEY = "paksquad_owner_auth";
  var OWNER_TOKEN_KEY = "paksquad_owner_token";

  var SKILL_ICONS = [
    "attack", "strength", "defence", "ranged", "prayer", "magic", "hitpoints",
    "cooking", "woodcutting", "fletching", "fishing", "firemaking", "crafting",
    "smithing", "mining", "herblore", "agility", "thieving", "slayer", "farming",
    "runecraft", "hunter", "construction", "sailing", "combat"
  ];

  function $(id) { return document.getElementById(id); }
  function isAuthed() { try { return sessionStorage.getItem(AUTH_KEY) === "1"; } catch (e) { return false; } }

  function setView(view) {
    $("login-view").classList.toggle("hidden", view !== "login");
    $("panel-view").classList.toggle("hidden", view !== "panel");
  }

  function switchTab(tab) {
    ["theme", "icons", "site", "pricing", "prices", "members", "orders", "staff", "logo"].forEach(function (t) {
      $("" + t + "-tab").classList.toggle("active", t === tab);
      $("pane-" + t).classList.toggle("hidden", t !== tab);
    });
    if (tab === "pricing") buildPricingList();
    if (tab === "prices") buildPriceList();
    if (tab === "members") loadMembers();
    if (tab === "orders") loadOwnerOrders();
    if (tab === "staff") loadStaff();
    if (tab === "logo") loadLogoIntoForm();
  }

  /* ---------------- Login ---------------- */
  function bindLogin() {
    $("owner-login").addEventListener("submit", function (e) {
      e.preventDefault();
      var u = $("owner-user").value.trim();
      var p = $("owner-pass").value;
      var err = $("owner-login-err");
      var btn = document.querySelector("[data-owner-login]");
      if (btn) { btn.disabled = true; btn.textContent = "Logging in…"; }
      var done = function () { if (btn) { btn.disabled = false; btn.textContent = "Login"; } };
      fetch("/api/owner/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: u, password: p })
      }).then(function (r) {
        if (!r.ok) throw new Error("bad login");
        return r.json();
      }).then(function (data) {
        try {
          sessionStorage.setItem(OWNER_TOKEN_KEY, data.token);
          localStorage.setItem(OWNER_TOKEN_KEY, data.token);
          sessionStorage.setItem(AUTH_KEY, "1");
        } catch (e) {}
        err.classList.add("hidden");
        setView("panel");
        loadSettings();
      }).catch(function () {
        err.classList.remove("hidden");
      }).then(done);
    });
  }

  /* ---------------- Theme ---------------- */
  function bindTheme() {
    var P = window.PakOwner;
    // presets
    var bar = $("preset-bar");
    Object.keys(P.PRESETS).forEach(function (name) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "preset-btn";
      b.setAttribute("data-preset", name);
      b.innerHTML = '<span class="dot" style="background:' + P.PRESETS[name].accent + '"></span>' + name;
      bar.appendChild(b);
    });
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-preset]");
      if (!btn) return;
      var preset = P.PRESETS[btn.getAttribute("data-preset")];
      var cur = P.getSettings() || {};
      cur.theme = Object.assign({}, P.THEME_DEFAULTS, preset);
      P.saveSettings(cur);
      loadSettings();
      P.applyTheme(cur.theme);
      toast("Preset applied: " + btn.getAttribute("data-preset"));
    });

    // live color inputs
    var fields = [
      ["t-accent", "accent"], ["t-accentStrong", "accentStrong"], ["t-gold", "gold"],
      ["t-goldSoft", "goldSoft"], ["t-bg", "bg"], ["t-bgSoft", "bgSoft"], ["t-bgCard", "bgCard"],
      ["t-bgCardHover", "bgCardHover"], ["t-border", "border"], ["t-borderSoft", "borderSoft"],
      ["t-text", "text"], ["t-textMuted", "textMuted"]
    ];
    fields.forEach(function (pair) {
      var el = $(pair[0]);
      el.addEventListener("input", function () {
        var cur = P.getSettings() || {};
        cur.theme = Object.assign({}, P.THEME_DEFAULTS, cur.theme);
        cur.theme[pair[1]] = el.value;
        P.saveSettings(cur);
        P.applyTheme(cur.theme);
        if ($("t-text-preview")) { /* noop */ }
      });
    });

    var radius = $("t-radius");
    radius.addEventListener("input", function () {
      var cur = P.getSettings() || {};
      cur.theme = Object.assign({}, P.THEME_DEFAULTS, cur.theme);
      cur.theme.radius = parseInt(radius.value, 10);
      $("radius-val").textContent = radius.value + "px";
      P.saveSettings(cur);
      P.applyTheme(cur.theme);
    });

    var font = $("t-font");
    font.addEventListener("change", function () {
      var cur = P.getSettings() || {};
      cur.theme = Object.assign({}, P.THEME_DEFAULTS, cur.theme);
      cur.theme.font = font.value;
      P.saveSettings(cur);
      P.applyTheme(cur.theme);
    });

    $("theme-reset").addEventListener("click", function () {
      var cur = P.getSettings() || {};
      cur.theme = Object.assign({}, P.THEME_DEFAULTS);
      P.saveSettings(cur);
      loadSettings();
      P.applyTheme(cur.theme);
      toast("Theme reset to default");
    });
  }

  function loadThemeIntoForm(theme) {
    var t = Object.assign({}, window.PakOwner.THEME_DEFAULTS, theme || {});
    $("t-accent").value = t.accent;
    $("t-accentStrong").value = t.accentStrong;
    $("t-gold").value = t.gold;
    $("t-goldSoft").value = t.goldSoft;
    $("t-bg").value = t.bg;
    $("t-bgSoft").value = t.bgSoft;
    $("t-bgCard").value = t.bgCard;
    $("t-bgCardHover").value = t.bgCardHover;
    $("t-border").value = t.border;
    $("t-borderSoft").value = t.borderSoft;
    $("t-text").value = t.text;
    $("t-textMuted").value = t.textMuted;
    $("t-radius").value = t.radius;
    $("radius-val").textContent = t.radius + "px";
    $("t-font").value = t.font;
  }

  /* ---------------- Icons ---------------- */
  function buildIconList() {
    var grid = $("icon-list");
    grid.innerHTML = "";
    SKILL_ICONS.forEach(function (name) {
      var s = window.PakOwner.getSettings() || {};
      var custom = (s.icons && s.icons[name]) || "";
      var row = document.createElement("div");
      row.className = "icon-row";
      row.innerHTML =
        '<img src="' + (custom || "../assets/skills/" + name + ".png") + '" alt="' + name + ' icon">' +
        '<div class="icon-row-info"><b>' + name + "</b>" +
        (custom ? '<span class="custom-badge">custom</span>' : "<span>default</span>") + "</div>" +
        '<label class="btn btn-ghost btn-sm file-btn">Upload<input type="file" accept="image/png,image/jpeg,image/webp" data-skill="' + name + '"></label>' +
        '<button class="btn btn-ghost btn-sm" data-clear-icon="' + name + '">Reset</button>';
      grid.appendChild(row);
    });
  }

  function bindIcons() {
    var grid = $("icon-list");
    grid.addEventListener("change", function (e) {
      var input = e.target.closest("input[type=file]");
      if (!input) return;
      var name = input.getAttribute("data-skill");
      var file = input.files && input.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var cur = window.PakOwner.getSettings() || {};
        cur.icons = cur.icons || {};
        cur.icons[name] = reader.result;
        window.PakOwner.saveSettings(cur);
        window.PakOwner.applyIcons(cur.icons);
        buildIconList();
        toast(name + " icon updated");
      };
      reader.readAsDataURL(file);
    });
    grid.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-clear-icon]");
      if (!btn) return;
      var name = btn.getAttribute("data-clear-icon");
      var cur = window.PakOwner.getSettings() || {};
      if (cur.icons) delete cur.icons[name];
      window.PakOwner.saveSettings(cur);
      window.PakOwner.applyIcons(cur.icons);
      buildIconList();
      toast(name + " icon reset to default");
    });
    $("icons-reset").addEventListener("click", function () {
      var cur = window.PakOwner.getSettings() || {};
      delete cur.icons;
      window.PakOwner.saveSettings(cur);
      window.PakOwner.applyIcons(null);
      buildIconList();
      toast("All icons reset to default");
    });
  }

  /* ---------------- Site ---------------- */
  function bindSite() {
    var P = window.PakOwner;
    ["s-name", "s-tagline", "s-announcement", "s-announcementColor", "s-announcementPos", "s-promoCode", "s-discord"].forEach(function (id) {
      var el = $(id);
      if (el) el.addEventListener(id === "s-announcementColor" || id === "s-announcementPos" ? "change" : "input", saveSiteFromForm);
    });
    $("s-promoPct").addEventListener("input", saveSiteFromForm);
    $("site-save").addEventListener("click", function () {
      saveSiteFromForm();
      toast("Site settings saved & applied");
    });
    $("site-reset").addEventListener("click", function () {
      var cur = P.getSettings() || {};
      cur.site = Object.assign({}, P.SITE_DEFAULTS);
      P.saveSettings(cur);
      loadSiteIntoForm(cur.site);
      P.applySite(cur.site);
      toast("Site settings reset to default");
    });
  }

  function saveSiteFromForm() {
    var P = window.PakOwner;
    var cur = P.getSettings() || {};
    cur.site = {
      name: $("s-name").value || P.SITE_DEFAULTS.name,
      tagline: $("s-tagline").value || P.SITE_DEFAULTS.tagline,
      announcement: $("s-announcement").value,
      announcementColor: $("s-announcementColor").value || P.SITE_DEFAULTS.announcementColor,
      announcementPos: $("s-announcementPos").value || P.SITE_DEFAULTS.announcementPos,
      promoCode: ($("s-promoCode").value || P.SITE_DEFAULTS.promoCode).toUpperCase(),
      promoPct: parseInt($("s-promoPct").value, 10) || P.SITE_DEFAULTS.promoPct,
      discord: $("s-discord").value || P.SITE_DEFAULTS.discord,
      logo: (cur.site && cur.site.logo) || P.SITE_DEFAULTS.logo
    };
    P.saveSettings(cur);
    P.applySite(cur.site);
  }

  /* ---------------- Pricing ---------------- */
  function buildPricingList() {
    var P = window.PakOwner;
    var pricing = P.getPricing();
    var list = $("pricing-list");
    list.innerHTML = "";
    var skills = (window.PakSkills && window.PakSkills.SKILLS) || [];
    skills.forEach(function (s) {
      var sk = pricing.skills[s.id] || { enabled: true, rates: [0.01, 0.005] };
      var row = document.createElement("div");
      row.className = "price-skill";
      row.innerHTML =
        '<div class="price-skill-name"><img src="' + s.icon + '" alt="' + s.name + ' icon">' +
        '<div><b>' + s.name + '</b><label class="switch"><input type="checkbox" data-toggle-skill="' + s.id + '"' + (sk.enabled === false ? "" : " checked") + '><span class="slider"></span></label>' +
        "<span class='switch-label'>" + (sk.enabled === false ? "Disabled" : "Enabled") + "</span></div></div>" +
        '<div class="price-skill-rate">' +
        '<label>1-70 <span class="muted">$ / 1K XP</span><input type="number" min="0" step="0.0001" value="' + (sk.rates[0] || 0) + '" data-rate="' + s.id + '" data-bracket="0"></label>' +
        '<label>70-99 <span class="muted">$ / 1K XP</span><input type="number" min="0" step="0.0001" value="' + (sk.rates[1] || 0) + '" data-rate="' + s.id + '" data-bracket="1"></label>' +
        "</div>";
      list.appendChild(row);
    });
  }

  function bindPricing() {
    var P = window.PakOwner;
    ["Main", "Ironman", "HCIM"].forEach(function (m) {
      $("p-mult-" + m).addEventListener("input", function () { savePricingFromForm(); });
    });
    $("p-discount").addEventListener("input", function () { savePricingFromForm(); });
    var list = $("pricing-list");
    list.addEventListener("change", function (e) { if (e.target.closest("[data-rate]")) savePricingFromForm(); });
    list.addEventListener("click", function (e) { if (e.target.closest("[data-toggle-skill]")) savePricingFromForm(); });
    $("pricing-save").addEventListener("click", function () {
      savePricingFromForm();
      toast("Pricing saved & applied");
    });
    $("pricing-reset").addEventListener("click", function () {
      var cur = P.getSettings() || {};
      delete cur.pricing;
      P.saveSettings(cur);
      loadPricingIntoForm(P.getPricing());
      buildPricingList();
      toast("Pricing reset to defaults");
    });
  }

  function collectPricingFromForm() {
    var P = window.PakOwner;
    var pricing = P.getPricing();
    var out = { accountMult: {}, discountPct: parseFloat($("p-discount").value) || 0, skills: {} };
    ["Main", "Ironman", "HCIM"].forEach(function (m) {
      out.accountMult[m] = parseFloat($("p-mult-" + m).value) || 1;
    });
    Object.keys(pricing.skills).forEach(function (id) {
      var sk = pricing.skills[id];
      out.skills[id] = {
        enabled: !(document.querySelector('[data-toggle-skill="' + id + '"]') && !document.querySelector('[data-toggle-skill="' + id + '"]').checked),
        rates: [0, 0]
      };
      out.skills[id].rates[0] = parseFloat((document.querySelector('[data-rate="' + id + '"][data-bracket="0"]') || {}).value) || sk.rates[0] || 0;
      out.skills[id].rates[1] = parseFloat((document.querySelector('[data-rate="' + id + '"][data-bracket="1"]') || {}).value) || sk.rates[1] || 0;
    });
    return out;
  }

  function savePricingFromForm() {
    var cur = window.PakOwner.getSettings() || {};
    cur.pricing = collectPricingFromForm();
    window.PakOwner.saveSettings(cur);
    refreshSwitchLabels();
  }

  function refreshSwitchLabels() {
    document.querySelectorAll("[data-toggle-skill]").forEach(function (cb) {
      var lbl = cb.closest(".switch").nextElementSibling;
      if (lbl) lbl.textContent = cb.checked ? "Enabled" : "Disabled";
    });
  }

  function loadPricingIntoForm(pricing) {
    var p = pricing || window.PakOwner.getPricing();
    ["Main", "Ironman", "HCIM"].forEach(function (m) {
      $("p-mult-" + m).value = p.accountMult[m] || 1;
    });
    $("p-discount").value = p.discountPct || 0;
  }

  /* ---------------- Logo ---------------- */
  function bindLogo() {
    var pending = null;
    $("logo-file").addEventListener("change", function () {
      var file = this.files && this.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        pending = reader.result;
        var img = document.querySelector("#logo-preview img");
        img.src = pending;
      };
      reader.readAsDataURL(file);
    });
    $("logo-apply").addEventListener("click", function () {
      if (!pending) { toast("Choose a logo image first.", false); return; }
      var cur = window.PakOwner.getSettings() || {};
      cur.site = Object.assign({}, window.PakOwner.SITE_DEFAULTS, cur.site, { logo: pending });
      window.PakOwner.saveSettings(cur);
      window.PakOwner.applyLogo(pending);
      toast("Logo applied site-wide");
    });
    $("logo-remove").addEventListener("click", function () {
      var cur = window.PakOwner.getSettings() || {};
      if (cur.site) delete cur.site.logo;
      window.PakOwner.saveSettings(cur);
      $("logo-file").value = "";
      loadLogoIntoForm();
      toast("Custom logo removed");
    });
  }

  function loadLogoIntoForm() {
    var s = window.PakOwner.getSettings() || {};
    var logo = (s.site && s.site.logo) || "../assets/icon/paksquad-icon.png";
    var img = document.querySelector("#logo-preview img");
    if (img) img.src = logo;
  }

  function loadSiteIntoForm(site) {
    var s = Object.assign({}, window.PakOwner.SITE_DEFAULTS, site || {});
    $("s-name").value = s.name;
    $("s-tagline").value = s.tagline;
    $("s-announcement").value = s.announcement;
    $("s-announcementColor").value = s.announcementColor;
    $("s-announcementPos").value = s.announcementPos;
    $("s-promoCode").value = s.promoCode;
    $("s-promoPct").value = s.promoPct;
    $("s-discord").value = s.discord;
  }

  function loadSettings() {
    var s = window.PakOwner.getSettings() || {};
    loadThemeIntoForm(s.theme);
    loadSiteIntoForm(s.site);
    loadPricingIntoForm(window.PakOwner.getPricing());
    buildIconList();
    loadLogoIntoForm();
  }

  /* ---------------- Prices (edit any price) ---------------- */
  function collectCatalog() {
    var items = [];
    var ps = (window.PakSquad && window.PakSquad.PRODUCTS) || {};
    var so = (window.PakSquad && window.PakSquad.SERVICE_OPTIONS) || {};
    Object.keys(ps).forEach(function (cat) {
      (ps[cat] || []).forEach(function (p) {
        items.push({ id: p.id, label: p.name + " (" + cat + ")", price: p.price });
      });
    });
    Object.keys(so).forEach(function (svcId) {
      (so[svcId].options || []).forEach(function (o) {
        items.push({ id: o.id, label: so[svcId].name + " — " + o.name, price: o.price });
      });
    });
    return items;
  }

  function buildPriceList() {
    var P = window.PakOwner;
    var list = $("prices-list");
    if (!list) return;
    var overrides = P.getPriceOverrides();
    var items = collectCatalog();
    if (!items.length) {
      list.innerHTML = '<p class="text-muted">Catalog not available yet. Open the site once so prices load, then come back here.</p>';
      return;
    }
    var html = items.map(function (it) {
      var val = overrides[it.id] != null ? overrides[it.id] : it.price;
      return '<div class="price-ov-row">' +
        '<div class="price-ov-name"><b>' + it.label + '</b><span class="price-ov-id">' + it.id + '</span></div>' +
        '<input type="number" min="0" step="0.01" value="' + val + '" data-price-id="' + it.id + '" data-orig="' + it.price + '">' +
        '<button class="btn btn-ghost btn-sm" data-price-reset="' + it.id + '">Reset</button>' +
        '</div>';
    }).join("");
    list.innerHTML = html;
  }

  function bindPrices() {
    var list = $("prices-list");
    if (!list) return;
    list.addEventListener("change", function (e) {
      var input = e.target.closest("input[data-price-id]");
      if (!input) return;
      var id = input.getAttribute("data-price-id");
      var v = parseFloat(input.value);
      if (isNaN(v) || v < 0) { toast("Invalid price.", false); return; }
      window.PakOwner.setPriceOverride(id, v);
      toast("Price updated: " + id);
    });
    list.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-price-reset]");
      if (!btn) return;
      var id = btn.getAttribute("data-price-reset");
      var cur = window.PakOwner.getSettings() || {};
      if (cur.prices) delete cur.prices[id];
      window.PakOwner.saveSettings(cur);
      buildPriceList();
      toast("Reset " + id + " to default");
    });
    $("prices-reset").addEventListener("click", function () {
      var cur = window.PakOwner.getSettings() || {};
      delete cur.prices;
      window.PakOwner.saveSettings(cur);
      buildPriceList();
      toast("All prices reset to defaults");
    });
  }

  /* ---------------- Members (owner only) ---------------- */
  function loadMembers() {
    var list = $("members-list");
    if (!list) return;
    var token = window.PakOwner.getOwnerToken();
    list.innerHTML = '<p class="text-muted">Loading members…</p>';
    fetch("/api/owner/members", { headers: { "Authorization": "Bearer " + token } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("not authorized")); })
      .then(function (data) { renderMembers(data, list); })
      .catch(function () {
        list.innerHTML = '<p style="color:var(--danger)">Could not load members. Make sure you are logged in as owner.</p>';
      });
  }

  function renderMembers(data, list) {
    var members = data.members || [];
    var guests = data.guestOrders || [];
    var recent = data.recentActivity || [];
    if (!members.length && !guests.length) {
      list.innerHTML = '<p class="text-muted">No members yet. When someone signs in with Discord or places an order, they will appear here.</p>';
      return;
    }
    var html = "";
    members.forEach(function (m) {
      var avatar = m.avatarUrl
        ? '<img src="' + m.avatarUrl + '" alt="" class="mem-avatar">'
        : '<span class="mem-avatar mem-avatar-ph">' + (m.name || "P").slice(0, 2).toUpperCase() + "</span>";
      var acts = (m.activity || []).slice(0, 6).map(function (a) {
        return "<li>" + new Date(a.at).toLocaleString() + " — <b>" + a.action + "</b> " + a.detail + "</li>";
      }).join("");
      html +=
        '<div class="member-card">' +
          '<div class="member-head">' + avatar +
            '<div><b>' + m.name + "</b><span class='text-muted'>" + (m.discordUsername || "") + (m.email ? " · " + m.email : "") + "</span></div>" +
          "</div>" +
          '<div class="member-stats">' +
            '<span><b>' + m.orders + "</b> orders</span>" +
            '<span><b>$' + (m.orderValue ? m.orderValue.toFixed(2) : "0.00") + "</b> spent</span>" +
            '<span><b>' + m.listings + "</b> listings</span>" +
            '<span><b>$' + (m.listingValue ? m.listingValue.toFixed(2) : "0.00") + "</b> listed</span>" +
            '<span>Joined ' + (m.joinedAt ? new Date(m.joinedAt).toLocaleDateString() : "—") + "</span>" +
          "</div>" +
          (acts ? "<ul class='member-activity'>" + acts + "</ul>" : "") +
        "</div>";
    });
    if (guests.length) {
      html += "<h4 style='margin-top:18px'>Guest orders</h4>";
      guests.slice(0, 20).forEach(function (o) {
        html += '<div class="member-card"><div class="member-head"><span class="mem-avatar mem-avatar-ph">GU</span><div><b>' + o.name + "</b><span class='text-muted'>" + (o.email || "") + "</span></div></div>" +
          '<div class="member-stats"><span><b>1</b> order</span><span><b>$' + (o.total ? o.total.toFixed(2) : "0.00") + "</b> spent</span><span>" + new Date(o.createdAt).toLocaleString() + "</span></div></div>";
      });
    }
    if (recent.length) {
      html += "<h4 style='margin-top:18px'>Recent activity</h4><ul class='member-activity'>";
      recent.slice(0, 25).forEach(function (a) {
        html += "<li>" + new Date(a.at).toLocaleString() + " — <b>" + (a.name || "Guest") + "</b> · " + a.action + " · " + a.detail + "</li>";
      });
      html += "</ul>";
    }
    list.innerHTML = html;
  }

  function bindMembers() {
    var btn = $("members-refresh");
    if (btn) btn.addEventListener("click", loadMembers);
  }

  /* ---------------- Orders (owner only) ---------------- */
  function ownerToken() {
    return window.PakOwner.getOwnerToken();
  }

  function loadOwnerOrders() {
    var list = $("orders-list");
    if (!list) return;
    list.innerHTML = '<p class="text-muted">Loading orders…</p>';
    fetch("/api/owner/orders", { headers: { "Authorization": "Bearer " + ownerToken() } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("not authorized")); })
      .then(function (data) { renderOwnerOrders(data.orders || [], list); })
      .catch(function () {
        list.innerHTML = '<p style="color:var(--danger)">Could not load orders. Make sure you are logged in as owner.</p>';
      });
  }

  function orderStatusBadge(status) {
    var st = String(status || "pending").toLowerCase();
    if (st === "completed") return '<span class="od-status od-st-ok">Done</span>';
    if (st === "refunded") return '<span class="od-status od-st-ref">Refunded</span>';
    return '<span class="od-status od-st-pend">Pending</span>';
  }

  function renderOwnerOrders(orders, list) {
    if (!orders.length) {
      list.innerHTML = '<p class="text-muted">No orders yet. When a customer places an order it will appear here.</p>';
      return;
    }
    var html = orders.map(function (o) {
      var items = (o.items || []).map(function (i) { return String(i.name || i.id || "Item"); }).join(", ") || "—";
      var act = "";
      if (o.status !== "refunded") {
        act = '<div class="owner-row" style="gap:8px;margin-top:10px">' +
          (o.userId ? '<button class="btn btn-ghost btn-sm" data-order-refund="' + o.id + '">Refund (USDT back)</button>' : '<span class="text-muted" style="font-size:.78rem">Guest order — no wallet to refund</span>') +
          (o.status !== "completed" ? '<button class="btn btn-ghost btn-sm" data-order-complete="' + o.id + '">Mark Complete</button>' : "") +
        "</div>";
      }
      return '<div class="member-card">' +
        '<div class="member-head"><span class="mem-avatar mem-avatar-ph">' + (o.name || "G").slice(0, 2).toUpperCase() + '</span>' +
          "<div><b>" + (o.name || "Guest") + "</b><span class='text-muted'>" + (o.email || "") + " · " + o.id + "</span></div>" + orderStatusBadge(o.status) +
        "</div>" +
        '<div class="member-stats">' +
          "<span><b>$" + (o.total ? o.total.toFixed(2) : "0.00") + "</b> total</span>" +
          "<span><b>" + (o.category || "boosting") + "</b> category</span>" +
          "<span>" + new Date(o.createdAt).toLocaleString() + "</span>" +
        "</div>" +
        '<div class="text-muted" style="font-size:.8rem;margin-top:6px">' + items + "</div>" +
        act +
      "</div>";
    }).join("");
    list.innerHTML = html;
  }

  function bindOrders() {
    var list = $("orders-list");
    if (!list) return;
    var btn = $("orders-refresh");
    if (btn) btn.addEventListener("click", loadOwnerOrders);

    list.addEventListener("click", function (e) {
      var refund = e.target.closest("[data-order-refund]");
      if (refund) {
        var id = refund.getAttribute("data-order-refund");
        if (!window.confirm("Refund this order? The USDT will be added back to the member's wallet.")) return;
        refund.disabled = true;
        refund.textContent = "Refunding…";
        fetch("/api/owner/refund", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + ownerToken() },
          body: JSON.stringify({ orderId: id })
        }).then(function (r) { return r.json().catch(function () { return {}; }); })
          .then(function (d) {
            if (!d.ok) { toast((d && d.error) || "Refund failed.", false); loadOwnerOrders(); return; }
            toast("Refunded $" + (d.refunded ? d.refunded.toFixed(2) : "0.00") + " back to the member's wallet.");
            loadOwnerOrders();
          });
        return;
      }
      var complete = e.target.closest("[data-order-complete]");
      if (complete) {
        var cid = complete.getAttribute("data-order-complete");
        complete.disabled = true;
        complete.textContent = "Marking…";
        fetch("/api/owner/orders/complete", {
          method: "POST",
          headers: { "Content-Type": "application/json", "Authorization": "Bearer " + ownerToken() },
          body: JSON.stringify({ orderId: cid })
        }).then(function (r) { return r.json().catch(function () { return {}; }); })
          .then(function (d) {
            if (!d.ok) { toast((d && d.error) || "Could not mark complete.", false); loadOwnerOrders(); return; }
            toast("Order marked as completed.");
            loadOwnerOrders();
          });
        return;
      }
    });

    var clear = $("orders-clear");
    if (clear) clear.addEventListener("click", function () {
      if (!window.confirm("Delete the ENTIRE order history? This cannot be undone.")) return;
      clear.disabled = true;
      clear.textContent = "Clearing…";
      fetch("/api/owner/orders/clear", {
        method: "POST",
        headers: { "Authorization": "Bearer " + ownerToken() }
      }).then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (d) {
          if (!d.ok) { toast("Could not clear order history.", false); }
          else toast("Order history cleared.");
          loadOwnerOrders();
        });
    });
  }

  /* ---------------- Staff (owner only) ---------------- */
  function loadStaff() {
    var list = $("staff-list");
    if (!list) return;
    list.innerHTML = '<p class="text-muted">Loading members…</p>';
    fetch("/api/owner/staff", { headers: { "Authorization": "Bearer " + ownerToken() } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("not authorized")); })
      .then(function (data) { renderStaff(data.users || [], list); })
      .catch(function () {
        list.innerHTML = '<p style="color:var(--danger)">Could not load members. Make sure you are logged in as owner.</p>';
      });
  }

  function renderStaff(users, list) {
    if (!users.length) {
      list.innerHTML = '<p class="text-muted">No registered members yet.</p>';
      return;
    }
    var html = users.map(function (u) {
      var avatar = u.avatarUrl
        ? '<img src="' + u.avatarUrl + '" alt="" class="mem-avatar">'
        : '<span class="mem-avatar mem-avatar-ph">' + (u.name || "P").slice(0, 2).toUpperCase() + "</span>";
      var isStaff = u.role === "staff";
      var badge = isStaff
        ? '<span class="od-status od-st-ok">Staff</span>'
        : '<span class="od-status od-st-pend">Member</span>';
      var btn = isStaff
        ? '<button class="btn btn-ghost btn-sm" data-staff-demote="' + u.id + '">Remove Staff</button>'
        : '<button class="btn btn-primary btn-sm" data-staff-promote="' + u.id + '">Make Staff</button>';
      return '<div class="member-card">' +
        '<div class="member-head">' + avatar +
          "<div><b>" + (u.name || "PakMember") + "</b><span class='text-muted'>" + (u.discordUsername || "") + (u.email ? " · " + u.email : "") + "</span></div>" +
          badge +
        "</div>" +
        '<div class="member-stats">' +
          '<span>Joined ' + (u.joinedAt ? new Date(u.joinedAt).toLocaleDateString() : "—") + "</span>" +
        "</div>" +
        '<div style="margin-top:10px">' + btn + "</div>" +
      "</div>";
    }).join("");
    list.innerHTML = html;
  }

  function changeStaffRole(userId, action) {
    if (!window.confirm(action === "add" ? "Promote this member to staff?" : "Remove this member from staff?")) return;
    fetch("/api/owner/staff", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + ownerToken() },
      body: JSON.stringify({ userId: userId, action: action })
    }).then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (d) {
        if (!d.ok) { toast((d && d.error) || "Could not update staff role.", false); loadStaff(); return; }
        toast(action === "add" ? "Member promoted to staff." : "Member removed from staff.");
        loadStaff();
      });
  }

  function bindStaff() {
    var list = $("staff-list");
    if (!list) return;
    var btn = $("staff-refresh");
    if (btn) btn.addEventListener("click", loadStaff);

    list.addEventListener("click", function (e) {
      var promote = e.target.closest("[data-staff-promote]");
      if (promote) { changeStaffRole(promote.getAttribute("data-staff-promote"), "add"); return; }
      var demote = e.target.closest("[data-staff-demote]");
      if (demote) { changeStaffRole(demote.getAttribute("data-staff-demote"), "remove"); return; }
    });
  }

  /* ---------------- Toasts ---------------- */
  function toast(msg) {
    var wrap = document.querySelector(".toast-wrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
    var t = document.createElement("div");
    t.className = "toast";
    t.style.borderLeftColor = "var(--accent)";
    t.textContent = msg;
    wrap.appendChild(t);
    setTimeout(function () { t.classList.add("out"); }, 2400);
    setTimeout(function () { t.remove(); }, 2700);
  }

  /* ---------------- Init ---------------- */
  var inited = false;
  function init() {
    if (inited) return;
    inited = true;
    bindLogin();
    bindTheme();
    bindIcons();
    bindSite();
    bindPricing();
    bindPrices();
    bindMembers();
    bindOrders();
    bindStaff();
    bindLogo();

    $("logout").addEventListener("click", function () {
      try { sessionStorage.removeItem(AUTH_KEY); sessionStorage.removeItem(OWNER_TOKEN_KEY); localStorage.removeItem(OWNER_TOKEN_KEY); } catch (e) {}
      setView("login");
    });
    $("logout-all").addEventListener("click", function () {
      window.PakOwner.resetAll();
    });

    $("theme-tab").addEventListener("click", function () { switchTab("theme"); });
    $("icons-tab").addEventListener("click", function () { switchTab("icons"); });
    $("site-tab").addEventListener("click", function () { switchTab("site"); });
    $("pricing-tab").addEventListener("click", function () { switchTab("pricing"); });
    $("prices-tab").addEventListener("click", function () { switchTab("prices"); });
    $("members-tab").addEventListener("click", function () { switchTab("members"); });
    $("orders-tab").addEventListener("click", function () { switchTab("orders"); });
    $("staff-tab").addEventListener("click", function () { switchTab("staff"); });
    $("logo-tab").addEventListener("click", function () { switchTab("logo"); });

    if (isAuthed()) {
      setView("panel");
      switchTab("theme");
      loadSettings();
    } else {
      setView("login");
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
