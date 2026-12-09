import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let videoObserver: IntersectionObserver | null = null;

/**
 * Cleans up previously registered storytelling ScrollTriggers and video observers
 * before re-initializing on Astro ClientRouter navigation.
 */
export function cleanupStoryMotion(): void {
  ScrollTrigger.getAll().forEach((trigger) => {
    const id = String(trigger.vars?.id || "");
    if (id.startsWith("story-")) {
      trigger.kill();
    }
  });

  if (videoObserver) {
    videoObserver.disconnect();
    videoObserver = null;
  }
}

/**
 * Initializes scroll-driven storytelling animations and offscreen-paused videos
 * while respecting prefers-reduced-motion and Astro View Transitions.
 */
export function initStoryMotion(): void {
  if (typeof window === "undefined") return;

  cleanupStoryMotion();

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Auto-pausing HTML5 videos (play only when >= 25% visible, pause offscreen)
  const autoVideos = Array.from(document.querySelectorAll<HTMLVideoElement>("video[data-auto-video]"));
  if (autoVideos.length > 0 && "IntersectionObserver" in window && !reducedMotion) {
    videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (video.dataset.userPaused === "true") return;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.25 }
    );
    autoVideos.forEach((v) => videoObserver!.observe(v));
  }

  // Bind accessible play/pause buttons on AutoVideo components
  document.querySelectorAll<HTMLButtonElement>("[data-auto-video-toggle]").forEach((btn) => {
    if (btn.dataset.bound === "true") return;
    btn.dataset.bound = "true";
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const wrap = btn.closest("[data-auto-video-wrap]");
      const video = wrap?.querySelector<HTMLVideoElement>("video[data-auto-video]");
      if (!video) return;
      if (video.paused) {
        video.dataset.userPaused = "false";
        video.play().catch(() => {});
        btn.setAttribute("aria-label", "Pause video preview");
        btn.textContent = "Pause";
      } else {
        video.dataset.userPaused = "true";
        video.pause();
        btn.setAttribute("aria-label", "Play video preview");
        btn.textContent = "Play";
      }
    });
  });

  if (reducedMotion) return;

  // 2. Masked display line reveals (never leaves text stuck invisible)
  document.querySelectorAll<HTMLElement>('[data-motion="mask-reveal"]').forEach((el, idx) => {
    const lines = el.querySelectorAll<HTMLElement>("[data-motion-line]");
    const targets = lines.length > 0 ? lines : [el];
    gsap.fromTo(
      targets,
      { y: 28, opacity: 0.01 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          id: `story-mask-${idx}`,
          trigger: el,
          start: "top 92%",
          once: true,
        },
      }
    );
  });

  // 3. Staggered editorial chapter/card reveals
  document.querySelectorAll<HTMLElement>('[data-motion="stagger-group"]').forEach((group, idx) => {
    const items = group.querySelectorAll<HTMLElement>("[data-motion-item]");
    if (items.length === 0) return;
    gsap.fromTo(
      items,
      { y: 22, opacity: 0.01 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          id: `story-stagger-${idx}`,
          trigger: group,
          start: "top 90%",
          once: true,
        },
      }
    );
  });

  // 4. Subtle scroll-scrubbed scale reveal on hero/showcase media stages
  document.querySelectorAll<HTMLElement>('[data-motion="stage-scrub"]').forEach((stage, idx) => {
    gsap.fromTo(
      stage,
      { scale: 0.965, y: 16 },
      {
        scale: 1,
        y: 0,
        ease: "none",
        scrollTrigger: {
          id: `story-scrub-${idx}`,
          trigger: stage,
          start: "top 92%",
          end: "top 35%",
          scrub: 0.6,
        },
      }
    );
  });

  // 5. Scroll-drawn inline SVG path connectors
  document.querySelectorAll<SVGGeometryElement>('[data-motion="svg-draw"]').forEach((pathEl, idx) => {
    try {
      const length = pathEl.getTotalLength();
      gsap.set(pathEl, { strokeDasharray: length, strokeDashoffset: length });
      gsap.to(pathEl, {
        strokeDashoffset: 0,
        duration: 1.05,
        ease: "power2.out",
        scrollTrigger: {
          id: `story-svg-${idx}`,
          trigger: pathEl.closest("svg") || pathEl,
          start: "top 82%",
          once: true,
        },
      });
    } catch {}
  });
}
