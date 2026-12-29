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

// Praise carousel: arrows, dots, arrow keys; swiping is native scrolling.
document.querySelectorAll(".carousel").forEach((carousel) => {
  const track = carousel.querySelector(".carousel-track");
  const slides = Array.from(track.querySelectorAll(".slide"));
  const prev = carousel.querySelector(".prev");
  const next = carousel.querySelector(".next");
  const dotsBox = carousel.querySelector(".carousel-dots");
  let index = 0;

  slides.forEach((s, i) => s.setAttribute("aria-label", `${i + 1} of ${slides.length}`));

  const dots = slides.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-label", `Quote ${i + 1}`);
    b.addEventListener("click", () => go(i));
    dotsBox.appendChild(b);
    return b;
  });

  const render = () => {
    dots.forEach((d, i) => d.setAttribute("aria-selected", i === index));
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
  };
  const go = (i) => {
    index = Math.max(0, Math.min(slides.length - 1, i));
    track.scrollTo({ left: slides[index].offsetLeft - track.offsetLeft, behavior: "smooth" });
    render();
  };

  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));
  track.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1); }
  });

  // Keep dots in step when someone swipes or scrolls the track directly
  let t;
  track.addEventListener("scroll", () => {
    clearTimeout(t);
    t = setTimeout(() => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== index) { index = i; render(); }
    }, 80);
  }, { passive: true });

  if (slides.length < 2) { prev.hidden = next.hidden = dotsBox.hidden = true; }
  render();
});

// Events dropdown: hover/focus opens it on desktop (CSS); the arrow button
// opens it on touch screens and for keyboard users.
document.querySelectorAll(".has-sub").forEach((item) => {
  const btn = item.querySelector(".sub-toggle");
  const set = (open) => { item.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
  btn.addEventListener("click", (e) => { e.stopPropagation(); set(!item.classList.contains("open")); });
  document.addEventListener("click", (e) => { if (!item.contains(e.target)) set(false); });
  item.addEventListener("keydown", (e) => { if (e.key === "Escape") { set(false); btn.focus(); } });
});
