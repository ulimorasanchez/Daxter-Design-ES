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

  /* The character that sits on the purple banners */
  function character(b) {
    var src = b.image || (window.SITE && window.SITE.characterImage) || "";
    return src ? '<img class="banner-character" src="' + esc(src) + '" alt="' + esc(b.imageAlt || "") + '">' : "";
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
      return '<section class="banner-section"><div class="container"><div class="banner">' +
        "<h1>" + esc(p("title")) + "</h1>" +
        (p("subtitle") ? '<p class="hero-sub">' + esc(p("subtitle")) + "</p>" : "") +
        actions + character(b) + "</div></div></section>";
    },

    pageTitle: function (b, L) {
      return '<section class="page-hero"><h1>' + esc(pick(b, "title", L)) + "</h1>" +
        (pick(b, "subtitle", L) ? "<p>" + esc(pick(b, "subtitle", L)) + "</p>" : "") + character(b) + "</section>";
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

    stickersVideos: function (b, L) {
      var perView = Math.max(1, parseInt(b.perView, 10) || 6);
      var cols = perView <= 4 ? perView : (perView % 4 === 0 ? 4 : 3);
      var n = Math.max(1, parseInt(b.videoCount, 10) || 1);
      var vids = (window.DEFAULT_VIDEOS || []).filter(function (v) { return v.featured; }).slice(0, n);
      var cards = vids.map(function (v) {
        return '<div class="video-card"><div class="thumb"><img src="' + esc(v.thumb) + '" alt="' + esc(v.title) + '"></div>' +
          "<h3>" + esc(v.title) + '</h3><p class="desc">' + esc(v.description) + "</p>" +
          '<a href="' + esc(v.url) + '" target="_blank" rel="noopener" class="btn btn-sm btn-primary">Watch</a></div>';
      }).join("");
      var moreS = pick(b, "stickersMore", L), moreV = pick(b, "videosMore", L);
      return '<section><div class="container"><div class="showcase">' +
        '<div class="panel" data-sticker-tiles data-per-view="' + perView + '" data-seconds="' + (parseFloat(b.seconds) || 5) + '" style="--cols:' + cols + '">' +
          '<div class="panel-head"><h2>' + esc(pick(b, "stickersHeading", L)) + "</h2></div>" +
          '<div class="sticker-tiles"></div>' +
          '<div class="panel-controls"><button class="round-btn" data-prev aria-label="Previous">&#8249;</button>' +
          '<div class="dots"></div><button class="round-btn" data-next aria-label="Next">&#8250;</button></div>' +
          (moreS ? '<a href="shop.html" class="btn btn-ghost btn-more">' + esc(moreS) + "</a>" : "") +
        "</div>" +
        '<div class="panel"><div class="panel-head"><h2>' + esc(pick(b, "videosHeading", L)) + "</h2></div>" +
          cards +
          (moreV ? '<a href="videos.html" class="btn btn-ghost btn-more">' + esc(moreV) + "</a>" : "") +
        "</div></div></div></section>";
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

  /* Small sticker squares that rotate every few seconds, with back / next */
  function startTiles(root) {
    var stickers = window.DEFAULT_STICKERS || [];
    var perView = parseInt(root.getAttribute("data-per-view"), 10) || 4;
    var seconds = parseFloat(root.getAttribute("data-seconds")) || 5;
    var grid = root.querySelector(".sticker-tiles");
    var dots = root.querySelector(".dots");
    var controls = root.querySelector(".panel-controls");
    if (!stickers.length) { root.style.display = "none"; return; }

    var pages = Math.max(1, Math.ceil(stickers.length / perView));
    var page = 0, timer;
    if (pages < 2) controls.style.display = "none";
    dots.innerHTML = new Array(pages + 1).join("<span></span>");

    function draw() {
      grid.innerHTML = "";
      for (var i = 0; i < Math.min(perView, stickers.length); i++) {
        var s = stickers[(page * perView + i) % stickers.length];
        var tile = document.createElement("div");
        tile.className = "sticker-tile";
        var img = document.createElement("img");
        img.src = s.img;
        img.alt = s.name;
        tile.appendChild(img);
        (function (url) { tile.onclick = function () { window.open(url, "_blank"); }; })(s.etsy);
        grid.appendChild(tile);
      }
      var spans = dots.children;
      for (var d = 0; d < spans.length; d++) spans[d].className = d === page ? "on" : "";
    }
    function go(delta) {
      grid.classList.add("is-fading");
      setTimeout(function () {
        page = (page + delta + pages) % pages;
        draw();
        grid.classList.remove("is-fading");
      }, 280);
    }
    function start() { if (pages > 1) { timer = setInterval(function () { go(1); }, seconds * 1000); timers.push(timer); } }
    function restart() { clearInterval(timer); start(); }

    root.querySelector("[data-next]").onclick = function () { go(1); restart(); };
    root.querySelector("[data-prev]").onclick = function () { go(-1); restart(); };
    draw();
    start();
  }

  /* Auto rotating sticker slideshow (single big sticker) */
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
    mount.querySelectorAll("[data-sticker-tiles]").forEach(startTiles);
  }

  document.addEventListener("langchange", function (e) { render(e.detail.lang); });
})();
