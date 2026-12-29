// ------------------------------------------------------------------
// Shared site header: edit the menu here and every page updates.
// Each page includes this with <script src="js/header.js"></script>
// right after <body>; the header is written in place of that tag.
// ------------------------------------------------------------------
(function () {
  const SITE_TITLE = "The Year I Wrote You";
  const MENU = [
    { href: "index.html",   label: "Home" },
    { href: "about.html",   label: "About the Authors" },
    { href: "events.html",  label: "Events" },
    { href: "writing.html", label: "Other Writing" },
  ];

  // Work out the current page ("" or "/" means the home page).
  // The ".html" ending is ignored so /events and /events.html both match.
  const page = (p) => (p.split("/").pop() || "index").replace(/\.html$/, "");
  const file = page(location.pathname);

  const links = MENU.map(({ href, label }) => {
    const current = page(href) === file ? ' aria-current="page"' : "";
    return `      <a href="${href}"${current}>${label}</a>`;
  }).join("\n");

  const html = `
<header class="site-header">
  <div class="wrap">
    <a class="site-title" href="index.html">${SITE_TITLE}</a>
    <nav class="nav">
${links}
    </nav>
  </div>
</header>`;

  document.currentScript.insertAdjacentHTML("afterend", html);
})();
