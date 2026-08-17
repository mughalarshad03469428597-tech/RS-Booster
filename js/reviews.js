/* reviews.js — PakSquad customer reviews (Add Review + live list) */
(function () {
  "use strict";

  function $(id) { return document.getElementById(id); }
  function token() { return localStorage.getItem("paksquad_token"); }

  function toast(msg, ok) {
    if (window.PakSquad && window.PakSquad.toast) window.PakSquad.toast(msg, ok);
  }

  function openAuth() {
    if (window.PakSquad && window.PakSquad.openAuth) window.PakSquad.openAuth();
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function starsHtml(n) {
    var full = Math.max(0, Math.min(5, Math.floor(Number(n) || 0)));
    var out = "";
    for (var i = 0; i < 5; i++) out += i < full ? "★" : "☆";
    return out;
  }

  function loadReviews() {
    var list = $("reviews-list");
    if (!list) return;
    fetch("/api/reviews")
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.reviews || !d.reviews.length) { list.innerHTML = ""; return; }
        list.innerHTML = d.reviews.slice(0, 30).map(function (rv) {
          var initials = (rv.name || "C").slice(0, 2).toUpperCase();
          var avatar = rv.avatarUrl
            ? '<span class="avatar"><img src="' + esc(rv.avatarUrl) + '" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%"></span>'
            : '<span class="avatar">' + esc(initials) + "</span>";
          return '<div class="review user-review">' +
            '<div class="stars">' + starsHtml(rv.stars) + "</div>" +
            '<p class="body">' + esc(rv.text) + "</p>" +
            '<div class="who">' + avatar + "<div><b>" + esc(rv.name) + "</b><span>" + esc(rv.category) + "</span></div></div>" +
          "</div>";
        }).join("");
      })
      .catch(function () {});
  }

  function closeReviewModal() {
    var modal = document.getElementById("modal-review");
    if (modal) modal.remove();
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.remove("show");
  }

  function openReviewModal() {
    var overlay = document.getElementById("overlay");
    if (overlay) overlay.classList.add("show");
    var modal = document.createElement("div");
    modal.className = "modal";
    modal.id = "modal-review";
    modal.innerHTML =
      '<div class="modal-card" style="max-width:460px">' +
        '<h2>Leave a Review</h2>' +
        '<p class="sub">How was your PakSquad experience?</p>' +
        '<div class="review-rating" id="review-stars">' +
          [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" class="rstar" data-star="' + n + '">★</button>'; }).join("") +
        "</div>" +
        '<p class="review-star-label" id="review-star-label">Tap a star to rate</p>' +
        '<div class="form-group"><label for="review-text">Your review</label>' +
          '<textarea id="review-text" rows="4" maxlength="1000" placeholder="Share your experience…" style="width:100%;resize:vertical;background:var(--bg-card);border:1px solid var(--border-soft);border-radius:10px;color:var(--text);padding:10px 12px;font-size:.9rem;font-family:inherit;outline:none"></textarea>' +
        "</div>" +
        '<div class="form-group"><label for="review-cat">Which service?</label>' +
          '<select id="review-cat" class="form-control">' +
            '<option value="Skills">Skills</option>' +
            '<option value="Gold">Gold</option>' +
            '<option value="Quest">Quest</option>' +
            '<option value="Account">Account</option>' +
            '<option value="Services" selected>Services</option>' +
          "</select>" +
        "</div>" +
        '<button class="btn btn-gold btn-lg" style="width:100%" id="review-submit">Submit Review</button>' +
        '<button class="btn btn-ghost btn-sm mt-2" style="width:100%" data-review-close>Cancel</button>' +
      "</div>";
    document.body.appendChild(modal);

    var sel = 0;
    var stars = modal.querySelectorAll(".rstar");
    var labels = ["", "Poor", "Fair", "Good", "Great", "Excellent!"];
    stars.forEach(function (s) {
      s.addEventListener("click", function () {
        sel = parseInt(s.getAttribute("data-star"), 10);
        stars.forEach(function (o, i) { o.classList.toggle("sel", i < sel); });
        var lbl = $("review-star-label");
        if (lbl) lbl.textContent = labels[sel] || "Tap a star to rate";
      });
    });

    $("review-submit").addEventListener("click", function () {
      var text = ($("review-text").value || "").trim();
      if (!sel) { toast("Please pick a star rating.", false); return; }
      if (!text) { toast("Please write a short review.", false); return; }
      var btn = $("review-submit");
      btn.disabled = true;
      btn.textContent = "Submitting…";
      fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token() },
        body: JSON.stringify({ stars: sel, text: text, category: $("review-cat").value })
      }).then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (d) {
          if (!d.ok) {
            toast((d && d.error) || "Could not submit review.", false);
            btn.disabled = false;
            btn.textContent = "Submit Review";
            return;
          }
          closeReviewModal();
          toast("Thanks for your review!");
          loadReviews();
        })
        .catch(function () {
          btn.disabled = false;
          btn.textContent = "Submit Review";
          toast("Could not submit review.", false);
        });
    });

    var closeBtn = modal.querySelector("[data-review-close]");
    if (closeBtn) closeBtn.addEventListener("click", closeReviewModal);
    modal.addEventListener("click", function (e) { if (e.target === modal) closeReviewModal(); });
  }

  function bind() {
    var btn = $("add-review-btn");
    if (btn) {
      btn.addEventListener("click", function () {
        if (!token()) {
          toast("Please login with Discord to leave a review.", false);
          openAuth();
          return;
        }
        openReviewModal();
      });
    }
    loadReviews();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bind);
  else bind();
})();
