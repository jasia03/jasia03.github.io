const { profile, sections } = window.PORTFOLIO;

// ---------- 1. Turn data.js into nodes + links ----------
const nodes = [{ id: "me", label: profile.name, type: "center", color: "#ffffff", r: 16 }];
const links = [];
const lookup = {};

sections.forEach(sec => {
  nodes.push({ id: sec.id, label: sec.label.toUpperCase(), type: "hub", color: sec.color, r: 11, section: sec.id });
  links.push({ source: "me", target: sec.id, kind: "main" });
  sec.items.forEach(item => {
    lookup[item.id] = item;
    nodes.push({
      id: item.id, label: item.title, sub: item.subtitle || "", type: "item",
      color: sec.color, r: 4, section: sec.id
    });
    links.push({ source: sec.id, target: item.id, kind: "child" });
  });
});

const ids = new Set(nodes.map(n => n.id));
sections.forEach(sec => sec.items.forEach(item =>
  (item.links || []).forEach(t => { if (ids.has(t)) links.push({ source: item.id, target: t, kind: "cross" }); })
));

const neighbors = new Map(nodes.map(n => [n.id, new Set([n.id])]));
links.forEach(l => { neighbors.get(l.source).add(l.target); neighbors.get(l.target).add(l.source); });

// ---------- 2. SVG setup (sized to the graph area, not the window) ----------
const wrap = document.getElementById("graph-wrap");
const svg = d3.select("#graph");
let width = wrap.clientWidth, height = wrap.clientHeight;
svg.attr("width", width).attr("height", height);

const defs = svg.append("defs");
[["glow", 2.5], ["glow-strong", 6]].forEach(([id, blur]) => {
  const f = defs.append("filter").attr("id", id)
    .attr("x", "-200%").attr("y", "-200%").attr("width", "500%").attr("height", "500%");
  f.append("feGaussianBlur").attr("stdDeviation", blur).attr("result", "b");
  const m = f.append("feMerge");
  m.append("feMergeNode").attr("in", "b");
  m.append("feMergeNode").attr("in", "b");
  m.append("feMergeNode").attr("in", "SourceGraphic");
});

// Glowing-from-inside fill: a bright center fading to the color at the edge.
// One gradient per section color (day), plus one yellow gradient (night).
const NIGHT_YELLOW = "#ffe04d";
function addGradient(id, center, color) {
  const g = defs.append("radialGradient").attr("id", id);
  g.append("stop").attr("offset", "0%").attr("stop-color", center);
  g.append("stop").attr("offset", "55%").attr("stop-color", color);
  g.append("stop").attr("offset", "100%").attr("stop-color", color).attr("stop-opacity", 0.85);
}
const DAY_BLUE = "#1e3a8a";
addGradient("grad-night", "#fffbe0", NIGHT_YELLOW);

const world = svg.append("g");
const zoom = d3.zoom().scaleExtent([0.3, 6]).on("zoom", e => world.attr("transform", e.transform));
svg.call(zoom);

// ---------- 3. Links ----------
const link = world.append("g").selectAll("line")
  .data(links).join("line")
  .attr("class", d => "link " + d.kind);

// ---------- 4. Nodes (stars) ----------
const node = world.append("g").selectAll("g")
  .data(nodes).join("g")
  .attr("class", d => "node " + d.type)
  .style("--c", d => d.color)
  .style("--delay", () => (Math.random() * 3).toFixed(2) + "s");   // each star twinkles on its own

node.append("circle").attr("class", "hit").attr("r", d => d.r + 14);   // bigger tap area

const dot = node.append("circle")
  .attr("class", "dot")
  .attr("r", d => d.r)
  .attr("filter", d => d.type === "item" ? "url(#glow)" : "url(#glow-strong)");

// color the circles for the current theme (yellow at night, section colors by day)
function paintStars() {
  const night = document.documentElement.dataset.theme === "night";
  dot.attr("fill", night ? "url(#grad-night)" : DAY_BLUE);
}
paintStars();
// repaint whenever the Day/Night button is pressed
new MutationObserver(paintStars).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

// labels, split into short lines so long titles don't overlap
function wrapText(text, max = 14) {
  const lines = [];
  text.split(" ").forEach(w => {
    const last = lines[lines.length - 1];
    if (last && (last + " " + w).length <= max) lines[lines.length - 1] = last + " " + w;
    else lines.push(w);
  });
  return lines;
}
node.each(d => { d.lines = d.type === "item" ? wrapText(d.label) : [d.label]; });

