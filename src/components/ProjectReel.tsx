"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS } from "@/data/site";
import { ProjectCard } from "./ProjectCard";
import { useLenis } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export function ProjectReel() {
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  lenisRef.current = lenis;

  const sectionRef = useRef<HTMLElement>(null);
  const paneRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<(direction: number) => void>(() => {});

  useEffect(() => {
    const section = sectionRef.current;
    const pane = paneRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !pane || !viewport || !track) return;

    const navbar = document.getElementById("navbar");
    const media = window.matchMedia(
      "(min-width: 1001px) and (prefers-reduced-motion: no-preference)"
    );

    let ctx: gsap.Context | null = null;
    let trigger: ScrollTrigger | null = null;
    let pinned = false;
    let disposed = false;

    const getNavHeight = () => navbar?.offsetHeight ?? 0;
    const getDistance = () =>
      Math.max(0, track.scrollWidth - viewport.clientWidth);

    const setup = () => {
      if (disposed) return;

      ctx?.revert();
      ctx = null;
      trigger = null;

      const navHeight = getNavHeight();
      const availHeight = window.innerHeight - navHeight;
      const distance = getDistance();

      section.style.setProperty("--reel-top", `${navHeight}px`);
      section.style.setProperty("--reel-height", `${availHeight}px`);

      const shouldPin =
        media.matches &&
        availHeight >= 600 &&
        distance > 0 &&
        pane.scrollHeight <= availHeight + 2;

      pinned = shouldPin;
      section.dataset.pinned = String(shouldPin);

      if (!shouldPin) {
        gsap.set(track, { clearProps: "transform" });
        gsap.set(track.querySelectorAll(".p-thumb img"), {
          clearProps: "transform",
        });
        return;
      }

      viewport.scrollLeft = 0;

      ctx = gsap.context(() => {
        const images = gsap.utils.toArray<HTMLElement>(".p-thumb img", track);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: () => `top ${getNavHeight()}px`,
            end: () => `+=${getDistance()}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.55,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        tl.to(
          track,
          {
            x: () => -getDistance(),
            ease: "none",
            force3D: true,
          },
          0
        );

        if (images.length) {
          tl.fromTo(
            images,
            { x: 10 },
            { x: -10, ease: "none", force3D: true },
            0
          );
        }

        trigger = tl.scrollTrigger ?? null;
      }, sectionRef);
    };

    const move = (direction: number) => {
      const distance = getDistance();
      const firstCard = track.firstElementChild as HTMLElement | null;
      const gap = parseFloat(getComputedStyle(track).columnGap || "28") || 28;
      const step = firstCard ? firstCard.offsetWidth + gap : 420;

      if (pinned && trigger) {
        const currentX = Math.abs(Number(gsap.getProperty(track, "x")) || 0);
        const targetOffset =
          direction === Infinity
            ? distance
            : direction === -Infinity
              ? 0
              : Math.max(0, Math.min(distance, currentX + direction * step));
        const targetY = trigger.start + targetOffset;

        if (lenisRef.current) {
          lenisRef.current.scrollTo(targetY, { duration: 0.75 });
        } else {
          window.scrollTo({ top: targetY, behavior: "smooth" });
        }
        return;
      }

      const targetLeft =
        direction === Infinity
          ? distance
          : direction === -Infinity
            ? 0
            : Math.max(
                0,
                Math.min(distance, viewport.scrollLeft + direction * step)
              );

      viewport.scrollTo({
        left: targetLeft,
        behavior: media.matches ? "smooth" : "instant",
      });
    };

    moveRef.current = move;

    const handleKeys = (event: KeyboardEvent) => {
      if (event.target !== viewport) return;
      const directions: Record<string, number> = {
        ArrowRight: 1,
        ArrowLeft: -1,
        Home: -Infinity,
        End: Infinity,
      };
      if (event.key in directions) {
        event.preventDefault();
        move(directions[event.key]);
      }
    };

    const handleHorizontalWheel = (event: WheelEvent) => {
      if (pinned && Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
        event.preventDefault();
        if (lenisRef.current) {
          lenisRef.current.scrollTo(window.scrollY + event.deltaX, {
            immediate: true,
          });
        } else {
          window.scrollBy({ top: event.deltaX, behavior: "instant" });
        }
      }
    };

    let resizeTimer = 0;
    const scheduleSetup = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setup();
        ScrollTrigger.refresh();
      }, 60);
    };

    const observer = new ResizeObserver(scheduleSetup);
    observer.observe(track);
    if (navbar) observer.observe(navbar);

    window.addEventListener("resize", scheduleSetup);
    media.addEventListener("change", scheduleSetup);
    viewport.addEventListener("keydown", handleKeys);
    viewport.addEventListener("wheel", handleHorizontalWheel, { passive: false });

    document.fonts.ready.then(() => {
      if (!disposed) {
        setup();
        ScrollTrigger.refresh();
      }
    });

    setup();

    return () => {
      disposed = true;
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", scheduleSetup);
      media.removeEventListener("change", scheduleSetup);
      viewport.removeEventListener("keydown", handleKeys);
      viewport.removeEventListener("wheel", handleHorizontalWheel);
      ctx?.revert();
      moveRef.current = () => {};
    };
  }, []);

  return (
    <section
      className="project-reel alt"
      id="projects"
      ref={sectionRef}
      aria-labelledby="project-reel-title"
    >
      <div className="project-reel-pane" ref={paneRef}>
        <div className="w">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Project experience</span>
              <h2 id="project-reel-title">Engineering in practice.</h2>
            </div>
            <div className="project-reel-header-actions">
              <Link className="text-link" href="/projects">
                View all projects
              </Link>
              <div
                className="project-reel-controls"
                role="group"
                aria-label="Project gallery controls"
              >
                <button
                  type="button"
                  aria-label="Previous projects"
                  onClick={() => moveRef.current(-1)}
                >
                  &#8592;
                </button>
                <button
                  type="button"
                  aria-label="Next projects"
                  onClick={() => moveRef.current(1)}
                >
                  &#8594;
                </button>
              </div>
            </div>
          </div>
        </div>

        <div
          className="project-reel-window"
          ref={viewportRef}
          tabIndex={0}
          role="region"
          aria-label="Project gallery"
        >
          <div className="project-reel-track home-project-grid" ref={trackRef}>
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
