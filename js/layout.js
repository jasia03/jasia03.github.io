// ============================================================
//  Shared by every page: theme, sidebar, starry background.
//  Loaded first, so the theme is set before anything draws.
// ============================================================
(function () {
  const { profile, sections } = window.PORTFOLIO;

  // ---------- 1. Theme (night / day), remembered between visits ----------
  const root = document.documentElement;
  let theme = "night";
  try { theme = localStorage.getItem("theme") || "night"; } catch (e) {}
  root.dataset.theme = theme;

  function setTheme(t) {
    root.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) {}
    toggle.textContent = t === "night" ? "☀ Day" : "☾ Night";
  }

  // ---------- 2. Sidebar ----------
  const current = new URLSearchParams(location.search).get("id");
  const aside = document.getElementById("sidebar");

  aside.innerHTML = `
    <div class="side-top">
      <a class="brand" href="index.html"><span class="brand-star"></span>${profile.name}</a>
      <button id="theme-toggle" class="theme-toggle"></button>
    </div>
    <p class="role">${profile.title}</p>
    <p class="bio">${profile.bio}</p>

    <nav class="nav">
      ${sections.map(s => `
        <a href="section.html?id=${s.id}" data-section="${s.id}" style="--c:${s.color}"
           class="${s.id === current ? "current" : ""}">
          <span class="nav-dot"></span>${s.label}
        </a>`).join("")}
    </nav>

    <div class="socials">
      ${profile.socials.map(l => `<a href="${l.url}" target="_blank" title="${l.label}" aria-label="${l.label}">
  <i class="bi ${l.icon}"></i></a>`).join("")}
    </div>

    <a class="resume" href="${profile.resume}" target="_blank">Resume</a>
  `;

  const toggle = document.getElementById("theme-toggle");
  toggle.addEventListener("click", () => setTheme(root.dataset.theme === "night" ? "day" : "night"));
  setTheme(theme);

  // ---------- 3. Background stars (only visible at night) ----------
  const sky = document.createElement("div");
  sky.id = "sky";
  for (let i = 0; i < 1000; i++) {
    const s = document.createElement("span");
    const size = Math.random() < 0.85 ? 1 : 2;
    s.style.cssText = `left:${Math.random() * 100}%; top:${Math.random() * 100}%;
      width:${size}px; height:${size}px; animation-delay:${(Math.random() * 4).toFixed(2)}s`;
    sky.appendChild(s);
  }
  document.body.prepend(sky);
})();
