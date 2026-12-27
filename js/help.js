// ============================================================
//  "?" help button with quick navigation tips.
//  The tips only show when someone clicks the button.
//  Edit the TIPS list to change the text.
// ============================================================
(function () {
  const TIPS = [
    { text: "<b>Sidebar links</b> take you straight to any section." },
    { text: "<b>Click a node</b> to zoom into that section. Click a small star to open its details." },
    { text: "<b>← Back</b> (or your browser's back button) returns to the full knowledge graph." },
    { text: "<b>Drag</b> nodes to move them and <b>scroll</b> to zoom.", computerOnly: true },
    { text: "<b>Day / Night</b> at the top of the sidebar switches the theme." },
    { text: "Press <b>▶</b> above the cat if you want to play.", computerOnly: true }
  ];
  const isComputer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const tips = TIPS.filter(t => isComputer || !t.computerOnly);

  const box = document.createElement("div");
  box.id = "help";
  box.innerHTML = `
    <button class="help-btn" aria-label="How to navigate this portfolio" aria-expanded="false" aria-controls="help-panel">?</button>
    <div class="help-panel" id="help-panel" role="dialog" aria-label="How to navigate" hidden>
      <div class="help-head">
        <b>How to explore</b>
        <button class="help-close" aria-label="Close">✕</button>
      </div>
      <ul>${tips.map(t => `<li>${t.text}</li>`).join("")}</ul>
    </div>`;

  // top-right corner of the sky (homepage) or of the page content (detail pages)
  (document.getElementById("graph-wrap") || document.querySelector(".content") || document.body).appendChild(box);

  const btn = box.querySelector(".help-btn");
  const panel = box.querySelector(".help-panel");

  function setOpen(open) {
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", open);
  }

  btn.addEventListener("click", e => { e.stopPropagation(); setOpen(panel.hidden); });
  box.querySelector(".help-close").addEventListener("click", () => setOpen(false));
  document.addEventListener("click", e => { if (!box.contains(e.target)) setOpen(false); });   // click outside closes
  document.addEventListener("keydown", e => { if (e.key === "Escape") setOpen(false); });
})();