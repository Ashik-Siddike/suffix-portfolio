"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Enhanced Page-wide kinetic scroll effects engine.
 * Observes all `.rv`, `.rv-up`, `.rv-left`, `.rv-right`, `.rv-zoom` elements.
 * Includes route-change re-initialization, passive scroll fallback, and a safety timer
 * so no section can remain stuck at opacity: 0 on slow devices or across browsers.
 */
export default function PageEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanups: Array<() => void> = [];
    const frames = new Set<number>();

    // 1. Hero Glow Tracker
    const hero = document.getElementById("hero");
    if (hero) {
      const onMove = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", e.clientX - r.left + "px");
        hero.style.setProperty("--my", e.clientY - r.top + "px");
      };
      hero.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => hero.removeEventListener("pointermove", onMove));
    }

    // 2. Card Spotlight Hover
    const onCardMove = (e: PointerEvent) => {
      const card = (e.target as Element | null)?.closest<HTMLElement>(".cd");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", e.clientX - r.left + "px");
      card.style.setProperty("--y", e.clientY - r.top + "px");
    };
    document.addEventListener("pointermove", onCardMove, { passive: true });
    cleanups.push(() => document.removeEventListener("pointermove", onCardMove));

    // 3. Counter Animation (guarded against duplicate runs)
    const countUp = (el: HTMLElement) => {
      if (el.dataset.peCounted === "1") return;
      el.dataset.peCounted = "1";
      const to = Number(el.dataset.c);
      const suffix = el.dataset.n ?? "";
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))) + (p === 1 ? suffix : "");
        if (p < 1) frames.add(requestAnimationFrame(tick));
      };
      frames.add(requestAnimationFrame(tick));
    };

    // 4. Section Container Kinetic Scroll Observer
    const revealSelector = ".rv, .rv-up, .rv-left, .rv-right, .rv-zoom, .rv-flip, .rv-stagger";

    const triggerSection = (container: HTMLElement) => {
      frames.add(
        requestAnimationFrame(() => {
          container.classList.add("in");
          container
            .querySelectorAll<HTMLElement>(revealSelector)
            .forEach((child) => {
              child.classList.add("in");
            });
          container.querySelectorAll<HTMLElement>("[data-c]").forEach(countUp);
        })
      );
    };

    let io: IntersectionObserver | null = null;
    const initTimer = window.setTimeout(() => {
    const allSections = document.querySelectorAll<HTMLElement>(
      "section, #hero, .st, main > div, footer, [id='why'], [id='contact']"
    );

    const revealVisibleInViewport = () => {
      const thresholdY = window.innerHeight * 0.92;
      allSections.forEach((sec) => {
        if (!sec.classList.contains("in")) {
          const rect = sec.getBoundingClientRect();
          if (rect.top <= thresholdY) {
            triggerSection(sec);
          }
        }
      });
      document.querySelectorAll<HTMLElement>(revealSelector).forEach((el) => {
        if (!el.classList.contains("in")) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= thresholdY) {
            el.classList.add("in");
          }
        }
      });
    };

    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const container = entry.target as HTMLElement;
          triggerSection(container);
          io?.unobserve(container);
        });
      },
      {
        threshold: 0,
        rootMargin: "0px 0px -10% 0px",
      }
    );

    allSections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.9) {
        triggerSection(sec);
      } else {
        io?.observe(sec);
      }
    });

    document.querySelectorAll<HTMLElement>(revealSelector).forEach((el) => {
      const parentSec = el.closest<HTMLElement>(
        "section, #hero, .st, main > div, footer"
      );
      if (!parentSec) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.9) {
          el.classList.add("in");
        } else {
          io?.observe(el);
        }
      }
    });

    // Passive scroll fallback for fast scrolling or browsers where IO skips a frame
    window.addEventListener("scroll", revealVisibleInViewport, { passive: true });
    window.addEventListener("resize", revealVisibleInViewport, { passive: true });
    cleanups.push(() => {
      window.removeEventListener("scroll", revealVisibleInViewport);
      window.removeEventListener("resize", revealVisibleInViewport);
    });

    // Safety net: guarantee all sections/elements become visible even if IO fails on a device
    const safetyTimer = window.setTimeout(() => {
      allSections.forEach(triggerSection);
      document.querySelectorAll<HTMLElement>(revealSelector).forEach((el) => {
        el.classList.add("in");
      });
    }, 1400);
    cleanups.push(() => window.clearTimeout(safetyTimer));

    cleanups.push(() => io?.disconnect());
    }, 120);
    cleanups.push(() => window.clearTimeout(initTimer));

    return () => {
      cleanups.forEach((fn) => fn());
      frames.forEach(cancelAnimationFrame);
    };
  }, [pathname]);

  return null;
}
