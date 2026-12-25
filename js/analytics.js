// Google Analytics, loaded only after the visitor says yes.
(() => {
  const ID = "G-593VLDRWPV";
  const KEY = "analytics-consent";
  let loaded = false;
  let memory = null; // used when the browser blocks storage

  const saved = () => {
    try {
      return localStorage.getItem(KEY) || memory;
    } catch (_) {
      return memory;
    }
  };
  const save = (value) => {
    memory = value;
    try {
      localStorage.setItem(KEY, value);
    } catch (_) {}
  };

  function gtag() {
    window.dataLayer.push(arguments);
  }

  function start() {
    window["ga-disable-" + ID] = false;
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    gtag("js", new Date());
    gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const tag = document.createElement("script");
    tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(tag);
  }

  function stop() {
    window["ga-disable-" + ID] = true;
    document.cookie.split(";").forEach((c) => {
      const name = c.split("=")[0].trim();
      if (!name.startsWith("_ga")) return;
      const gone = name + "=; Max-Age=0; path=/";
      document.cookie = gone;
      document.cookie = gone + "; domain=." + location.hostname;
    });
  }

  // Counts an action, only if the visitor has agreed.
  const track = (name) => {
    if (saved() === "yes" && loaded) gtag("event", name);
  };

  /* ---------- the "Allow analytics?" box and the privacy note ---------- */
  const style = document.createElement("style");
  style.textContent = `
    #consent { position: fixed; left: 12px; right: 12px; bottom: 12px; z-index: 60; max-width: 26rem; margin: auto;
      box-sizing: border-box; padding: 14px 16px; background: #fdf6e3; color: #17130f; border: 3px solid #17130f;
      box-shadow: 5px 5px 0 #c2410c; font: 15px/1.4 system-ui, sans-serif; }
    #consent[hidden] { display: none; }
    #consent p { margin: 0 0 10px; font: inherit; color: inherit; }
    #consent button { margin: 0 8px 0 0; padding: 8px 18px; font: 600 15px system-ui, sans-serif; cursor: pointer;
      color: #17130f; background: #fff; border: 2px solid #17130f; border-radius: 0; box-shadow: none; }
    #consent a, .privacy a { color: inherit; }
    .privacy { margin-top: 1rem; font-size: 0.85rem; opacity: 0.8; }
    .privacy button { all: unset; cursor: pointer; text-decoration: underline; }
  `;
  document.head.appendChild(style);

  const google =
    '<a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">How Google uses data</a>';

  const box = document.createElement("div");
  box.id = "consent";
  box.setAttribute("role", "region");
  box.setAttribute("aria-label", "Analytics choice");
  box.innerHTML =
    "<p><b>Allow analytics?</b> This page can use Google Analytics cookies to count visits and see what people try. " +
    google +
    '.</p><button type="button" data-choice="yes">Allow</button><button type="button" data-choice="no">No thanks</button>';
  box.hidden = saved() !== null;
  box.addEventListener("click", (e) => {
    const choice = e.target.dataset.choice;
    if (!choice) return;
    save(choice);
    choice === "yes" ? start() : stop();
    box.hidden = true;
  });
  document.body.appendChild(box);

  const note = document.createElement("p");
  note.className = "privacy";
  note.innerHTML =
    "Privacy: if you allow it, Google Analytics uses cookies to record visits and actions on this page. " +
    google +
    '. <button type="button">Change your choice</button>';
  note.querySelector("button").onclick = () => (box.hidden = false);
  (document.querySelector(".contact") || document.querySelector("main")).after(note);

  if (saved() === "yes") start();

  /* ---------- actions worth counting ---------- */
  const charge = document.getElementById("charge");
  if (charge) {
    let full = false;
    new MutationObserver(() => {
      const level = parseFloat(charge.style.getPropertyValue("--p")) || 0;
      if (level >= 100 && !full) {
        full = true;
        track("kamehameha_fired");
      }
      if (level === 0) full = false;
    }).observe(charge, { attributes: true, attributeFilter: ["style"] });
  }
  document.querySelector(".reel")?.addEventListener("play", () => track("video_play"), { once: true });
  document.getElementById("share")?.addEventListener("click", () => track("share_tap"));
  let powered = false;
  new MutationObserver(() => {
    const on = document.documentElement.classList.contains("super");
    if (on && !powered) track("hidden_powerup");
    powered = on;
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
})();
