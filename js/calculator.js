(function () {
  "use strict";

  var state = {
    skill: "attack",
    mode: "Main",
    startLvl: 1,
    endLvl: 99,
    startUnit: "lvl",
    endUnit: "lvl"
  };

  var RING_CIRC = 490.1;
  var MAX_XP = 13034431;

  var $ = function (id) { return document.getElementById(id); };

  function skillData(id) {
    for (var i = 0; i < window.PakSkills.SKILLS.length; i++) {
      if (window.PakSkills.SKILLS[i].id === id) return window.PakSkills.SKILLS[i];
    }
    return null;
  }

  function xpForLevel(l) { return window.OSRSXP.xpForLevel(l); }

  /* ---------------- Skill grid ---------------- */
  function renderGrid() {
    var grid = $("calc-skills");
    var pricing = window.PakOwner.getPricing();
    grid.innerHTML = "";
    window.PakSkills.SKILLS.forEach(function (s) {
      var on = !pricing.skills[s.id] || pricing.skills[s.id].enabled !== false;
      var cell = document.createElement("div");
      cell.className = "skill-cell" + (state.skill === s.id ? " active" : "") + (on ? "" : " disabled");
      cell.dataset.skill = s.id;
      var img = document.createElement("img");
      img.src = s.icon;
      img.alt = s.name;
      var b = document.createElement("b");
      b.textContent = s.name;
      cell.appendChild(img);
      cell.appendChild(b);
      if (on) cell.addEventListener("click", function () {
        state.skill = s.id;
        document.querySelectorAll(".skill-cell").forEach(function (c) { c.classList.remove("active"); });
        cell.classList.add("active");
        updateAll();
      });
      grid.appendChild(cell);
    });
    $("skill-count").textContent = window.PakSkills.SKILLS.length + " skills";
  }

  /* ---------------- Mode tabs ---------------- */
  function bindModeTabs() {
    document.querySelectorAll(".mode-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".mode-tab").forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        state.mode = btn.dataset.mode;
        updateAll();
      });
    });
  }

  /* ---------------- Unit toggles ---------------- */
  function bindUnitToggles() {
    document.querySelectorAll(".lvxp-toggle").forEach(function (wrap) {
      wrap.querySelectorAll("button").forEach(function (btn) {
        btn.addEventListener("click", function () {
          wrap.querySelectorAll("button").forEach(function (b) { b.classList.remove("active"); });
          btn.classList.add("active");
          var side = wrap.dataset.side;
          state[side + "Unit"] = btn.dataset.type;
          renderInputs();
          updateAll();
        });
      });
    });
  }

  /* ---------------- Sliders / inputs ---------------- */
  function bindSliders() {
    var start = $("slider-start"), end = $("slider-end");
    start.addEventListener("input", function () { state.startLvl = +start.value; updateAll(); });
    end.addEventListener("input", function () { state.endLvl = +end.value; updateAll(); });

    $("input-start").addEventListener("input", function () {
      var v = +$("input-start").value;
      if (state.startUnit === "lvl") {
        state.startLvl = clampLvl(v, 1, 98, false);
      } else {
        state.startLvl = window.OSRSXP.levelFromXp(v || 0);
      }
      updateAll();
    });
    $("input-end").addEventListener("input", function () {
      var v = +$("input-end").value;
      if (state.endUnit === "lvl") {
        state.endLvl = clampLvl(v, 2, 99, true);
      } else {
        var lvl = window.OSRSXP.levelFromXp(v || 0);
        if (v >= MAX_XP) lvl = 99;
        state.endLvl = lvl;
      }
      updateAll();
    });
  }

  function clampLvl(v, min, max, isEnd) {
    v = Math.min(max, Math.max(min, Math.round(v || min)));
    if (isEnd) { if (v <= state.startLvl) v = state.startLvl + 1; }
    else { if (v >= state.endLvl) v = state.endLvl - 1; }
    return v;
  }

  function renderInputs() {
    var si = $("input-start"), ei = $("input-end");
    $("start-unit").textContent = state.startUnit === "lvl" ? "LV" : "XP";
    $("end-unit").textContent = state.endUnit === "lvl" ? "LV" : "XP";
    var minXp = 0, maxXp = MAX_XP;
    if (state.startUnit === "xp") {
      si.value = xpForLevel(state.startLvl);
      si.min = minXp; si.max = xpForLevel(state.endLvl) - 1;
      si.placeholder = "0";
    } else {
      si.value = state.startLvl;
      si.min = 1; si.max = Math.max(1, state.endLvl - 1);
    }
    if (state.endUnit === "xp") {
      ei.value = xpForLevel(state.endLvl);
      ei.min = xpForLevel(state.startLvl) + 1; ei.max = maxXp;
    } else {
      ei.value = state.endLvl;
      ei.min = Math.min(99, state.startLvl + 1); ei.max = 99;
    }
    $("slider-start").value = state.startLvl;
    $("slider-end").value = state.endLvl;
  }

  function setSliderFill() {
    var s = $("slider-start"), e = $("slider-end");
    var sp = (state.startLvl - 1) / 97 * 100;
    var ep = (state.endLvl - 2) / 97 * 100;
    s.style.setProperty("--fill", sp + "%");
    e.style.setProperty("--fill", ep + "%");
  }

  /* ---------------- Rings ---------------- */
  function setRing(ringId, progress) {
    var ring = $(ringId);
    progress = Math.max(0, Math.min(1, progress));
    ring.style.strokeDashoffset = RING_CIRC * (1 - progress);
  }

  /* ---------------- Update everything ---------------- */
  function updateAll() {
    var s = state;
    if (s.startLvl >= s.endLvl) s.startLvl = s.endLvl - 1;
    if (s.endLvl <= s.startLvl) s.endLvl = s.startLvl + 1;

    var xpStart = xpForLevel(s.startLvl);
    var xpEnd = xpForLevel(s.endLvl);
    var needed = xpEnd - xpStart;

    var quote = window.PakOwner.calcPrice(s.skill, s.startLvl, s.endLvl, s.mode);

    setRing("ring-start", xpStart / MAX_XP);
    setRing("ring-end", xpEnd / MAX_XP);
    $("ring-start-val").textContent = s.startUnit === "lvl" ? s.startLvl : window.OSRSXP.fmtShort(xpStart);
    $("ring-end-val").textContent = s.endUnit === "lvl" ? s.endLvl : window.OSRSXP.fmtShort(xpEnd);

    $("sum-skill").textContent = skillData(s.skill).name;
    $("sum-start").textContent = window.OSRSXP.fmt(xpStart);
    $("sum-needed").textContent = window.OSRSXP.fmt(needed);
    $("sum-end").textContent = window.OSRSXP.fmt(xpEnd);
    $("sum-price").textContent = "$" + quote.price.toFixed(2);

    renderInputs();
    setSliderFill();
  }

  /* ---------------- Calculate Training ---------------- */
  function buildResults() {
    var s = state;
    var sk = skillData(s.skill);
    var xpStart = xpForLevel(s.startLvl);
    var xpEnd = xpForLevel(s.endLvl);
    var needed = xpEnd - xpStart;
    var quote = window.PakOwner.calcPrice(s.skill, s.startLvl, s.endLvl, s.mode);

    var mult = quote.mult;
    var priceBase = window.PakOwner.calcPrice(s.skill, s.startLvl, s.endLvl, "Main").price;

    var methods = (sk.methods && sk.methods.length) ? sk.methods.slice(0, 4) : [];
    var methodHtml = methods.length
      ? "<ul class='method-list'>" + methods.map(function (m) { return "<li>" + m.name + "</li>"; }).join("") + "</ul>"
      : "<p>Best methods confirmed in Discord by our players.</p>";

    $("calc-results").innerHTML =
      '<div class="result-card stat-card">' +
        '<div class="stat"><span>Skill</span><b>' + sk.name + '</b></div>' +
        '<div class="stat"><span>Levels</span><b>' + s.startLvl + ' → ' + s.endLvl + '</b></div>' +
        '<div class="stat"><span>XP Needed</span><b>' + window.OSRSXP.fmt(needed) + '</b></div>' +
        '<div class="stat"><span>Account</span><b>' + s.mode + '</b></div>' +
        '<div class="stat"><span>Est. Price</span><b class="neon-green">$' + quote.price.toFixed(2) + '</b></div>' +
      '</div>' +
      '<div class="result-card">' +
        '<h4>Recommended Methods</h4>' + methodHtml +
        '<p class="price-note">Rated at $' + (priceBase / (needed / 1000)).toFixed(4) + ' per 1K XP (Main), x' + mult + ' for ' + s.mode + (quote.discountPct ? ', ' + quote.discountPct + '% store discount applied' : '') + '.</p>' +
      '</div>';

    var wrap = document.querySelector(".toast-wrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
  }

  /* ---------------- Order ---------------- */
  function addOrderToCart() {
    var s = state;
    var sk = skillData(s.skill);
    var quote = window.PakOwner.calcPrice(s.skill, s.startLvl, s.endLvl, s.mode);
    if (!quote.enabled) { window.PakSquad.toast("That skill is currently unavailable.", false); return; }

    var cart = window.PakSquad.getCart();
    var item = {
      id: "calc-" + s.skill + "-" + s.startLvl + "-" + s.endLvl + "-" + s.mode,
      img: sk.icon,
      name: sk.name + " Powerleveling (" + s.startLvl + "→" + s.endLvl + ", " + s.mode + ")",
      price: +quote.price.toFixed(2),
      qty: 1
    };
    var found = null;
    for (var i = 0; i < cart.length; i++) if (cart[i].id === item.id) found = cart[i];
    if (found) found.qty += 1;
    else cart.push(item);

    localStorage.setItem("paksquad_cart", JSON.stringify(cart));
    window.PakSquad.renderCart();
    window.PakSquad.toast("Added to cart: " + item.name);
    window.PakSquad.openCart();
  }

  /* ---------------- Init ---------------- */
  function init() {
    renderGrid();
    bindModeTabs();
    bindUnitToggles();
    bindSliders();
    updateAll();

    $("calc-btn").addEventListener("click", buildResults);
    $("order-btn").addEventListener("click", addOrderToCart);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