const label = node.append("text").attr("class", "label");
label.selectAll("tspan").data(d => d.lines).join("tspan")
  .attr("x", 0).attr("dy", (t, i) => i === 0 ? 0 : "1.1em").text(t => t);

const sub = node.filter(d => d.type === "item").append("text").attr("class", "sub").text(d => d.sub);

function placeLabels(focusId) {
  label.transition().duration(500).attr("y", d => {
    const inFocus = focusId && d.section === focusId;
    if (inFocus && d.type === "item") return 36;          // below the star
    if (d.type === "item") return -d.r - 8 - (d.lines.length - 1) * 11;
    return -d.r - 12;                                     // above big stars
  });
  sub.transition().duration(500).attr("y", d => 36 + d.lines.length * 16.5 + 2);
}
placeLabels(null);

// ---------- 5. Physics ----------
function render() {
  link.attr("x1", d => d.source.x).attr("y1", d => d.source.y)
    .attr("x2", d => d.target.x).attr("y2", d => d.target.y);
  node.attr("transform", d => `translate(${d.x},${d.y})`);
}

const sim = d3.forceSimulation(nodes)
  .force("link", d3.forceLink(links).id(d => d.id)
    .distance(l => l.kind === "main" ? 160 : l.kind === "child" ? 50 : 140)
    .strength(l => l.kind === "cross" ? 0.02 : 0.8))
  .force("charge", d3.forceManyBody().strength(d => d.type === "item" ? -90 : -450))
  .force("collide", d3.forceCollide(d => d.r + 10))
  .force("center", d3.forceCenter(width / 2, height / 2))
  .alphaDecay(0.04)
  .on("tick", render);

// when it settles, fit everything on screen (important on phones)
let fitted = false;
sim.on("end.fit", () => { if (!fitted && !focused) { fitted = true; zoomToFit(); } });

function zoomToFit(duration = 750) {
  const pad = 60;
  const xs = nodes.map(n => n.x), ys = nodes.map(n => n.y);
  const x0 = d3.min(xs) - pad, x1 = d3.max(xs) + pad, y0 = d3.min(ys) - pad, y1 = d3.max(ys) + pad;
  const k = Math.min(1.2, width / (x1 - x0), height / (y1 - y0));
  svg.transition().duration(duration).call(zoom.transform,
    d3.zoomIdentity.translate(width / 2, height / 2).scale(k).translate(-(x0 + x1) / 2, -(y0 + y1) / 2));
}

// ---------- 6. Dragging (overview only) ----------
node.call(d3.drag()
  .filter(e => !focused && !e.button)
  .on("start", (e, d) => { if (!e.active) sim.alphaTarget(0.3).restart(); d.fx = d.x; d.fy = d.y; })
  .on("drag", (e, d) => { d.fx = e.x; d.fy = e.y; })
  .on("end", (e, d) => { if (!e.active) sim.alphaTarget(0); d.fx = null; d.fy = null; }));

// ---------- 7. Highlighting ----------
function highlight(keep) {          // keep = function(node) -> true if it should stay bright
  node.classed("dim", n => !keep(n)).classed("active", n => keep(n));
  link.classed("dim", l => !(keep(l.source) && keep(l.target)))
    .classed("active", l => keep(l.source) && keep(l.target));
}
function clearHighlight() {
  node.classed("dim", false).classed("active", false);
  link.classed("dim", false).classed("active", false);
}

// hover a star: light up its neighbors
node.on("mouseenter", (e, d) => { if (!focused) highlight(n => neighbors.get(d.id).has(n.id)); })
  .on("mouseleave", () => { if (!focused) clearHighlight(); });

// hover a sidebar link: light up that whole section
document.querySelectorAll(".nav a").forEach(a => {
  a.addEventListener("mouseenter", () => {
    if (!focused) highlight(n => n.section === a.dataset.section || n.id === "me");
  });
  a.addEventListener("mouseleave", () => { if (!focused) clearHighlight(); });
});

// ---------- 8. Focus mode ----------
let focused = null;   // section we're zoomed into
let saved = null;     // positions before zooming in

const focusName = document.getElementById("focus-name");
const openPage = document.getElementById("open-page");

function moveNodes(targets, duration, done) {
  const starts = new Map([...targets.keys()].map(n => [n, [n.x, n.y]]));
  d3.select(world.node()).transition("move").duration(duration)
    .tween("move", () => t => {
      targets.forEach(([tx, ty], n) => {
        const [sx, sy] = starts.get(n);
        n.fx = n.x = sx + (tx - sx) * t;
        n.fy = n.y = sy + (ty - sy) * t;
      });
      render();
    })
    .on("end", () => done && done());
}

