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

/* pick(obj, "title", "es") returns obj.titleEs when the site is in Spanish
   and that field is filled in, otherwise the English obj.title */
window.pick = function (obj, key, lang) {
  if (!obj) return "";
  if (lang === "es") {
    var es = obj[key + "Es"];
    if (es != null && String(es).trim() !== "") return es;
  }
  return obj[key] == null ? "" : obj[key];
};

/* Turns a short's link into how it should be shown.
   Instagram / TikTok links are embedded; YouTube Shorts get an automatic
   thumbnail; anything else becomes a simple card with a button. */
window.describeShort = function (url) {
  url = String(url || "").trim();
  var ig = url.match(/instagram\.com\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]+)/i);
  if (ig) {
    var type = ig[1].toLowerCase() === "reels" ? "reel" : ig[1].toLowerCase();
    return {
      platform: "Instagram",
      embed: "https://www.instagram.com/" + type + "/" + ig[2] + "/embed"
    };
  }
  var tt = url.match(/tiktok\.com\/.*?video\/(\d+)/i);
  if (tt) return { platform: "TikTok", embed: "https://www.tiktok.com/embed/v2/" + tt[1] };
  if (/youtu\.?be/i.test(url)) return { platform: "YouTube", thumb: youtubeThumb(url) };
  return { platform: "" };
};

window.SHORTS = [];
window.PAGES = {};
window.DEFAULT_VIDEOS = [];
window.DEFAULT_STICKERS = [];
window.LANG = null;
window.SITE = {};

window.contentReady = Promise.all([
  loadJSON("videos"),
  loadJSON("stickers"),
  loadJSON("text"),
  loadJSON("site"),
  loadJSON("home"),
  loadJSON("about"),
  loadJSON("support"),
  loadJSON("shorts")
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
  window.PAGES = { home: res[4] || {}, about: res[5] || {}, support: res[6] || {} };

  window.SHORTS = ((res[7] && res[7].shorts) || []).filter(function (s) { return s && s.url; }).map(function (s) {
    var info = window.describeShort(s.url);
    return {
      title: s.title || "",
      url: s.url,
      platform: info.platform,
      embed: info.embed || "",
      thumb: s.thumb || info.thumb || ""
    };
  });
}).catch(function (err) {
  console.error("[content] " + err.message);
});
