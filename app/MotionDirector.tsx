"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";

const sectionSelector = [
  ".home-page > .section", ".projects-page > .section", ".xiaomaibu-page > .section",
  ".cg-series-page > .section", ".live-action-page > .section", ".huichun-page > .section",
  ".art-page .ad-section", ".visual-lab-page .lab-panel",
  "main > .project-direction-footer", "main > .contact-screen",
].join(",");

const itemSelector = [
  ".project-card", ".gateway", ".lab-tile", ".direction-card", ".selected-work-row",
  ".selected-work-table-head", ".case-facts > div", ".portfolio-gallery > *", ".clip-grid > *",
  ".series-matrix > article", ".cg-character-grid > *", ".cg-storyboard-grid > *",
  ".poster-gallery > *", ".visual-grid > *", ".comparison > *", ".decision > *",
  ".process > *", ".secondary-case-gallery > *", ".live-project-list > article",
  ".huichun-character-grid > article", ".huichun-welfare-grid > *",
  ".huichun-romance-grid > *", ".ad-card", ".ad-qcard", ".ad-gen", ".lab-study",
  ".lab-capability > div > span", ".stats-grid > .stat",
].join(",");

const mediaSelector = [
  ".media-placeholder.has-image", ".ad-slot:has(img)", ".lab-mosaic figure",
  ".huichun-character-media", ".huichun-romance-media",
  ".live-project-visuals .media-placeholder", ".scene-explorer",
].join(",");

function splitCharacters(element: HTMLElement, restore: Map<HTMLElement, string>) {
  if (element.dataset.motionSplit === "true") return;
  restore.set(element, element.innerHTML);
  const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];
  let node = walker.nextNode();
  while (node) {
    if (node.textContent?.trim()) textNodes.push(node as Text);
    node = walker.nextNode();
  }
  textNodes.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    Array.from(textNode.data).forEach((character) => {
      const span = document.createElement("span");
      span.className = "motion-char";
      span.textContent = character === " " ? "\u00a0" : character;
      fragment.appendChild(span);
    });
    textNode.replaceWith(fragment);
  });
  element.dataset.motionSplit = "true";
}

