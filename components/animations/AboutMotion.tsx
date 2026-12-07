"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Progressive enhancement: all content is visible in server HTML and without JavaScript. */
export default function AboutMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: reduce)", () => {
        const previous = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = "auto";
        return () => { document.documentElement.style.scrollBehavior = previous; };
      });
      media.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Opening Cinematic Hero Stage Choreography (immediate on page load)
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (root.current?.querySelector("[data-about-title]")) {
          intro.fromTo("[data-about-title]", { yPercent: 105 }, { yPercent: 0, duration: 0.9, stagger: 0.08, clearProps: "transform" }, 0);
        }
        if (root.current?.querySelector("[data-about-intro]")) {
          intro.fromTo("[data-about-intro]", { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, clearProps: "transform,opacity" }, 0.16);
        }
        if (root.current?.querySelector("[data-about-stage]")) {
          intro.fromTo(
            "[data-about-stage]",
            { clipPath: "inset(0% 8% 0% 8% round 32px)", opacity: 0.25, scale: 0.985 },
            { clipPath: "inset(0% 0% 0% 0% round 32px)", opacity: 1, scale: 1, duration: 1.05, ease: "expo.out", clearProps: "clipPath,transform,opacity" },
            0.04
          );
        }
        if (root.current?.querySelector("[data-about-hero-caption]")) {
          intro.fromTo(
            "[data-about-hero-caption]",
            { y: 26, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.78, stagger: 0.11, ease: "power3.out", clearProps: "transform,opacity" },
            0.34
          );
        }
        if (root.current?.querySelector("[data-about-origin-panel]")) {
          intro.fromTo(
            "[data-about-origin-panel]",
            { x: 42, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.85, ease: "power3.out", clearProps: "transform,opacity" },
            0.26
          );
        }

        // One owner per element: parent and child entrances must never stack.
        // WAAPI hands distinct per-section entry choreography to the browser compositor.
        type EntryFx =
          | "text"
          | "heading"
          | "image"
          | "curtain-up"
          | "slide-left"
          | "slide-right"
          | "shutter-zoom"
          | "diagonal-unmask"
          | "card-deal-3d"
          | "banner-rise"
          | "blur-rise";

        const entries = new Map<HTMLElement, { kind: EntryFx; delay: number; opacity: string; played: boolean }>();
        const running = new Set<Animation>();
        const scope = root.current;
        if (!scope) return;

        const register = (element: HTMLElement, kind: EntryFx = "text", delay = 0) => {
          if (entries.has(element)) return;
          if (Array.from(entries.keys()).some((owner) => owner.contains(element))) return;
          entries.set(element, { kind, delay, opacity: element.style.opacity, played: false });
          element.style.opacity = "0";
        };

        scope.querySelectorAll<HTMLElement>("[data-about-reveal]").forEach((element) => {
          const customFx = element.dataset.aboutFx as EntryFx | undefined;
          if (element.dataset.aboutReveal === "heading") {
            Array.from(element.children).forEach((child, index) => {
              if (child instanceof HTMLElement) {
                const fx: EntryFx = customFx ?? (child.matches("h2, div") ? "heading" : "text");
                register(child, fx, Math.min(index, 3) * 85);
              }
            });
          } else {
            const fx: EntryFx = customFx ?? (element.dataset.aboutReveal === "image" ? "image" : "text");
            register(element, fx);
          }
        });

        scope.querySelectorAll<HTMLElement>("[data-about-stagger]").forEach((group) => {
          const customFx = (group.dataset.aboutFx as EntryFx | undefined) ?? "text";
          Array.from(group.children).forEach((child, index) => {
            if (!(child instanceof HTMLElement)) return;
            register(child, customFx, Math.min(index, 5) * 90);
          });
        });

        scope.querySelectorAll<HTMLElement>("main > section:not(:first-child):not([data-about-self-animated])").forEach((section) => {
          section.querySelectorAll<HTMLElement>("figure").forEach((figure) => register(figure, "image"));
          const heading = section.querySelector<HTMLElement>("h2");
          if (heading) register(heading, "heading");
        });

        const getKeyframes = (kind: EntryFx): { frames: Keyframe[]; duration: number; easing: string } => {
          const easeExpo = "cubic-bezier(0.16, 1, 0.3, 1)";
          const easeSmooth = "cubic-bezier(0.23, 1, 0.32, 1)";
          switch (kind) {
            case "curtain-up":
              return {
                frames: [
                  { opacity: 0, clipPath: "inset(100% 0% 0% 0% round 28px)", transform: "translate3d(0,22px,0) scale(1.05)" },
                  { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 28px)", transform: "translate3d(0,0,0) scale(1)" },
                ],
                duration: 940,
                easing: easeExpo,
              };
            case "slide-left":
              return {
                frames: [
                  { opacity: 0, transform: "translate3d(-44px,0,0)" },
                  { opacity: 1, transform: "translate3d(0,0,0)" },
                ],
                duration: 760,
                easing: easeExpo,
              };
            case "slide-right":
              return {
                frames: [
                  { opacity: 0, transform: "translate3d(44px,0,0)" },
                  { opacity: 1, transform: "translate3d(0,0,0)" },
                ],
                duration: 760,
                easing: easeExpo,
              };
            case "shutter-zoom":
              return {
                frames: [
                  { opacity: 0, clipPath: "inset(10% 7% 10% 7% round 24px)", transform: "scale(0.94)" },
                  { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)", transform: "scale(1)" },
                ],
                duration: 880,
                easing: easeExpo,
              };
            case "diagonal-unmask":
              return {
                frames: [
                  { opacity: 0, transform: "translate3d(-34px,30px,0) rotate(-2.4deg) scale(0.95)" },
                  { opacity: 1, transform: "translate3d(0,0,0) rotate(0deg) scale(1)" },
                ],
                duration: 860,
                easing: easeExpo,
              };
            case "card-deal-3d":
              return {
                frames: [
                  { opacity: 0, transform: "translate3d(30px,46px,0) rotate(8deg) scale(0.9)" },
                  { opacity: 1, transform: "translate3d(0,0,0) rotate(0deg) scale(1)" },
                ],
                duration: 920,
                easing: easeExpo,
              };
            case "banner-rise":
              return {
                frames: [
                  { opacity: 0, transform: "translate3d(0,38px,0) scale(0.95)" },
                  { opacity: 1, transform: "translate3d(0,0,0) scale(1)" },
                ],
                duration: 840,
                easing: easeExpo,
              };
            case "blur-rise":
              return {
                frames: [
                  { opacity: 0, transform: "translate3d(0,26px,0) scale(0.97)" },
                  { opacity: 1, transform: "translate3d(0,0,0) scale(1)" },
                ],
                duration: 740,
                easing: easeExpo,
              };
            case "image":
              return {
                frames: [
                  { opacity: 0, transform: "translate3d(0,22px,0) scale(.975)" },
                  { opacity: 1, transform: "translate3d(0,0,0) scale(1)" },
                ],
                duration: 820,
                easing: easeSmooth,
              };
            case "heading":
              return {
                frames: [
                  { opacity: 0, transform: "translate3d(0,28px,0)" },
                  { opacity: 1, transform: "translate3d(0,0,0)" },
                ],
                duration: 760,
                easing: easeSmooth,
              };
            default:
              return {
                frames: [
                  { opacity: 0, transform: "translate3d(0,18px,0)" },
                  { opacity: 1, transform: "translate3d(0,0,0)" },
                ],
                duration: 620,
                easing: easeSmooth,
              };
          }
        };

        const enter = (element: HTMLElement, immediate = false) => {
          const entry = entries.get(element);
          if (!entry || entry.played) return;
          entry.played = true;
          const spec = getKeyframes(entry.kind);
          const animation = element.animate(spec.frames, {
            duration: spec.duration,
            delay: immediate ? 0 : entry.delay,
            easing: spec.easing,
            fill: "both",
          });
          running.add(animation);
          animation.finished.then(() => {
            element.style.opacity = entry.opacity;
            element.dataset.aboutEntered = "true";
            animation.cancel();
            running.delete(animation);
          }).catch(() => { /* Cancellation is expected on route or motion-preference changes. */ });
        };
        const observer = new IntersectionObserver((observations) => {
          observations.forEach(({ target, isIntersecting }) => {
            if (!isIntersecting) return;
            enter(target as HTMLElement);
            observer.unobserve(target);
          });
        }, { rootMargin: "0px 0px -5% 0px", threshold: 0 });
        entries.forEach((_, element) => {
          // Content above a deep-link destination should not wait for a return scroll.
          if (element.getBoundingClientRect().bottom < 0) {
            element.style.opacity = entries.get(element)!.opacity;
            entries.get(element)!.played = true;
          } else observer.observe(element);
        });
        const showFocusedContent = (event: FocusEvent) => {
          if (!(event.target instanceof Node)) return;
          entries.forEach((_, element) => {
            if (element.contains(event.target as Node)) enter(element, true);
          });
        };
        scope.addEventListener("focusin", showFocusedContent);
        return () => {
          observer.disconnect();
          scope.removeEventListener("focusin", showFocusedContent);
          running.forEach((animation) => animation.cancel());
          entries.forEach((entry, element) => {
            element.style.opacity = entry.opacity;
            delete element.dataset.aboutEntered;
          });
        };
      });
      media.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        if (root.current?.querySelector("[data-about-hero-image]")) {
          gsap.fromTo("[data-about-hero-image]", { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1.12, ease: "none",
            scrollTrigger: { trigger: "[data-about-stage]", start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        }
        if (root.current?.querySelector("[data-about-word]")) {
          gsap.fromTo("[data-about-word]", { opacity: 0.22 }, { opacity: 1, stagger: 0.12, ease: "none",
            scrollTrigger: { trigger: "[data-about-statement]", start: "top 80%", end: "bottom 55%", scrub: 0.4 },
          });
        }
        gsap.utils.toArray<HTMLElement>("[data-about-parallax]").forEach((image) => {
          gsap.fromTo(image, { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: "none",
            scrollTrigger: { trigger: image.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        });
        if (root.current?.querySelector("[data-about-orbit]")) {
          gsap.to("[data-about-orbit]", { rotation: 100, ease: "none",
            scrollTrigger: { trigger: root.current, start: "top top", end: "+=1000", scrub: 0.8 },
          });
        }
        if (root.current?.querySelector("[data-about-seal]")) {
          gsap.fromTo("[data-about-seal]", { rotation: -12 }, { rotation: 12, ease: "none",
            scrollTrigger: { trigger: "[data-about-seal]", start: "top bottom", end: "bottom top", scrub: 0.8 },
          });
        }
      });
    }, root);
    return () => { media.revert(); context.revert(); };
  }, []);

  return <div ref={root}>{children}</div>;
}
