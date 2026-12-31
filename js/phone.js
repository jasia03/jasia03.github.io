// ============================================================
//  Section pages: "‹ previous" and "next ›" links at the bottom,
//  so you can move through sections without going back to the list.
//  Shown on phones only (see css/phone.css).
// ============================================================
(function () {
  const list = document.getElementById("items");
  if (!list) return;                      // not a section page

  const { sections } = window.PORTFOLIO;
  const id = new URLSearchParams(location.search).get("id");
  const i = Math.max(0, sections.findIndex(s => s.id === id));
  const prev = sections[i - 1], next = sections[i + 1];

  const nav = document.createElement("nav");
  nav.className = "section-steps";
  nav.innerHTML = `
    ${prev ? `<a href="section.html?id=${prev.id}">‹ ${prev.label}</a>` : "<span></span>"}
    ${next ? `<a href="section.html?id=${next.id}">${next.label} ›</a>` : "<span></span>"}`;
  list.after(nav);
})();
