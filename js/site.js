// ------------------------------------------------------------------
// Site settings: edit these when details are confirmed.
// ------------------------------------------------------------------
const PUB_DATE = "2027-05-04T00:00:00"; // placeholder: Galiot Press has announced "May 2027"

(function () {
  // Header turns solid once you scroll past the top
  const header = document.querySelector(".site-header");
  if (header && !header.classList.contains("always-solid")) {
    const onScroll = () => header.classList.toggle("solid", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // Mobile nav
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
  }

  // Pre-order dropdowns
  document.querySelectorAll(".dropdown").forEach((dd) => {
    const btn = dd.querySelector("button");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = dd.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  document.addEventListener("click", () =>
    document.querySelectorAll(".dropdown.open").forEach((d) => d.classList.remove("open"))
  );

  // Countdown
  const cd = document.querySelector(".countdown");
  if (cd) {
    const target = new Date(PUB_DATE).getTime();
    const el = (k) => cd.querySelector(`[data-unit="${k}"]`);
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
      const d = Math.floor(s / 86400); s %= 86400;
      const h = Math.floor(s / 3600); s %= 3600;
      const m = Math.floor(s / 60); s %= 60;
      el("d").textContent = d;
      el("h").textContent = pad(h);
      el("m").textContent = pad(m);
      el("s").textContent = pad(s);
    };
    tick();
    setInterval(tick, 1000);
  }

  // Reveal-on-scroll
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.unobserve(e.target))),
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

  // Hero motes: slow drifting specks of light, warm-toned
  const canvas = document.querySelector(".hero canvas");
  if (canvas && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let w, h, motes;
    const colors = ["255,246,214", "233,196,106", "231,169,194"];
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      motes = Array.from({ length: Math.round((w * h) / 14000) }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        r: Math.random() * 1.6 + 0.4,
        vy: -(Math.random() * 0.25 + 0.05), vx: (Math.random() - 0.5) * 0.15,
        a: Math.random() * 0.6 + 0.2, c: colors[Math.floor(Math.random() * colors.length)],
        p: Math.random() * Math.PI * 2,
      }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.x += m.vx + Math.sin((m.p += 0.01)) * 0.08;
        m.y += m.vy;
        if (m.y < -5) { m.y = h + 5; m.x = Math.random() * w; }
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${m.c},${m.a})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
})();
