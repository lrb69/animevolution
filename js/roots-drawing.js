// Draws the ink roots.
(() => {
  const c = document.getElementById("rootink"),
    g = c.getContext("2d"),
    ink = "22,18,16",
    kind = 0;
  let seed = 11;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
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

  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // a root: wandering brush segments that fork and thin out
  function root(x, y, a, len, w, d, flat) {
    const X = clamp(x + Math.cos(a) * len, 12, 628),
      Y = clamp(y + Math.sin(a) * len, 20, 800),
      m = [(x + X) / 2 + (r() - 0.5) * len * 0.6, (y + Y) / 2 + (r() - 0.5) * len * 0.5];
    stroke([x, y], m, [X, Y], w, w * 0.6);
    if (d > 0) {
      const s = 0.35 + r() * 0.4;
      root(X, Y, a - s + (1.57 - a) * flat, len * 0.8, w * 0.6, d - 1, flat);
      root(X, Y, a + s + (1.57 - a) * flat, len * 0.8, w * 0.6, d - 1, flat);
      if (d > 2) root(m[0], m[1], a + (r() < 0.5 ? -1 : 1) * (0.8 + r() * 0.5), len * 0.45, w * 0.3, 1, flat);
    }
  }
  const wash = (y, h, a) => {
    for (let i = 0; i < 260; i++) {
      g.fillStyle = `rgba(60,45,30,${a * r()})`;
      g.beginPath();
      g.ellipse(r() * 640, y + (r() - 0.5) * h, 20 + r() * 50, 4 + r() * 12, 0, 0, 7);
      g.fill();
    }
  };
  const trunk = (y, w) => {
    stroke([330, -10], [285, y * 0.5], [320, y], w, w * 1.15);
  };
  if (kind == 0) {
    wash(235, 30, 0.09);
    trunk(225, 62);
    [
      [2.9, 9],
      [2.35, 26],
      [1.85, 30],
      [1.35, 24],
      [0.85, 28],
      [0.2, 10],
    ].forEach(([a, w]) => root(320, 215, a, 110, w, 4, 0.03));
  }

  [
    [
      [250, 320],
      [98, 450],
      [130, 360],
    ],
    [
      [235, 380],
      [92, 645],
      [110, 500],
    ],
    [
      [300, 340],
      [262, 535],
      [245, 430],
    ],
    [
      [345, 360],
      [372, 660],
      [345, 520],
    ],
    [
      [390, 340],
      [470, 470],
      [450, 400],
    ],
    [
      [430, 370],
      [545, 640],
      [540, 470],
    ],
  ].forEach(([a, b, m]) => {
    for (let i = 0; i <= 220; i++) {
      const t = i / 220,
        u = 1 - t;
      dab(
        u * u * a[0] + 2 * u * t * m[0] + t * t * b[0],
        u * u * a[1] + 2 * u * t * m[1] + t * t * b[1],
        9 * (1 - t * 0.7),
        0.85,
      );
    }
  });
  g.fillStyle = "#b3261e";
  g.fillRect(566, 20, 52, 52);
  g.fillStyle = "#fbeee0";
  g.font = "bold 20px serif";
  g.textAlign = "center";
  g.fillText("LRB", 592, 53);
  const z = document.getElementById("zoom"),
    big = z.querySelector("img"),
    cap = z.querySelector("p");
  let from = null;
  const close = () => {
    z.hidden = true;
    from && from.focus({ preventScroll: true });
  };
  document.querySelectorAll(".pin").forEach(
    (b) =>
      (b.onclick = () => {
        from = b;
        big.src = b.dataset.full;
        big.alt = b.querySelector("b").textContent;
        cap.textContent = big.alt;
        z.hidden = false;
        z.tabIndex = -1;
        z.focus({ preventScroll: true });
      }),
  );
  z.onclick = close;
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !z.hidden) close();
  });
  document.body.append(z);
})();