// big star in the middle, its items in an oval ring around it
function ringTargets(secId) {
  const group = nodes.filter(n => n.section === secId);
  const hub = group.find(n => n.type === "hub");
  const items = group.filter(n => n.type === "item");
  const cx = width / 2, cy = 30 + height / 2;
  const Rx = Math.max(110, Math.min(260, width * 0.32));
  const Ry = Math.max(100, Math.min(220, (height - 200) * 0.36));
  const targets = new Map([[hub, [cx, cy]]]);
  items.forEach((n, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / items.length;
    targets.set(n, [cx + Rx * Math.cos(a), cy + Ry * Math.sin(a)]);
  });
  return targets;
}

function setSizes(secId) {   // secId = null -> normal sizes
  const big = n => secId && n.section === secId;
  const r = n => !big(n) ? n.r : n.type === "hub" ? 22 : 12;
  dot.transition().duration(700).attr("r", r);
  node.select(".hit").attr("r", n => r(n) + 16);
}

function focusSection(secId) {
  if (focused) return;
  focused = secId;
  const sec = sections.find(s => s.id === secId);
  const targets = ringTargets(secId);
  saved = { transform: d3.zoomTransform(svg.node()), pos: new Map([...targets.keys()].map(n => [n, [n.x, n.y]])) };

  sim.stop();
  clearHighlight();
  focusName.textContent = sec.label;
  focusName.style.setProperty("--c", sec.color);
  openPage.href = `section.html?id=${secId}`;
  document.body.classList.add("focused");

  node.classed("hidden", n => n.section !== secId).classed("in-focus", n => n.section === secId);
  link.classed("hidden", l => !(l.kind === "child" && l.source.section === secId));
  setSizes(secId);
  placeLabels(secId);

  svg.transition().duration(700).call(zoom.transform, d3.zoomIdentity);
  moveNodes(targets, 700);

  // on phones the graph sits below the sidebar: scroll it into view
  if (window.innerWidth <= 800) wrap.scrollIntoView({ behavior: "smooth" });
}

function unfocus() {
  if (!focused) return;
  focused = null;
  document.body.classList.remove("focused");
  node.classed("hidden", false).classed("in-focus", false);
  link.classed("hidden", false);
  setSizes(null);
  placeLabels(null);

  svg.transition().duration(700).call(zoom.transform, saved.transform);
  moveNodes(saved.pos, 700, () => {
    saved.pos.forEach((_, n) => { n.fx = null; n.fy = null; });
    sim.alpha(0.05).restart();
  });
}

// browser history, so the phone's Back gesture also leaves focus mode
function openSection(id) { history.pushState({ focus: id }, ""); focusSection(id); }
window.addEventListener("popstate", e => (e.state && e.state.focus) ? focusSection(e.state.focus) : unfocus());
if (history.state && history.state.focus) history.replaceState(null, "");

document.getElementById("back").addEventListener("click", () => history.back());
window.addEventListener("keydown", e => { if (e.key === "Escape" && focused) history.back(); });

// ---------- 9. Clicks ----------
node.on("click", (e, d) => {
  if (d.type === "center") return;
  if (!focused) return openSection(d.section);          // overview: zoom into the cluster
  if (d.section !== focused) return;

  if (d.type === "hub") return goTo(`section.html?id=${d.section}`, d);
  const item = lookup[d.id];
  if (item.url) return window.open(item.url, "_blank");
  goTo(`section.html?id=${d.section}#${d.id}`, d);
});

function goTo(url, d) {
  document.getElementById("fade").classList.add("on");
  svg.transition().duration(600)
    .call(zoom.transform, d3.zoomIdentity.translate(width / 2, height / 2).scale(4).translate(-d.x, -d.y))
    .on("end", () => { location.href = url; });
}

// ---------- 10. Resize ----------
new ResizeObserver(() => {
  const w = wrap.clientWidth, h = wrap.clientHeight;
  if (w === width && h === height) return;
  width = w; height = h;
  svg.attr("width", width).attr("height", height);
  if (focused) {
    ringTargets(focused).forEach(([x, y], n) => { n.fx = n.x = x; n.fy = n.y = y; });
    render();
  } else {
    sim.force("center", d3.forceCenter(width / 2, height / 2)).alpha(0.3).restart();
    fitted = false;
  }
}).observe(wrap);

window.addEventListener("pageshow", () => document.getElementById("fade").classList.remove("on"));