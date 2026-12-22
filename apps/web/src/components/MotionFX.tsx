import { useEffect } from "react";

/** Zero-dependency motion layer (transform/opacity only, rAF-throttled).
 *  Elements opt in via data attributes; prerendered/no-JS content stays
 *  fully visible — JS adds the hidden state only when it can reveal it.
 *  data-parallax="0.25"  scroll lag factor (hero layers)
 *  data-cursor="10"      cursor-parallax amplitude in px (fine pointer)
 *  data-reveal           fade+slide in on entering viewport
 *  data-reveal-delay     stagger delay in ms
 *  data-tilt             3D tilt + spotlight on game cards
 *  data-magnetic         CTA gently attracted to cursor
 *  data-count="6"        count-up number (initial text = final value) */
export function MotionFX() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: Array<() => void> = [];

    /* ---- Hero parallax (scroll layers + cursor) ---- */
    const layers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-parallax]"),
    ).map((el) => ({
      el,
      speed: parseFloat(el.dataset.parallax || "0"),
      cursor: fine ? parseFloat(el.dataset.cursor || "0") : 0,
    }));
    if (layers.length) {
      let mx = 0, my = 0, raf = 0;
      const amp = window.innerWidth < 768 ? 0.45 : 1; // calmer on mobile
      const update = () => {
        raf = 0;
        const y = Math.min(window.scrollY, window.innerHeight);
        for (const l of layers) {
          l.el.style.transform =
            `translate3d(${(mx * l.cursor * amp).toFixed(1)}px,` +
            `${(y * l.speed * amp + my * l.cursor * amp).toFixed(1)}px,0)`;
        }
      };
      const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
      const onMouse = (e: MouseEvent) => {
        mx = (e.clientX / window.innerWidth - 0.5) * 2;
        my = (e.clientY / window.innerHeight - 0.5) * 2;
        schedule();
      };
      window.addEventListener("scroll", schedule, { passive: true });
      if (fine) window.addEventListener("mousemove", onMouse, { passive: true });
      update();
      cleanups.push(() => {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("mousemove", onMouse);
        if (raf) cancelAnimationFrame(raf);
        layers.forEach((l) => (l.el.style.transform = ""));
      });
    }

    /* ---- Scroll reveal ---- */
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (revealEls.length && "IntersectionObserver" in window) {
      revealEls.forEach((el) => {
        el.classList.add("reveal-init");
        if (el.dataset.revealDelay)
          el.style.transitionDelay = `${el.dataset.revealDelay}ms`;
      });
      const io = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("reveal-in");
            io.unobserve(en.target);
          }
        }),
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      revealEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    /* ---- Count-up ---- */
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));
    if (counters.length && "IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          io.unobserve(en.target);
          const el = en.target as HTMLElement;
          const target = parseFloat(el.dataset.count || "0");
          const t0 = performance.now(), dur = 900;
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / dur);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        });
      }, { threshold: 0.4 });
      counters.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    /* ---- Tilt cards + spotlight (fine pointer only) ---- */
    if (fine) {
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
        let raf = 0;
        const move = (e: PointerEvent) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          if (raf) return;
          raf = requestAnimationFrame(() => {
            raf = 0;
            card.style.transform =
              `perspective(900px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg)` +
              ` rotateY(${((px - 0.5) * 9).toFixed(2)}deg) translateY(-4px)`;
            card.style.setProperty("--mx", `${px * 100}%`);
            card.style.setProperty("--my", `${py * 100}%`);
          });
        };
        const leave = () => { card.style.transform = ""; };
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });

      /* ---- Magnetic CTAs ---- */
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((btn) => {
        let pressed = false;
        const move = (e: PointerEvent) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.32;
          btn.style.transform =
            `translate(${Math.max(-9, Math.min(9, dx)).toFixed(1)}px,` +
            `${Math.max(-7, Math.min(7, dy)).toFixed(1)}px) scale(${pressed ? 0.96 : 1})`;
        };
        const leave = () => { pressed = false; btn.style.transform = ""; };
        const down = () => { pressed = true; };
        const up = () => { pressed = false; };
        btn.addEventListener("pointermove", move);
        btn.addEventListener("pointerleave", leave);
        btn.addEventListener("pointerdown", down);
        btn.addEventListener("pointerup", up);
        cleanups.push(() => {
          btn.removeEventListener("pointermove", move);
          btn.removeEventListener("pointerleave", leave);
          btn.removeEventListener("pointerdown", down);
          btn.removeEventListener("pointerup", up);
        });
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);
  return null;
}
