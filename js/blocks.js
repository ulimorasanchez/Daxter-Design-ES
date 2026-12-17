/* =========================================================================
   DAXTER DESIGN — page sections ("blocks")
   -------------------------------------------------------------------------
   The Home and About pages are built from a list of sections stored in
   content/home.json and content/about.json. Edit and reorder them in the
   TinaCMS admin. This file turns each section into HTML using the same
   classes the site already had, so the look does not change.
   ========================================================================= */
(function () {
  var timers = [];

  function stopTimers() {
    timers.forEach(clearInterval);
    timers = [];
  }

  function link(href) {
    var external = /^https?:\/\//i.test(href || "");
    return 'href="' + esc(href || "#") + '"' + (external ? ' target="_blank" rel="noopener"' : "");
  }

  /* Blank line = new paragraph, single line break = <br> */
  function paragraphs(text) {
    return String(text || "")
      .split(/\n\s*\n/)
      .map(function (p) { return p.trim(); })
      .filter(Boolean)
      .map(function (p) { return "<p>" + esc(p).replace(/\n/g, "<br>") + "</p>"; })
      .join("");
  }

  function imgSize(size) {
    if (size === "large") return "block-img block-img-lg";
    if (size === "small") return "brand-icon";
    return "block-img block-img-md";
  }

  var RENDER = {
    hero: function (b, L) {
      var p = function (k) { return pick(b, k, L); };
      var btn1 = p("button1Text") ? '<a href="' + esc(b.button1Link || "#") + '" class="btn btn-primary">' + esc(p("button1Text")) + "</a>" : "";
      var btn2 = p("button2Text") ? '<a href="' + esc(b.button2Link || "#") + '" class="btn btn-ghost">' + esc(p("button2Text")) + "</a>" : "";
      var actions = (btn1 || btn2) ? '<div class="hero-actions">' + btn1 + btn2 + "</div>" : "";
      var art = b.image
        ? '<div class="hero-art"><img src="' + esc(b.image) + '" alt="' + esc(b.imageAlt || "") + '" class="hero-photo"></div>'
        : "";
      return '<section class="hero"><div class="container hero-grid"' +
        (b.image ? "" : ' style="grid-template-columns:1fr"') + "><div>" +
        "<h1>" + esc(p("title")) + "</h1>" +
        (p("subtitle") ? '<p class="hero-sub">' + esc(p("subtitle")) + "</p>" : "") +
        actions + "</div>" + art + "</div></section>";
    },

    pageTitle: function (b, L) {
      return '<section class="page-hero"><h1>' + esc(pick(b, "title", L)) + "</h1>" +
        (pick(b, "subtitle", L) ? "<p>" + esc(pick(b, "subtitle", L)) + "</p>" : "") + "</section>";
    },

    textImage: function (b, L) {
      var text = "<div>" +
        (pick(b, "heading", L) ? "<h2>" + esc(pick(b, "heading", L)) + "</h2>" : "") +
        paragraphs(pick(b, "text", L)) + "</div>";
      var pic = b.image
        ? '<div class="blob-wrap' + (b.wiggle ? " wobble" : "") + '"><img src="' + esc(b.image) +
          '" class="' + imgSize(b.imageSize) + '" alt="' + esc(b.imageAlt || "") + '"></div>'
        : "";
      var inner = b.imageSide === "left" ? pic + text : text + pic;
      return '<section><div class="container about-hero block-split"' +
        (b.image ? "" : ' style="grid-template-columns:1fr"') + ">" + inner + "</div></section>";
    },

    text: function (b, L) {
      var center = b.align === "center" ? ' style="text-align:center"' : "";
      return "<section><div class=\"container\"" + center + ">" +
        (pick(b, "heading", L) ? '<div class="section-head"><h2>' + esc(pick(b, "heading", L)) + "</h2></div>" : "") +
        paragraphs(pick(b, "text", L)) + "</div></section>";
    },

    image: function (b, L) {
      if (!b.image) return "";
      var cap = pick(b, "caption", L);
      return '<section><div class="container" style="text-align:center"><img src="' + esc(b.image) +
        '" class="' + (b.size === "small" ? "block-img block-img-md" : imgSize(b.size === "large" ? "large" : "medium")) +
        '" alt="' + esc(b.imageAlt || cap || "") + '">' +
        (cap ? '<p style="color:var(--gray-soft);margin-top:10px">' + esc(cap) + "</p>" : "") +
        "</div></section>";
    },

    button: function (b, L) {
      return '<section><div class="container" style="text-align:center"><a ' + link(b.link) +
        ' class="btn ' + (b.style === "ghost" ? "btn-ghost" : "btn-primary") + '">' +
        esc(pick(b, "text", L)) + "</a></div></section>";
    },

    featuredVideos: function (b, L) {
      var n = Math.max(1, parseInt(b.count, 10) || 1);
      var list = (window.DEFAULT_VIDEOS || []).filter(function (v) { return v.featured; }).slice(0, n);
      var cards = list.map(function (v) {
        return '<div class="video-card"><div class="thumb"><img src="' + esc(v.thumb) + '" alt="' + esc(v.title) + '"></div>' +
          "<h3>" + esc(v.title) + '</h3><p class="desc">' + esc(v.description) + "</p>" +
          '<a href="' + esc(v.url) + '" target="_blank" class="btn btn-primary">Watch</a></div>';
      }).join("");
      return '<section><div class="container"><div class="section-head"><h2>' + esc(pick(b, "heading", L)) + "</h2></div>" +
        (n > 1 ? '<div class="grid-4">' + cards + "</div>" : "<div>" + cards + "</div>") + "</div></section>";
    },

    featuredStickers: function (b, L) {
      return '<section><div class="container"><div class="section-head"><h2>' + esc(pick(b, "heading", L)) + "</h2></div>" +
        '<div class="featured-sticker-gallery-wrapper" data-sticker-show>' +
        '<button class="btn btn-sm btn-ghost" data-prev>Prev</button>' +
        '<div class="featured-sticker-gallery"></div>' +
        '<button class="btn btn-sm btn-ghost" data-next>Next</button>' +
        "</div></div></section>";
    }
  };

  /* Auto rotating sticker slideshow (same behavior as before) */
  function startSlideshow(root) {
    var stickers = window.DEFAULT_STICKERS || [];
    var gallery = root.querySelector(".featured-sticker-gallery");
    if (!stickers.length) { root.style.display = "none"; return; }
    var current = 0, timer;

    function show() {
      var s = stickers[current];
      gallery.innerHTML = "";
      var img = document.createElement("img");
      img.src = s.img;
      img.alt = s.name;
      img.onclick = function () { window.open(s.etsy, "_blank"); };
      gallery.appendChild(img);
    }
    function step(d) { current = (current + d + stickers.length) % stickers.length; show(); }
    function start() { timer = setInterval(function () { step(1); }, 4000); timers.push(timer); }
    function restart() { clearInterval(timer); start(); }

    root.querySelector("[data-next]").onclick = function () { step(1); restart(); };
    root.querySelector("[data-prev]").onclick = function () { step(-1); restart(); };
    show();
    start();
  }

  function render(lang) {
    var mount = document.getElementById("pageBlocks");
    if (!mount) return;
    var page = (window.PAGES || {})[mount.getAttribute("data-page")] || {};
    var blocks = page.blocks || [];
    stopTimers();
    mount.innerHTML = blocks.map(function (b) {
      var fn = RENDER[b._template];
      return fn ? fn(b, lang) : "";
    }).join("");
    mount.querySelectorAll("[data-sticker-show]").forEach(startSlideshow);
  }

  document.addEventListener("langchange", function (e) { render(e.detail.lang); });
})();
