"use client";

import { useEffect } from "react";

/**
 * Wires up every page-level effect with plain DOM APIs (no animation library):
 *  - [data-reveal]     fade up on scroll (delay via --d)
 *  - [data-countup]    numbers count up when they come into view
 *  - [data-spotlight]  sets --mx/--my so CSS can draw a soft glow that follows the cursor
 *  - scroll progress bar, back-to-top ring, timeline line that draws as you scroll
 * Motion effects are skipped for visitors who prefer reduced motion.
 */
export default function Effects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof HTMLElementEventMap>(
      el: HTMLElement | Window,
      type: K,
      fn: (e: HTMLElementEventMap[K]) => void,
      opts?: AddEventListenerOptions
    ) => {
      el.addEventListener(type, fn as EventListener, opts);
      cleanups.push(() => el.removeEventListener(type, fn as EventListener));
    };

    /* ── Reveal on scroll ── */
    const revealIO = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealIO.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => revealIO.observe(el));
    cleanups.push(() => revealIO.disconnect());

    /* ── Count-up numbers ── */
    if (!reduce) {
      const format = (template: string, t: number) =>
        template.replace(/\d[\d,]*(?:\.\d+)?/g, (m) => {
          const n = parseFloat(m.replace(/,/g, ""));
          const decimals = (m.split(".")[1] ?? "").length;
          const v = n * t;
          return m.includes(",")
            ? v.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
            : v.toFixed(decimals);
        });
      const counters = document.querySelectorAll<HTMLElement>("[data-countup]");
      const countIO = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            countIO.unobserve(el);
            const template = el.dataset.value ?? "";
            const delay = Number(el.dataset.delay ?? 0);
            const duration = 1600;
            let start = 0;
            const step = (now: number) => {
              if (!start) start = now;
              const p = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - p, 4);
              el.textContent = p < 1 ? format(template, eased) : template;
              if (p < 1) requestAnimationFrame(step);
            };
            setTimeout(() => requestAnimationFrame(step), delay);
          }
        },
        { threshold: 0.4 }
      );
      counters.forEach((el) => {
        el.dataset.value = el.textContent ?? "";
        el.textContent = format(el.dataset.value, 0);
        countIO.observe(el);
      });
      cleanups.push(() => {
        countIO.disconnect();
        counters.forEach((el) => el.dataset.value && (el.textContent = el.dataset.value));
      });
    }

    /* ── Scroll-driven: progress bar, back-to-top, timeline ── */
    const toTop = document.querySelector<HTMLElement>(".to-top");
    const timeline = document.querySelector<HTMLElement>(".timeline");
    const timelineItems = timeline ? Array.from(timeline.querySelectorAll<HTMLElement>(".timeline-item")) : [];
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = root.scrollHeight - window.innerHeight;
      root.style.setProperty("--scroll", (max > 0 ? window.scrollY / max : 0).toFixed(4));
      toTop?.classList.toggle("is-visible", window.scrollY > 600);
      if (timeline) {
        const line = window.innerHeight * 0.65;
        const r = timeline.getBoundingClientRect();
        const progress = reduce ? 1 : Math.min(Math.max((line - r.top) / r.height, 0), 1);
        timeline.style.setProperty("--progress", progress.toFixed(4));
        timelineItems.forEach((item) =>
          item.classList.toggle("is-active", reduce || item.getBoundingClientRect().top < line)
        );
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    on(window, "scroll", onScroll, { passive: true });
    on(window, "resize", onScroll);

    if (!finePointer) return () => cleanups.forEach((fn) => fn());

    /* ── Cursor spotlight (colour only, so it stays on with reduced motion) ── */
    document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((el) => {
      on(el, "pointermove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
      on(el, "pointerleave", () => {
        el.style.removeProperty("--mx");
        el.style.removeProperty("--my");
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <a href="#top" className="to-top" aria-label="Back to top">
        <svg viewBox="0 0 44 44" aria-hidden="true">
          <circle className="to-top-track" cx="22" cy="22" r="18" />
          <circle className="to-top-ring" cx="22" cy="22" r="18" />
          <path d="M22 28V16M16.5 21.5 22 16l5.5 5.5" />
        </svg>
      </a>
    </>
  );
}
