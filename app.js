/* =========================================================================
   LYNK · RENDERER
   Biasanya tidak perlu diedit — isi halaman diatur di config.js
   ========================================================================= */
(function () {
  "use strict";

  const C = window.LYNK || {};
  const root = document.documentElement;
  const app = document.getElementById("app");

  /* ---------- ikon (stroke 24×24) ---------- */
  const ICONS = {
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
    tiktok: '<path d="M21 7.917v4.034a9.948 9.948 0 0 1-5-1.951v4.5a6.5 6.5 0 1 1-8-6.326v4.326a2.5 2.5 0 1 0 4 2v-11.5h4.083a6.005 6.005 0 0 0 4.917 4.917z"/>',
    youtube: '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
    whatsapp: '<path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
    telegram: '<path d="M15 10l-4 4 6 6 4-16-18 7 4 2 2 6 3-4"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    x: '<path d="M4 4l11.733 16H20L8.267 4z"/><path d="M4 20l6.768-6.768m2.46-2.46L20 4"/>',
    threads: '<path d="M19 7.5c-1.333-3-3.667-4.5-7-4.5-5 0-8 2.5-8 9s3.5 9 8 9 7-3 7-5-1-5-7-5c-2.5 0-3 1.25-3 2.5 0 1.5 1 2.5 2.5 2.5 2.5 0 3.5-1.5 3.5-5s-2-4-3-4-1.833.333-2.5 1"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    spotify: '<circle cx="12" cy="12" r="9"/><path d="M8 11.973c2.5-1.473 5.5-.973 7.5.527"/><path d="M9 15c1.5-1 4-1 5 .5"/><path d="M7 9c2-1 6-2 10 .5"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
    briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect x="2" y="6" width="20" height="14" rx="2"/>',
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
    shop: '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',
    file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
    book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
    sparkles: '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    play: '<path d="M6 3l14 9-14 9z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    heart: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
    star: '<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"/>',
    pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
    /* ikon UI */
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98"/><path d="m15.41 6.51-6.82 3.98"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
    moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
  };
  const BRANDS = ["instagram", "tiktok", "youtube", "whatsapp", "telegram", "linkedin", "github", "x", "threads", "facebook", "spotify"];
  const STAR_PATH = "M12 0C12.8 7.2 16.8 11.2 24 12 16.8 12.8 12.8 16.8 12 24 11.2 16.8 7.2 12.8 0 12 7.2 11.2 11.2 7.2 12 0Z";

  /* ---------- helper ---------- */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const svg = (name, cls) =>
    `<svg${cls ? ` class="${cls}"` : ""} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.link}</svg>`;
  const star = (cls) => `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${STAR_PATH}"/></svg>`;
  const rich = (s) => esc(s).replace(/\*(.+?)\*/g, "<em>$1</em>");
  const target = (url) => (/^https?:\/\//i.test(url || "") ? ' target="_blank" rel="noopener"' : "");
  const initials = (name) =>
    String(name || "?").split(/\s+/).filter((w) => /^[\p{L}\p{N}]/u.test(w)).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";
  const year = String(new Date().getFullYear());

  const VERIFIED =
    '<svg class="verified" viewBox="0 0 24 24" role="img" aria-label="Terverifikasi"><path class="seal" d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76z"/><path d="m8.6 12.2 2.4 2.4 4.6-4.8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- kartu link ---------- */
  let order = 0;
  const nextDelay = () => `${(0.08 + order++ * 0.06).toFixed(2)}s`;

  function card(l) {
    const top = !!l.featured;
    const tone = l.tone || (BRANDS.includes(l.icon) ? l.icon : "accent");
    const custom = /^#[0-9a-f]{3,8}$/i.test(tone);
    const toneCls = top ? "" : custom ? "" : ` t-${esc(tone)}`;
    const toneStyle = !top && custom ? ` style="background:${tone}"` : "";

    const pills = [
      l.price ? `<span class="pill">${l.price.old ? `<s>${esc(l.price.old)}</s>` : ""}<strong>${esc(l.price.now)}</strong></span>` : "",
      l.pill ? `<span class="pill">${esc(l.pill)}</span>` : "",
    ].join("");

    return `
      <a class="card${top ? " top" : ""}" href="${esc(l.url || "#")}"${target(l.url)} style="--d:${nextDelay()}">
        ${top ? star("deco") : ""}
        <span class="ico${toneCls}"${toneStyle}>${svg(l.icon)}</span>
        <span class="tx">
          <b>${esc(l.title)}${l.badge ? `<i class="badge">${esc(l.badge)}</i>` : ""}</b>
          ${l.subtitle ? `<span class="sub">${esc(l.subtitle)}</span>` : ""}
          ${pills ? `<span class="pills">${pills}</span>` : ""}
        </span>
        <span class="fl">${svg("arrow")}</span>
      </a>`;
  }

  /* ---------- render ---------- */
  const p = C.profile || {};
  const cv = C.cover || {};
  const socials = C.socials || [];
  const avatarFallback = `<span class="initials" aria-hidden="true">${esc(initials(p.name))}</span>`;

  app.innerHTML = `
    <header class="cover">
      ${cv.image ? `<div class="cover-img" style="background-image:url(&quot;${esc(cv.image)}&quot;)"></div>` : ""}
      ${star("spark a")}${star("spark b")}${star("spark c")}
      <div class="cover-top">
        ${cv.status ? `<span class="chip">${cv.online ? '<i class="pulse"></i>' : star("")}${esc(cv.status)}</span>` : ""}
        <div class="cover-btns">
          <button class="gbtn" id="share-btn" type="button" aria-label="Bagikan halaman ini" title="Bagikan">${svg("share")}</button>
          <button class="gbtn" id="mode-btn" type="button"></button>
        </div>
      </div>
    </header>

    <section class="profile">
      <div class="avatar">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(p.name)}" width="128" height="128">` : avatarFallback}</div>
      <h1>${esc(p.name)}${p.verified ? VERIFIED : ""}</h1>
      ${p.role || p.location ? `<p class="role">${p.role ? `<span>${esc(p.role)}</span>` : ""}${p.location ? `<span class="loc">${svg("pin")}${esc(p.location)}</span>` : ""}</p>` : ""}
      ${p.bio ? `<p class="bio">${rich(p.bio)}</p>` : ""}
      ${socials.length ? `<nav class="socials" aria-label="Media sosial">${socials
        .map((s) => `<a href="${esc(s.url)}"${target(s.url)} aria-label="${esc(s.label || s.icon)}" title="${esc(s.label || s.icon)}">${svg(s.icon)}</a>`)
        .join("")}</nav>` : ""}
    </section>

    ${(C.sections || []).map((s) => `
      <section class="sec">
        ${s.title ? `<h2 class="sec-h">${esc(s.title)}</h2>` : ""}
        <div class="links">${(s.links || []).map(card).join("")}</div>
      </section>`).join("")}

    ${(C.footer || []).length ? `<footer>${C.footer.map((t) => `<span>${esc(String(t).replace("{year}", year))}</span>`).join("")}</footer>` : ""}
  `;

  if (p.name) document.title = `${p.name} · Links`;

  // Foto gagal dimuat → tampilkan inisial
  const img = app.querySelector(".avatar img");
  if (img) img.addEventListener("error", () => { img.outerHTML = avatarFallback; }, { once: true });

  /* ---------- mode gelap / terang ---------- */
  const modeBtn = document.getElementById("mode-btn");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function paintMode() {
    const dark = root.dataset.mode === "dark";
    modeBtn.innerHTML = svg(dark ? "sun" : "moon");
    const label = dark ? "Ganti ke mode terang" : "Ganti ke mode gelap";
    modeBtn.setAttribute("aria-label", label);
    modeBtn.title = label;
    if (themeMeta) themeMeta.content = getComputedStyle(root).getPropertyValue("--bg").trim();
  }
  modeBtn.addEventListener("click", () => {
    root.dataset.mode = root.dataset.mode === "dark" ? "light" : "dark";
    try { localStorage.setItem("lynk-mode", root.dataset.mode); } catch (e) { /* private mode */ }
    paintMode();
  });
  paintMode();

  /* ---------- share / salin link ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer;
  function toast(msg) {
    toastEl.innerHTML = `${svg("check")}<span>${esc(msg)}</span>`;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (_) { /* abaikan */ }
      ta.remove();
    }
    toast("Link halaman disalin");
  }

  document.getElementById("share-btn").addEventListener("click", async () => {
    const url = C.shareUrl || location.href.split(/[?#]/)[0];
    // HP → menu share bawaan; desktop → langsung salin link
    if (navigator.share && matchMedia("(pointer: coarse)").matches) {
      try { await navigator.share({ title: document.title, url }); return; }
      catch (e) { if (e && e.name === "AbortError") return; }
    }
    copy(url);
  });

  /* ---------- favicon mengikuti warna aksen ---------- */
  const ac = getComputedStyle(root).getPropertyValue("--ac").trim() || "#2F6BFF";
  const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="7" fill="${ac}"/><g transform="translate(5 5) scale(.5833)"><path fill="#fff" d="${STAR_PATH}"/></g></svg>`;
  const icon = document.createElement("link");
  icon.rel = "icon";
  icon.href = "data:image/svg+xml," + encodeURIComponent(fav);
  document.head.appendChild(icon);
})();
