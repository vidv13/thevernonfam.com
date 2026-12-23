// Falling snow for /recipes/. It drifts behind the recipe, lists and buttons (see "Snow" in
// style.css) and never takes taps. Exposes window.SNOW = { start, stop }.
(function () {
  "use strict";

  var FRAME_MS = 1000 / 30; // gentle on the battery while "Keep screen on" is in use
  var canvas = null, ctx, flakes = [], frame = 0, last = 0, width = 0, height = 0;

  function flake(anywhere) {
    var size = 1.5 + Math.random() * Math.random() * 3.5;
    return {
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : -6,
      size: size,
      fall: 14 + size * 9 + Math.random() * 8, // pixels per second; bigger flakes look closer
      sway: 6 + Math.random() * 14,
      phase: Math.random() * 6.28,
      alpha: .45 + Math.random() * .5
    };
  }

  function resize() {
    var scale = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    var count = Math.max(36, Math.min(110, Math.round(width * height / 9000)));
    while (flakes.length < count) flakes.push(flake(true));
    flakes.length = count;
  }

  function draw(now) {
    frame = requestAnimationFrame(draw);
    if (now - last < FRAME_MS - 2) return;
    var seconds = Math.min((now - last) / 1000, .1); // no jump after the tab was hidden
    last = now;
    var evening = document.documentElement.classList.contains("evening");
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = evening ? "#fff" : "#b4cbd8"; // icy blue shows on the pale daytime page
    flakes.forEach(function (f, i) {
      f.y += f.fall * seconds;
      f.phase += seconds * .8;
      if (f.y > height + 6) f = flakes[i] = flake(false);
      ctx.globalAlpha = f.alpha;
      ctx.beginPath();
      ctx.arc(f.x + Math.sin(f.phase) * f.sway, f.y, f.size, 0, 6.2832);
      ctx.fill();
    });
  }

  function start() {
    if (canvas) return;
    canvas = document.createElement("canvas");
    canvas.className = "snow";
    canvas.setAttribute("aria-hidden", "true");
    ctx = canvas.getContext("2d");
    if (!ctx) { canvas = null; return; }
    document.body.appendChild(canvas);
    flakes = [];
    resize();
    window.addEventListener("resize", resize);
    last = performance.now();
    frame = requestAnimationFrame(draw);
  }

  function stop() {
    if (!canvas) return;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    canvas.remove();
    canvas = null;
  }

  window.SNOW = { start: start, stop: stop };
})();
