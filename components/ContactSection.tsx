"use client";

import { useRef } from "react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { prefersReducedMotion, showRomanToast } from "@/lib/romanEffects";

export function ContactSection() {
  const headingRef = useRef<HTMLHeadingElement>(null);

  const handleDoubleClick = () => {
    showRomanToast("MESSENGER DISPATCHED TO ROME!", 2400);
    if (prefersReducedMotion() || !headingRef.current) return;

    const rect = headingRef.current.getBoundingClientRect();
    const scrollBird = document.createElement("div");
    scrollBird.setAttribute("aria-hidden", "true");
    scrollBird.innerHTML =
      '<svg width="56" height="36" viewBox="0 0 56 36"><path d="M4 18 Q16 4 28 16 Q40 4 52 18" fill="none" stroke="#d4a84b" stroke-width="2.5" stroke-linecap="round"/><rect x="18" y="16" width="20" height="12" fill="#d8c8a6" stroke="#d4a84b" stroke-width="1.5"/><line x1="22" y1="21" x2="34" y2="21" stroke="#4a1a3a" stroke-width="1.5"/></svg>';
    scrollBird.style.cssText = `position:fixed;left:${rect.left + 40}px;top:${rect.top}px;z-index:9999;pointer-events:none;transition:transform 1.8s cubic-bezier(0.22,1,0.36,1),opacity 1.8s ease;`;
    document.body.appendChild(scrollBird);

    requestAnimationFrame(() => {
      scrollBird.style.transform = `translate(220px,-${rect.top + 120}px) rotate(-14deg) scale(1.15)`;
      scrollBird.style.opacity = "0";
    });

    window.setTimeout(() => scrollBird.remove(), 1900);
  };

  return (
    <section
      id="contact"
      className="border-t border-mortar max-w-5xl mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl md:py-section"
    >
      <h2
        ref={headingRef}
        onDoubleClick={handleDoubleClick}
        className="font-headline text-headline-lg-mobile md:text-headline-lg text-laurel-gold uppercase mb-gutter-md cursor-pointer select-none"
      >
        Send a messenger
      </h2>
      <p className="font-body text-body-md md:text-body-lg text-travertine-stone max-w-prose mb-gutter-lg text-pretty">
        Based in New Delhi, India. Open to software engineering roles, full-stack
        AI builds, and embedded IoT collaborations. Dispatch a note directly to{" "}
        <a
          href="mailto:hashmiivan@gmail.com"
          className="text-laurel-gold border-b border-laurel-gold hover:text-torch-glow"
        >
          hashmiivan@gmail.com
        </a>
        .
      </p>
      <div className="flex flex-wrap items-center gap-gutter-md md:gap-gutter-lg">
        {SOCIAL_LINKS.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            rel={link.href.startsWith("http") ? "noreferrer noopener" : undefined}
            className={
              link.primary
                ? "playful-btn font-label text-label-md text-laurel-gold uppercase border border-laurel-gold rounded-chisel px-gutter-lg py-gutter-sm hover:bg-imperial-purple"
                : "playful-btn font-label text-label-md text-travertine-stone uppercase hover:text-laurel-gold px-gutter-sm py-gutter-xs"
            }
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
