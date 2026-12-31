// ============================================================
//  Loads the star graph only on bigger screens.
//  Phones get the list layout instead (see css/phone.css), so they
//  never download D3 or run the graph. If a phone is turned
//  sideways and the screen becomes wide enough, the graph loads then.
// ============================================================
(function () {
  const wide = matchMedia("(min-width: 801px)");   // same breakpoint as phone.css
  let loaded = false;

  function load() {
    if (loaded || !wide.matches || !document.getElementById("graph-wrap")) return;
    loaded = true;
    const d3 = document.createElement("script");
    d3.src = "https://cdn.jsdelivr.net/npm/d3@7";
    d3.onload = () => {
      const graph = document.createElement("script");
      graph.src = "js/graph.js";
      document.body.appendChild(graph);
    };
    document.body.appendChild(d3);
  }

  load();
  wide.addEventListener("change", load);
})();
