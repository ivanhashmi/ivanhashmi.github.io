"use client";

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/romanEffects";

export function LaurelCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl || prefersReducedMotion()) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let lastEmber = 0;

    const handleMouseMove = (e: MouseEvent) => {
      cursorEl.style.opacity = "1";
      cursorEl.style.left = `${e.clientX}px`;
      cursorEl.style.top = `${e.clientY}px`;

      const now = Date.now();
      if (now - lastEmber > 45) {
        lastEmber = now;
        const ember = document.createElement("span");
        ember.className = "ember-particle";
        ember.style.left = `${e.clientX}px`;
        ember.style.top = `${e.clientY}px`;
        document.body.appendChild(ember);
        window.setTimeout(() => ember.remove(), 580);
      }
    };

    const handleMouseLeave = () => {
      cursorEl.style.opacity = "0";
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      id="laurel-cursor"
      className="laurel-cursor"
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="w-full h-full">
        <path
          d="M16 28 C9 25 5 18 6 10 C8 12 10 15 10 18 C11 14 10 10 8 7 C11 9 13 12 14 15 C14 11 13 7 11 5 C14 6 15 9 16 12 C17 9 18 6 21 5 C19 7 18 11 18 15 C19 12 21 9 24 7 C22 10 21 14 22 18 C22 15 24 12 26 10 C27 18 23 25 16 28 Z"
          fill="#d4a84b"
          stroke="#1c1018"
          strokeWidth="1.2"
        />
      </svg>
    </div>
  );
}
