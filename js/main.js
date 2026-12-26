// Power meter, sound, hold to charge, share button and the hidden power-up.
(() => {
  const $ = (id) => document.getElementById(id),
    calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ac,
    on = false,
    boost = 0,
    sup = false,
    hum,
    raf,
    t0,
    taps = [];
  function meter() {
    const p = Math.min(1, scrollY / (document.documentElement.scrollHeight - innerHeight || 1));
    const v = sup ? 1 : Math.max(p, boost);
    $("lvl").textContent = sup ? "Over 9000!" : Math.round(v * 9000);
    $("bar").style.width = v * 100 + "%";
    const top = (id) => $(id).getBoundingClientRect().top < innerHeight / 2;
    $("era").textContent = top("branches") ? "AI" : top("trunk") ? "Digital" : "Hand-drawn";
  }
  addEventListener("scroll", meter, { passive: true });
  meter();
  $("snd").onclick = (e) => {
    on = !on;
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    ac.resume();
    $("snd").textContent = on ? "🔊" : "🔇";
    $("snd").setAttribute("aria-label", on ? "Turn sound off" : "Turn sound on");
    $("snd").setAttribute("aria-pressed", on);
    if (on) load();
    else hush();
    teleport();
    $("soundtip").style.visibility = on ? "hidden" : "";
  };
  let teleBuf = null,
    teleNode = null;
  async function teleport() {
    if (teleNode) {
      teleNode.stop();
      teleNode = null;
    }
    if (!on) return;
    try {
      if (!teleBuf)
        teleBuf = await ac.decodeAudioData(
          Uint8Array.from(atob(SOUNDS.teleport), (c) => c.charCodeAt(0)).buffer,
        );
      if (!on) return;
      if (teleNode) teleNode.stop();
      teleNode = ac.createBufferSource();
      teleNode.buffer = teleBuf;
      teleNode.connect(ac.destination);
      teleNode.start();
    } catch (_) {}
  }
  function tone(a, b, len, vol, type = "triangle") {
    if (!on) return;
    const t = ac.currentTime,
      o = ac.createOscillator(),
      g = ac.createGain();
    o.type = "square";
    o.frequency.setValueAtTime(a, t);
    o.frequency.exponentialRampToValueAtTime(b, t + len);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(g).connect(ac.destination);
    o.start(t);
    o.stop(t + len);
  }
  window.flipSound = () => {
    if (!on) return;
    const b = ac.createBuffer(1, ac.sampleRate * 0.07, ac.sampleRate),
      d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) * 0.5;
    const n = ac.createBufferSource();
    n.buffer = b;
    n.connect(ac.destination);
    n.start();
  };
  function flash() {
    if (calm) return;
    $("flash").style.opacity = 0.8;
    setTimeout(() => ($("flash").style.opacity = 0), 150);
  }
  const btn = $("charge");
  const fx = document.createElement("canvas"),
    g = fx.getContext("2d");
  fx.style.cssText =
    "position:fixed;inset:0;width:100%;height:100%;z-index:7;pointer-events:none;opacity:0;transition:opacity .25s";
  document.body.append(fx);
  function size() {
    fx.width = Math.ceil(innerWidth / 6);
    fx.height = Math.ceil(innerHeight / 6);
  }
  function orb(k, now, shot) {
    const W = fx.width,
      H = fx.height,
      cx = W / 2,
      cy = H * 0.68,
      m = Math.min(W, H),
      r = m * (0.03 + 0.14 * k) * (1 + Math.sin(now / 35) * 0.04);
    g.clearRect(0, 0, W, H);
    g.fillStyle = `rgba(3,6,30,${0.5 + 0.35 * k})`;
    g.fillRect(0, 0, W, H);
    g.save();
    g.globalCompositeOperation = "lighter";
    const glow = (x, y, R) => {
      const q = g.createRadialGradient(x, y, 0, x, y, R);
      q.addColorStop(0, "#fff");
      q.addColorStop(0.25, "#9ee8ff");
      q.addColorStop(0.55, "#168cff99");
      q.addColorStop(1, "#0040ff00");
      g.fillStyle = q;
      g.beginPath();
      g.arc(x, y, R, 0, 7);
      g.fill();
    };
    if (shot > 0) {
      const top = cy - (cy + m) * Math.min(1, shot * 2.5),
        w = m * 0.5 * (1 + Math.sin(now / 25) * 0.08);
      const q = g.createLinearGradient(cx - w / 2, 0, cx + w / 2, 0);
      q.addColorStop(0, "#0050ff00");
      q.addColorStop(0.3, "#35c8ff");
      q.addColorStop(0.5, "#fff");
      q.addColorStop(0.7, "#35c8ff");
      q.addColorStop(1, "#0050ff00");
      g.fillStyle = q;
      g.fillRect(cx - w / 2, top, w, cy - top);
      glow(cx, top, w * 0.7);
      glow(cx, cy, w * 0.8);
    } else {
      const flame = (size, color, speed, seed) => {
        g.fillStyle = color;
        g.beginPath();
        for (let i = 0; i <= 40; i++) {
          const a = (i / 40) * Math.PI * 2,
            n = Math.sin(now / speed + i * 2.3 + seed) + Math.sin(now / (speed * 0.6) - i * 4.1);
          const up = Math.max(0, -Math.sin(a)),
            spike = (i % 2 ? 1.25 : 0.85) + n * 0.18 + up * up * 1.3;
          const d = size * spike;
          g[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * d * 0.8, cy + Math.sin(a) * d);
        }
        g.fill();
      };
      const pulse = 1 + Math.sin(now / 90) * 0.12 * (0.3 + k),
        A = m * (0.09 + 0.27 * k) * pulse;
      flame(A * 1.3, "#0b3cff55", 130, 0);
      flame(A, "#17a8ff77", 90, 2);
      flame(A * 0.65, "#8ee6ff99", 60, 4);
      for (let j = 0; j < Math.floor(k * 6); j++) {
        let a = j * 1.7 + Math.floor(now / 90),
          x = cx,
          y = cy;
        g.strokeStyle = "#dff7ff";
        g.lineWidth = 1;
        g.beginPath();
        g.moveTo(x, y);
        for (let i = 1; i < 6; i++) {
          x = cx + (Math.cos(a) * A * i) / 4 + Math.sin(now / 30 + i * j) * m * 0.03;
          y = cy + (Math.sin(a) * A * i) / 4 + Math.cos(now / 40 + i) * m * 0.03;
          g.lineTo(x, y);
        }
        g.stroke();
      }
      for (let i = 0; i < 60; i++) {
        const a = i * 2.4,
          p = 1 - ((now / (700 - 350 * k) + i * 0.137) % 1),
          d = r + p * m * 0.55;
        g.strokeStyle = `rgba(150,225,255,${(1 - p) * k + 0.15})`;
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d);
        g.lineTo(cx + Math.cos(a) * (d + 14 + 30 * k), cy + Math.sin(a) * (d + 14 + 30 * k));
        g.stroke();
      }
      glow(cx, cy, r * 2.6);
    }
    g.restore();
    g.fillStyle = "#fff";
    g.textAlign = "center";
    g.font = `${Math.min(44, W * 0.1)}px "Press Start 2P",Impact,sans-serif`;
    const words =
      shot > 0
        ? "HAAAAA!"
        : ["Ka…", "Ka… me…", "Ka… me… ha…", "Ka… me… ha… me…"][Math.min(3, Math.floor(k * 4))];
    const lines = words.length > 8 ? [words.slice(0, 7), words.slice(8)] : [words];
    lines.forEach((line, i) => g.fillText(line, cx, H * 0.3 + i * Math.min(44, W * 0.1) * 1.5));
  }
  function shake(n) {
    document.querySelector("main").style.translate =
      calm || !n ? "" : `${(Math.random() - 0.5) * n}px ${(Math.random() - 0.5) * n}px`;
  }
  let said = -1;
  const clips = { charge: new Audio(SOUNDS.charge), release: new Audio(SOUNDS.release) };
  const bufs = {},
    live = {};
  function load() {
    Object.keys(clips).forEach((k) => {
      if (bufs[k]) return;
      const d = atob(clips[k].src.split(",")[1]),
        u = Uint8Array.from(d, (c) => c.charCodeAt(0));
      ac.decodeAudioData(
        u.buffer,
        (b) => {
          bufs[k] = b;
        },
        () => {
          $("snd").title = "Voice clip failed to load";
        },
      );
    });
  }
  function halt(k) {
    if (live[k]) {
      live[k].stop();
      delete live[k];
    }
  }
  function play(k) {
    if (!on || !bufs[k]) return;
    halt(k);
    ac.resume();
    const n = ac.createBufferSource(),
      v = ac.createGain();
    n.buffer = bufs[k];
    v.gain.value = k === "charge" ? 2.2 : 1.2;
    n.connect(v).connect(ac.destination);
    n.start();
    live[k] = n;
  }
  function hush() {
    halt("charge");
    halt("release");
  }
  function quiet() {
    if (hum) {
      hum.stop();
      hum = null;
    }
  }
  function stop() {
    said = -1;
    hush();
    cancelAnimationFrame(raf);
    raf = 0;
    boost = 0;
    quiet();
    shake(0);
    fx.style.opacity = 0;
    btn.style.setProperty("--p", "0%");
    btn.textContent = "Hold to charge";
    meter();
  }
  let firing = false;
  function begin() {
    if (raf || firing) return;
    size();
    said = -1;
    hush();
    fx.style.opacity = 1;
    t0 = performance.now();
    play("charge");
    const step = (now) => {
      boost = Math.max(0, Math.min(1, (now - t0) / 7800));
      btn.style.setProperty("--p", boost * 100 + "%");
      btn.textContent = "Charging…";
      orb(boost, now, 0);
      shake(boost * 7);
      meter();
      if (boost >= 1) {
        release();
        return;
      }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }
  function release() {
    if (!raf || firing) return;
    if (boost < 1) {
      stop();
      return;
    }
    cancelAnimationFrame(raf);
    quiet();
    firing = true;
    halt("charge");
    play("release");
    tone(160, 30, 1.5, 0.2);
    flash();
    const a = performance.now();
    const go = (now) => {
      const q = Math.max(0, (now - a) / 4200);
      if (q < 1) {
        orb(1, now, q + 0.01);
        shake(16 * (1 - q));
        raf = requestAnimationFrame(go);
      } else {
        firing = false;
        flash();
        said = -1;
        cancelAnimationFrame(raf);
        raf = 0;
        boost = 0;
        shake(0);
        fx.style.opacity = 0;
        btn.style.setProperty("--p", "0%");
        btn.textContent = "Hold to charge";
        meter();
        $("trunk").scrollIntoView();
      }
    };
    raf = requestAnimationFrame(go);
  }
  btn.onpointerdown = (e) => {
    btn.setPointerCapture(e.pointerId);
    begin();
  };
  btn.onpointerup = release;
  btn.onpointercancel = () => {
    if (!firing) stop();
  };
  btn.oncontextmenu = (e) => e.preventDefault();
  btn.onkeydown = (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      if (!e.repeat) begin();
    }
  };
  btn.onkeyup = (e) => {
    if (e.key === " " || e.key === "Enter") release();
  };
  function power(x) {
    sup = x;
    document.documentElement.classList.toggle("super", x);
    $("off").hidden = !x;
    taps = [];
    flash();
    meter();
  }
  const card = document.querySelector(".card");
  card.tabIndex = 0;
  card.onclick = () => {
    const n = Date.now();
    taps = taps.filter((t) => n - t < 2000);
    taps.push(n);
    if (taps.length >= 5) power(!sup);
  };
  card.onkeydown = (e) => {
    if (e.key === "Enter") card.click();
  };
  $("off").onclick = () => power(false);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && sup) power(false);
  });
})();
