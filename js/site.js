// Header hairline once scrolled, and gentle fade-ins as sections come into view.
(function () {
  const header = document.querySelector(".site-header");
  let pending = Array.from(document.querySelectorAll(".reveal"));

  const update = () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
    if (!pending.length) return;
    const limit = window.innerHeight * 0.92;
    pending = pending.filter((n) => {
      if (n.getBoundingClientRect().top < limit) { n.classList.add("in"); return false; }
      return true;
    });
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.addEventListener("load", update);
})();
