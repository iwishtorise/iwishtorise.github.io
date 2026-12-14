(function () {
  var cfg = window.IWISH_LINKS || {};
  var sectionsEl = document.getElementById("sections");

  var avatar = document.getElementById("avatar");
  avatar.src = cfg.avatar || "avatar.jpg";
  document.getElementById("brand").textContent = cfg.brand || "iwishtorise";
  document.getElementById("handle").textContent = cfg.handle || "";
  document.getElementById("bio").textContent = cfg.bio || "";
  document.title = (cfg.brand || "iwishtorise") + " — links";

  function trackClick(slug) {
    var base = window.IWISH_TRACKING_URL || "";
    if (!base) return;
    try {
      fetch(base.replace(/\/$/, "") + "/api/track/click", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: slug }),
        keepalive: true,
      }).catch(function () {});
    } catch (e) { /* tracking must never break navigation */ }
  }

  var delay = 0;
  (cfg.sections || []).forEach(function (section) {
    var title = document.createElement("h2");
    title.className = "section-title";
    title.textContent = section.title;
    sectionsEl.appendChild(title);

    (section.links || []).forEach(function (link) {
      var hasUrl = !!(link.url && link.url.trim());
      var a = document.createElement(hasUrl ? "a" : "div");
      a.className = "link-card" + (hasUrl ? "" : " is-disabled");
      a.style.animationDelay = Math.min(delay, 480) + "ms";
      delay += 45;

      if (hasUrl) {
        a.href = link.url;
        a.rel = "noopener";
        a.target = "_blank";
        a.addEventListener("click", function () { trackClick(link.slug); });
      }

      var body = document.createElement("span");
      body.className = "link-text";
      var label = document.createElement("span");
      label.className = "link-label";
      label.textContent = link.label;
      body.appendChild(label);
      if (link.description) {
        var desc = document.createElement("span");
        desc.className = "link-desc";
        desc.style.display = "block";
        desc.textContent = link.description;
        body.appendChild(desc);
      }
      a.appendChild(body);

      if (link.status === "in-development") {
        var badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = "In development";
        a.appendChild(badge);
      } else if (link.status === "soon" || !hasUrl) {
        var soon = document.createElement("span");
        soon.className = "badge soon";
        soon.textContent = "Soon";
        a.appendChild(soon);
      }

      if (hasUrl) {
        var chevron = document.createElement("span");
        chevron.className = "chevron";
        chevron.setAttribute("aria-hidden", "true");
        chevron.textContent = "›";
        a.appendChild(chevron);
      }

      sectionsEl.appendChild(a);
    });
  });
})();
