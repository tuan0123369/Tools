// Resolve links from this script so subpages also work under /Tools/ and file://.
(() => {
  const script = document.currentScript;
  const root = new URL("./", script.src);
  const header = document.createElement("header");
  header.innerHTML = `
    <nav>
      <a class="brand" href="index.html">
        <svg viewBox="0 0 40 40" fill="none" stroke="#211f3b" stroke-width="2.4" aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="11" fill="#7757ff"/>
          <path fill="#ffdf73" d="M9 16h22v13H9z"/>
          <path d="M15 16v-5h10v5M9 21h22"/>
          <rect x="17" y="20" width="6" height="5" rx="1" fill="white"/>
        </svg>Tools
      </a>
      <div class="links">
        <a href="index.html">Tất cả</a>
        <a href="doodle-qr/index.html">Doodle QR</a>
        <a href="img2ascii/index.html">Img2Ascii</a>
      </div>
      <div class="language">
        <button type="button" value="vi" lang="vi" title="Tiếng Việt">VI</button>
        <button type="button" value="en" lang="en" title="English">EN</button>
      </div>
    </nav>`;
  const directory = (path) => path.replace(/(?:\/index\.html|\/)$/, "");
  for (const link of header.querySelectorAll("a")) {
    link.href = new URL(link.getAttribute("href"), root).href;
    if (
      !link.classList.contains("brand") &&
      directory(link.pathname) === directory(location.pathname)
    )
      link.setAttribute("aria-current", "page");
  }
  script.replaceWith(header);
})();
