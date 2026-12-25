// Japanese and English labels beside the story on wide screens.
(() => {
  const q = [...document.querySelectorAll(".sidek")],
    m = {
      roots: ["根", "ROOTS", "#17130f"],
      trunk: ["幹", "TRUNK", "#17130f"],
      branches: ["枝", "BRANCHES", "#b3261e"],
    };
  function u() {
    let k = null;
    for (const id in m) {
      const r = document.getElementById(id).getBoundingClientRect();
      if (r.top < innerHeight / 2 && r.bottom > innerHeight / 2) k = id;
    }
    q.forEach((e, i) => {
      e.classList.toggle("on", !!k);
      if (k) {
        e.textContent = m[k][i];
        e.style.color = m[k][2];
      }
    });
  }
  addEventListener("scroll", u, { passive: true });
  u();
})();
