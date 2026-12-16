/* Footer — links, handles and text come from content/site.json (editable in /admin) */
const SOCIAL_ICONS = {
  tiktok: "img/tiktok.svg",
  youtube: "img/youtube.svg",
  instagram: "img/instagram.svg",
  etsy: "img/etsy.svg"
};

window.contentReady.then(() => {
  const footer = (window.SITE && window.SITE.footer) || {};
  const socials = footer.socials || [];

  const links = socials.map(s => `
      <a href="${esc(s.url)}" target="_blank" class="social-link">
        <img src="${esc(SOCIAL_ICONS[s.platform] || "")}" alt="${esc(s.platform)}">
        <span>${esc(s.label)}</span>
      </a>
  `).join("");

  document.getElementById("footer").innerHTML = `
  <div class="container footer-grid">

    <div class="footer-brand">
      <img src="img/daxterlogo.jpg" class="brand-icon">
      <span>Daxter Design</span>
    </div>

    <div class="footer-social">
${links}
    </div>

  </div>

  <div class="footer-bottom">
    <span>${esc(footer.copyright || "")}</span>
    <span>${esc(footer.tagline || "")}</span>
  </div>
`;
});
