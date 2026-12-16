/* =========================================================================
   DAXTER DESIGN — content loader
   -------------------------------------------------------------------------
   All editable content lives in /content/*.json and is edited through
   TinaCMS at /admin. This file loads those JSON files and exposes the same
   globals the pages already use:
     window.DEFAULT_VIDEOS, window.DEFAULT_STICKERS, window.LANG, window.SITE
   Pages wait for window.contentReady before rendering anything.
   ========================================================================= */

window.esc = function (value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
};

function youtubeThumb(url) {
  var m = String(url || "").match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/);
  return m ? "https://img.youtube.com/vi/" + m[1] + "/hqdefault.jpg" : "";
}

function loadJSON(name) {
  return fetch("content/" + name + ".json", { cache: "no-cache" }).then(function (r) {
    if (!r.ok) throw new Error("Could not load content/" + name + ".json");
    return r.json();
  });
}

window.DEFAULT_VIDEOS = [];
window.DEFAULT_STICKERS = [];
window.LANG = null;
window.SITE = {};

window.contentReady = Promise.all([
  loadJSON("videos"),
  loadJSON("stickers"),
  loadJSON("text"),
  loadJSON("site")
]).then(function (res) {
  var videos = res[0].videos || [];
  var stickers = res[1].stickers || [];

  window.DEFAULT_VIDEOS = videos.map(function (v) {
    return {
      title: v.title || "",
      description: v.description || "",
      url: v.url || "#",
      // If no thumbnail was chosen, use the YouTube one automatically
      thumb: v.thumb || youtubeThumb(v.url),
      featured: !!v.featured
    };
  });

  window.DEFAULT_STICKERS = stickers.map(function (s) {
    return { name: s.name || "", img: s.img || "", etsy: s.etsy || "#" };
  });

  window.LANG = res[2];
  window.SITE = res[3] || {};
}).catch(function (err) {
  console.error("[content] " + err.message);
});
