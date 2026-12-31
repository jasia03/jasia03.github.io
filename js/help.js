// ============================================================
//  "?" help button with quick navigation tips.
//  The tips only show when someone clicks the button.
//  Edit the TIPS list to change the text.
// ============================================================
(function () {
  const COMPUTER_TIPS = [
    "<b>Sidebar links</b> take you straight to any section.",
    "<b>Click a node</b> to zoom into that section. Click a small star to open its details.",
    "<b>← Back</b> (or your browser's back button) returns to the full knowledge graph.",
    "<b>Drag</b> nodes to move them and <b>scroll</b> to zoom.",
    "<b>Day / Night</b> at the top of the sidebar switches the theme.",
    "Press <b>▶</b> above the cat if you want to play."
  ];
  const PHONE_TIPS = [
    "<b>Tap a section</b> in the list to open it.",
    "On a section page, <b>tap a tag</b> on a card to jump to a related item.",
    "Use <b>‹ ›</b> at the bottom of a section to go to the previous or next one.",
    "<b>← Back to main page</b> brings you back to the list.",
    "<b>Day / Night</b> at the top switches the theme.",
    "Tap <b>▶</b> above the cat, then <b>drag the ball</b> with your finger. Let go and the cat pounces."
  ];
  const isPhone = matchMedia("(max-width: 800px)").matches;   // same breakpoint as phone.css
  const tips = isPhone ? PHONE_TIPS : COMPUTER_TIPS;

  const box = document.createElement("div");
  box.id = "help";
  box.innerHTML = `
    <button class="help-btn" aria-label="How to navigate this portfolio" aria-expanded="false" aria-controls="help-panel">?</button>
    <div class="help-panel" id="help-panel" role="dialog" aria-label="How to navigate" hidden>
      <div class="help-head">
        <b>How to explore</b>
        <button class="help-close" aria-label="Close">✕</button>
      </div>
      <ul>${tips.map(t => `<li>${t}</li>`).join("")}</ul>
    </div>`;

  // where the button goes:
  //   computer: top-right of the sky (homepage) or of the page content (section pages)
  //   phone:    next to Day/Night on the homepage, top-right of the content on section pages
  const spot = isPhone
    ? (document.querySelector(".content") || document.querySelector(".side-top"))
    : (document.getElementById("graph-wrap") || document.querySelector(".content"));
  (spot || document.body).appendChild(box);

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