// Slams the Kamehameha panel into view.
(() => {
  const m = document.querySelector(".manga");
  m.classList.add("wait");
  new IntersectionObserver(
    (e, o) => {
      if (e[0].isIntersecting) {
        m.classList.replace("wait", "in");
        o.disconnect();
      }
    },
    { threshold: 0.4 },
  ).observe(m);
})();
