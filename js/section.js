// ============================================================
//  Detail page: reads ?id=... from the URL and builds the cards
// ============================================================
const { profile, sections } = window.PORTFOLIO;
const id = new URLSearchParams(location.search).get("id");
const sec = sections.find(s => s.id === id) || sections[0];

// lookup table so tags can show names + colors from other sections
const lookup = {};
sections.forEach(s => s.items.forEach(i => lookup[i.id] = { ...i, section: s.id, color: s.color }));

document.title = `${sec.label} — ${profile.name}`;
document.body.style.setProperty("--section-color", sec.color);
document.getElementById("section-title").textContent = sec.label;
document.getElementById("section-intro").textContent = sec.intro || "";

// ---------- one card per item ----------
const list = document.getElementById("items");
sec.items.forEach(item => {
  const card = document.createElement(item.url ? "a" : "article");
  card.className = "card";
  card.id = item.id;
  if (item.url) { card.href = item.url; card.target = "_blank"; }

  const tags = (item.links || []).filter(t => lookup[t]).map(t =>
    `<a class="tag" style="--c:${lookup[t].color}" href="section.html?id=${lookup[t].section}#${t}">${lookup[t].title}</a>`
  ).join("");

  card.innerHTML = `
    <div class="card-top">
      <h2>${item.title}</h2>
      ${item.date ? `<span class="date">${item.date}</span>` : ""}
    </div>
    ${item.subtitle  ? `<p class="subtitle">${item.subtitle}</p>`   : ""}
    ${item.subtitle2 ? `<p class="subtitle2">${item.subtitle2}</p>` : ""}
    ${item.body      ? `<p class="body">${item.body}</p>`           : ""}
    ${item.bullets   ? `<ul class="bullets">${item.bullets.map(b => `<li>${b}</li>`).join("")}</ul>` : ""}
    ${tags           ? `<div class="tags">${tags}</div>`            : ""}
  `;
  list.appendChild(card);
});

// ---------- fade cards in as you scroll ----------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll(".card").forEach(c => io.observe(c));

// ---------- arrived from a small star? jump to its card ----------
function focusHash() {
  document.querySelectorAll(".card.focus").forEach(c => c.classList.remove("focus"));
  const target = location.hash && document.getElementById(location.hash.slice(1));
  if (!target) return;
  target.classList.add("show", "focus");
  target.scrollIntoView({ behavior: "smooth", block: "center" });
}
focusHash();
window.addEventListener("hashchange", focusHash);
