"use client";

import { useEffect, useRef, useState } from "react";
import { EXPERIENCE } from "@/data/portfolio";
import { prefersReducedMotion } from "@/lib/romanEffects";

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lineDrawn, setLineDrawn] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => {
        setLineDrawn(true);
        setVisibleCount(EXPERIENCE.length);
      });
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setLineDrawn(true);
            EXPERIENCE.forEach((_, idx) => {
              window.setTimeout(() => {
                setVisibleCount((prev) => Math.max(prev, idx + 1));
              }, idx * 140);
            });
            observer.unobserve(container);
          }
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="experience"
      className="max-w-5xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section overflow-hidden"
    >
      <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-laurel-gold uppercase mb-gutter-xl">
        Experience &amp; Education
      </h2>

      <div
        ref={containerRef}
        id="timeline-container"
        className="relative pl-gutter-lg md:pl-gutter-xl flex flex-col gap-gutter-lg md:gap-gutter-xl"
      >
        <div
          id="timeline-line"
          className="timeline-line-draw absolute left-0 top-0 bottom-0 w-0.5 bg-laurel-gold"
          style={{ transform: lineDrawn ? "scaleY(1)" : "scaleY(0)" }}
          aria-hidden="true"
        />

        {EXPERIENCE.map((item, idx) => {
          const isVisible = idx < visibleCount;
          const slideDirection = idx % 2 === 0 ? "slide-left" : "slide-right";

          return (
            <div
              key={`${item.period}-${item.company}`}
              className={`timeline-entry ${slideDirection} ${
                isVisible ? "is-visible" : ""
              } relative`}
            >
              <span
                aria-hidden="true"
                className="timeline-diamond absolute -left-gutter-lg md:-left-gutter-xl top-gutter-xs -translate-x-1/2 w-3 h-3 rotate-45 bg-laurel-gold border border-wine-black"
              />
              <p className="font-label text-label-md text-laurel-gold uppercase mb-gutter-xs">
                {item.period}
                {item.location ? ` · ${item.location}` : ""}
              </p>
              <h3 className="font-title text-title-lg text-travertine-stone mb-gutter-xs">
                {item.role} · {item.company}
              </h3>
              <p className="font-body text-body-md text-muted max-w-prose">
                {item.summary}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
