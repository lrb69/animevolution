// Reveals the tree limbs while scrolling.
const limbs = [...document.querySelectorAll(".limb")];
function grow() {
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  limbs.forEach((l) => {
    const r = l.parentElement.getBoundingClientRect();
    const t = still ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.8 - r.top) / r.height));
    l.style.clipPath = `inset(0 -20px ${(1 - t) * 100}% -20px)`;
  });
}
addEventListener("scroll", grow, { passive: true });
addEventListener("resize", grow);
addEventListener("load", grow);
grow();
(() => {
  // Shares the address the page is opened from. The phone's own share menu lists the person's apps.
  const url = location.href.split("#")[0],
    live = /^https?:/.test(url) && !/claude|localhost/.test(url);
  const line = "How anime grew, from hand-drawn pages to AI. Remember your nostalgia.";
  const full = live ? line + " " + url : line,
    say = document.getElementById("sharemsg");
  async function copy(t) {
    try {
      await navigator.clipboard.writeText(t);
      return true;
    } catch (_) {}
    const a = document.createElement("textarea");
    a.value = t;
    a.style.position = "fixed";
    a.style.opacity = 0;
    document.body.appendChild(a);
    a.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (_) {}
    a.remove();
    return ok;
  }
  document.getElementById("share").onclick = async () => {
    say.textContent = "";
    if (navigator.share) {
      try {
        await navigator.share(
          live ? { title: document.title, text: line, url } : { title: document.title, text: line },
        );
        return;
      } catch (x) {
        if (x.name === "AbortError") return;
      }
    }
    say.textContent = (await copy(full))
      ? live
        ? "Link copied. Paste it anywhere."
        : "Message copied. The link gets added once the page is published."
      : "Copy this: " + full;
  };
})();
