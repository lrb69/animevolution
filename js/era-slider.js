// The Pencil / Cel / Anime slider.
(() => {
  const c = document.getElementById("fighter"),
    main = c.getContext("2d"),
    low = document.createElement("canvas");
  low.width = 320;
  low.height = 240;
  const lg = low.getContext("2d");
  lg.setTransform(2, 0, 0, 2, 0, 0);
  let g = lg;
  const range = document.getElementById("era-range"),
    calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function orb(t, style) {
    const x = 132,
      y = 55,
      r = 9 + Math.sin(t * 8) * 2;
    if (style === 0) {
      g.strokeStyle = "#4a4640";
      g.lineWidth = 1;
      for (let k = 0; k < 3; k++) {
        g.beginPath();
        g.arc(x + Math.sin(t * 6 + k), y, r - k * 2.5, k, k + 5);
        g.stroke();
      }
      return;
    }
    [
      [r + 5, style === 1 ? "#1668c7" : "#ff2bd655"],
      [r, "#35c8ff"],
      [r * 0.5, "#fff"],
    ].forEach(([R, col]) => {
      g.fillStyle = col;
      g.beginPath();
      g.arc(x, y, R, 0, 7);
      g.fill();
    });
  }
  const art = new Image();
  art.onload = () => draw(performance.now() / 1000);
  art.src = "assets/images/slider-anime.jpg";
  const sheet = document.createElement("canvas"),
    back = document.createElement("canvas");
  back.width = 160;
  back.height = 120;
  let baked = false;
  function bake() {
    const s = document.createElement("canvas");
    s.width = 24;
    s.height = 18;
    const a = s.getContext("2d"),
      k = Math.max(24 / art.width, 18 / art.height);
    a.drawImage(art, 12 - (art.width * k) / 2, 9 - (art.height * k) / 2, art.width * k, art.height * k);
    const b = back.getContext("2d");
    b.imageSmoothingQuality = "high";
    b.drawImage(s, 0, 0, 160, 120);
    b.fillStyle = "rgba(0,0,0,.45)";
    b.fillRect(0, 0, 160, 120);
    baked = true;
  }
  function painted(t) {
    g.fillStyle = "#0b1030";
    g.fillRect(0, 0, 160, 120);
    if (!art.width) return;
    const W = art.width,
      H = art.height;
    if (sheet.width !== W || sheet.height !== H) {
      sheet.width = W;
      sheet.height = H;
    }
    const q = sheet.getContext("2d");
    q.globalCompositeOperation = "source-over";
    q.drawImage(art, 0, 0);
    // wave the scarf: thin slices move more the further they are from the neck
    for (let x = 0; x < 118; x += 2) {
      const d = Math.sin(t * 6 + x * 0.07) * 7 * (1 - x / 118);
      q.drawImage(art, x, 20, 2, 165, x, 20 + d, 2, 165);
    }
    // feather the side edges into the backdrop
    q.globalCompositeOperation = "destination-in";
    const m = q.createLinearGradient(0, 0, W, 0);
    m.addColorStop(0, "#0000");
    m.addColorStop(0.12, "#000");
    m.addColorStop(0.88, "#000");
    m.addColorStop(1, "#0000");
    q.fillStyle = m;
    q.fillRect(0, 0, W, H);
    g.imageSmoothingEnabled = true;
    if (!baked) bake();
    g.drawImage(back, -4 + Math.sin(t * 0.7) * 3, -3, 168, 126);
    const k = (120 / H) * (1.08 + Math.sin(t * 1.3) * 0.015),
      wide = 1.18,
      w = W * k * wide,
      h = H * k * (1 + Math.sin(t * 3) * 0.006),
      x = 80 - w / 2,
      y = 121 - h + 4;
    g.drawImage(sheet, x, y, w, h);
    // live effects on top of the artwork
    const ox = x + w * 0.91,
      oy = y + h * 0.39,
      r = 13 + Math.sin(t * 13) * 2;
    g.save();
    g.globalCompositeOperation = "lighter";
    const o = g.createRadialGradient(ox, oy, 0, ox, oy, r);
    o.addColorStop(0, "#ffffffcc");
    o.addColorStop(0.35, "#38bdff99");
    o.addColorStop(1, "#0040ff00");
    g.fillStyle = o;
    g.fillRect(ox - r, oy - r, r * 2, r * 2);
    g.strokeStyle = "#bff0ffaa";
    g.lineWidth = 0.4;
    for (let i = 0; i < 7; i++) {
      const a = i * 0.9 + t * 5;
      g.beginPath();
      g.arc(ox, oy, 5 + (i % 4) * 3 + Math.sin(t * 9 + i), a, a + 1.1);
      g.stroke();
    }
    for (let i = 0; i < 22; i++) {
      const p = (t * 0.9 + i * 0.137) % 1,
        sx = 170 - p * 190,
        sy = (i * 29) % 120;
      g.strokeStyle = "rgba(180,225,255," + Math.sin(p * Math.PI) * 0.45 + ")";
      g.beginPath();
      g.moveTo(sx, sy);
      g.lineTo(sx + 9, sy - 2);
      g.stroke();
    }
    for (let i = 0; i < 24; i++) {
      const p = (t * 0.3 + i * 0.119) % 1;
      g.fillStyle = i % 3 ? "#ffb36b" : "#8fe3ff";
      g.globalAlpha = Math.sin(p * Math.PI);
      g.beginPath();
      g.arc((i * 47) % 160, 120 - p * 80, 0.4 + (i % 3) * 0.3, 0, 7);
      g.fill();
    }
    g.restore();
  }
  function scene(style, t) {
    const bob = Math.round(Math.sin(t * 3)),
      step = Math.floor(t * 6);
    if (style === 0) {
      g.fillStyle = "#efe8d6";
      g.fillRect(0, 0, 160, 120);
      g.strokeStyle = "#9a917f55";
      g.lineWidth = 1;
      g.beginPath();
      g.arc(79, 28, 15, 0, 7);
      g.moveTo(79, 8);
      g.lineTo(79, 116);
      g.moveTo(20, 113);
      g.lineTo(145, 113);
      g.stroke();
    } else if (style === 1) {
      g.fillStyle = "#ffd766";
      g.fillRect(0, 0, 160, 120);
      g.fillStyle = "#ffe9a8";
      for (let k = 0; k < 14; k++) {
        g.beginPath();
        g.moveTo(80, 62);
        g.arc(80, 62, 130, k * 0.449, k * 0.449 + 0.18);
        g.fill();
      }
      g.fillStyle = "#c2410c";
      g.fillRect(0, 112, 160, 8);
    } else {
      painted(t);
      return;
    }
    g.save();
    g.translate(0, bob * 0.6);
    hero(g, "blast", style, { t, j: step });
    g.restore();
    orb(t, style);
  }
  const top2 = document.createElement("canvas");
  top2.width = 640;
  top2.height = 480;
  const tx = top2.getContext("2d");
  let cur = 0,
    last = 0;
  function paintLayer(ctx, st, t) {
    ctx.save();
    if (st === 2) {
      g = ctx;
      ctx.setTransform(4, 0, 0, 4, 0, 0);
      scene(2, t);
    } else {
      g = lg;
      scene(st, t);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(low, 0, 0, 640, 480);
    }
    ctx.restore();
  }
  function draw(t) {
    const goal = range.value / 100,
      dt = Math.min(0.1, Math.max(0, t - last));
    last = t;
    cur = calm ? goal : cur + (goal - cur) * (1 - Math.exp(-dt * 10));
    const from = Math.min(1, Math.floor(cur)),
      part = Math.max(0, Math.min(1, cur - from));
    paintLayer(main, from, t);
    if (part > 0.001) {
      paintLayer(tx, from + 1, t);
      const edge = part * (640 + 140) - 70;
      tx.save();
      tx.globalCompositeOperation = "destination-in";
      const m = tx.createLinearGradient(edge - 70, 0, edge + 70, 0);
      m.addColorStop(0, "#000");
      m.addColorStop(1, "#0000");
      tx.fillStyle = m;
      tx.fillRect(0, 0, 640, 480);
      tx.restore();
      main.drawImage(top2, 0, 0);
    }
  }
  let seen = false;
  new IntersectionObserver((e) => (seen = e[0].isIntersecting)).observe(c);
  let drag = false,
    start = null;
  const move = (e) => {
    const r = c.getBoundingClientRect();
    range.value = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * 200;
    if (calm) draw(performance.now() / 1000);
  };
  c.onpointerdown = (e) => {
    start = [e.clientX, e.clientY];
    drag = e.pointerType === "mouse";
    if (drag) {
      c.setPointerCapture(e.pointerId);
      move(e);
    }
  };
  c.onpointermove = (e) => {
    if (!start) return;
    if (!drag) {
      const dx = Math.abs(e.clientX - start[0]),
        dy = Math.abs(e.clientY - start[1]);
      if (dx < 8 || dx < dy) return;
      drag = true;
      c.setPointerCapture(e.pointerId);
    }
    move(e);
  };
  c.onpointerup = (e) => {
    if (start && !drag && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 8) move(e);
    drag = false;
    start = null;
  };
  c.onpointercancel = () => {
    drag = false;
    start = null;
  };
  range.oninput = () => draw(performance.now() / 1000);
  draw(0);
  if (!calm)
    (function tick(n) {
      if (seen) draw(n / 1000);
      requestAnimationFrame(tick);
    })(0);
})();
