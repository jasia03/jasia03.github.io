// ============================================================
//  The sleepy cat.
//  - Sleeps on the GitHub icon, breathing slowly.
//  - Press ▶ and a ball pops out. The cat runs after it and pounces.
//    When it catches the ball, it carries it home and sleeps.
//  - Computer: the ball follows your mouse.
//  - Phone: drag the ball with your finger (or tap where to throw it).
//  - "Reduce motion" turned on: it just sleeps.
//  The animation loop only runs while the cat is awake.
// ============================================================
(function () {
  // ---------- settings you can tweak ----------
  const RUN_SPEED   = 330;      // top running speed (px per second)
  const WALK_SPEED  = 120;      // speed when carrying the ball home
  const ACCEL       = 900;      // how quickly it speeds up / turns
  const POUNCE_FROM = 85;       // starts a pounce when the ball is this close (px)
  const PERCH_ON    = "GitHub"; // icon it sleeps on (its label in data.js)
  const SINK        = 3;        // how far it sinks onto the icon (px)

  const W = 72, H = 44;                     // cat size (px)
  const MOUTH = { x: 63, y: 20 };           // where the ball sits in its mouth (facing right)

  const touch   = !matchMedia("(hover: hover) and (pointer: fine)").matches;   // phone / tablet
  const canPlay = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SPEED   = touch ? 0.75 : 1;   // a bit slower on small screens

  const socials = document.querySelector(".socials");
  if (!socials || socials.offsetParent === null) return;   // no visible sidebar (e.g. phone section pages)
  const perch = socials.querySelector(`[aria-label="${PERCH_ON}"]`) || socials.querySelector("a");

  // ---------- 1. Build the cat ----------
  // one leg = thigh + shin, both rotate (hip and knee joints)
  const leg = (cls, x) => `
    <g class="leg ${cls}" transform="translate(${x},23)">
      <g class="thigh"><rect x="-2.4" y="-1" width="4.8" height="11" rx="2.4"/>
        <g class="shin" transform="translate(0,9)">
          <rect x="-2" y="-1" width="4" height="10" rx="2"/>
          <ellipse cx="1" cy="8.6" rx="2.8" ry="1.6"/>
        </g>
      </g>
    </g>`;

  const cat = document.createElement("div");
  cat.id = "cat";
  cat.dataset.state = "sleep";
  cat.innerHTML = `
    ${canPlay ? `<button class="cat-play" aria-label="Play with the cat">▶</button>` : ""}
    <svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
      <!-- sleeping: curled up -->
      <g class="pose-sleep" transform="translate(4,4)">
        <g class="breathe">
          <ellipse class="fur" cx="36" cy="29" rx="21" ry="10"/>
          <path class="fur-line" d="M57 31 Q60 39 46 38 L26 38"/>
        </g>
        <circle class="fur" cx="18" cy="28" r="9"/>
        <path class="fur" d="M11 23 L12 15 L17 21 Z M19 20 L24 14 L26 22 Z"/>
        <path class="eye-line" d="M13 28 q2 2 4 0 M20 28 q2 2 4 0"/>
        <text class="z z1" x="26" y="12">z</text>
        <text class="z z2" x="32" y="7">z</text>
      </g>

      <!-- awake: side view facing right. Far legs are drawn first (behind the body) -->
      <g class="pose-run">
        <g class="body-bob">
          <g class="far">${leg("back far", 23)}${leg("front far", 45)}</g>
          <path class="fur-line tail" d="M18 19 Q8 14 9 4"/>
          <g class="torso"><ellipse class="fur" cx="34" cy="21" rx="17" ry="7.5"/></g>
          <g class="near">${leg("back near", 20)}${leg("front near", 42)}</g>
          <g class="head">
            <circle class="fur" cx="54" cy="15" r="7.5"/>
            <path class="fur" d="M48 10 L49 2.5 L53.5 8 Z M54.5 7.5 L59.5 1.5 L60.5 10 Z"/>
            <circle class="eye" cx="57" cy="14" r="1.6"/>
            <circle class="nose" cx="61.3" cy="17" r="1"/>
          </g>
        </g>
      </g>
    </svg>`;

  // ---------- 2. Sleeping spot: on top of the icon ----------
  function dock() {
    cat.dataset.state = "sleep";
    cat.style.transform = "";
    cat.style.left = (perch.offsetLeft + perch.offsetWidth / 2 - W / 2) + "px";
    cat.style.top  = (perch.offsetTop - H + SINK) + "px";
    socials.appendChild(cat);
  }
  function home() {                               // sleeping spot in screen coordinates
    const r = perch.getBoundingClientRect();
    return { x: r.left + r.width / 2 - W / 2, y: r.top - H + SINK };
  }
  dock();
  window.addEventListener("resize", () => { if (cat.dataset.state === "sleep") dock(); });

  if (!canPlay) return;                           // reduce motion: the cat just sleeps

  // ---------- 3. Legs, tail and body (drawn every frame while awake) ----------
  const svg = cat.querySelector("svg");
  const parts = {
    bob:   cat.querySelector(".body-bob"),
    torso: cat.querySelector(".torso"),
    head:  cat.querySelector(".head"),
    tail:  cat.querySelector(".tail"),
    legs:  [...cat.querySelectorAll(".leg")].map(g => ({
      front: g.classList.contains("front"),
      far:   g.classList.contains("far"),
      thigh: g.querySelector(".thigh"),
      shin:  g.querySelector(".shin")
    }))
  };
  // when each leg moves in the stride (0–1). Walk = one leg at a time, gallop = pairs
  const WALK   = { "back near": 0,   "front near": .25, "back far": .5, "front far": .75 };
  const GALLOP = { "back near": 0,   "back far": .1,    "front near": .5, "front far": .6 };
  const lerp = (a, b, t) => a + (b - a) * t;
  const TAU = Math.PI * 2;

  function drawLegs(phase, speed, time) {
    const g = Math.min(1, Math.max(0, (speed - 110) / 150));   // 0 = walking, 1 = galloping
    const swing = lerp(22, 40, g) * Math.min(1, speed / 40);   // how far legs swing
    const bend  = lerp(30, 60, g) * Math.min(1, speed / 40);   // how much knees bend

    parts.legs.forEach(l => {
      const key = (l.front ? "front " : "back ") + (l.far ? "far" : "near");
      const p = TAU * (phase + lerp(WALK[key], GALLOP[key], g));
      const hip  = swing * Math.sin(p);
      const knee = bend * Math.max(0, -Math.cos(p)) * (l.front ? 1 : -1);  // bend while the leg swings forward
      l.thigh.setAttribute("transform", `rotate(${hip})`);
      l.shin.setAttribute("transform", `translate(0,9) rotate(${knee})`);
    });

    const bounce = speed > 20 ? lerp(1.2, 2.5, g) * Math.abs(Math.sin(TAU * phase * (g > .5 ? 1 : 2))) : 0;
    const pitch  = 5 * g * Math.sin(TAU * phase);              // back flexes while galloping
    parts.bob.setAttribute("transform", `translate(0,${-bounce})`);
    parts.torso.setAttribute("transform", `rotate(${pitch},34,21)`);
    parts.head.setAttribute("transform", `translate(0,${bounce * .4})`);
    parts.tail.setAttribute("transform", `rotate(${Math.sin(time * 3) * 10 - g * 25},18,19)`);
  }

  function pouncePose(t) {                         // t: 0 → 1 during the leap
    parts.legs.forEach(l => {
      l.thigh.setAttribute("transform", `rotate(${l.front ? -55 : 50})`);
      l.shin.setAttribute("transform", `translate(0,9) rotate(${l.front ? -10 : 15})`);
    });
    parts.bob.setAttribute("transform", "");
    parts.torso.setAttribute("transform", `rotate(${lerp(-10, 8, t)},34,21)`);
    parts.head.setAttribute("transform", "");
    parts.tail.setAttribute("transform", "rotate(-30,18,19)");
  }

  // ---------- 4. The ball ----------
  const ball = document.createElement("div");
  ball.id = "cat-ball";
  ball.innerHTML = "<i></i>";                      // outer div moves, inner one pops / shrinks
  document.body.appendChild(ball);
  let bx = 0, by = 0;                              // ball center
  let mouse = null, dragging = false;
  window.addEventListener("mousemove", e => { if (!dragging) mouse = { x: e.clientX, y: e.clientY }; });

  // phones: press on the ball and drag it. It sits a little above your finger so you can see it.
  if (touch) {
    ball.classList.add("draggable");
    const fingerAt = e => ({ x: e.clientX, y: e.clientY - 28 });
    ball.addEventListener("pointerdown", e => {
      dragging = true; ball.classList.remove("hint");
      ball.setPointerCapture(e.pointerId);
      mouse = fingerAt(e);
    });
    ball.addEventListener("pointermove", e => { if (dragging) mouse = fingerAt(e); });
    ball.addEventListener("pointerup",     () => { dragging = false; });   // let go: the ball stays there
    ball.addEventListener("pointercancel", () => { dragging = false; });
  }

  // ---------- 5. The game ----------
  let x = 0, y = 0, vx = 0, vy = 0;               // cat top-left + velocity
  let face = 1;                                   // 1 = right, -1 = left
  let phase = 0, state = "sleep", leap = null, last = 0, clock = 0;

  const mouth = () => ({ x: x + (face > 0 ? MOUTH.x : W - MOUTH.x), y: y + MOUTH.y });

  cat.querySelector(".cat-play").addEventListener("click", e => {
    e.stopPropagation();
    const r = cat.getBoundingClientRect();
    x = r.left; y = r.top; vx = vy = 0; face = 1; svg.style.transform = "";

    // ball pops up out of the play button
    const b = cat.querySelector(".cat-play").getBoundingClientRect();
    bx = b.left + b.width / 2; by = b.top - 30;
    mouse = null;                                 // ball waits until the mouse moves
    ball.className = "show pop" + (touch ? " draggable" : "");
    setTimeout(() => {
      ball.classList.remove("pop");
      if (touch && !mouse) ball.classList.add("hint");   // phones: pulse until you touch it
    }, 400);

    document.body.appendChild(cat);               // float over the page
    cat.style.left = cat.style.top = "0px";
    setState("wake");                             // stretches, then waits for you to move the ball
    clock = 0;

    last = performance.now();
    requestAnimationFrame(tick);
  });

  function setState(s) {
    state = s; cat.dataset.state = s;
    if (s === "chase") ball.classList.remove("hint");
  }

  // steer toward a point: speed up, turn smoothly, slow down when arriving (if asked)
  function steer(tx, ty, maxSpeed, dt, arrive) {
    const dx = tx - x, dy = ty - y, dist = Math.hypot(dx, dy) || 1;
    const want = arrive ? Math.min(maxSpeed, dist * 3) : maxSpeed;
    const ax = (dx / dist * want - vx), ay = (dy / dist * want - vy);
    const a = Math.hypot(ax, ay) || 1, k = Math.min(1, ACCEL * dt / a);
    vx += ax * k; vy += ay * k;
    x += vx * dt; y += vy * dt;
    return dist;
  }

  function turn() {                               // face the way it's moving (no flickering when going straight up/down)
    if (vx > 60 && face < 0) face = 1;
    else if (vx < -60 && face > 0) face = -1;
    svg.style.transform = `scaleX(${face})`;
  }

  function tick(now) {
    const dt = Math.min(0.04, (now - last) / 1000);
    last = now; clock += dt;

    // the ball trails behind the cursor, like it's on a short string
    if (mouse && state !== "carry" && state !== "drop") {
      const k = dragging ? 1 : 1 - Math.exp(-dt * 14);   // under your finger, or trailing the mouse
      bx += (mouse.x - bx) * k; by += (mouse.y - by) * k;
    }

    if (state === "wake") {
      drawLegs(0, 0, clock);
      if (mouse && clock > 0.45) setState("chase");   // game starts once the ball moves
    }

    else if (state === "chase") {
      const m = mouth();
      const dist = Math.hypot(bx - m.x, by - m.y);
      steer(bx - (m.x - x), by - (m.y - y), RUN_SPEED * SPEED, dt, false);
      turn();
      const speed = Math.hypot(vx, vy);
      phase = (phase + speed * dt / lerp(34, 64, Math.min(1, speed / 260))) % 1;
      drawLegs(phase, speed, clock);

      if (dist < 14) {                                 // ran right into it: caught
        setState("carry"); ball.classList.add("held"); vx = vy = 0;
      } else if (dist < POUNCE_FROM && Math.abs(vx) > 60) {   // close and moving: leap!
        leap = { t: 0, sx: x, sy: y, tx: bx - (m.x - x), ty: by - (m.y - y) };
        setState("pounce");
      }
    }

    else if (state === "pounce") {
      leap.t = Math.min(1, leap.t + dt / 0.36);
      const t = leap.t;
      x = lerp(leap.sx, leap.tx, t);
      y = lerp(leap.sy, leap.ty, t) - Math.sin(Math.PI * t) * 26;   // arc through the air
      pouncePose(t);

      const m = mouth();
      if (Math.hypot(bx - m.x, by - m.y) < 16) {       // got it!
        setState("carry");
        ball.classList.add("held");
        vx = vy = 0;
      } else if (t >= 1) {                             // missed: land and keep chasing
        vx = (leap.tx - leap.sx) * 1.5; vy = 0;
        setState("chase");
      }
    }

    else if (state === "carry") {                      // trot home with the ball in its mouth
      const h = home();
      const dist = steer(h.x, h.y, WALK_SPEED * SPEED, dt, true);
      turn();
      const speed = Math.hypot(vx, vy);
      phase = (phase + speed * dt / 30) % 1;
      drawLegs(phase, speed, clock);
      const m = mouth(); bx = m.x; by = m.y + 1;

      if (dist < 1.5) {                                // home: drop the ball, curl up
        x = h.x; y = h.y;
        setState("drop");
        ball.className = "show drop";            // (also removes "draggable")
        setTimeout(() => { ball.className = ""; dock(); }, 600);
      }
    }

    // draw
    cat.style.transform = `translate(${x}px, ${y}px)`;
    ball.style.transform = `translate(${bx}px, ${by}px)`;

    if (state !== "drop") requestAnimationFrame(tick);   // loop stops once it's home
  }
})();