export default function MotionDirector() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    const restore = new Map<HTMLElement, string>();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    let heroTimeline: gsap.core.Timeline | null = null;
    let observer: MutationObserver | null = null;
    let sectionObserver: IntersectionObserver | null = null;
    let mediaObserver: IntersectionObserver | null = null;
    let fallbackTimer = 0;
    let cancelled = false;
    const scrollTimelines: gsap.core.Timeline[] = [];
    const pausedByVisibility = new Set<HTMLVideoElement>();

    const handleVisibilityChange = () => {
      document.querySelectorAll<HTMLVideoElement>("video[autoplay]").forEach((video) => {
        if (document.hidden) {
          if (!video.paused) {
            pausedByVisibility.add(video);
            video.pause();
          }
        } else if (pausedByVisibility.delete(video)) {
          void video.play().catch(() => undefined);
        }
      });
    };

    root.classList.add("motion-enabled");
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    if (reduced) {
      document.querySelectorAll<HTMLElement>(".reveal, .lab-reveal, .projects-reveal, .cg-reveal, .live-action-reveal, .huichun-reveal, main > .section")
        .forEach((element) => element.classList.add("is-visible"));
    }

    const context = gsap.context(() => {
      const hero = document.querySelector<HTMLElement>(".hero, .page-hero, .case-hero, .ad-hero, .lab-hero");
      const heroTitle = hero?.querySelector<HTMLElement>("h1");
      if (hero) {
        hero.classList.add("is-visible");
        hero.querySelectorAll<HTMLElement>(".reveal, .lab-reveal, .projects-reveal, .cg-reveal, .live-action-reveal, .huichun-reveal")
          .forEach((element) => element.classList.add("is-visible"));
      }
      if (heroTitle) splitCharacters(heroTitle, restore);

      document.querySelectorAll<HTMLElement>(sectionSelector).forEach((section) => {
        const heading = section.querySelector<HTMLElement>(".section-head h2, .case-section-title h2, .selected-work-heading h2, .live-archive-title h2, .ad-intro h2, .lab-heading h2, .contact-inner h2, .project-direction-footer h2");
        if (heading) splitCharacters(heading, restore);
      });
      document.querySelectorAll<HTMLElement>(".home-page .profile-copy > p").forEach((paragraph) => splitCharacters(paragraph, restore));

      const heroChars = hero?.querySelectorAll<HTMLElement>("h1 .motion-char") ?? [];
      const heroEyebrow = hero?.querySelectorAll<HTMLElement>(".eyebrow, .hero-kicker, .ad-kicker, .lab-kicker, .page-hero-index") ?? [];
      const heroSupport = hero?.querySelectorAll<HTMLElement>(".hero-copy, .hero-actions, .page-intro, .page-line, .case-hero > p:not(.eyebrow), .case-hero-details, .cg-hero-summary, .live-action-intro, .ad-hero-text > p:last-child, .lab-hero div > p:last-child, aside") ?? [];
      const heroBackground = document.querySelectorAll<HTMLElement>(".projects-fixed-bg video, .xiaomaibu-fixed-bg video.is-active, .cg-series-fixed-bg video, .live-action-fixed-bg video, .huichun-fixed-bg video, .ad-video, .lab-fixed-bg video");

      if (hero) gsap.set(hero, { perspective: 1100 });
      gsap.set(heroTitle ?? [], { transformOrigin: "0 50%" });
      gsap.set(heroChars, {
        yPercent: 155,
        x: (index) => mobile ? 0 : (index % 2 ? 22 : -22),
        rotateX: mobile ? -35 : -78,
        rotateZ: (index) => mobile ? 0 : (index % 2 ? 1.8 : -1.8),
        scaleX: 0.48,
        opacity: 0,
        filter: mobile ? "none" : "blur(12px)",
        transformOrigin: "50% 100%",
      });
      gsap.set(heroEyebrow, { y: 38, opacity: 0, filter: mobile ? "none" : "blur(10px)" });
      gsap.set(heroSupport, { y: 68, opacity: 0, filter: mobile ? "none" : "blur(12px)" });
      gsap.set(".nav-inner", { yPercent: -115, opacity: 0 });
      gsap.set(heroBackground, { scale: 1.065, filter: "brightness(.72) saturate(.82)" });

      const revealHero = () => {
        if (cancelled) return;
        observer?.disconnect();
        window.clearTimeout(fallbackTimer);

        if (reduced) {
          gsap.set(".nav-inner", { clearProps: "all" });
          gsap.set([
            ...Array.from(heroChars),
            ...Array.from(heroEyebrow),
            ...Array.from(heroSupport),
            ...Array.from(heroBackground),
          ], { clearProps: "all" });
          return;
        }

        heroTimeline = gsap.timeline({ defaults: { ease: "expo.out" } });
        heroTimeline
          .to(heroBackground, { scale: 1, filter: "brightness(1) saturate(1)", duration: 2.4, ease: "power3.out" }, 0)
          .to(".nav-inner", { yPercent: 0, opacity: 1, duration: 1.15 }, 0.05)
          .to(heroEyebrow, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, stagger: 0.08, ease: "power3.out" }, 0.16)
          .to(heroChars, {
            yPercent: 0,
            x: 0,
            rotateX: 0,
            rotateZ: 0,
            scaleX: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: mobile ? 1.05 : 1.65,
            stagger: mobile ? 0.018 : 0.034,
          }, 0.28)
          .to(heroSupport, { y: 0, opacity: 1, filter: "blur(0px)", duration: 1.3, stagger: 0.11, ease: "power3.out" }, 0.92);
      };

      if (pathname === "/") {
        const home = document.querySelector<HTMLElement>(".home-page");
        if (home?.classList.contains("intro-ready")) revealHero();
        else if (home) {
          observer = new MutationObserver(() => {
            if (home.classList.contains("intro-ready")) revealHero();
          });
          observer.observe(home, { attributes: true, attributeFilter: ["class"] });
          fallbackTimer = window.setTimeout(revealHero, 9000);
        }
      } else {
        revealHero();
      }

      if (!reduced) {
        const sectionTimelines = new WeakMap<Element, gsap.core.Timeline>();
        const mediaOrder = new WeakMap<Element, number>();

        sectionObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const section = entry.target as HTMLElement;
            section.classList.add("is-visible");
            section.querySelectorAll<HTMLElement>(".reveal, .lab-reveal, .projects-reveal, .cg-reveal, .live-action-reveal, .huichun-reveal")
              .forEach((element) => element.classList.add("is-visible"));
            sectionTimelines.get(entry.target)?.play();
            sectionObserver?.unobserve(entry.target);
          });
        }, {
          threshold: 0.01,
          rootMargin: mobile ? "0px 0px 5% 0px" : "0px 0px 7% 0px",
        });

        document.querySelectorAll<HTMLElement>(sectionSelector).forEach((section) => {
          const featureSection = Boolean(section.closest(".art-page, .visual-lab-page"));
          const heading = section.querySelector<HTMLElement>(".section-head h2, .case-section-title h2, .selected-work-heading h2, .live-archive-title h2, .ad-intro h2, .lab-heading h2, .contact-inner h2");
          const chars = heading?.querySelectorAll<HTMLElement>(".motion-char") ?? [];
          const lead = section.querySelectorAll<HTMLElement>(".section-label, .case-section-title > span, .selected-work-heading > span, .live-archive-title > p, .ad-intro > span, .lab-heading > div > p, .contact-inner > .eyebrow");
          const copy = section.querySelectorAll<HTMLElement>(".section-head .arrow-link, .case-section-title > p, .direction-head, .selected-work-heading > p, .ad-intro > p, .lab-heading > p, .contact-mail, .contact-bottom");
          const editorialChars = section.querySelectorAll<HTMLElement>(".ad-card h3 .motion-char, .ad-qcard h3 .motion-char, .ad-gen h3 .motion-char, .lab-study-copy h3 .motion-char");
          const editorialCopy = section.querySelectorAll<HTMLElement>(".ad-card h3, .ad-card > p, .ad-qcard h3, .ad-qcard p, .ad-gen h3, .ad-gen p, .ad-outcome p, .lab-study-copy h3, .lab-study-copy h4, .lab-study-desc, .lab-tag-row");
          const profileLeadChars = section.querySelectorAll<HTMLElement>(".profile-copy > .lead .motion-char");
          const profileBodyChars = section.querySelectorAll<HTMLElement>(".profile-copy > p:not(.lead) .motion-char");
          const profileMeta = section.querySelectorAll<HTMLElement>(".profile-copy .profile-meta > div");
          const profilePortrait = section.querySelectorAll<HTMLElement>(".portrait-frame");
          const statNumbers = section.querySelectorAll<HTMLElement>(".stats-grid .stat > strong");
          const sectionMedia = featureSection
            ? Array.from(section.querySelectorAll<HTMLElement>(".ad-slot:has(img), .lab-mosaic figure"))
            : [];
          const items = Array.from(section.querySelectorAll<HTMLElement>(itemSelector)).filter((item) => item.closest(sectionSelector) === section);
          const timeline = gsap.timeline({ paused: true });
          gsap.set(section, { transition: "none" });
          if (items.length) gsap.set(items, { transition: "none" });
          timeline.fromTo(section, {
            y: mobile ? 18 : 26,
            opacity: 0,
          }, {
            y: 0,
            opacity: 1,
            duration: mobile ? 0.48 : 0.62,
            ease: "power3.out",
          }, 0);
          if (lead.length) timeline.fromTo(lead, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: mobile ? 0.52 : 0.64, stagger: 0.045, ease: "power3.out", clearProps: "transform,opacity" });
          if (chars.length) timeline.fromTo(chars, featureSection ? { yPercent: 145, scaleX: 0.56, rotateX: -68, opacity: 0, filter: "blur(10px)" } : { yPercent: 125, scaleX: 0.68, rotateX: -42, opacity: 0 }, featureSection ? { yPercent: 0, scaleX: 1, rotateX: 0, opacity: 1, filter: "blur(0px)", duration: mobile ? 0.72 : 0.88, stagger: mobile ? 0.009 : 0.014, ease: "expo.out", clearProps: "transform,opacity,filter" } : { yPercent: 0, scaleX: 1, rotateX: 0, opacity: 1, duration: mobile ? 0.72 : 0.92, stagger: mobile ? 0.01 : 0.015, ease: "expo.out", clearProps: "transform,opacity" }, lead.length ? "-=0.38" : 0);
          if (copy.length) timeline.fromTo(copy, { y: 34, opacity: 0 }, { y: 0, opacity: 1, duration: mobile ? 0.58 : 0.72, stagger: 0.055, ease: "power3.out", clearProps: "transform,opacity" }, chars.length ? "-=0.54" : "-=0.18");
          if (editorialChars.length) timeline.fromTo(editorialChars, { yPercent: 130, scaleX: 0.64, rotateX: -52, opacity: 0, filter: "blur(8px)" }, { yPercent: 0, scaleX: 1, rotateX: 0, opacity: 1, filter: "blur(0px)", duration: mobile ? 0.58 : 0.72, stagger: mobile ? 0.008 : 0.012, ease: "expo.out", clearProps: "transform,opacity,filter" }, "-=0.22");
          if (editorialCopy.length) timeline.fromTo(editorialCopy, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: mobile ? 0.4 : 0.48, stagger: mobile ? 0.02 : 0.028, ease: "power3.out", clearProps: "transform,opacity" }, editorialChars.length ? "-=0.4" : "-=0.2");
          if (profilePortrait.length) timeline.fromTo(profilePortrait, { y: 48, opacity: 0, clipPath: "inset(0 0 18% 0 round 18px)" }, { y: 0, opacity: 1, clipPath: "inset(0 0 0% 0 round 18px)", duration: mobile ? 0.68 : 0.86, ease: "power3.out", clearProps: "transform,opacity,clipPath" }, chars.length ? "-=0.42" : 0);
          if (profileLeadChars.length) timeline.fromTo(profileLeadChars, { y: 22, opacity: 0, filter: "blur(8px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: mobile ? 0.52 : 0.66, stagger: mobile ? 0.012 : 0.016, ease: "power3.out", clearProps: "transform,opacity,filter" }, profilePortrait.length ? "+=0.08" : "-=0.24");
          if (profileBodyChars.length) timeline.fromTo(profileBodyChars, { y: 16, opacity: 0, filter: "blur(7px)" }, { y: 0, opacity: 1, filter: "blur(0px)", duration: mobile ? 0.48 : 0.6, stagger: mobile ? 0.009 : 0.012, ease: "power3.out", clearProps: "transform,opacity,filter" }, "-=0.42");
          if (profileMeta.length) timeline.fromTo(profileMeta, { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: mobile ? 0.5 : 0.64, stagger: 0.08, ease: "power3.out", clearProps: "transform,opacity" }, "-=0.3");
          if (items.length) timeline.fromTo(items, {
            y: mobile ? 42 : 72,
            x: (index) => mobile ? 0 : (index % 2 === 0 ? -24 : 24),
            rotateZ: (index) => mobile ? 0 : (index % 2 === 0 ? -0.7 : 0.7),
            opacity: 0,
            scale: featureSection ? 0.955 : 0.975,
          }, {
            y: 0, x: 0, rotateZ: 0, opacity: 1, scale: 1,
            duration: mobile ? 0.72 : 1.02,
            stagger: mobile ? 0.045 : 0.065,
            ease: "power4.out",
            clearProps: "transform,opacity,transition",
          }, featureSection ? 0.28 : (chars.length ? 0.32 : 0.08));
          if (sectionMedia.length) {
            sectionMedia.forEach((media, index) => {
              const image = media.querySelector<HTMLElement>("img");
              timeline.fromTo(media, {
                clipPath: index % 2 === 0 ? "inset(0 100% 0 0 round 12px)" : "inset(0 0 0 100% round 12px)",
                opacity: 0.35,
              }, {
                clipPath: "inset(0 0 0 0 round 12px)",
                opacity: 1,
                duration: mobile ? 0.86 : 1.18,
                ease: "power4.inOut",
                clearProps: "clipPath,opacity",
              }, 0.3 + Math.min(index, 5) * (mobile ? 0.045 : 0.065));
              if (image) timeline.fromTo(image, {
                scale: 1.13,
                xPercent: index % 2 === 0 ? -3 : 3,
              }, {
                scale: 1,
                xPercent: 0,
                duration: mobile ? 1 : 1.42,
                ease: "power3.out",
                clearProps: "transform,transition",
              }, 0.3 + Math.min(index, 5) * (mobile ? 0.045 : 0.065));
            });
          }
          if (statNumbers.length) timeline.fromTo(statNumbers, { scale: 1.48, opacity: 0, filter: "blur(12px)", transformOrigin: "0 50%" }, { scale: 1, opacity: 1, filter: "blur(0px)", duration: mobile ? 0.58 : 0.76, stagger: 0.07, ease: "expo.out", clearProps: "transform,opacity,filter,transformOrigin" }, "-=0.78");
          sectionTimelines.set(section, timeline);
          scrollTimelines.push(timeline);
          sectionObserver?.observe(section);
        });

        mediaObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const media = entry.target as HTMLElement;
            const image = media.querySelector<HTMLElement>("img");
            const featureMedia = Boolean(media.closest(".art-page, .visual-lab-page"));
            const revealDelay = featureMedia ? Math.min((mediaOrder.get(media) ?? 0) % 5 * 0.055, 0.22) : 0;
            const reveal = gsap.timeline();
            reveal.delay(revealDelay);
            gsap.set(media, { willChange: "clip-path" });
            if (image) gsap.set(image, { transition: "none", willChange: "transform" });
            reveal.fromTo(media, featureMedia ? { clipPath: "inset(0 100% 0 0 round 10px)" } : { clipPath: "inset(0 0 100% 0 round 2px)" }, { clipPath: featureMedia ? "inset(0 0 0 0 round 10px)" : "inset(0 0 0% 0 round 2px)", duration: mobile ? (featureMedia ? 0.7 : 0.76) : (featureMedia ? 0.88 : 1), ease: "power4.inOut", clearProps: "clipPath" });
            if (image) reveal.fromTo(image, { scale: featureMedia ? 1.11 : 1.08 }, { scale: 1, duration: mobile ? (featureMedia ? 0.78 : 0.88) : (featureMedia ? 0.96 : 1.08), ease: "power3.out", clearProps: "transform,transition,willChange" }, 0);
            reveal.set(media, { clearProps: "willChange" });
            scrollTimelines.push(reveal);
            mediaObserver?.unobserve(entry.target);
          });
        }, {
          threshold: 0.01,
          rootMargin: mobile ? "0px 0px 2% 0px" : "0px 0px 4% 0px",
        });

        document.querySelectorAll<HTMLElement>(mediaSelector).forEach((media, index) => {
          if (!media.isConnected || media.closest(".hero, .page-hero, .case-hero, .ad-hero, .lab-hero")) return;
          if (media.closest(".art-page, .visual-lab-page")) return;
          mediaOrder.set(media, index);
          mediaObserver?.observe(media);
        });
      }
    }, body);

    return () => {
      cancelled = true;
      observer?.disconnect();
      sectionObserver?.disconnect();
      mediaObserver?.disconnect();
      window.clearTimeout(fallbackTimer);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      pausedByVisibility.clear();
      heroTimeline?.kill();
      scrollTimelines.forEach((timeline) => timeline.kill());
      context.revert();
      restore.forEach((html, element) => {
        element.innerHTML = html;
        delete element.dataset.motionSplit;
      });
      root.classList.remove("motion-enabled");
    };
  }, [pathname]);

  return null;
}
