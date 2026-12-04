(function () {
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector("[data-header]");
  const onScrollHeader = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  if (reduce) { root.classList.add("reduce"); return; }

  /* stagger children */
  document.querySelectorAll(".stagger").forEach((box) => {
    Array.from(box.children).forEach((el, i) => { el.classList.add("reveal"); el.style.setProperty("--d", (i * 0.09).toFixed(2) + "s"); });
  });

  const done = (el) => {
    const d = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
    setTimeout(() => el.classList.add("done"), 1500 + d * 1000);
  };
  const io = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); done(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }) : null;
  const watch = (el) => { if (io) io.observe(el); else el.classList.add("in", "done"); };
  document.querySelectorAll(".reveal").forEach(watch);

  /* product cards rendered by JS */
  const prep = (grid) => {
    Array.from(grid.querySelectorAll(".product-card, .more-tile")).forEach((el, i) => {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      el.style.setProperty("--d", ((i % 4) * 0.08).toFixed(2) + "s");
      watch(el);
    });
  };
  const grids = () => document.querySelectorAll(".product-grid");
  grids().forEach(prep);
  new MutationObserver(() => grids().forEach(prep)).observe(document.querySelector("main"), { childList: true, subtree: true });

  /* parallax */
  const par = Array.from(document.querySelectorAll("[data-parallax]"));
  let ticking = false;
  const paint = () => {
    ticking = false;
    const vh = window.innerHeight;
    par.forEach((img) => {
      const box = img.closest(".hero-media, .frame-img, .ph-img, .g-img") || img.parentElement;
      const r = box.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const f = parseFloat(img.dataset.parallax) || 0.06;
      const offset = (r.top + r.height / 2 - vh / 2) * -f;
      img.style.setProperty("--py", offset.toFixed(1) + "px");
    });
  };
  const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(paint); } };
  if (par.length) { paint(); window.addEventListener("scroll", req, { passive: true }); window.addEventListener("resize", req); }

  requestAnimationFrame(() => root.classList.add("ready"));
})();
