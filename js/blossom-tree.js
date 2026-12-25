// Draws the blossom tree in Branches.
(() => {
  const c = document.getElementById("ink"),
    out = c.getContext("2d"),
    art = document.createElement("canvas"),
    calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  art.width = 640;
  art.height = 800;
  const g = art.getContext("2d"),
    ink = "22,18,16",
    night = false;
  let seed = 77;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  g.fillStyle = "#bf3b2e";
  g.beginPath();
  g.arc(470, 150, 58, 0, 7);
  g.fill();
  const dab = (x, y, R, a) => {
    g.fillStyle = `rgba(${ink},${a})`;
    g.beginPath();
    g.arc(x, y, R, 0, 7);
    g.fill();
  };
  // one brush stroke: tapered, with dry bristle streaks
  function stroke(p0, p1, p2, w0, w1) {
    const hairs = Math.ceil(w0 * 1.1) + 3,
      off = [...Array(hairs)].map(() => [r() - 0.5, r()]);
    for (let i = 0; i <= 90; i++) {
      const t = i / 90,
        u = 1 - t,
        x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
        y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
        w = w0 + (w1 - w0) * t + Math.sin(t * 9 + w0) * w0 * 0.06;
      const tx = 2 * u * (p1[0] - p0[0]) + 2 * t * (p2[0] - p1[0]),
        ty = 2 * u * (p1[1] - p0[1]) + 2 * t * (p2[1] - p1[1]),
        L = Math.hypot(tx, ty) || 1,
        nx = -ty / L,
        ny = tx / L;
      dab(x, y, w * 0.34, 0.5);
      off.forEach(([o, k]) => {
        if (t < 0.7 || k > t - 0.55)
          dab(x + nx * o * w, y + ny * o * w, Math.max(0.5, w * 0.09), 0.3 + k * 0.35);
      });
    }
  }
  const tips = [];
  function limb(pts, w) {
    for (let i = 0; i + 2 < pts.length; i += 2) {
      const a = w * (1 - (i / pts.length) * 0.75),
        b = w * (1 - ((i + 2) / pts.length) * 0.75);
      stroke(pts[i], pts[i + 1], pts[i + 2], a, b);
    }
    tips.push(pts[pts.length - 1]);
  }
  limb(
    [
      [300, 810],
      [350, 700],
      [300, 610],
      [250, 540],
      [300, 450],
      [350, 380],
      [310, 300],
      [280, 220],
      [330, 130],
    ],
    64,
  );
  limb(
    [
      [292, 590],
      [210, 560],
      [170, 470],
      [140, 420],
      [60, 400],
    ],
    30,
  );
  limb(
    [
      [292, 450],
      [390, 450],
      [440, 380],
      [480, 330],
      [590, 340],
    ],
    27,
  );
  limb(
    [
      [320, 330],
      [240, 310],
      [200, 240],
      [170, 190],
      [90, 170],
    ],
    20,
  );
  limb(
    [
      [292, 250],
      [360, 240],
      [420, 200],
      [470, 230],
      [560, 240],
    ],
    13,
  );
  limb(
    [
      [180, 475],
      [170, 520],
      [100, 520],
      [70, 515],
      [40, 550],
    ],
    9,
  );
  limb(
    [
      [470, 350],
      [470, 290],
      [520, 270],
      [555, 255],
      [570, 200],
    ],
    9,
  );
  limb(
    [
      [200, 240],
      [215, 180],
      [190, 140],
      [175, 110],
      [200, 70],
    ],
    9,
  );
  [
    [150, 430],
    [440, 375],
    [330, 190],
    [230, 280],
    [500, 330],
    [100, 405],
    [310, 130],
    [120, 180],
  ].forEach(([x, y]) => {
    for (let k = 0; k < 2; k++) {
      const e = [x + (r() - 0.5) * 120, y - 30 - r() * 60];
      stroke([x, y], [x + (r() - 0.5) * 60, y - 20], e, 4.5, 1);
      tips.push(e);
    }
  });
  // many more side shoots along the main limbs
  const boughs = [
    [
      [300, 610],
      [250, 540],
      [300, 450],
    ],
    [
      [300, 450],
      [350, 380],
      [310, 300],
    ],
    [
      [310, 300],
      [280, 220],
      [330, 130],
    ],
    [
      [292, 590],
      [210, 560],
      [170, 470],
    ],
    [
      [170, 470],
      [140, 420],
      [60, 400],
    ],
    [
      [292, 450],
      [390, 450],
      [440, 380],
    ],
    [
      [440, 380],
      [480, 330],
      [590, 340],
    ],
    [
      [320, 330],
      [240, 310],
      [200, 240],
    ],
    [
      [200, 240],
      [170, 190],
      [90, 170],
    ],
    [
      [292, 250],
      [360, 240],
      [420, 200],
    ],
    [
      [420, 200],
      [470, 230],
      [560, 240],
    ],
    [
      [300, 700],
      [420, 640],
      [470, 560],
    ],
    [
      [470, 560],
      [510, 500],
      [600, 510],
    ],
    [
      [310, 680],
      [180, 660],
      [140, 600],
    ],
    [
      [140, 600],
      [100, 560],
      [30, 570],
    ],
  ];
  boughs.slice(11).forEach((b, i) => {
    stroke(b[0], b[1], b[2], i % 2 ? 10 : 18, i % 2 ? 3 : 9);
    tips.push(b[2]);
  });
  boughs.forEach(([a, b, d]) => {
    for (let k = 0; k < 3; k++) {
      const t = 0.25 + k * 0.3,
        u = 1 - t,
        x = u * u * a[0] + 2 * u * t * b[0] + t * t * d[0],
        y = u * u * a[1] + 2 * u * t * b[1] + t * t * d[1];
      const dir = k % 2 ? 1 : -1,
        ex = Math.max(20, Math.min(620, x + dir * (35 + r() * 60))),
        ey = Math.max(40, y - 20 - r() * 75),
        m = [(x + ex) / 2 + (r() - 0.5) * 40, (y + ey) / 2 + (r() - 0.5) * 30];
      stroke([x, y], m, [ex, ey], 5.5, 1.2);
      tips.push([ex, ey]);
      const fx = Math.max(14, Math.min(626, ex + dir * (14 + r() * 24))),
        fy = ey - 8 - r() * 30;
      stroke([ex, ey], [ex + dir * 8, ey - 20], [fx, fy], 2.4, 0.6);
      tips.push([fx, fy]);
    }
  });
  // blossoms
  tips.forEach(([x, y]) => {
    for (let f = 0; f < 4; f++) {
      const fx = x + (r() - 0.5) * 56,
        fy = y + (r() - 0.5) * 44,
        s = 5 + r() * 7;
      for (let p = 0; p < 5; p++) {
        const a = p * 1.257 + f;
        g.fillStyle = night ? "rgba(255,140,200,.75)" : "rgba(190,45,52,.72)";
        g.beginPath();
        g.ellipse(fx + Math.cos(a) * s * 0.7, fy + Math.sin(a) * s * 0.7, s * 0.65, s * 0.5, a, 0, 7);
        g.fill();
      }
      g.fillStyle = night ? "#ffe9a8" : "#2a1a14";
      g.beginPath();
      g.arc(fx, fy, 1.8, 0, 7);
      g.fill();
    }
  });
  g.fillStyle = "#b3261e";
  g.fillRect(552, 716, 52, 52);
  g.fillStyle = "#fbeee0";
  g.font = "bold 20px serif";
  g.textAlign = "center";
  g.fillText("LRB", 578, 749);
  let seen = false;
  new IntersectionObserver((e) => (seen = e[0].isIntersecting)).observe(c);
  function draw(t) {
    const box = c.getBoundingClientRect(),
      p = calm ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.95 - box.top) / (box.height * 0.8)));
    out.clearRect(0, 0, 640, 800);
    const h = 800 * p;
    if (h > 0) out.drawImage(art, 0, 800 - h, 640, h, 0, 800 - h, 640, h);
    if (!calm && p > 0.6)
      for (let i = 0; i < 34; i++) {
        const q = (t * 0.06 + i * 0.0917) % 1;
        out.fillStyle = "rgba(190,45,52," + 0.75 * Math.sin(q * Math.PI) + ")";
        out.beginPath();
        out.ellipse(((i * 97) % 640) + Math.sin(t + i) * 22, 140 + q * 660, 5, 2.6, t + i, 0, 7);
        out.fill();
      }
  }
  draw(1);
  (function tick(n) {
    if (seen) draw(n / 1000);
    requestAnimationFrame(tick);
  })(0);
})();
