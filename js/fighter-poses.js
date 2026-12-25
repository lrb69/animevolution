// Draws the original fighter used by the slider.
window.hero = (g, pose, style, o = {}) => {
  const P = {
    blast: {
      hip: [68, 72],
      chest: [78, 48],
      head: [86, 28],
      bk: [48, 86],
      bf: [26, 108],
      fk: [98, 82],
      ff: [100, 108],
      be: [76, 68],
      bh: [108, 60],
      fe: [102, 48],
      fh: [118, 52],
    },
    punch: {
      hip: [66, 72],
      chest: [82, 50],
      head: [92, 31],
      bk: [46, 86],
      bf: [24, 106],
      fk: [94, 84],
      ff: [92, 108],
      be: [56, 52],
      bh: [68, 66],
      fe: [108, 50],
      fh: [134, 46],
    },
    kick: {
      hip: [70, 66],
      chest: [56, 46],
      head: [52, 25],
      bk: [70, 88],
      bf: [64, 110],
      fk: [98, 58],
      ff: [126, 38],
      be: [34, 52],
      bh: [46, 66],
      fe: [74, 62],
      fh: [88, 46],
    },
  }[pose];
  const C = Object.assign(
    {
      top: ["#ff7a00", "#c75300"],
      pants: ["#2b4c9b", "#1d3470"],
      skin: ["#ffcf9f", "#e0a06a"],
      hair: ["#2a1b3d", "#150d22"],
      cloth: ["#d7263d", "#9d1b2c"],
      boot: ["#3a2a20", "#20160f"],
    },
    o.colors,
  );
  const neon = o.glow || ["#35c8ff", "#ff2bd6"];
  let n = 0;
  function paint(name, draw) {
    const [a, b] = C[name];
    n++;
    g.lineJoin = g.lineCap = "round";
    g.beginPath();
    draw(0, 0);
    if (style === 0) {
      g.fillStyle = "#efe8d6";
      g.strokeStyle = "#4a4640";
      g.lineWidth = 1.1;
      g.fill();
      g.stroke();
      g.save();
      g.translate(Math.sin(n * 5 + (o.j || 0)), Math.cos(n * 3 + (o.j || 0)));
      g.strokeStyle = "#4a464055";
      g.stroke();
      g.restore();
    } else if (style === 1) {
      g.strokeStyle = "#17130f";
      g.lineWidth = 3.5;
      g.stroke();
      g.fillStyle = a;
      g.fill();
      g.save();
      g.clip();
      g.beginPath();
      g.rect(-99, -99, 400, 400);
      draw(-3, -4);
      g.fillStyle = b;
      g.fill("evenodd");
      g.restore();
    } else {
      g.fillStyle = "#1b1650";
      g.fill();
      g.save();
      g.strokeStyle = neon[n % 2];
      g.shadowColor = neon[n % 2];
      g.shadowBlur = 7;
      g.lineWidth = 1.6;
      g.stroke();
      g.restore();
    }
  }
  const limb = (name, a, b, r1, r2) =>
    paint(name, (dx, dy) => {
      const t = Math.atan2(b[1] - a[1], b[0] - a[0]),
        h = 1.5708;
      g.arc(a[0] + dx, a[1] + dy, r1, t + h, t - h);
      g.arc(b[0] + dx, b[1] + dy, r2, t - h, t + h);
      g.closePath();
    });
  const blob = (name, pts) =>
    paint(name, (dx, dy) => {
      const m = (i) => {
        const a = pts[i % pts.length],
          b = pts[(i + 1) % pts.length];
        return [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy];
      };
      g.moveTo(...m(0));
      for (let i = 1; i <= pts.length; i++) {
        const q = pts[i % pts.length];
        g.quadraticCurveTo(q[0] + dx, q[1] + dy, ...m(i));
      }
      g.closePath();
    });
  const poly = (name, pts) =>
    paint(name, (dx, dy) => {
      pts.forEach((q, i) => g[i ? "lineTo" : "moveTo"](q[0] + dx, q[1] + dy));
      g.closePath();
    });
  const [hx, hy] = P.head,
    [cx, cy] = P.chest,
    [px, py] = P.hip,
    wave = Math.sin((o.t || 0) * 7) * 4;
  poly("cloth", [
    [cx + 2, cy - 10],
    [cx - 22, cy - 18 + wave],
    [cx - 52, cy - 10 - wave],
    [cx - 34, cy - 7],
    [cx - 46, cy + 4 + wave],
    [cx - 20, cy - 4],
    [cx - 4, cy - 2],
  ]);
  limb("top", [cx - 6, cy - 4], P.be, 6.5, 4.5);
  limb("skin", P.be, P.bh, 4.5, 3.2);
  limb("skin", P.bh, P.bh, 4.2, 4.2);
  limb("pants", [px - 3, py], P.bk, 10, 7);
  limb("pants", P.bk, P.bf, 7.5, 4);
  limb("boot", P.bf, [P.bf[0] + 8, P.bf[1] + 4], 5, 3.5);
  limb("pants", [px + 3, py], P.fk, 10, 7);
  limb("pants", P.fk, P.ff, 7.5, 4);
  limb("boot", P.ff, [P.ff[0] + 9, P.ff[1] + (pose === "kick" ? -6 : 4)], 5, 3.5);
  blob("top", [
    [cx - 14, cy - 9],
    [cx + 3, cy - 13],
    [cx + 15, cy - 3],
    [px + 7, py - 4],
    [px + 5, py + 4],
    [px - 7, py + 4],
    [px - 7, py - 7],
  ]);
  limb("cloth", [px - 7, py], [px + 7, py], 3, 3);
  limb("skin", [cx + 2, cy - 10], [hx - 2, hy + 6], 4.5, 4.5);
  blob("skin", [
    [hx - 9, hy - 7],
    [hx + 7, hy - 9],
    [hx + 11, hy],
    [hx + 6, hy + 11],
    [hx - 3, hy + 10],
    [hx - 9, hy + 2],
  ]);
  poly("hair", [
    [hx - 9, hy + 3],
    [hx - 23, hy + 6],
    [hx - 15, hy - 3],
    [hx - 27, hy - 9],
    [hx - 12, hy - 10],
    [hx - 17, hy - 19],
    [hx - 3, hy - 15],
    [hx + 3, hy - 21],
    [hx + 7, hy - 12],
    [hx + 15, hy - 12],
    [hx + 9, hy - 5],
    [hx - 2, hy - 6],
  ]);
  limb("cloth", [hx - 9, hy - 5], [hx + 9, hy - 7], 2, 2);
  g.strokeStyle = g.fillStyle = style === 2 ? "#fff" : "#17130f";
  g.lineWidth = 1.3;
  g.beginPath();
  g.moveTo(hx + 1, hy - 2.5);
  g.lineTo(hx + 5, hy - 1);
  g.moveTo(hx + 10, hy - 2.5);
  g.lineTo(hx + 7, hy - 1);
  g.moveTo(hx + 3, hy + 6);
  g.lineTo(hx + 8, hy + 5);
  g.stroke();
  g.fillRect(hx + 2.5, hy - 0.5, 2, 2.5);
  g.fillRect(hx + 7.5, hy - 0.5, 1.5, 2.5);
  limb("top", [cx + 7, cy - 5], P.fe, 7, 4.8);
  limb("skin", P.fe, P.fh, 4.8, 3.4);
  limb("cloth", [P.fh[0] - 5, P.fh[1]], [P.fh[0] - 3, P.fh[1]], 3.8, 3.8);
  limb("skin", P.fh, P.fh, 4.6, 4.6);
};
