// Slides in the Naruto and Momoshiki panels.
(() => {
  const d = document.querySelector(".duel");
  d.classList.add("wait");
  new IntersectionObserver(
    (e, o) => {
      if (e[0].isIntersecting) {
        d.classList.replace("wait", "in");
        o.disconnect();
      }
    },
    { threshold: 0.15 },
  ).observe(d);
})();
